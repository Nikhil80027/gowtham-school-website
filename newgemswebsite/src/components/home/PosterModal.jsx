import React, { useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { Modal } from '../common/Modal';

const PosterModalContent = ({ poster }) => {
  const [scale, setScale] = useState(1);

  return (
    <div className="space-y-4">
      {poster.description && (
        <p className="text-sm text-slate-600">{poster.description}</p>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs text-slate-500">
        <span>Academic Year: {poster.academicYear || 'Current Year'}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(s + 0.25, 2.5))}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(s - 0.25, 0.75))}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale(1)}
            className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Poster Image Container */}
      <div className="relative w-full max-h-[70vh] overflow-auto flex items-center justify-center bg-slate-950/5 rounded-xl border border-slate-200 p-2">
        <img
          src={poster.image}
          alt={poster.title || 'Achievers Poster'}
          style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
          className="max-h-[65vh] w-auto object-contain rounded-lg shadow-lg transition-transform duration-200"
        />
      </div>
    </div>
  );
};

export const PosterModal = ({ isOpen, onClose, poster }) => {
  if (!isOpen || !poster) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={poster.title || 'Top Achievers Felicitation Poster'} maxWidth="max-w-4xl">
      <PosterModalContent key={poster.id || poster.image} poster={poster} />
    </Modal>
  );
};
