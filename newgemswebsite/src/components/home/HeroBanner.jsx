import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BookOpen, CheckCircle, ShieldCheck } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const HeroBanner = () => {
  const { data } = useSchool();
  const { hero } = data.homepage;
  const { settings } = data;

  return (
    <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image with Parallax & Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.bgImage}
          alt="Gowtham High School Campus"
          className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-[1.1] transform scale-105 transition-transform duration-1000"
        />
        {/* Decorative Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-sky-950/40" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/40 to-slate-950/90" />
      </div>

      {/* Floating Accent Shapes */}
      <div className="absolute top-12 left-10 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* School Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-lg mb-6 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{settings.schoolName} • Mylavaram</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight sm:leading-tight mb-6 max-w-4xl drop-shadow-md">
          {hero.title || 'Nurturing Young Minds For A Brighter Tomorrow'}
        </h1>

        {/* 2-line Subtitle / Introduction */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-normal leading-relaxed mb-10 max-w-2xl drop-shadow">
          {hero.subtitle ||
            'Inspiring students through quality education, creative thinking, moral values, and practical learning to become confident and responsible individuals.'}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            to={hero.ctaPrimaryLink || '/admissions'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 active:translate-y-0"
          >
            <span>{hero.ctaPrimaryText || 'Apply for Admission 2026-27'}</span>
            <ArrowRight className="w-5 h-5 text-slate-900" />
          </Link>

          <Link
            to={hero.ctaSecondaryLink || '/about'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md rounded-2xl transition transform hover:-translate-y-1"
          >
            <BookOpen className="w-4 h-4 text-sky-300" />
            <span>{hero.ctaSecondaryText || 'Explore Our School'}</span>
          </Link>
        </div>

        {/* Quick Highlights Pills */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>100% SSC Pass Record</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400 flex-shrink-0" />
            <span>Safe & Disciplined Campus</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Smart Interactive Labs</span>
          </div>
        </div>
      </div>
    </section>
  );
};
