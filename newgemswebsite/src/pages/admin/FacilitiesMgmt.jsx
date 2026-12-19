import React, { useState } from 'react';
import {
  Building,
  Plus,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  Sparkles
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const FacilitiesMgmt = () => {
  const { data, addFacility, updateFacility, deleteFacility, reorderFacilities } = useSchool();
  const facilities = data.facilities || [];

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    image: '',
    icon: 'Building',
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      title: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
      icon: 'Building',
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (fac) => {
    setEditingId(fac.id);
    setForm({ ...fac });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    if (!form.title.trim()) return;

    setSaving(true);
    try {
      const saved = editingId
      ? await updateFacility(editingId, form)
      : await addFacility(form);
      if (saved) setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleMove = (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= facilities.length) return;
    const reordered = [...facilities];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIdx, 0, moved);
    reorderFacilities(reordered);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Facilities Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Add, update, reorder, or remove campus laboratories, sports arenas, and amenities.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Facility</span>
        </button>
      </div>

      {/* Facilities List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((fac, idx) => (
          <div
            key={fac.id || idx}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <img src={fac.image} alt={fac.title} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => handleMove(idx, -1)}
                  className="p-1 text-slate-300 hover:text-white disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === facilities.length - 1}
                  onClick={() => handleMove(idx, 1)}
                  className="p-1 text-slate-300 hover:text-white disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-extrabold text-slate-900 text-base">{fac.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-3">
                  {fac.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">Position #{idx + 1}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(fac)}
                    className="p-2 text-sky-600 hover:bg-sky-50 rounded-xl transition"
                    title="Edit Facility"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setDeleteId(fac.id);
                      setDeleteConfirmOpen(true);
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition"
                    title="Delete Facility"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Campus Facility' : 'Add New Campus Facility'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Facility Name / Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. Smart Digital Classrooms"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe amenities and specifications..."
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
            />
          </div>

          <ImageUploader
            label="Facility Photograph"
            tag="fac_img"
            value={form.image}
            onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
            aspectRatio="aspect-[16/10]"
          />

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
              className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              {saving ? 'Saving…' : editingId ? 'Save Facility' : 'Create Facility'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (deleteId) deleteFacility(deleteId);
        }}
        title="Delete Facility?"
        message="Are you sure you want to remove this facility from the public facilities page?"
      />
    </div>
  );
};
