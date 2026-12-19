import React from 'react';
import {
  MonitorPlay,
  FlaskConical,
  Laptop,
  BookOpen,
  Dumbbell,
  Bus,
  Droplets,
  Music,
  ShieldCheck,
  Building,
  CheckCircle2
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const Facilities = () => {
  const { data } = useSchool();
  const facilities = data.facilities || [];

  const iconMap = {
    MonitorPlay: <MonitorPlay className="w-6 h-6 text-sky-600" />,
    FlaskConical: <FlaskConical className="w-6 h-6 text-emerald-600" />,
    Laptop: <Laptop className="w-6 h-6 text-purple-600" />,
    BookOpen: <BookOpen className="w-6 h-6 text-amber-600" />,
    Dumbbell: <Dumbbell className="w-6 h-6 text-rose-600" />,
    Bus: <Bus className="w-6 h-6 text-orange-600" />,
    Droplets: <Droplets className="w-6 h-6 text-cyan-600" />,
    Music: <Music className="w-6 h-6 text-pink-600" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-700" />,
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-sky-900 via-sky-800 to-indigo-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            World-Class Infrastructure
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Campus Facilities & Learning Spaces
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            Designed to foster discovery, safety, physical agility, and intellectual curiosity across every grade.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div
                key={fac.id || idx}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1.5"
              >
                {/* Facility Image */}
                <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md p-2.5 rounded-2xl shadow-md border border-white/40">
                    {iconMap[fac.icon] || <Building className="w-6 h-6 text-sky-600" />}
                  </div>
                </div>

                {/* Facility Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition leading-snug">
                      {fac.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Active & Maintained Campus Amenity</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
