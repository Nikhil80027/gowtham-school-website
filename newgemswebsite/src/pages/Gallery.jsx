import React, { useState, useMemo } from 'react';
import {
  Image as ImageIcon,
  Tag,
  Eye,
  Filter,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Lightbox } from '../components/common/Lightbox';

export const Gallery = () => {
  const { data } = useSchool();
  const albums = data.gallery || [];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState('');

  // Categories list
  const categories = useMemo(() => {
    const list = Array.from(new Set(albums.map((a) => a.category).filter(Boolean)));
    return ['All', ...list];
  }, [albums]);

  // Filtered albums
  const filteredAlbums = albums.filter((a) => {
    return selectedCategory === 'All' || a.category === selectedCategory;
  });

  const handleOpenAlbum = (album, startIdx = 0) => {
    const images = (album.images && album.images.length > 0)
      ? album.images
      : [album.coverImage];
    setLightboxImages(images);
    setLightboxIndex(startIdx);
    setLightboxTitle(`${album.title} — ${album.category}`);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            Visual Memories
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            School Photo & Moments Gallery
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto mt-4 font-normal">
            Immerse yourself in our vibrant academic campus, sports days, celebrations, and scientific exhibitions.
          </p>
        </div>
      </section>

      {/* Categories Toolbar */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shadow-sm ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-emerald-600/30 shadow-md scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Albums Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlbums.map((album) => {
              const photoCount = (album.images?.length || 1);
              return (
                <div
                  key={album.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1.5"
                >
                  {/* Cover Photo */}
                  <div
                    onClick={() => handleOpenAlbum(album, 0)}
                    className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={album.coverImage || album.images?.[0]}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                      }}
                    />

                    {/* Category */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full shadow border border-slate-100">
                      {album.category}
                    </div>

                    {/* Photo Count */}
                    <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
                      <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
                      <span>{photoCount} {photoCount === 1 ? 'Photo' : 'Photos'}</span>
                    </div>
                  </div>

                  {/* Album Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3
                        onClick={() => handleOpenAlbum(album, 0)}
                        className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition leading-snug cursor-pointer"
                      >
                        {album.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                        {album.description}
                      </p>
                    </div>

                    {/* Thumbnails preview & Open Button */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center -space-x-2 overflow-hidden">
                        {(album.images || [album.coverImage]).slice(0, 4).map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt=""
                            className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                          />
                        ))}
                      </div>

                      <button
                        onClick={() => handleOpenAlbum(album, 0)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-800 transition"
                      >
                        <span>View Album</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox for Gallery Viewer */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        initialIndex={lightboxIndex}
        title={lightboxTitle}
      />
    </div>
  );
};
