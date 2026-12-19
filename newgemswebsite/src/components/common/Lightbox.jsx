import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export const Lightbox = ({ isOpen, onClose, images = [], initialIndex = 0, title = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setScale(1);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];
  const imageUrl = typeof currentImage === 'string' ? currentImage : currentImage?.url || currentImage?.image;
  const imageCaption = typeof currentImage === 'object' ? currentImage.caption || currentImage.title : '';

  const handleNext = () => {
    setScale(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setScale(1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 backdrop-blur-md p-4 select-none"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full flex items-center justify-between text-white/90 px-4 py-2 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col">
          <h4 className="text-base font-semibold text-white truncate max-w-md">{title || imageCaption}</h4>
          <span className="text-xs text-white/60">
            Image {currentIndex + 1} of {images.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setScale((s) => Math.min(s + 0.25, 2.5))}
            className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            onClick={() => setScale((s) => Math.max(s - 0.25, 0.75))}
            className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-rose-600 rounded-lg transition"
            title="Close (Esc)"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Image Display */}
      <div
        className="relative flex-1 w-full flex items-center justify-center overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-sm transition"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
        )}

        <img
          src={imageUrl}
          alt={imageCaption || 'Fullscreen view'}
          style={{ transform: `scale(${scale})` }}
          className="max-h-[75vh] max-w-[90vw] object-contain rounded-lg shadow-2xl transition-transform duration-200"
        />

        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-sm transition"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        )}
      </div>

      {/* Thumbnails Strip */}
      {images.length > 1 && (
        <div
          className="flex items-center gap-2 max-w-3xl overflow-x-auto py-2 px-4 z-10 bg-black/40 rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, idx) => {
            const thumbUrl = typeof img === 'string' ? img : img?.url || img?.image;
            return (
              <button
                key={idx}
                onClick={() => {
                  setScale(1);
                  setCurrentIndex(idx);
                }}
                className={`relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${
                  idx === currentIndex ? 'border-sky-400 ring-2 ring-sky-400/50 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
