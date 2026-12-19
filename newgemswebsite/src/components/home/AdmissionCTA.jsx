import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const AdmissionCTA = () => {
  const { data } = useSchool();
  const cta = data.homepage?.ctaBanner || {};
  const { settings } = data;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-sky-700 via-sky-600 to-indigo-800 text-white shadow-2xl p-8 sm:p-12 lg:p-16 border-4 border-white/20">
          {/* Decorative glowing blobs */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{cta.badge || 'Admissions Open 2026-2027'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {cta.heading || 'Give Your Child The Foundation They Deserve'}
              </h2>

              <p className="text-sky-100 text-sm sm:text-base leading-relaxed max-w-2xl">
                {cta.description ||
                  'Limited seats available from Nursery to Class 10. Visit our campus in Mylavaram or apply online today to secure your child’s seat in an inspiring learning environment.'}
              </p>

              {/* Badges */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-sky-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300" /> Transparent Fee Structure
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300" /> AC Smart Classrooms
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300" /> GPS Bus Routes Available
                </span>
              </div>
            </div>

            {/* Right Buttons & Phone */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-2xl shadow-xl transition transform hover:-translate-y-1 text-center"
              >
                <span>{cta.buttonText || 'Begin Admission Process'}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href={`tel:${cta.phone || settings.phone}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white font-bold rounded-2xl transition text-center text-sm"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Direct Helpdesk: {cta.phone || settings.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
