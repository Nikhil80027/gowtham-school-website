import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  X,
  Eye,
  Tag,
  Layers
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const GalleryMgmt = () => {
  const { data, addGalleryItem, updateGalleryItem, deleteGalleryItem, uploadImageFile, showToast } = useSchool();
  const albums = data.gallery || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    title: '',
    category: 'Campus',
    description: '',
    coverImage: '',
    images: [],
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: '',
      category: 'Campus',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      images: [],
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (album) => {
    setEditingId(album.id);
    setForm({
      ...album,
      images: album.images || [],
    });
    setModalOpen(true);
  };

  const handleAddAlbumPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if ((form.images?.length || 0) >= 10) {
      showToast('Maximum 10 photographs per gallery album reached.', 'error');
      return;
    }

    try {
      const dataUrl = await uploadImageFile(file, 'album_photo');
      setForm((prev) => ({
        ...prev,
        images: [...(prev.images || []), dataUrl],
      }));
      showToast('Photo added to album.');
    } catch {
      showToast('Upload error.', 'error');
    }
  };

  const handleRemoveAlbumPhoto = (index) => {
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
      ? await updateGalleryItem(editingId, form)
      : await addGalleryItem(form);
      if (saved) setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const categories = ['Campus', 'Cultural', 'Sports', 'Academics', 'Pre-Primary', 'Trips', 'Science Fair'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gallery Album Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Create photo albums, upload up to 10 images per album, categorize, and organize school memories.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Photo Album</span>
        </button>
      </div>

      {/* Album Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => {
          const photoCount = (album.images?.length || 1);
          return (
            <div
              key={album.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <img src={album.coverImage || album.images?.[0]} alt={album.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md text-[10px] font-bold text-slate-800 px-2.5 py-1 rounded-full shadow">
                  {album.category}
                </div>
                <div className="absolute bottom-2 right-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {photoCount} Photos
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-1">
                    {album.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                    {album.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-400">
                    Category: {album.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEdit(album)}
                      className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
                      title="Edit Album"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(album.id);
                        setDeleteConfirmOpen(true);
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete Album"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Album Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Photo Album' : 'Create New Photo Album'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Album Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g. Annual Day & Theatrical Celebrations"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Album Category</label>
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
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Album Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Brief context for the photographs..."
              className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
            />
          </div>

          {/* Cover Photo */}
          <ImageUploader
            label="Cover Photograph"
            tag="album_cover"
            value={form.coverImage}
            onChange={(url) => setForm((prev) => ({ ...prev, coverImage: url }))}
            aspectRatio="aspect-[16/10]"
          />

          {/* Up to 10 Extra Album Photos */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700">
                Album Photos ({form.images?.length || 0} of 10 Uploaded)
              </label>
              {(form.images?.length || 0) < 10 && (
                <label className="cursor-pointer text-xs font-bold text-sky-600 hover:underline flex items-center gap-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAddAlbumPhoto}
                    className="hidden"
                  />
                  <Plus className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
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
                      onClick={() => handleRemoveAlbumPhoto(i)}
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
              className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              {saving ? 'Saving…' : editingId ? 'Save Album' : 'Create Album'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (deleteId) deleteGalleryItem(deleteId);
        }}
        title="Delete Photo Album?"
        message="Are you sure you want to delete this photo album and all its associated pictures?"
      />
    </div>
  );
};
