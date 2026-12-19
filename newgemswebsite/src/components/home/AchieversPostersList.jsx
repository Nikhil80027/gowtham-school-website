import React, { useState } from 'react';
import { Trophy, Maximize2 } from 'lucide-react';
import { PosterModal } from './PosterModal';

export const AchieversPostersList = ({
  posters = [],
  variant = 'home',
}) => {
  const [selectedPoster, setSelectedPoster] = useState(null);

  const visiblePosters = posters.filter((p) => Boolean(p?.image));

  // Automatically hide the entire poster section when no posters are uploaded
  if (visiblePosters.length === 0) {
    return null;
  }

  const isTopAchieversPage = variant === 'page';
  const sectionHeading =
    visiblePosters.length === 1
      ? 'Official Board Results Poster'
      : 'Official Board Results Posters';

  const containerClasses = isTopAchieversPage
    ? 'bg-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl border-2 border-amber-300'
    : 'mt-16 bg-gradient-to-b from-amber-50/70 via-white to-slate-50 border-2 border-amber-300/80 rounded-3xl p-5 sm:p-8 md:p-10 shadow-xl';

  return (
    <>
      <div className={containerClasses}>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 pb-6 border-b border-amber-200/80">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-3 border border-amber-300">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>{sectionHeading}</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Celebrating Our Top Achievers
          </h3>
        </div>

        {/* Vertical Centered Stack of Posters — No Carousel, No Cropping, Original Aspect Ratio */}
        <div className="w-full flex flex-col items-center gap-8 sm:gap-10 md:gap-12">
          {visiblePosters.map((poster, index) => {
            const hasMeta = Boolean(poster.title || poster.description || poster.academicYear);
            const altText = poster.title || `Top Achievers Poster ${index + 1}`;

            return (
              <article
                key={poster.id || index}
                className="w-full max-w-4xl mx-auto flex flex-col items-center"
              >
                {/* Optional Poster Metadata & Fullscreen Button (kept cleanly above image, never overlaid) */}
                {(hasMeta || visiblePosters.length > 0) && (
                  <div
                    className={`w-full flex flex-col sm:flex-row sm:items-end gap-3 mb-4 ${
                      hasMeta ? 'justify-between' : 'justify-end'
                    }`}
                  >
                    {hasMeta && (
                      <div className="text-center sm:text-left space-y-1">
                        {poster.academicYear && (
                          <span className="inline-block text-xs font-bold text-amber-700 uppercase tracking-wide">
                            Academic Session: {poster.academicYear}
                          </span>
                        )}
                        {poster.title && (
                          <h4 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                            {poster.title}
                          </h4>
                        )}
                        {poster.description && (
                          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                            {poster.description}
                          </p>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedPoster(poster)}
                      className="self-center sm:self-end flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 shadow-sm transition"
                      title="View poster in full size"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                      <span>View Larger</span>
                    </button>
                  </div>
                )}

                {/* Poster Image: Full Clarity, Original Aspect Ratio, Responsive, Centered */}
                <div className="w-full flex justify-center bg-slate-950/5 rounded-2xl p-2 sm:p-4 md:p-6 border border-slate-200/80">
                  <img
                    src={poster.image}
                    alt={altText}
                    onClick={() => setSelectedPoster(poster)}
                    className="block w-auto max-w-full h-auto rounded-xl shadow-2xl mx-auto cursor-zoom-in"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Zoom Viewer */}
      <PosterModal
        isOpen={Boolean(selectedPoster)}
        onClose={() => setSelectedPoster(null)}
        poster={selectedPoster}
      />
    </>
  );
};
