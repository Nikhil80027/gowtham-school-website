import React from 'react';
import {
  Compass,
  History,
  Target,
  Eye,
  Award,
  BookOpen,
  CheckCircle2,
  Quote,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const About = () => {
  const { data } = useSchool();
  const { about, leadership, settings } = data;

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-sky-900 via-sky-800 to-indigo-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            About Our Institution
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Nurturing Character & Intellectual Brilliance
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            Discover the legacy, values, and leadership behind Gowtham English Medium High School in Mylavaram.
          </p>
        </div>
      </section>

      {/* 1. School Introduction & Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200">
                <Compass className="w-3.5 h-3.5 text-sky-600" />
                <span>Foundational Legacy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                An Educational Sanctuary Built On Hard Work & Truth
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Founded under the auspicious motto <strong className="text-slate-900">"Sramayeva Jayathe"</strong> (Victory belongs to Hard Work), Gowtham English Medium High School has spent over 28 years delivering balanced, holistic education.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                We believe that education must ignite the intellect while purifying the heart. From playgroup toddlers learning to articulate their first rhymes to secondary grade scholars competing in state board examinations, our classrooms buzz with vibrant energy and inquiry.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100">
                  <h4 className="font-extrabold text-2xl text-sky-700">1998</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Year Established</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
                  <h4 className="font-extrabold text-2xl text-amber-700">100%</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Board Pass Guarantee</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80"
                  alt="School Campus Building"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. History of the School */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200 mb-2">
              <History className="w-3.5 h-3.5 text-amber-600" />
              <span>Chronicles of Excellence</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Journey Over The Decades
            </h2>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              {about.history}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 text-center">
              <div className="p-4 rounded-2xl bg-slate-50">
                <span className="text-xs font-bold text-slate-400 block uppercase">1998 – 2005</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">Foundational Roots</h4>
                <p className="text-xs text-slate-500 mt-1">Inception with 120 primary pupils in Mylavaram town.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50">
                <span className="text-xs font-bold text-slate-400 block uppercase">2006 – 2018</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">STEM Expansion</h4>
                <p className="text-xs text-slate-500 mt-1">Modern Science & Computer labs, expansive sports ground.</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50">
                <span className="text-xs font-bold text-slate-400 block uppercase">2019 – Present</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">Smart Campus Era</h4>
                <p className="text-xs text-slate-500 mt-1">Interactive smart panels, CCTV security, Olympiad batches.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision, Mission & Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-sky-50 to-white border border-sky-100 shadow-md hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center mb-6 shadow-md">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Our Vision</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {about.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-amber-50 to-white border border-amber-100 shadow-md hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-6 shadow-md">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {about.mission}
              </p>
            </div>

            {/* Educational Philosophy */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-emerald-50 to-white border border-emerald-100 shadow-md hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Our Philosophy</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {about.philosophy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. School Objectives & Achievements */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Objectives */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Key Academic Objectives</h3>
              </div>
              <div className="space-y-4">
                {about.objectives?.map((obj, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700 leading-relaxed">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Distinguished Accolades</h3>
              </div>
              <div className="space-y-4">
                {about.achievements?.map((ach, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700 leading-relaxed">{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Messages from Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Leadership Column
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Messages from Our Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Principal */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={leadership.principal.photo}
                    alt={leadership.principal.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-sky-600 shadow"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{leadership.principal.name}</h4>
                    <p className="text-xs font-semibold text-sky-600">{leadership.principal.designation}</p>
                    <p className="text-xs text-slate-500">{leadership.principal.qualification}</p>
                  </div>
                </div>
                <Quote className="w-7 h-7 text-sky-300" />
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{leadership.principal.message}"
                </p>
              </div>
              <p className="text-xs text-slate-500 pt-6 mt-6 border-t border-slate-200">
                {leadership.principal.bio}
              </p>
            </div>

            {/* Headmaster */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={leadership.headmaster.photo}
                    alt={leadership.headmaster.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-600 shadow"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{leadership.headmaster.name}</h4>
                    <p className="text-xs font-semibold text-amber-600">{leadership.headmaster.designation}</p>
                    <p className="text-xs text-slate-500">{leadership.headmaster.qualification}</p>
                  </div>
                </div>
                <Quote className="w-7 h-7 text-amber-300" />
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{leadership.headmaster.message}"
                </p>
              </div>
              <p className="text-xs text-slate-500 pt-6 mt-6 border-t border-slate-200">
                {leadership.headmaster.bio}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
