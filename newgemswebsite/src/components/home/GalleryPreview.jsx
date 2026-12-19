import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image as ImageIcon, ArrowRight, Eye, Sparkles } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Lightbox } from '../common/Lightbox';

export const GalleryPreview = () => {
  const { data } = useSchool();
  const galleryItems = data.gallery || [];
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Flatten sample images for preview
  const previewImages = galleryItems.slice(0, 6).map((item) => ({
    url: item.coverImage || item.images?.[0],
    title: item.title,
    caption: `${item.title} (${item.category})`,
    category: item.category,
  }));

  const handleOpenImage = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-200 mb-3">
              <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
              <span>Campus Life in Action</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              School Life & Activities Gallery
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
              A colorful glimpse into our lively classrooms, athletic triumphs, cultural festivals, and science exhibitions.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-sky-600 transition shadow-md"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {previewImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => handleOpenImage(idx)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-md bg-slate-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                }}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                  {img.category}
                </span>
                <h4 className="text-sm font-bold truncate">{img.title}</h4>
                <div className="mt-1 flex items-center gap-1 text-[11px] text-sky-200">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox for Gallery Preview */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={previewImages}
        initialIndex={lightboxIndex}
      />
    </section>
  );
};
