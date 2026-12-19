import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  BookOpen,
  Award,
  CheckCircle,
  Lightbulb,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const Academics = () => {
  const { data } = useSchool();
  const { academics } = data;
  const [activeTab, setActiveTab] = useState(academics.levels[0]?.id || 'pre-primary');

  const currentLevel = academics.levels.find((l) => l.id === activeTab) || academics.levels[0];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            Curriculum & Pedagogy
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Academic Excellence & Wing Architecture
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            A seamless educational pathway from play-based early childhood discovery to intensive SSC board and competitive foundation.
          </p>
        </div>
      </section>

      {/* Wings Navigation Tabs */}
      <section className="py-8 bg-slate-50 border-b border-slate-200 sticky top-20 z-30 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 sm:pb-0 scrollbar-none justify-start md:justify-center">
            {academics.levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setActiveTab(level.id)}
                className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeTab === level.id
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30 scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{level.title.split('(')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Academic Wing Detail */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentLevel && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                    {currentLevel.ageGroup}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
                    {currentLevel.curriculum}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  {currentLevel.title}
                </h2>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  {currentLevel.description}
                </p>

                {/* Key Subjects */}
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-sky-600" /> Key Focus Subjects & Domains
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentLevel.subjects?.map((sub, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Special Wing Features */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Pedagogical Highlights & Learning Objectives
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentLevel.features?.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-slate-700 leading-normal">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-100">
                  <img
                    src={currentLevel.image}
                    alt={currentLevel.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent flex items-end p-6">
                    <span className="text-white text-sm font-bold">
                      Interactive Classrooms at Gowtham School
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Teaching Methodology & Examination System */}
      <section id="methodology" className="py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Structured Methodology
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">
              Holistic Teaching & Examination System
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Concept-First Pedagogy</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Rather than rote memorization, teachers employ visual diagrams, science experiments, practical demonstrations, and real-life problem solving.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Continuous Assessment (CCE)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Regular Formative Assessments (FA 1 to 4) and Summative Assessments (SA 1 & 2) provide continuous feedback to diagnose learning gaps without exam anxiety.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Spoken English & Grooming</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Daily assembly speaking drills, recitation contests, debate clubs, and phonetic sessions equip every rural and semi-urban child with fluent English.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Calendar Table */}
      <section id="calendar" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200 mb-2">
              <Calendar className="w-3.5 h-3.5 text-sky-600" />
              <span>Annual Roadmap</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Academic Calendar & Event Schedule
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Key milestones, examination periods, holidays, and celebrations for the academic session.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden">
            <div className="divide-y divide-slate-100">
              {academics.academicCalendar?.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-sky-50/40 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-24 sm:w-28 text-xs font-extrabold text-sky-700 bg-sky-100/70 px-3 py-1.5 rounded-xl text-center flex-shrink-0">
                      {item.month}
                    </span>
                    <span className="text-sm font-semibold text-slate-800">{item.event}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium sm:text-right">
                    Academic Year 2026-27
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
