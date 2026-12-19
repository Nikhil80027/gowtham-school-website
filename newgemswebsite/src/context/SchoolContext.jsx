import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { MAX_ACHIEVERS_POSTERS } from '../services/storage';
import {
  defaultPublicData, newId, readCloudSchool, updateCloudSection,
  createCloudNews, updateCloudNews, deleteCloudNews,
  setInboxStatus, deleteInboxRecord, uploadCloudImage, removeCloudImage,
  selectContent, exportCloudBackup, restoreCloudBackup, replaceCloudContent, submitCloudEnquiry,
} from '../services/cloudSchool';

const SchoolContext = createContext(null);
const POSTER_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const POSTER_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

export const isValidPosterFile = file => Boolean(file?.name &&
  POSTER_TYPES.includes(file.type?.toLowerCase()) &&
  POSTER_EXTENSIONS.includes(file.name.split('.').pop()?.toLowerCase()) &&
  file.size > 0 && file.size <= 10 * 1024 * 1024);

function reindex(list) { return list.map((item, index) => ({ ...item, order: index + 1 })); }
function reorderById(current, ordered) {
  const map = new Map(current.map(item => [item.id, item]));
  if (ordered.length !== current.length || new Set(ordered.map(x => x.id)).size !== current.length ||
      ordered.some(item => !map.has(item.id))) {
    throw new Error('The records changed. Refresh the dashboard before reordering.');
  }
  return ordered.map(item => map.get(item.id));
}

export const SchoolProvider = ({ children }) => {
  const [data, setData] = useState(defaultPublicData);
  const dataRef = useRef(data);
  const revisions = useRef({});
  const [cloudStatus, setCloudStatus] = useState('loading');
  const [cloudError, setCloudError] = useState('');
  const [adminCloudReady, setAdminCloudReady] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const cloudStatusRef = useRef('loading');
  const adminRef = useRef(false);
  const pendingWrites = useRef(Promise.resolve());
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const toastTimer = useRef(null);

  const showToast = (message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ show: true, message, type });
    toastTimer.current = setTimeout(() => setToast({ show: false, message: '', type: 'info' }), 4000);
  };

  const auth = useAdminAuth(showToast);
  const { isAdminAuthenticated } = auth;
  adminRef.current = isAdminAuthenticated;

  const setCurrentData = next => {
    dataRef.current = typeof next === 'function' ? next(dataRef.current) : next;
    setData(dataRef.current);
  };
  const updateCloudStatus = (status, message = '') => {
    cloudStatusRef.current = status;
    setCloudStatus(status);
    setCloudError(message);
  };

  // A browser reload always reads the shared database. Private inboxes are
  // fetched only after the Supabase account's administrator role is verified.
  useEffect(() => {
    let active = true;
    updateCloudStatus('loading');
    setAdminCloudReady(false);
    if (!isAdminAuthenticated) {
      setCurrentData(previous => ({
        ...previous,
        admissionEnquiries: [],
        contactMessages: [],
        newsAndEvents: (previous.newsAndEvents || []).filter(item => item.status === 'published'),
      }));
    }
    // Avoid rendering editable admin forms with stale public/default values.
    (async () => {
      try {
        const snapshot = await readCloudSchool(isAdminAuthenticated);
        if (!active) return;
        revisions.current = snapshot.revisions;
        setCurrentData(snapshot.data);
        updateCloudStatus('ready');
        setAdminCloudReady(isAdminAuthenticated);
      } catch (error) {
        if (!active) return;
        updateCloudStatus('error', error.message || 'Unable to load website content.');
      }
    })();
    return () => { active = false; };
  }, [isAdminAuthenticated, refreshKey]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const requireAdmin = () => {
    if (!adminRef.current || cloudStatusRef.current !== 'ready') {
      throw new Error('Please sign in as an authorized administrator and wait for the cloud data to load.');
    }
  };
  const refreshCloud = () => setRefreshKey(key => key + 1);

  // Serial writes in one browser, with database revision checks across browsers.
  // Never show a success message or update the visible data before the server
  // confirms that the write succeeded.
  const write = (job, message) => {
    const next = pendingWrites.current.then(async () => {
      requireAdmin();
      await job();
      if (message) showToast(message);
      return true;
    });
    const result = next.catch(error => {
      showToast(error.message || 'Unable to save changes. Please try again.', 'error');
      return false;
    });
    pendingWrites.current = result;
    return result;
  };

  const saveSection = async (section, content) => {
    requireAdmin();
    const row = await updateCloudSection(section, content, revisions.current[section]);
    revisions.current[section] = row.revision;
    setCurrentData(previous => ({ ...previous, [section]: row.content }));
  };
  const patchSection = (section, fields, message) =>
    write(() => saveSection(section, { ...dataRef.current[section], ...fields }), message);
  const editList = (section, updater, message) =>
    write(() => saveSection(section, updater(dataRef.current[section] || [])), message);

  const updateSettings = fields => patchSection('settings', fields, 'School settings saved successfully.');
  const updateHomepage = fields => patchSection('homepage', fields, 'Homepage content updated successfully.');
  const updateLeadership = fields => patchSection('leadership', fields, 'Leadership messages updated successfully.');
  const updateAbout = fields => patchSection('about', fields, 'About school details updated.');
  const updateAcademics = fields => patchSection('academics', fields, 'Academic information updated.');
  const updateAdmissions = fields => patchSection('admissions', fields, 'Admission information updated.');

  const addFacility = facility => editList('facilities', items => [...items, { ...facility, id: newId('fac') }], 'New facility added.');
  const updateFacility = (id, updated) => editList('facilities', items => items.map(item => item.id === id ? { ...item, ...updated, id } : item), 'Facility updated.');
  const deleteFacility = id => editList('facilities', items => items.filter(item => item.id !== id), 'Facility deleted.');
  const reorderFacilities = list => editList('facilities', items => reorderById(items, list), 'Facilities order updated.');

  const addAchiever = record => editList('achievers', items => reindex([...items, { ...record, id: newId('ach') }]), 'Achiever record added.');
  const updateAchiever = (id, updated) => editList('achievers', items => items.map(item => item.id === id ? { ...item, ...updated, id } : item), 'Achiever record updated.');
  const deleteAchiever = id => editList('achievers', items => reindex(items.filter(item => item.id !== id)), 'Achiever deleted.');
  const reorderAchievers = list => editList('achievers', items => reindex(reorderById(items, list)), 'Achievers display order saved.');
  const toggleAchieverHome = id => editList('achievers', items => items.map(item => item.id === id ? { ...item, showOnHome: !item.showOnHome } : item), 'Homepage display updated.');

  // Poster files are uploaded to Supabase Storage; ordered metadata is saved
  // in the database. Its CHECK constraint enforces the maximum of four too.
  const achieversPosters = reindex([...(data.achieversPosters || [])].sort((a, b) => (a.order || 0) - (b.order || 0))).slice(0, MAX_ACHIEVERS_POSTERS);
  const removeUnusedPoster = async url => {
    if (!url || JSON.stringify(dataRef.current).includes(url)) return;
    try { await removeCloudImage(url); } catch { showToast('Poster saved, but the old image could not be removed from cloud storage.', 'info'); }
  };

  const addAchieversPosters = list => write(async () => {
    const current = dataRef.current.achieversPosters || [];
    const files = Array.from(list || []);
    const valid = files.filter(isValidPosterFile);
    if (!valid.length) throw new Error('Select JPG, JPEG, PNG or WEBP images up to 10 MB.');
    const available = MAX_ACHIEVERS_POSTERS - current.length;
    if (available < 1) throw new Error('Maximum four posters allowed.');
    const selected = valid.slice(0, available);
    const entries = [];
    for (const file of selected) {
        const image = await uploadCloudImage(file, 'achievers-posters');
        entries.push({
          id: newId('poster'), image, imageId: '', fileName: file.name,
          title: '', description: '', academicYear: '',
          uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        });
    }
    await saveSection('achieversPosters', reindex([...current, ...entries]));
    const skipped = files.length - selected.length;
    showToast(entries.length + ' poster(s) uploaded (' + (current.length + entries.length) + '/4).' +
      (skipped ? ' ' + skipped + ' file(s) skipped due to format, size or count.' : ''), skipped ? 'info' : 'success');
  });

  const replaceAchieversPosterImage = (id, file) => write(async () => {
    if (!isValidPosterFile(file)) throw new Error('Select a JPG, JPEG, PNG or WEBP image up to 10 MB.');
    const posters = dataRef.current.achieversPosters || [];
    const previous = posters.find(item => item.id === id);
    if (!previous) throw new Error('Poster not found.');
    const image = await uploadCloudImage(file, 'achievers-posters');
    await saveSection('achieversPosters', posters.map(item => item.id === id ? {
      ...item, image, imageId: '', fileName: file.name,
      uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    } : item));
    await removeUnusedPoster(previous.image);
  }, 'Poster image replaced successfully.');

  const updateAchieversPosterDetails = (id, fields) => editList('achieversPosters', items => items.map(item => item.id === id ? {
    ...item, title: fields.title ?? item.title, description: fields.description ?? item.description, academicYear: fields.academicYear ?? item.academicYear,
  } : item), 'Poster details saved.');
  const deleteAchieversPoster = id => write(async () => {
    const posters = dataRef.current.achieversPosters || [];
    const previous = posters.find(item => item.id === id);
    await saveSection('achieversPosters', reindex(posters.filter(item => item.id !== id)));
    await removeUnusedPoster(previous?.image);
  }, 'Poster deleted.');
  const reorderAchieversPosters = list => editList('achieversPosters', items => reindex(reorderById(items, list)), 'Poster display order saved.');

  const addNewsEvent = item => write(async () => {
    const created = await createCloudNews({ ...item, id: newId('event'), status: item.status || 'published' });
    setCurrentData(previous => ({ ...previous, newsAndEvents: [created, ...(previous.newsAndEvents || [])] }));
  }, 'News & event created.');
  const updateNewsEvent = (id, fields) => write(async () => {
    const existing = dataRef.current.newsAndEvents.find(item => item.id === id);
    if (!existing) throw new Error('News item not found.');
    const updated = await updateCloudNews({ ...existing, ...fields, id });
    setCurrentData(previous => ({ ...previous, newsAndEvents: previous.newsAndEvents.map(item => item.id === id ? updated : item) }));
  }, 'News & event updated.');
  const deleteNewsEvent = id => write(async () => {
    await deleteCloudNews(id);
    setCurrentData(previous => ({ ...previous, newsAndEvents: previous.newsAndEvents.filter(item => item.id !== id) }));
  }, 'News item deleted.');

  const addGalleryItem = item => editList('gallery', items => [{ ...item, id: newId('gal'), images: item.images || [] }, ...items], 'Gallery album created.');
  const updateGalleryItem = (id, fields) => editList('gallery', items => items.map(item => item.id === id ? { ...item, ...fields, id } : item), 'Gallery album updated.');
  const deleteGalleryItem = id => editList('gallery', items => items.filter(item => item.id !== id), 'Gallery album deleted.');

  const changeStatus = (kind, id, status) => write(async () => {
    const updated = await setInboxStatus(kind, id, status);
    if (adminRef.current) setCurrentData(previous => ({ ...previous, [kind]: previous[kind].map(item => item.id === id ? updated : item) }));
  }, 'Status updated.');
  const removeInbox = (kind, id) => write(async () => {
    await deleteInboxRecord(kind, id);
    if (adminRef.current) setCurrentData(previous => ({ ...previous, [kind]: previous[kind].filter(item => item.id !== id) }));
  }, 'Record removed.');
  const updateAdmissionStatus = (id, status) => changeStatus('admissionEnquiries', id, status);
  const deleteAdmissionEnquiry = id => removeInbox('admissionEnquiries', id);
  const updateContactStatus = (id, status) => changeStatus('contactMessages', id, status);
  const deleteContactMessage = id => removeInbox('contactMessages', id);

  // Success is shown only after the server confirms a validated inbox insert.
  // Public callers never receive or fetch private inbox rows.
  const sendEnquiry = async (kind, form, honeypot) => {
    try {
      await submitCloudEnquiry(kind, form, honeypot);
      showToast(kind === 'admission' ? 'Admission enquiry submitted successfully.' : 'Message sent successfully.');
      if (adminRef.current) refreshCloud();
      return true;
    } catch (error) {
      showToast(error.message || 'Unable to submit. Please contact the school office.', 'error');
      return false;
    }
  };
  const submitAdmissionEnquiry = (form, honeypot) => sendEnquiry('admission', form, honeypot);
  const submitContactMessage = (form, honeypot) => sendEnquiry('contact', form, honeypot);

  const uploadImageFile = async (file, tag) => {
    requireAdmin();
    return uploadCloudImage(file, tag);
  };
  const handleExportBackup = () => write(() => exportCloudBackup(dataRef.current), 'Cloud backup downloaded.');
  const handleImportBackup = jsonString => write(async () => {
    await restoreCloudBackup(jsonString);
    const snapshot = await readCloudSchool(true);
    if (adminRef.current) {
      revisions.current = snapshot.revisions;
      setCurrentData(snapshot.data);
    }
  }, 'Website content restored. Live inboxes were preserved.');
  const handleResetData = () => write(async () => {
    const defaults = defaultPublicData();
    await replaceCloudContent(selectContent(defaults), defaults.newsAndEvents);
    const snapshot = await readCloudSchool(true);
    if (adminRef.current) {
      revisions.current = snapshot.revisions;
      setCurrentData(snapshot.data);
    }
  }, 'Website content reset. Live inboxes were preserved.');

  const visibleData = isAdminAuthenticated ? data : {
    ...data, admissionEnquiries: [], contactMessages: [],
    newsAndEvents: (data.newsAndEvents || []).filter(item => item.status === 'published'),
  };

  return (
    <SchoolContext.Provider value={{
      data: visibleData, toast, showToast, ...auth, cloudStatus, cloudError, adminCloudReady, refreshCloud,
      updateSettings, updateHomepage, updateLeadership, updateAbout, updateAcademics, updateAdmissions,
      addFacility, updateFacility, deleteFacility, reorderFacilities,
      addAchiever, updateAchiever, deleteAchiever, reorderAchievers, toggleAchieverHome,
      achieversPosters, addAchieversPosters, replaceAchieversPosterImage, updateAchieversPosterDetails, deleteAchieversPoster, reorderAchieversPosters,
      addNewsEvent, updateNewsEvent, deleteNewsEvent, addGalleryItem, updateGalleryItem, deleteGalleryItem,
      submitAdmissionEnquiry, updateAdmissionStatus, deleteAdmissionEnquiry,
      submitContactMessage, updateContactStatus, deleteContactMessage,
      uploadImageFile, handleExportBackup, handleImportBackup, handleResetData,
    }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) throw new Error('useSchool must be used within a SchoolProvider');
  return context;
};
