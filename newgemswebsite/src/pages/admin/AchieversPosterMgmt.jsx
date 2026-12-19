import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileImage,
  Trash2,
  Eye,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Save,
  GripVertical,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { MAX_ACHIEVERS_POSTERS } from '../../services/storage';
import { PosterModal } from '../../components/home/PosterModal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const ACCEPT_ATTR = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';

const PosterCardEditor = ({
  poster,
  index,
  total,
  isDragging,
  isDragOver,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onReplace,
  onSaveDetails,
  onRequestDelete,
  onInspect,
}) => {
  const replaceInputRef = useRef(null);
  const [title, setTitle] = useState(poster.title || '');
  const [academicYear, setAcademicYear] = useState(poster.academicYear || '');
  const [description, setDescription] = useState(poster.description || '');
  const [isReplacing, setIsReplacing] = useState(false);

  const isDirty =
    title !== (poster.title || '') ||
    academicYear !== (poster.academicYear || '') ||
    description !== (poster.description || '');

  const handleReplaceFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setIsReplacing(true);
    try {
      await onReplace(poster.id, file);
    } finally {
      setIsReplacing(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveDetails(poster.id, {
      title: title.trim(),
      academicYear: academicYear.trim(),
      description: description.trim(),
    });
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, poster.id)}
      onDragOver={(e) => onDragOver(e, poster.id)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, poster.id)}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-3xl border transition-all p-5 sm:p-6 shadow-sm ${
        isDragOver
          ? 'border-sky-500 ring-2 ring-sky-200 bg-sky-50/30'
          : isDragging
          ? 'border-amber-400 opacity-60'
          : 'border-slate-200'
      }`}
    >
      {/* Card Header: Order Position, Reorder Controls, Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <span
            className="p-1.5 rounded-lg bg-slate-100 text-slate-400 cursor-grab active:cursor-grabbing hover:text-slate-600"
            title="Drag to reorder"
          >
            <GripVertical className="w-4 h-4" />
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black">
            Position #{index + 1}
          </span>
          {poster.fileName && (
            <span className="text-[11px] font-medium text-slate-400 truncate max-w-[160px] sm:max-w-[240px]">
              {poster.fileName}
            </span>
          )}
          {poster.uploadDate && (
            <span className="hidden sm:inline-block text-[11px] text-slate-400">
              • {poster.uploadDate}
            </span>
          )}
        </div>

        {/* Order & Action Controls */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onMoveUp(index)}
            disabled={index === 0}
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition"
            title="Move Up"
            aria-label={`Move poster ${index + 1} up`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onMoveDown(index)}
            disabled={index === total - 1}
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition"
            title="Move Down"
            aria-label={`Move poster ${index + 1} down`}
          >
            <ArrowDown className="w-4 h-4" />
          </button>

          <input
            ref={replaceInputRef}
            type="file"
            accept={ACCEPT_ATTR}
            onChange={handleReplaceFile}
            className="hidden"
          />
          <button
            type="button"
            disabled={isReplacing}
            onClick={() => replaceInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold transition disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isReplacing ? 'animate-spin' : ''}`} />
            <span>{isReplacing ? 'Replacing...' : 'Replace'}</span>
          </button>

          <button
            type="button"
            onClick={() => onInspect(poster)}
            disabled={!poster.image}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition disabled:opacity-40"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestDelete(poster)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Body: Preview + Optional Metadata Form */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Image Preview */}
        <div className="md:col-span-5">
          {poster.image ? (
            <div
              onClick={() => onInspect(poster)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-950/5 p-2 flex items-center justify-center cursor-zoom-in min-h-[200px]"
            >
              <img
                src={poster.image}
                alt={poster.title || `Top Achievers Poster ${index + 1}`}
                className="w-auto max-w-full max-h-[360px] h-auto object-contain rounded-xl shadow-md block"
              />
            </div>
          ) : (
            <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
              <FileImage className="w-8 h-8 mb-2 opacity-60" />
              <span className="text-xs font-semibold">Loading poster image...</span>
            </div>
          )}
        </div>

        {/* Metadata Editor */}
        <form onSubmit={handleSave} className="md:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900">Poster Details (Optional)</h4>
            {isDirty && (
              <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                Unsaved changes
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Poster Title / Heading
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. SSC 2025 Grand Results Felicitation Poster"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Academic Year</label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              placeholder="e.g. 2024-2025"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Description / Subtitle
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description shown above the poster..."
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              disabled={!isDirty}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 font-black text-xs rounded-xl shadow-sm transition flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Details</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AchieversPosterMgmt = () => {
  const {
    achieversPosters,
    addAchieversPosters,
    replaceAchieversPosterImage,
    updateAchieversPosterDetails,
    deleteAchieversPoster,
    reorderAchieversPosters,
  } = useSchool();

  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDropActive, setIsDropActive] = useState(false);
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [previewPoster, setPreviewPoster] = useState(null);
  const [posterToDelete, setPosterToDelete] = useState(null);

  const count = achieversPosters.length;
  const remaining = Math.max(0, MAX_ACHIEVERS_POSTERS - count);
  const isFull = count >= MAX_ACHIEVERS_POSTERS;

  const handleUploadFiles = async (files) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    try {
      await addAchieversPosters(files);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileInputChange = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await handleUploadFiles(files);
    }
    e.target.value = '';
  };

  const handleDropUpload = async (e) => {
    e.preventDefault();
    setIsDropActive(false);
    if (isFull || isUploading) return;
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await handleUploadFiles(files);
    }
  };

  const handleMoveUp = (index) => {
    if (index <= 0) return;
    const next = [...achieversPosters];
    const temp = next[index - 1];
    next[index - 1] = next[index];
    next[index] = temp;
    reorderAchieversPosters(next);
  };

  const handleMoveDown = (index) => {
    if (index < 0 || index >= achieversPosters.length - 1) return;
    const next = [...achieversPosters];
    const temp = next[index + 1];
    next[index + 1] = next[index];
    next[index] = temp;
    reorderAchieversPosters(next);
  };

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, id) => {
    e.preventDefault();
    if (draggedId && draggedId !== id) {
      e.dataTransfer.dropEffect = 'move';
      setDragOverId(id);
    }
  };

  const handleDragLeave = () => {
    setDragOverId(null);
  };

  const handleDropReorder = (e, targetId) => {
    e.preventDefault();
    setDragOverId(null);
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      return;
    }
    const sourceIndex = achieversPosters.findIndex((p) => p.id === draggedId);
    const targetIndex = achieversPosters.findIndex((p) => p.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) {
      setDraggedId(null);
      return;
    }
    const next = [...achieversPosters];
    const [moved] = next.splice(sourceIndex, 1);
    next.splice(targetIndex, 0, moved);
    setDraggedId(null);
    reorderAchieversPosters(next);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleConfirmDelete = async () => {
    if (!posterToDelete) return;
    await deleteAchieversPoster(posterToDelete.id);
    setPosterToDelete(null);
  };

  return (
    <div className="space-y-8">
      {/* Page Header & Upload Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Top Achievers Posters Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Upload up to {MAX_ACHIEVERS_POSTERS} felicitation posters. All uploaded posters are displayed vertically in the order configured below on both the Homepage and Top Achievers page.
          </p>
        </div>

        <div
          className={`self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-2xl border font-black text-sm shadow-sm ${
            isFull
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
          data-testid="poster-upload-count"
        >
          {isFull ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          ) : (
            <FileImage className="w-4 h-4 text-amber-600" />
          )}
          <span>
            {count}/{MAX_ACHIEVERS_POSTERS} Uploaded
          </span>
        </div>
      </div>

      {/* Upload Dropzone Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!isFull && !isUploading) setIsDropActive(true);
          }}
          onDragLeave={() => setIsDropActive(false)}
          onDrop={handleDropUpload}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition ${
            isFull
              ? 'border-slate-200 bg-slate-50'
              : isDropActive
              ? 'border-sky-500 bg-sky-50'
              : 'border-slate-300 bg-slate-50/70 hover:border-sky-400 hover:bg-sky-50/40'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPT_ATTR}
            multiple
            disabled={isFull || isUploading}
            onChange={handleFileInputChange}
            className="hidden"
          />

          {isFull ? (
            <div className="space-y-2 max-w-md mx-auto">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
              <p className="text-sm font-bold text-slate-800">
                Maximum Limit Reached ({count}/{MAX_ACHIEVERS_POSTERS})
              </p>
              <p className="text-xs text-slate-500">
                To upload a different poster, replace an existing poster below or delete one to free up a slot.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 mx-auto flex items-center justify-center">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800">
                  {isUploading ? 'Uploading poster(s)...' : 'Upload Single or Multiple Posters'}
                </p>
                <p className="text-xs text-slate-500">
                  Drag and drop image files here, or browse from your device. Supported formats: JPG, JPEG, PNG, WEBP (up to 10 MB each).
                </p>
                <p className="text-xs font-bold text-sky-700">
                  {remaining} {remaining === 1 ? 'slot' : 'slots'} remaining out of {MAX_ACHIEVERS_POSTERS}
                </p>
              </div>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow transition disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{isUploading ? 'Processing...' : 'Choose Poster Image(s)'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Uploaded Posters List */}
      {count === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center space-y-2">
          <FileImage className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No Posters Uploaded (0/{MAX_ACHIEVERS_POSTERS})</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            The poster section is automatically hidden on the Homepage and Top Achievers page when no posters are uploaded. Use the uploader above to add up to {MAX_ACHIEVERS_POSTERS} posters.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">
              Poster Display Order ({count}/{MAX_ACHIEVERS_POSTERS})
            </h3>
            <p className="text-xs text-slate-500">
              Use Move Up / Move Down buttons or drag cards to rearrange how posters appear from top to bottom.
            </p>
          </div>

          <div className="space-y-5">
            {achieversPosters.map((poster, index) => (
              <PosterCardEditor
                key={`${poster.id}-${poster.imageId || 'url'}-${poster.title}-${poster.academicYear}-${poster.description}`}
                poster={poster}
                index={index}
                total={achieversPosters.length}
                isDragging={draggedId === poster.id}
                isDragOver={dragOverId === poster.id}
                onMoveUp={handleMoveUp}
                onMoveDown={handleMoveDown}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDropReorder}
                onDragEnd={handleDragEnd}
                onReplace={replaceAchieversPosterImage}
                onSaveDetails={updateAchieversPosterDetails}
                onRequestDelete={setPosterToDelete}
                onInspect={setPreviewPoster}
              />
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Preview Modal */}
      <PosterModal
        isOpen={Boolean(previewPoster)}
        onClose={() => setPreviewPoster(null)}
        poster={previewPoster}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(posterToDelete)}
        onClose={() => setPosterToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Poster?"
        message={`Are you sure you want to permanently remove "${posterToDelete?.title || posterToDelete?.fileName || 'this poster'}"? Remaining posters will keep their order.`}
        confirmText="Delete Poster"
        isDestructive={true}
      />
    </div>
  );
};
