import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Tag,
  ArrowLeft,
  Share2,
  Image as ImageIcon,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Lightbox } from '../components/common/Lightbox';

export const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, showToast } = useSchool();
  const newsList = data.newsAndEvents || [];

  const event = newsList.find((item) => item.id === id && item.status === 'published');

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!event) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-slate-50">
        <h2 className="text-2xl font-black text-slate-800">Event Not Found</h2>
        <p className="text-sm text-slate-500 mt-2 mb-6">
          The event entry you are looking for may have been removed or unpublished.
        </p>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white rounded-xl font-bold text-sm shadow hover:bg-sky-700 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </Link>
      </div>
    );
  }

  // Combine featured image and extra images
  const allImages = Array.from(
    new Set([event.featuredImage, ...(event.images || [])].filter(Boolean))
  );

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Event link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Top Breadcrumb Nav */}
      <div className="bg-slate-100/70 border-b border-slate-200/80 py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-sky-600 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Events</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Main Content Article */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Category & Date */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200">
            <Tag className="w-3 h-3 text-sky-600" />
            <span>{event.category}</span>
          </span>

          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <time dateTime={event.date}>{formatDate(event.date)}</time>
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-8">
          {event.title}
        </h1>

        {/* Hero Featured Photo */}
        <div
          onClick={() => {
            setLightboxIndex(0);
            setLightboxOpen(true);
          }}
          className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl mb-10 cursor-pointer group bg-slate-100 border border-slate-200"
        >
          <img
            src={event.featuredImage}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="px-4 py-2 rounded-xl bg-black/60 text-white text-xs font-bold backdrop-blur-sm flex items-center gap-2">
              <Eye className="w-4 h-4" /> Click to view in full screen
            </span>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed">
          <p className="font-semibold text-slate-800 text-lg sm:text-xl leading-relaxed border-l-4 border-sky-500 pl-4 py-1 bg-sky-50/40 rounded-r-xl">
            {event.shortDescription || event.description}
          </p>

          <p className="whitespace-pre-line leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Additional Photographs Gallery (Up to 10 photos) */}
        {allImages.length > 1 && (
          <section className="mt-16 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <ImageIcon className="w-5 h-5 text-sky-600" />
              <h3 className="text-xl font-bold text-slate-900">
                Photo Gallery ({allImages.length} Photographs)
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {allImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setLightboxIndex(idx);
                    setLightboxOpen(true);
                  }}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 group bg-slate-100 border border-slate-200"
                >
                  <img
                    src={img}
                    alt={`Photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Lightbox for Event Gallery */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={allImages}
        initialIndex={lightboxIndex}
        title={event.title}
      />
    </div>
  );
};
