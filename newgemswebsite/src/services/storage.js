import { openDB } from 'idb';
import { DEFAULT_SCHOOL_DATA } from '../data/defaultData';

const DB_NAME = 'GemsSchoolDB';
const DB_VERSION = 1;
const IMAGE_STORE = 'school_images';
const LOCAL_STORAGE_KEY = 'GEMS_SCHOOL_WEBSITE_DATA_V1';
export const MAX_ACHIEVERS_POSTERS = 4;

// Normalize legacy single poster or multi-poster array (max 4, sorted by order)
export const normalizeAchieversPosters = (rawPosters, legacyPoster) => {
  if (Array.isArray(rawPosters)) {
    return [...rawPosters]
      .filter((p) => p && (p.image || p.imageId))
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .slice(0, MAX_ACHIEVERS_POSTERS)
      .map((p, idx) => ({
        id: p.id || `poster-${idx + 1}`,
        imageId: p.imageId || '',
        image: p.image || '',
        fileName: p.fileName || '',
        title: p.title || '',
        description: p.description || '',
        academicYear: p.academicYear || '',
        uploadDate: p.uploadDate || '',
        order: idx + 1,
      }));
  }

  // Preserve previously uploaded single poster by migrating it into an array
  if (legacyPoster && typeof legacyPoster === 'object') {
    if (legacyPoster.image || legacyPoster.imageId) {
      return [
        {
          id: legacyPoster.id || 'poster-legacy-1',
          imageId: legacyPoster.imageId || '',
          image: legacyPoster.image || '',
          fileName: legacyPoster.fileName || '',
          title: legacyPoster.title || '',
          description: legacyPoster.description || '',
          academicYear: legacyPoster.academicYear || '',
          uploadDate: legacyPoster.uploadDate || '',
          order: 1,
        },
      ];
    }
    return [];
  }

  return (DEFAULT_SCHOOL_DATA.achieversPosters || []).map((p, idx) => ({
    ...p,
    order: idx + 1,
  }));
};

// Normalize loaded/imported school data for backward compatibility
export const normalizeSchoolData = (parsed) => {
  if (!parsed || typeof parsed !== 'object') {
    return DEFAULT_SCHOOL_DATA;
  }
  // Legacy plaintext login credentials are not used or exported.
  const { adminAuth: _legacyCredentials, ...normalized } = parsed;
  if (normalized?.settings?.tagline && normalized.settings.tagline.includes('Sramayeva')) {
    normalized.settings = {
      ...normalized.settings,
      tagline: DEFAULT_SCHOOL_DATA.settings.tagline,
    };
  }
  const rawAchievers = Array.isArray(normalized.achievers)
    ? normalized.achievers
    : DEFAULT_SCHOOL_DATA.achievers || [];
  const sortedAchievers = [...rawAchievers].sort((a, b) => (a.order || 0) - (b.order || 0));
  const achieversPosters = normalizeAchieversPosters(
    normalized.achieversPosters,
    normalized.achieversPoster
  );

  return {
    ...DEFAULT_SCHOOL_DATA,
    ...normalized,
    achievers: sortedAchievers,
    achieversPosters,
    settings: { ...DEFAULT_SCHOOL_DATA.settings, ...(normalized.settings || {}) },
    homepage: { ...DEFAULT_SCHOOL_DATA.homepage, ...(normalized.homepage || {}) },
    leadership: { ...DEFAULT_SCHOOL_DATA.leadership, ...(normalized.leadership || {}) },
    about: { ...DEFAULT_SCHOOL_DATA.about, ...(normalized.about || {}) },
    academics: { ...DEFAULT_SCHOOL_DATA.academics, ...(normalized.academics || {}) },
    admissions: { ...DEFAULT_SCHOOL_DATA.admissions, ...(normalized.admissions || {}) },
  };
};

// Initialize IndexedDB for storing image blobs and large files
export const getDatabase = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(IMAGE_STORE)) {
        db.createObjectStore(IMAGE_STORE, { keyPath: 'id' });
      }
    },
  });
};

// Store image in IndexedDB
export const saveImageToDB = async (id, dataUrl, meta = {}) => {
  try {
    const db = await getDatabase();
    await db.put(IMAGE_STORE, {
      id,
      dataUrl,
      updatedAt: new Date().toISOString(),
      ...meta,
    });
    return id;
  } catch (error) {
    console.error('Failed to save image to IndexedDB:', error);
    throw error;
  }
};

// Retrieve image from IndexedDB
export const getImageFromDB = async (id) => {
  try {
    const db = await getDatabase();
    const record = await db.get(IMAGE_STORE, id);
    return record ? record.dataUrl : null;
  } catch (error) {
    console.error('Failed to get image from IndexedDB:', error);
    return null;
  }
};

// Retrieve all images from IndexedDB
export const getAllImagesFromDB = async () => {
  try {
    const db = await getDatabase();
    return await db.getAll(IMAGE_STORE);
  } catch (error) {
    console.error('Failed to fetch images from IndexedDB:', error);
    return [];
  }
};

// Delete image from IndexedDB
export const deleteImageFromDB = async (id) => {
  try {
    const db = await getDatabase();
    await db.delete(IMAGE_STORE, id);
    return true;
  } catch (error) {
    console.error('Failed to delete image from IndexedDB:', error);
    return false;
  }
};

// Load School Data from LocalStorage with fallback
export const loadSchoolData = () => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_SCHOOL_DATA));
      return DEFAULT_SCHOOL_DATA;
    }
    const parsed = JSON.parse(saved);
    if (parsed && Object.prototype.hasOwnProperty.call(parsed, 'adminAuth')) {
      // Remove only the obsolete credential field; preserve all website edits.
      const { adminAuth: _legacyCredentials, ...remaining } = parsed;
      try { localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(remaining)); } catch { /* preserve available data */ }
      return normalizeSchoolData(remaining);
    }
    return normalizeSchoolData(parsed);
  } catch (err) {
    console.warn('Error reading from localStorage, using defaults:', err);
    return DEFAULT_SCHOOL_DATA;
  }
};

// Save School Data to LocalStorage
export const saveSchoolData = (data) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    return { success: true };
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
    return {
      success: false,
      error: 'Storage limit exceeded or localStorage unavailable. Images should be saved in IndexedDB.',
    };
  }
};

// Reset all school data back to factory defaults
export const resetSchoolData = async () => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_SCHOOL_DATA));
    const db = await getDatabase();
    await db.clear(IMAGE_STORE);
    return { success: true };
  } catch (err) {
    console.error('Error resetting school data:', err);
    return { success: false, error: err.message };
  }
};

// Export full backup (data + IndexedDB images)
export const exportFullBackup = async () => {
  try {
    const schoolData = loadSchoolData();
    const images = await getAllImagesFromDB();
    const backupObject = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      schoolData,
      images,
    };
    const jsonStr = JSON.stringify(backupObject, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gowtham_school_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    return { success: true };
  } catch (err) {
    console.error('Export failed:', err);
    return { success: false, error: err.message };
  }
};

// Import backup data (data + IndexedDB images)
export const importFullBackup = async (jsonString) => {
  try {
    const backup = JSON.parse(jsonString);
    if (!backup.schoolData) {
      throw new Error('Invalid backup file: missing schoolData');
    }
    const normalized = normalizeSchoolData(backup.schoolData);
    saveSchoolData(normalized);
    if (backup.images && Array.isArray(backup.images)) {
      const db = await getDatabase();
      const tx = db.transaction(IMAGE_STORE, 'readwrite');
      for (const img of backup.images) {
        await tx.store.put(img);
      }
      await tx.done;
    }
    return { success: true, schoolData: normalized };
  } catch (err) {
    console.error('Import failed:', err);
    return { success: false, error: err.message };
  }
};

// Convert File to base64 Data URL
export const fileToDataUrl = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};
