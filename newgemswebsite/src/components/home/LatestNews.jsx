import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight, BellRing } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const LatestNews = () => {
  const { data } = useSchool();
  const newsList = data.newsAndEvents || [];

  // Filter published entries and take latest 3
  const published = newsList
    .filter((n) => n.status === 'published')
    .slice(0, 3);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200 mb-3">
              <BellRing className="w-3.5 h-3.5 text-sky-600" />
              <span>Campus Buzz & Announcements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Latest News & Celebrations
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
              Stay connected with academic achievements, sports galas, fairs, and upcoming milestones.
            </p>
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-900 bg-slate-100 hover:bg-sky-50 hover:text-sky-600 transition border border-slate-200"
          >
            <span>View All News & Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Latest News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {published.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1.5"
            >
              {/* Featured Image */}
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <img
                  src={item.featuredImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80';
                  }}
                />

                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-sky-700 text-[11px] font-bold px-3 py-1 rounded-full shadow-sm border border-slate-100 flex items-center gap-1.5">
                  <Tag className="w-3 h-3 text-sky-600" />
                  <span>{item.category || 'News'}</span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {item.shortDescription || item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/news/${item.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 transition"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {item.images?.length > 1 && (
                    <span className="text-[11px] font-semibold text-slate-400">
                      +{item.images.length} Photos
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
