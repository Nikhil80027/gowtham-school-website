import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Tag,
  ArrowRight,
  Search,
  Filter,
  Image as ImageIcon,
  BellRing
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const NewsEvents = () => {
  const { data } = useSchool();
  const newsList = data.newsAndEvents || [];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories
  const categories = useMemo(() => {
    const list = Array.from(new Set(newsList.map((n) => n.category).filter(Boolean)));
    return ['All', ...list];
  }, [newsList]);

  // Filter published only and match search / category
  const filtered = newsList
    .filter((n) => n.status === 'published')
    .filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-sky-900 via-sky-800 to-indigo-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            Happenings & Announcements
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            News, Events & Celebrations
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            Catch up on the vibrant campus events, scientific triumphs, sports achievements, and circulars.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search news or events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs font-medium rounded-2xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-sky-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Events Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
              <BellRing className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-700">No News or Events Found</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try searching with another keyword or resetting the category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1.5"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <img
                      src={item.featuredImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-sky-700 text-[11px] font-bold px-3 py-1 rounded-full shadow border border-slate-100 flex items-center gap-1.5">
                      <Tag className="w-3 h-3 text-sky-600" />
                      <span>{item.category}</span>
                    </div>

                    {item.images?.length > 1 && (
                      <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <ImageIcon className="w-3 h-3 text-amber-300" />
                        <span>{item.images.length} Photos</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        <time dateTime={item.date}>{formatDate(item.date)}</time>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition leading-snug line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {item.shortDescription || item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <Link
                        to={`/news/${item.id}`}
                        className="inline-flex items-center justify-between w-full text-xs font-bold text-sky-600 hover:text-sky-800 transition"
                      >
                        <span>View Details & Photo Gallery</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
