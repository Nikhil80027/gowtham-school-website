import { supabase } from '../lib/supabaseClient';
import { DEFAULT_SCHOOL_DATA } from '../data/defaultData';
import { fileToDataUrl, normalizeAchieversPosters, MAX_ACHIEVERS_POSTERS } from './storage';

export const SECTIONS = ['settings', 'homepage', 'leadership', 'about', 'academics', 'admissions', 'facilities', 'achievers', 'achieversPosters', 'gallery'];
export const LIST_SECTIONS = ['facilities', 'achievers', 'achieversPosters', 'gallery'];
const BUCKET = 'school-media';
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const IMAGE_TYPES = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

export function newId(prefix) {
  return prefix + '-' + (globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2));
}

export function defaultPublicData() {
  const data = Object.fromEntries(SECTIONS.map(key => [key, structuredClone(DEFAULT_SCHOOL_DATA[key])]));
  // A stock photo is not an uploaded felicitation poster.
  data.achieversPosters = [];
  return { ...data, newsAndEvents: structuredClone(DEFAULT_SCHOOL_DATA.newsAndEvents || []), admissionEnquiries: [], contactMessages: [] };
}

function requireClient() {
  if (!supabase) throw new Error('Supabase connection is not configured.');
  return supabase;
}

function checked(result) {
  if (result.error) throw new Error(result.error.message || 'Database request failed.');
  return result.data;
}

function mapAdmission(row) {
  return {
    id: row.id, parentName: row.parent_name, studentName: row.student_name, dob: row.dob || '',
    applyingClass: row.applying_class, phone: row.phone, email: row.email, address: row.address,
    prevSchool: row.prev_school, message: row.message, status: row.status,
    submissionDate: (row.created_at || '').slice(0, 10),
  };
}
function mapContact(row) {
  return { id: row.id, name: row.name, email: row.email, phone: row.phone, subject: row.subject, message: row.message, status: row.status, submissionDate: (row.created_at || '').slice(0, 10) };
}
function mapNews(row) {
  return { ...row.content, id: row.id, status: row.status, sortOrder: row.sort_order };
}

async function readAll(buildQuery) {
  const pageSize = 500;
  const items = [];
  for (let offset = 0; ; offset += pageSize) {
    const page = checked(await buildQuery().range(offset, offset + pageSize - 1)) || [];
    items.push(...page);
    if (page.length < pageSize) return items;
  }
}

export async function readCloudSchool(admin = false) {
  const client = requireClient();
  const readNews = () => {
    let query = client.from('gems_news_events').select('id,status,content,sort_order,created_at')
      .order('sort_order').order('created_at', { ascending: false }).order('id');
    if (!admin) query = query.eq('status', 'published');
    return query;
  };
  const [contentResult, newsRows, admissionRows, contactRows] = await Promise.all([
    client.from('gems_site_content').select('section,content,revision'),
    readAll(readNews),
    admin ? readAll(() => client.from('gems_admission_enquiries').select('*').order('created_at', { ascending: false }).order('id')) : Promise.resolve([]),
    admin ? readAll(() => client.from('gems_contact_messages').select('*').order('created_at', { ascending: false }).order('id')) : Promise.resolve([]),
  ]);
  const rows = checked(contentResult) || [];
  const revisions = {};
  const data = defaultPublicData();
  for (const row of rows) {
    if (!SECTIONS.includes(row.section)) continue;
    data[row.section] = row.content;
    revisions[row.section] = row.revision;
  }
  if (SECTIONS.some(key => !own(revisions, key))) {
    throw new Error('Cloud website content has not been initialized. Complete the database content setup first.');
  }
  data.newsAndEvents = newsRows.map(mapNews);
  data.admissionEnquiries = admissionRows.map(mapAdmission);
  data.contactMessages = contactRows.map(mapContact);
  return { data, revisions };
}

export async function updateCloudSection(section, content, revision) {
  if (!SECTIONS.includes(section)) throw new Error('Invalid website section.');
  if (revision == null) throw new Error('Please reload website content before editing.');
  // Revision is checked in the same SQL UPDATE, so two admin tabs cannot
  // silently overwrite a newer revision.
  const row = checked(await requireClient().from('gems_site_content')
    .update({ content }).eq('section', section).eq('revision', revision)
    .select('section,content,revision').maybeSingle());
  if (!row) throw new Error('This section changed elsewhere. Refresh the dashboard and try again.');
  return row;
}

export async function createCloudNews(item) {
  const { id, status = 'published', sortOrder: _sortOrder, ...content } = item;
  return mapNews(checked(await requireClient().from('gems_news_events').insert({ id, status, content, sort_order: 0 })
    .select('id,status,content,sort_order').single()));
}

export async function updateCloudNews(item) {
  const { id, status, sortOrder: _sortOrder, ...content } = item;
  return mapNews(checked(await requireClient().from('gems_news_events').update({ status, content }).eq('id', id)
    .select('id,status,content,sort_order').single()));
}

export async function deleteCloudNews(id) {
  checked(await requireClient().from('gems_news_events').delete().eq('id', id).select('id').single());
}

export async function setInboxStatus(kind, id, status) {
  const table = kind === 'admissionEnquiries' ? 'gems_admission_enquiries' : 'gems_contact_messages';
  const row = checked(await requireClient().from(table).update({ status }).eq('id', id).select('*').single());
  return kind === 'admissionEnquiries' ? mapAdmission(row) : mapContact(row);
}

export async function deleteInboxRecord(kind, id) {
  const table = kind === 'admissionEnquiries' ? 'gems_admission_enquiries' : 'gems_contact_messages';
  checked(await requireClient().from(table).delete().eq('id', id).select('id').single());
}

export async function uploadCloudImage(file, tag = 'images') {
  const extension = IMAGE_TYPES[file?.type?.toLowerCase()];
  if (!extension) throw new Error('Please select a JPG, PNG, WEBP or GIF image.');
  if (!file.size || file.size > MAX_FILE_BYTES) throw new Error('Each image must be no more than 10 MB.');
  const safeTag = String(tag).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || 'images';
  const path = safeTag + '/' + newId('image') + '.' + extension;
  const storage = requireClient().storage.from(BUCKET);
  checked(await storage.upload(path, file, { contentType: file.type, cacheControl: '3600', upsert: false }));
  const { data } = storage.getPublicUrl(path);
  return data.publicUrl;
}

export function cloudImagePath(value) {
  if (!supabase || typeof value !== 'string') return null;
  try {
    const root = new URL(import.meta.env.VITE_SUPABASE_URL);
    const url = new URL(value);
    const prefix = '/storage/v1/object/public/' + BUCKET + '/';
    if (url.origin !== root.origin || !url.pathname.startsWith(prefix)) return null;
    return decodeURIComponent(url.pathname.slice(prefix.length));
  } catch { return null; }
}

export async function removeCloudImage(url) {
  const path = cloudImagePath(url);
  if (!path) return;
  checked(await requireClient().storage.from(BUCKET).remove([path]));
}

function collectOwnImageUrls(value, urls = new Set()) {
  if (typeof value === 'string' && cloudImagePath(value)) urls.add(value);
  else if (Array.isArray(value)) value.forEach(item => collectOwnImageUrls(item, urls));
  else if (value && typeof value === 'object') Object.values(value).forEach(item => collectOwnImageUrls(item, urls));
  return urls;
}

export function selectContent(data) {
  return Object.fromEntries(SECTIONS.map(key => [key, data[key]]));
}

export async function exportCloudBackup(data) {
  const schoolData = { ...selectContent(data), newsAndEvents: data.newsAndEvents || [] };
  // Private inboxes are included for the authorized admin's reference.
  // Restoring published website content never overwrites the live inboxes.
  const privateInbox = { admissionEnquiries: data.admissionEnquiries || [], contactMessages: data.contactMessages || [] };
  const images = [];
  for (const url of collectOwnImageUrls(schoolData)) {
    const blob = checked(await requireClient().storage.from(BUCKET).download(cloudImagePath(url)));
    images.push({ url, dataUrl: await fileToDataUrl(blob) });
  }
  const backup = { version: '2.0-cloud', exportDate: new Date().toISOString(), schoolData, privateInbox, images };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'gowtham_school_cloud_backup_' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function validateSections(sections) {
  for (const key of SECTIONS) {
    const value = sections[key];
    if (LIST_SECTIONS.includes(key)) {
      if (!Array.isArray(value)) throw new Error('Invalid backup section: ' + key);
    } else if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('Invalid backup section: ' + key);
    }
  }
  if (sections.achieversPosters.length > MAX_ACHIEVERS_POSTERS) throw new Error('A maximum of four posters is allowed.');
}

async function dataUrlToFile(dataUrl) {
  if (typeof dataUrl !== 'string' || !/^data:image\/(jpeg|jpg|png|webp|gif);base64,/i.test(dataUrl)) {
    throw new Error('Backup contains unsupported image data.');
  }
  const blob = await (await fetch(dataUrl)).blob();
  return new File([blob], 'restore-image.' + (IMAGE_TYPES[blob.type] || 'img'), { type: blob.type });
}

export async function restoreCloudBackup(jsonString) {
  const backup = JSON.parse(jsonString);
  if (!backup.schoolData || typeof backup.schoolData !== 'object') throw new Error('Invalid backup file.');
  const raw = backup.schoolData;
  const sections = selectContent(raw);
  sections.achieversPosters = normalizeAchieversPosters(raw.achieversPosters, raw.achieversPoster);
  validateSections(sections);
  if (!Array.isArray(raw.newsAndEvents)) throw new Error('Backup is missing the news collection.');
  const media = new Map();
  for (const item of backup.images || []) {
    if (typeof item.dataUrl === 'string') {
      if (item.id) media.set(item.id, item.dataUrl);
      if (item.url) media.set(item.url, item.dataUrl);
    }
  }
  sections.achieversPosters = sections.achieversPosters.map(p => {
    const image = p.image || media.get(p.imageId);
    if (!image) throw new Error('Poster image is missing from the backup.');
    return { ...p, imageId: '', image };
  });
  const converted = new Map();
  async function migrate(value) {
    if (typeof value === 'string') {
      const source = media.get(value) || (value.startsWith('data:image/') ? value : null);
      if (!source) return value;
      if (!converted.has(source)) {
        const uploadedUrl = await uploadCloudImage(await dataUrlToFile(source), 'restored');
        converted.set(source, uploadedUrl);
      }
      return converted.get(source);
    }
    if (Array.isArray(value)) {
      const result = [];
      for (const item of value) result.push(await migrate(item));
      return result;
    }
    if (value && typeof value === 'object') {
      const result = {};
      for (const [key, item] of Object.entries(value)) result[key] = await migrate(item);
      return result;
    }
    return value;
  }
  const migrated = await migrate(sections);
  const news = await migrate(raw.newsAndEvents);
  // Do not delete uploaded media on an uncertain network/commit failure;
  // the restore may already have committed and reference those media files.
  await replaceCloudContent(migrated, news);
}

export async function replaceCloudContent(sections, news) {
  validateSections(sections);
  checked(await requireClient().rpc('gems_restore_content', { p_sections: sections, p_news: news }));
}

// Public callers have EXECUTE access to this narrow RPC only. The private
// database function validates and rate-limits, then performs an insert.
// It never returns an inbox row or uses a secret/service-role key here.
export async function submitCloudEnquiry(kind, form, honeypot = '') {
  if (kind !== 'admission' && kind !== 'contact') throw new Error('Invalid enquiry form.');
  const { data, error } = await requireClient().rpc('gems_submit_enquiry', {
    p_kind: kind,
    p_payload: form,
    p_website: honeypot,
  });
  if (error) throw new Error('Unable to submit right now. Please try again or contact the school office.');
  if (data?.success === true && data?.code === 'ok') return true;
  if (data?.code === 'rate_limited') throw new Error('Too many recent submissions. Please try again later or contact the school office.');
  if (data?.code === 'invalid') throw new Error('Please check the required details, phone number, email and message length.');
  throw new Error('Unable to submit right now. Please contact the school office.');
}
