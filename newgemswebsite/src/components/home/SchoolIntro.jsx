import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Award, Compass, HeartHandshake } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const SchoolIntro = () => {
  const { data } = useSchool();
  const { intro } = data.homepage;

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: School Photograph with floating badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Accent Background Box */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-gradient-to-br from-sky-100 to-amber-100 transform -rotate-1 -z-0" />

              {/* Main Image Container */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-100">
                <img
                  src={intro.photo}
                  alt="Students learning at Gowtham High School"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -right-4 sm:right-6 z-20 bg-gradient-to-r from-sky-600 to-sky-700 text-white p-4 sm:p-5 rounded-2xl shadow-xl flex items-center gap-3 border-2 border-white">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Award className="w-8 h-8 text-amber-300" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    {intro.experienceYears || '28+ Years'}
                  </p>
                  <p className="text-xs text-sky-100 font-medium">Educational Legacy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text Information */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200">
              <Compass className="w-3.5 h-3.5 text-sky-600" />
              <span>{intro.badge || 'Welcome to Gowtham School'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {intro.title}
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {intro.description}
            </p>

            {/* Bullet points */}
            {intro.points && intro.points.length > 0 && (
              <div className="space-y-3 pt-2">
                {intro.points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-emerald-50 text-emerald-600 mt-0.5 flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 leading-normal">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Read More Action */}
            <div className="pt-4 flex items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-sky-600 shadow-md hover:shadow-lg transition-all"
              >
                <span>Read More About Our Legacy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/facilities"
                className="text-sm font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4"
              >
                View Campus Facilities
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
