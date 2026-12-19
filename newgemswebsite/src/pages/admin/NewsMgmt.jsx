import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Trash2,
  Edit2,
  Eye,
  CheckCircle,
  XCircle,
  Tag,
  UploadCloud,
  X,
  Sparkles
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const NewsMgmt = () => {
  const { data, addNewsEvent, updateNewsEvent, deleteNewsEvent, uploadImageFile, showToast } = useSchool();
  const newsList = data.newsAndEvents || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    title: '',
    date: new Date().toISOString().slice(0, 10),
    category: 'Celebrations',
    status: 'published',
    shortDescription: '',
    description: '',
    featuredImage: '',
    images: [],
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: '',
      date: new Date().toISOString().slice(0, 10),
      category: 'Celebrations',
      status: 'published',
      shortDescription: '',
      description: '',
      featuredImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      images: [],
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setForm({
      ...item,
      images: item.images || [],
    });
    setModalOpen(true);
  };

  const handleAddExtraImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if ((form.images?.length || 0) >= 10) {
      showToast('Maximum 10 photos limit reached for this event entry.', 'error');
      return;
    }

    try {
      const dataUrl = await uploadImageFile(file, 'event_photo');
      setForm((prev) => ({
        ...prev,
        images: [...(prev.images || []), dataUrl],
      }));
      showToast('Photo added to event gallery.');
    } catch {
      showToast('Upload failed.', 'error');
    }
  };

  const handleRemoveExtraImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    if (!form.title.trim()) return;

    setSaving(true);
    try {
      const saved = editingId
      ? await updateNewsEvent(editingId, form)
      : await addNewsEvent(form);
      if (saved) setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = (item) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    updateNewsEvent(item.id, { status: nextStatus });
  };

  const categories = ['Celebrations', 'Academics', 'Sports', 'Admissions', 'Notice', 'Workshops'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">News & Events Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Publish school circulars, event announcements, and annual celebration photo galleries.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Events Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsList.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <img src={item.featuredImage} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md text-[10px] font-bold text-sky-800 px-2.5 py-1 rounded-full shadow">
                {item.category}
              </div>

              {/* Status pill */}
              <button
                onClick={() => toggleStatus(item)}
                className={`absolute top-2 right-2 px-2.5 py-1 rounded-full text-[10px] font-bold shadow flex items-center gap-1 transition ${
                  item.status === 'published'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-amber-400 text-slate-950'
                }`}
                title="Click to toggle published / draft status"
              >
                {item.status === 'published' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                <span className="capitalize">{item.status}</span>
              </button>

              <div className="absolute bottom-2 right-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {(item.images?.length || 0)} Extra Photos
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[11px] font-bold text-slate-400 block">{item.date}</span>
                <h4 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-2 mt-0.5">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                  {item.shortDescription || item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-400">
                  {item.status === 'published' ? 'Visible on public site' : 'Saved as Draft'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
                    title="Edit News / Event"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setDeleteId(item.id);
                      setDeleteConfirmOpen(true);
                    }}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title="Delete News / Event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Event Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Event Entry' : 'Create Event Entry'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Event Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. 28th Grand Annual Day 'Tarang 2026'"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Event Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Event Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-semibold"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Publish Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-semibold"
              >
                <option value="published">Published (Visible)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Short Summary (Preview Text)</label>
            <input
              type="text"
              value={form.shortDescription}
              onChange={(e) => setForm((prev) => ({ ...prev, shortDescription: e.target.value }))}
              placeholder="1-2 sentences for card previews"
              className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Detailed Story / Circular</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Complete event recap, chief guest details, and speeches..."
              className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 leading-relaxed"
            />
          </div>

          {/* Featured Image */}
          <ImageUploader
            label="Featured Cover Photograph"
            tag="event_cover"
            value={form.featuredImage}
            onChange={(url) => setForm((prev) => ({ ...prev, featuredImage: url }))}
            aspectRatio="aspect-[16/10]"
          />

          {/* Up to 10 Additional Photos Uploader */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700">
                Event Photo Gallery ({form.images?.length || 0} of 10 Photos Uploaded)
              </label>
              {(form.images?.length || 0) < 10 && (
                <label className="cursor-pointer text-xs font-bold text-sky-600 hover:underline flex items-center gap-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAddExtraImage}
                    className="hidden"
                  />
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Photo</span>
                </label>
              )}
            </div>

            {form.images?.length > 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {form.images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 group">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveExtraImage(i)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-slate-900/80 text-white hover:bg-rose-600 transition"
                      title="Remove"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              {saving ? 'Saving…' : editingId ? 'Save Event' : 'Publish Event'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (deleteId) deleteNewsEvent(deleteId);
        }}
        title="Delete News & Event Entry?"
        message="Are you sure you want to permanently delete this news/event entry and its gallery photos?"
      />
    </div>
  );
};
