import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import {
  loadSchoolData,
  saveSchoolData,
  resetSchoolData,
  saveImageToDB,
  getImageFromDB,
  deleteImageFromDB,
  fileToDataUrl,
  exportFullBackup,
  importFullBackup,
  MAX_ACHIEVERS_POSTERS,
} from '../services/storage';

const SchoolContext = createContext(null);

const ALLOWED_POSTER_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ALLOWED_POSTER_EXTS = ['jpg', 'jpeg', 'png', 'webp'];

export const isValidPosterFile = (file) => {
  if (!file || !file.name) return false;
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const typeOk = file.type ? ALLOWED_POSTER_TYPES.includes(file.type.toLowerCase()) : false;
  const extOk = ALLOWED_POSTER_EXTS.includes(ext);
  return typeOk && extOk;
};

export const SchoolProvider = ({ children }) => {
  const [data, setData] = useState(() => loadSchoolData());
  const [posterImageUrls, setPosterImageUrls] = useState({});
  const fetchedPosterIdsRef = useRef(new Set());
  const toastTimerRef = useRef(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('GEMS_ADMIN_AUTH') === 'true';
  });

  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ show: true, message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 4000);
  };

  // Load any poster images stored in IndexedDB by imageId
  useEffect(() => {
    let cancelled = false;
    const posters = data.achieversPosters || [];
    const idsToFetch = posters
      .map((p) => p.imageId)
      .filter((id) => id && !fetchedPosterIdsRef.current.has(id));

    if (idsToFetch.length === 0) {
      return;
    }

    idsToFetch.forEach((id) => fetchedPosterIdsRef.current.add(id));

    (async () => {
      const entries = await Promise.all(
        idsToFetch.map(async (id) => {
          const url = await getImageFromDB(id);
          return [id, url];
        })
      );
      if (cancelled) return;
      setPosterImageUrls((prev) => {
        const next = { ...prev };
        for (const [id, url] of entries) {
          if (url) next[id] = url;
        }
        return next;
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [data.achieversPosters]);

  // Resolved list of posters (sorted by order) with image URLs populated
  const achieversPosters = useMemo(() => {
    const raw = Array.isArray(data.achieversPosters) ? data.achieversPosters : [];
    return [...raw]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .slice(0, MAX_ACHIEVERS_POSTERS)
      .map((poster, idx) => ({
        ...poster,
        order: idx + 1,
        image: poster.imageId ? (posterImageUrls[poster.imageId] || poster.image || '') : (poster.image || ''),
      }));
  }, [data.achieversPosters, posterImageUrls]);

  // Helper to persist updated data
  const updateDataAndSave = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const res = saveSchoolData(next);
      if (!res.success) {
        console.error(res.error);
        showToast('Could not save changes. Please remove unused large files and try again.', 'error');
        return prev;
      }
      return next;
    });
  };

  // Admin Auth
  const adminLogin = (username, password) => {
    const auth = data.adminAuth || { username: 'admin', password: 'admin' };
    if (username.trim() === auth.username && password === auth.password) {
      sessionStorage.setItem('GEMS_ADMIN_AUTH', 'true');
      setIsAdminAuthenticated(true);
      showToast('Welcome to the Admin Portal!', 'success');
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password.' };
  };

  const adminLogout = () => {
    sessionStorage.removeItem('GEMS_ADMIN_AUTH');
    setIsAdminAuthenticated(false);
    showToast('Logged out successfully.', 'info');
  };

  const updateAdminCredentials = (username, newPassword) => {
    updateDataAndSave((prev) => ({
      ...prev,
      adminAuth: {
        username: username || prev.adminAuth.username,
        password: newPassword,
      },
    }));
    showToast('Admin credentials updated.', 'success');
  };

  // Settings
  const updateSettings = (settingsData) => {
    updateDataAndSave((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settingsData },
    }));
    showToast('School settings saved successfully.');
  };

  // Homepage
  const updateHomepage = (homepageData) => {
    updateDataAndSave((prev) => ({
      ...prev,
      homepage: { ...prev.homepage, ...homepageData },
    }));
    showToast('Homepage content updated successfully.');
  };

  // Leadership Messages
  const updateLeadership = (leadershipData) => {
    updateDataAndSave((prev) => ({
      ...prev,
      leadership: { ...prev.leadership, ...leadershipData },
    }));
    showToast('Leadership messages updated successfully.');
  };

  // About School
  const updateAbout = (aboutData) => {
    updateDataAndSave((prev) => ({
      ...prev,
      about: { ...prev.about, ...aboutData },
    }));
    showToast('About school details updated.');
  };

  // Academics
  const updateAcademics = (academicsData) => {
    updateDataAndSave((prev) => ({
      ...prev,
      academics: { ...prev.academics, ...academicsData },
    }));
    showToast('Academic information updated.');
  };

  // Facilities CRUD
  const addFacility = (facility) => {
    const newFacility = { ...facility, id: `fac-${Date.now()}` };
    updateDataAndSave((prev) => ({
      ...prev,
      facilities: [...(prev.facilities || []), newFacility],
    }));
    showToast('New facility added.');
  };

  const updateFacility = (id, updated) => {
    updateDataAndSave((prev) => ({
      ...prev,
      facilities: prev.facilities.map((f) => (f.id === id ? { ...f, ...updated } : f)),
    }));
    showToast('Facility updated.');
  };

  const deleteFacility = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      facilities: prev.facilities.filter((f) => f.id !== id),
    }));
    showToast('Facility deleted.', 'info');
  };

  const reorderFacilities = (newFacilities) => {
    updateDataAndSave((prev) => ({
      ...prev,
      facilities: newFacilities,
    }));
    showToast('Facilities order updated.');
  };

  // Achievers CRUD
  const addAchiever = (achiever) => {
    const currentAchievers = data.achievers || [];
    const maxOrder = currentAchievers.reduce((max, a) => Math.max(max, a.order || 0), 0);
    const newAchiever = {
      ...achiever,
      id: `ach-${Date.now()}`,
      order: maxOrder + 1,
    };
    updateDataAndSave((prev) => ({
      ...prev,
      achievers: [...(prev.achievers || []), newAchiever],
    }));
    showToast('Achiever record added.');
  };

  const updateAchiever = (id, updated) => {
    updateDataAndSave((prev) => ({
      ...prev,
      achievers: prev.achievers.map((a) => (a.id === id ? { ...a, ...updated } : a)),
    }));
    showToast('Achiever record updated.');
  };

  const deleteAchiever = (id) => {
    updateDataAndSave((prev) => {
      const remaining = (prev.achievers || []).filter((a) => a.id !== id);
      const reindexed = remaining.map((a, idx) => ({
        ...a,
        order: idx + 1,
      }));
      return {
        ...prev,
        achievers: reindexed,
      };
    });
    showToast('Achiever deleted.', 'info');
  };

  const reorderAchievers = (newAchieversList) => {
    const updated = newAchieversList.map((a, idx) => ({
      ...a,
      order: idx + 1,
    }));
    updateDataAndSave((prev) => ({
      ...prev,
      achievers: updated,
    }));
    showToast('Achievers display order saved permanently!', 'success');
  };

  const toggleAchieverHome = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      achievers: prev.achievers.map((a) => (a.id === id ? { ...a, showOnHome: !a.showOnHome } : a)),
    }));
    showToast('Homepage display toggled.');
  };

  // Achievers Posters CRUD (Max 4, stored in IndexedDB with metadata in localStorage)
  const addAchieversPosters = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return { added: 0, error: null };

    const current = Array.isArray(data.achieversPosters) ? data.achieversPosters : [];
    const remaining = MAX_ACHIEVERS_POSTERS - current.length;

    if (remaining <= 0) {
      const msg = `Maximum limit reached. You can upload up to ${MAX_ACHIEVERS_POSTERS} posters.`;
      showToast(msg, 'error');
      return { added: 0, error: msg };
    }

    const validFiles = [];
    const invalidNames = [];
    for (const file of files) {
      if (isValidPosterFile(file)) {
        validFiles.push(file);
      } else {
        invalidNames.push(file.name);
      }
    }

    if (invalidNames.length > 0 && validFiles.length === 0) {
      const msg = 'Unsupported file format. Please upload JPG, JPEG, PNG, or WEBP images only.';
      showToast(msg, 'error');
      return { added: 0, error: msg };
    }

    const filesToUpload = validFiles.slice(0, remaining);
    const skippedCount = validFiles.length - filesToUpload.length;

    const newEntries = [];
    const newUrlMap = {};
    const uploadDateLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });

    try {
      for (let i = 0; i < filesToUpload.length; i += 1) {
        const file = filesToUpload[i];
        const dataUrl = await fileToDataUrl(file);
        const uid = `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 7)}`;
        const id = `poster-${uid}`;
        const imageId = `achievers_poster_${uid}`;
        await saveImageToDB(imageId, dataUrl, {
          name: file.name,
          type: file.type,
          kind: 'achievers_poster',
        });
        newUrlMap[imageId] = dataUrl;
        fetchedPosterIdsRef.current.add(imageId);
        newEntries.push({
          id,
          imageId,
          image: '',
          fileName: file.name,
          title: '',
          description: '',
          academicYear: '',
          uploadDate: uploadDateLabel,
          order: current.length + i + 1,
        });
      }

      setPosterImageUrls((prev) => ({ ...prev, ...newUrlMap }));

      let finalCount = current.length;
      updateDataAndSave((prev) => {
        const existing = Array.isArray(prev.achieversPosters) ? prev.achieversPosters : [];
        const allowed = Math.max(0, MAX_ACHIEVERS_POSTERS - existing.length);
        const combined = [...existing, ...newEntries.slice(0, allowed)]
          .slice(0, MAX_ACHIEVERS_POSTERS)
          .map((p, idx) => ({ ...p, order: idx + 1 }));
        finalCount = combined.length;
        return {
          ...prev,
          achieversPosters: combined,
        };
      });

      if (invalidNames.length > 0 || skippedCount > 0) {
        const notes = [];
        if (invalidNames.length > 0) {
          notes.push(`${invalidNames.length} unsupported file(s) skipped (JPG, JPEG, PNG, WEBP only)`);
        }
        if (skippedCount > 0) {
          notes.push(`${skippedCount} file(s) skipped (maximum ${MAX_ACHIEVERS_POSTERS} posters allowed)`);
        }
        showToast(
          `${newEntries.length} poster(s) uploaded (${finalCount}/${MAX_ACHIEVERS_POSTERS}). ${notes.join('; ')}.`,
          'info'
        );
      } else {
        showToast(
          `${newEntries.length} poster${newEntries.length === 1 ? '' : 's'} uploaded (${finalCount}/${MAX_ACHIEVERS_POSTERS}).`,
          'success'
        );
      }

      return { added: newEntries.length, error: null };
    } catch (err) {
      console.error('Poster upload failed:', err);
      showToast('Failed to upload poster image. Please try again.', 'error');
      return { added: 0, error: err.message };
    }
  };

  const replaceAchieversPosterImage = async (id, file) => {
    if (!isValidPosterFile(file)) {
      const msg = 'Unsupported file format. Please upload a JPG, JPEG, PNG, or WEBP image.';
      showToast(msg, 'error');
      return { success: false, error: msg };
    }

    const existingPoster = (data.achieversPosters || []).find((p) => p.id === id);
    if (!existingPoster) return { success: false, error: 'Poster not found.' };

    const oldImageId = existingPoster.imageId;

    try {
      const dataUrl = await fileToDataUrl(file);
      const uid = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const newImageId = `achievers_poster_${uid}`;
      const uploadDateLabel = new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });

      await saveImageToDB(newImageId, dataUrl, {
        name: file.name,
        type: file.type,
        kind: 'achievers_poster',
      });

      fetchedPosterIdsRef.current.add(newImageId);
      if (oldImageId) fetchedPosterIdsRef.current.delete(oldImageId);
      setPosterImageUrls((prev) => {
        const next = { ...prev, [newImageId]: dataUrl };
        if (oldImageId) delete next[oldImageId];
        return next;
      });

      updateDataAndSave((prev) => ({
        ...prev,
        achieversPosters: (prev.achieversPosters || []).map((p) =>
          p.id === id
            ? {
                ...p,
                imageId: newImageId,
                image: '',
                fileName: file.name,
                uploadDate: uploadDateLabel,
              }
            : p
        ),
      }));

      if (oldImageId) {
        await deleteImageFromDB(oldImageId);
      }

      showToast('Poster image replaced successfully.', 'success');
      return { success: true };
    } catch (err) {
      console.error('Failed to replace poster:', err);
      showToast('Failed to replace poster image. Please try again.', 'error');
      return { success: false, error: err.message };
    }
  };

  const updateAchieversPosterDetails = (id, details) => {
    updateDataAndSave((prev) => ({
      ...prev,
      achieversPosters: (prev.achieversPosters || []).map((p) =>
        p.id === id
          ? {
              ...p,
              title: details.title !== undefined ? details.title : p.title,
              description: details.description !== undefined ? details.description : p.description,
              academicYear: details.academicYear !== undefined ? details.academicYear : p.academicYear,
            }
          : p
      ),
    }));
    showToast('Poster details saved successfully.', 'success');
  };

  const deleteAchieversPoster = async (id) => {
    const existingPoster = (data.achieversPosters || []).find((p) => p.id === id);
    const oldImageId = existingPoster?.imageId;

    updateDataAndSave((prev) => {
      const remaining = (prev.achieversPosters || []).filter((p) => p.id !== id);
      const reindexed = remaining.map((p, idx) => ({ ...p, order: idx + 1 }));
      return {
        ...prev,
        achieversPosters: reindexed,
        achieversPoster: reindexed.length === 0 ? { title: '', description: '', image: '', academicYear: '' } : prev.achieversPoster,
      };
    });

    if (oldImageId) {
      fetchedPosterIdsRef.current.delete(oldImageId);
      setPosterImageUrls((prev) => {
        const next = { ...prev };
        delete next[oldImageId];
        return next;
      });
      await deleteImageFromDB(oldImageId);
    }

    showToast('Poster deleted successfully.', 'info');
  };

  const reorderAchieversPosters = (newOrderedList) => {
    const reindexed = newOrderedList
      .slice(0, MAX_ACHIEVERS_POSTERS)
      .map((p, idx) => ({
        id: p.id,
        imageId: p.imageId || '',
        image: p.imageId ? '' : (p.image || ''),
        fileName: p.fileName || '',
        title: p.title || '',
        description: p.description || '',
        academicYear: p.academicYear || '',
        uploadDate: p.uploadDate || '',
        order: idx + 1,
      }));
    updateDataAndSave((prev) => ({
      ...prev,
      achieversPosters: reindexed,
    }));
    showToast('Poster display order saved.', 'success');
  };

  // News and Events CRUD
  const addNewsEvent = (item) => {
    const newItem = {
      ...item,
      id: `event-${Date.now()}`,
      status: item.status || 'published',
      images: item.images || [],
    };
    updateDataAndSave((prev) => ({
      ...prev,
      newsAndEvents: [newItem, ...(prev.newsAndEvents || [])],
    }));
    showToast('News & Event created successfully.');
  };

  const updateNewsEvent = (id, updated) => {
    updateDataAndSave((prev) => ({
      ...prev,
      newsAndEvents: prev.newsAndEvents.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }));
    showToast('News & Event updated.');
  };

  const deleteNewsEvent = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      newsAndEvents: prev.newsAndEvents.filter((e) => e.id !== id),
    }));
    showToast('Event deleted.', 'info');
  };

  // Gallery CRUD
  const addGalleryItem = (item) => {
    const newItem = {
      ...item,
      id: `gal-${Date.now()}`,
      images: item.images || [],
    };
    updateDataAndSave((prev) => ({
      ...prev,
      gallery: [newItem, ...(prev.gallery || [])],
    }));
    showToast('Gallery album created.');
  };

  const updateGalleryItem = (id, updated) => {
    updateDataAndSave((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === id ? { ...g, ...updated } : g)),
    }));
    showToast('Gallery album updated.');
  };

  const deleteGalleryItem = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
    showToast('Gallery album deleted.', 'info');
  };

  // Admissions Enquiry
  const submitAdmissionEnquiry = (enquiryForm) => {
    const newEnquiry = {
      ...enquiryForm,
      id: `enq-${Date.now()}`,
      submissionDate: new Date().toISOString().slice(0, 10),
      status: 'New',
    };
    updateDataAndSave((prev) => ({
      ...prev,
      admissionEnquiries: [newEnquiry, ...(prev.admissionEnquiries || [])],
    }));
    showToast('Enquiry recorded on this device. Please contact the school office to confirm.');
    return newEnquiry;
  };

  const updateAdmissionStatus = (id, status) => {
    updateDataAndSave((prev) => ({
      ...prev,
      admissionEnquiries: prev.admissionEnquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    showToast(`Enquiry status updated to ${status}.`);
  };

  const deleteAdmissionEnquiry = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      admissionEnquiries: prev.admissionEnquiries.filter((e) => e.id !== id),
    }));
    showToast('Enquiry removed.', 'info');
  };

  // Contact Messages
  const submitContactMessage = (msgForm) => {
    const newMessage = {
      ...msgForm,
      id: `msg-${Date.now()}`,
      submissionDate: new Date().toISOString().slice(0, 10),
      status: 'New',
    };
    updateDataAndSave((prev) => ({
      ...prev,
      contactMessages: [newMessage, ...(prev.contactMessages || [])],
    }));
    showToast('Message saved on this device. Please call or email the school office for direct assistance.');
    return newMessage;
  };

  const updateContactStatus = (id, status) => {
    updateDataAndSave((prev) => ({
      ...prev,
      contactMessages: prev.contactMessages.map((m) => (m.id === id ? { ...m, status } : m)),
    }));
    showToast(`Message status updated to ${status}.`);
  };

  const deleteContactMessage = (id) => {
    updateDataAndSave((prev) => ({
      ...prev,
      contactMessages: prev.contactMessages.filter((m) => m.id !== id),
    }));
    showToast('Message removed.', 'info');
  };

  // Upload image helper with IndexedDB caching
  const uploadImageFile = async (file, tag = 'img') => {
    try {
      const dataUrl = await fileToDataUrl(file);
      const imgId = `${tag}_${Date.now()}`;
      await saveImageToDB(imgId, dataUrl, { name: file.name, type: file.type });
      return dataUrl;
    } catch (err) {
      console.error('Image upload failed:', err);
      showToast('Image processing failed.', 'error');
      throw err;
    }
  };

  // Backup & Restore
  const handleExportBackup = async () => {
    const res = await exportFullBackup();
    if (res.success) {
      showToast('Backup downloaded successfully.');
    } else {
      showToast('Backup export failed: ' + res.error, 'error');
    }
  };

  const handleImportBackup = async (jsonString) => {
    const res = await importFullBackup(jsonString);
    if (res.success) {
      fetchedPosterIdsRef.current.clear();
      setPosterImageUrls({});
      setData(res.schoolData);
      showToast('Backup restored successfully!', 'success');
    } else {
      showToast('Restore failed: ' + res.error, 'error');
    }
  };

  const handleResetData = async () => {
    const res = await resetSchoolData();
    if (res.success) {
      fetchedPosterIdsRef.current.clear();
      setPosterImageUrls({});
      setData(loadSchoolData());
      showToast('Website reset to default data.', 'info');
    } else {
      showToast('Reset failed.', 'error');
    }
  };

  return (
    <SchoolContext.Provider
      value={{
        data,
        toast,
        showToast,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        updateAdminCredentials,
        updateSettings,
        updateHomepage,
        updateLeadership,
        updateAbout,
        updateAcademics,
        addFacility,
        updateFacility,
        deleteFacility,
        reorderFacilities,
        addAchiever,
        updateAchiever,
        deleteAchiever,
        reorderAchievers,
        toggleAchieverHome,
        achieversPosters,
        addAchieversPosters,
        replaceAchieversPosterImage,
        updateAchieversPosterDetails,
        deleteAchieversPoster,
        reorderAchieversPosters,
        addNewsEvent,
        updateNewsEvent,
        deleteNewsEvent,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        submitAdmissionEnquiry,
        updateAdmissionStatus,
        deleteAdmissionEnquiry,
        submitContactMessage,
        updateContactStatus,
        deleteContactMessage,
        uploadImageFile,
        handleExportBackup,
        handleImportBackup,
        handleResetData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
