import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Star,
  Search,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Save,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const AchieversMgmt = () => {
  const { data, addAchiever, updateAchiever, deleteAchiever, reorderAchievers, toggleAchieverHome } = useSchool();
  const achievers = data.achievers || [];

  // Local state for reordering
  const [items, setItems] = useState([]);
  const [hasChanges, setHasChanges] = useState(false);
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState('');

  const [form, setForm] = useState({
    name: '',
    grade: 'Class 10 (SSC 2025)',
    exam: 'AP SSC Public Examinations 2025',
    marks: '590 / 600',
    percentage: '98.3%',
    achievement: 'Mandal Topper & 100/100 Math',
    photo: '',
    year: '2024-25',
    showOnHome: true,
  });

  // Synchronize local items when achievers change from context (unless user has unsaved reorder changes)
  useEffect(() => {
    if (!hasChanges) {
      const sorted = [...achievers].sort((a, b) => (a.order || 0) - (b.order || 0));
      setItems(sorted);
    }
  }, [achievers, hasChanges]);

  // Reorder Actions: Move Up
  const handleMoveUp = (id) => {
    const currentIndex = items.findIndex((item) => item.id === id);
    if (currentIndex <= 0) return;

    const updated = [...items];
    const temp = updated[currentIndex - 1];
    updated[currentIndex - 1] = updated[currentIndex];
    updated[currentIndex] = temp;

    const reindexed = updated.map((item, idx) => ({ ...item, order: idx + 1 }));
    setItems(reindexed);
    setHasChanges(true);
  };

  // Reorder Actions: Move Down
  const handleMoveDown = (id) => {
    const currentIndex = items.findIndex((item) => item.id === id);
    if (currentIndex < 0 || currentIndex >= items.length - 1) return;

    const updated = [...items];
    const temp = updated[currentIndex + 1];
    updated[currentIndex + 1] = updated[currentIndex];
    updated[currentIndex] = temp;

    const reindexed = updated.map((item, idx) => ({ ...item, order: idx + 1 }));
    setItems(reindexed);
    setHasChanges(true);
  };

  // Drag and Drop handlers
  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, id) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverId !== id) {
      setDragOverId(id);
    }
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIdx = items.findIndex((i) => i.id === draggedId);
    const toIdx = items.findIndex((i) => i.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;

    const updated = [...items];
    const [removed] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, removed);

    const reindexed = updated.map((item, idx) => ({ ...item, order: idx + 1 }));
    setItems(reindexed);
    setHasChanges(true);
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  // Save Order handler
  const handleSaveOrder = async () => {
    if (await reorderAchievers(items)) setHasChanges(false);
  };

  // Add / Edit Modal handlers
  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      name: '',
      grade: 'Class 10 (SSC 2025)',
      exam: 'AP SSC Public Examinations 2025',
      marks: '592 / 600',
      percentage: '98.6%',
      achievement: 'State Distinction / School Topper',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80',
      year: '2024-25',
      showOnHome: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (ach) => {
    setEditingId(ach.id);
    setForm({ ...ach });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    if (!form.name.trim()) return;

    setSaving(true);
    try {
      const saved = editingId
      ? await updateAchiever(editingId, form)
      : await addAchiever(form);
      if (saved) setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  // Filter for search
  const filtered = items.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.achievement.toLowerCase().includes(search.toLowerCase()) ||
      a.grade.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header with Title and Primary Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Top Achievers Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Rearrange achievers using drag-and-drop or Move Up/Down buttons, update student records, and toggle homepage display.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Save Order Button */}
          <button
            onClick={handleSaveOrder}
            disabled={!hasChanges}
            className={`px-5 py-2.5 font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5 ${
              hasChanges
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse ring-2 ring-emerald-300'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
            title={hasChanges ? 'Save your reordered student sequence permanently' : 'Order is already up to date'}
          >
            <Save className="w-4 h-4" />
            <span>{hasChanges ? 'Save Display Order *' : 'Display Order Saved'}</span>
          </button>

          {/* Add New Achiever Button */}
          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Achiever</span>
          </button>
        </div>
      </div>

      {/* Unsaved Changes Banner */}
      {hasChanges && (
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-between gap-4 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              !
            </div>
            <div>
              <p className="text-xs font-black text-slate-900">
                You have rearranged the display order!
              </p>
              <p className="text-[11px] text-slate-600">
                Click &quot;Save Display Order&quot; to permanently apply the new sequence to the public website and homepage.
              </p>
            </div>
          </div>
          <button
            onClick={handleSaveOrder}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow transition"
          >
            Save Now
          </button>
        </div>
      )}

      {/* Search & Info Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search student by name, rank or class..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-1.5">
            <GripVertical className="w-4 h-4 text-slate-400" />
            <span>Drag cards to reorder</span>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <span>Showing {filtered.length} of {items.length} Students</span>
        </div>
      </div>

      {/* Achievers Cards Grid with Drag & Drop and Reorder Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((student, idx) => {
          const globalIndex = items.findIndex((i) => i.id === student.id);
          const isFirst = globalIndex === 0;
          const isLast = globalIndex === items.length - 1;
          const isDragging = draggedId === student.id;
          const isDragOver = dragOverId === student.id;

          return (
            <div
              key={student.id}
              draggable
              onDragStart={(e) => handleDragStart(e, student.id)}
              onDragOver={(e) => handleDragOver(e, student.id)}
              onDrop={(e) => handleDrop(e, student.id)}
              onDragEnd={handleDragEnd}
              className={`bg-white rounded-3xl border transition-all duration-200 flex flex-col overflow-hidden group select-none ${
                isDragging
                  ? 'opacity-40 scale-95 border-amber-400 border-dashed'
                  : isDragOver
                  ? 'ring-4 ring-amber-400 shadow-2xl scale-[1.02] border-amber-400'
                  : 'border-slate-200/90 shadow-sm hover:shadow-xl'
              }`}
            >
              {/* Card Top Toolbar: Order Badge + Move Up / Down Buttons */}
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
                {/* Drag Handle & Order Badge */}
                <div className="flex items-center gap-1.5 cursor-grab active:cursor-grabbing text-slate-700">
                  <GripVertical className="w-4 h-4 text-slate-400 group-hover:text-amber-500 transition" />
                  <span className="font-black bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-lg text-[11px]">
                    Order #{globalIndex + 1}
                  </span>
                </div>

                {/* Move Up and Move Down Buttons */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMoveUp(student.id)}
                    disabled={isFirst}
                    className={`p-1.5 rounded-lg transition ${
                      isFirst
                        ? 'text-slate-300 cursor-not-allowed'
                        : 'text-slate-700 hover:bg-slate-200 active:scale-95'
                    }`}
                    title="Move Up in Display Order"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveDown(student.id)}
                    disabled={isLast}
                    className={`p-1.5 rounded-lg transition ${
                      isLast
                        ? 'text-slate-300 cursor-not-allowed'
                        : 'text-slate-700 hover:bg-slate-200 active:scale-95'
                    }`}
                    title="Move Down in Display Order"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 3:4 Aspect Ratio Student Portrait */}
              <div className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden cursor-grab active:cursor-grabbing">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80';
                  }}
                />

                {/* Homepage Star Toggle */}
                <button
                  type="button"
                  onClick={() => toggleAchieverHome(student.id)}
                  className={`absolute top-2.5 right-2.5 p-2 rounded-xl backdrop-blur-md shadow transition flex items-center gap-1 text-[11px] font-bold ${
                    student.showOnHome
                      ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                      : 'bg-slate-900/70 text-slate-300 hover:text-white'
                  }`}
                  title={student.showOnHome ? 'Displayed on Homepage' : 'Hidden from Homepage'}
                >
                  <Star className={`w-3.5 h-3.5 ${student.showOnHome ? 'fill-slate-950' : ''}`} />
                  <span>{student.showOnHome ? 'On Home' : 'Off Home'}</span>
                </button>

                {/* Score pill */}
                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/85 backdrop-blur-md text-white px-3 py-1.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="font-bold">{student.marks}</span>
                  <span className="font-extrabold text-emerald-400">{student.percentage}</span>
                </div>
              </div>

              {/* Info and Actions */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-black text-slate-900 text-base truncate">{student.name}</h4>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">{student.grade}</p>
                  <span className="inline-block px-2 py-0.5 mt-1 rounded text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/60 truncate w-full">
                    {student.achievement}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-medium">Session: {student.year}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(student)}
                      className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
                      title="Edit Achiever"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(student.id);
                        setDeleteConfirmOpen(true);
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete Achiever"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Achiever Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Student Achiever' : 'Add New Student Achiever'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Student Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Ch. Sai Teja"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Class / Grade</label>
              <input
                type="text"
                required
                value={form.grade}
                onChange={(e) => setForm((prev) => ({ ...prev, grade: e.target.value }))}
                placeholder="e.g. Class 10 (SSC 2025)"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Marks Obtained</label>
              <input
                type="text"
                required
                value={form.marks}
                onChange={(e) => setForm((prev) => ({ ...prev, marks: e.target.value }))}
                placeholder="594 / 600"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Percentage (%)</label>
              <input
                type="text"
                required
                value={form.percentage}
                onChange={(e) => setForm((prev) => ({ ...prev, percentage: e.target.value }))}
                placeholder="99.0%"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold text-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Academic Session Year</label>
              <input
                type="text"
                required
                value={form.year}
                onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
                placeholder="2024-25"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Examination Title</label>
              <input
                type="text"
                required
                value={form.exam}
                onChange={(e) => setForm((prev) => ({ ...prev, exam: e.target.value }))}
                placeholder="AP SSC Public Examinations 2025"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Achievement / Award Title</label>
              <input
                type="text"
                required
                value={form.achievement}
                onChange={(e) => setForm((prev) => ({ ...prev, achievement: e.target.value }))}
                placeholder="State 2nd Rank & Mandal Topper"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>
          </div>

          {/* Student Photo Uploader (3:4 portrait) */}
          <ImageUploader
            label="Student Photograph (3:4 Portrait Aspect Ratio Required)"
            tag="achiever_photo"
            value={form.photo}
            onChange={(url) => setForm((prev) => ({ ...prev, photo: url }))}
            aspectRatio="aspect-[3/4]"
            recommended="Portrait 3:4 ratio (e.g. 600x800px)"
          />

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-amber-50 border border-amber-200">
            <input
              type="checkbox"
              id="showOnHome"
              checked={form.showOnHome}
              onChange={(e) => setForm((prev) => ({ ...prev, showOnHome: e.target.checked }))}
              className="w-4 h-4 text-amber-500 rounded focus:ring-amber-400"
            />
            <label htmlFor="showOnHome" className="text-xs font-bold text-slate-800 cursor-pointer">
              Feature on Homepage Top Achievers Section
            </label>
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
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow transition"
            >
              {saving ? 'Saving…' : editingId ? 'Save Achiever' : 'Register Achiever'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (deleteId) deleteAchiever(deleteId);
        }}
        title="Remove Achiever Record?"
        message="Are you sure you want to delete this student's achievement record from the school database?"
      />
    </div>
  );
};
