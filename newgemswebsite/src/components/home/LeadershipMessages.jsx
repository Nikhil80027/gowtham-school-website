import React, { useState } from 'react';
import { Quote, Award, BookOpen, GraduationCap, ArrowUpRight } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../common/Modal';

export const LeadershipMessages = () => {
  const { data } = useSchool();
  const { principal, headmaster } = data.leadership;
  const [selectedLeader, setSelectedLeader] = useState(null);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100/70 px-3 py-1 rounded-full">
            Guiding Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Words of Wisdom from Our Leadership
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Meet the academic visionaries shaping the holistic future of Gowtham High School.
          </p>
        </div>

        {/* 2 Message Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Principal Message */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-full -z-0 opacity-60 pointer-events-none" />

            <div>
              <div className="flex items-center gap-5 mb-6 relative z-10">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-sky-500 shadow-md flex-shrink-0 bg-slate-100">
                  <img
                    src={principal.photo}
                    alt={principal.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-sky-600 tracking-wider uppercase block">
                    Academic Leadership
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {principal.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{principal.designation}</p>
                  <p className="text-[11px] text-slate-400 font-medium">{principal.qualification}</p>
                </div>
              </div>

              {/* Message Quote */}
              <div className="relative z-10 space-y-3">
                <Quote className="w-8 h-8 text-sky-200" />
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic line-clamp-4">
                  "{principal.message}"
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                Gowtham High School Mylavaram
              </span>
              <button
                onClick={() => setSelectedLeader(principal)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 transition"
              >
                <span>Read Full Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Headmaster / Headmistress Message */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-0 opacity-60 pointer-events-none" />

            <div>
              <div className="flex items-center gap-5 mb-6 relative z-10">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-amber-500 shadow-md flex-shrink-0 bg-slate-100">
                  <img
                    src={headmaster.photo}
                    alt={headmaster.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-600 tracking-wider uppercase block">
                    Foundational Care & Pedagogy
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {headmaster.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{headmaster.designation}</p>
                  <p className="text-[11px] text-slate-400 font-medium">{headmaster.qualification}</p>
                </div>
              </div>

              {/* Message Quote */}
              <div className="relative z-10 space-y-3">
                <Quote className="w-8 h-8 text-amber-200" />
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic line-clamp-4">
                  "{headmaster.message}"
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                Gowtham High School Mylavaram
              </span>
              <button
                onClick={() => setSelectedLeader(headmaster)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-800 transition"
              >
                <span>Read Full Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Bio Full Modal */}
      {selectedLeader && (
        <Modal
          isOpen={!!selectedLeader}
          onClose={() => setSelectedLeader(null)}
          title={`Message from ${selectedLeader.designation}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <img
                src={selectedLeader.photo}
                alt={selectedLeader.name}
                className="w-16 h-16 rounded-xl object-cover border border-slate-200"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-lg">{selectedLeader.name}</h4>
                <p className="text-xs font-semibold text-sky-600">{selectedLeader.designation}</p>
                <p className="text-xs text-slate-500">{selectedLeader.qualification}</p>
              </div>
            </div>

            <div className="bg-sky-50/50 p-4 rounded-xl border border-sky-100">
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                "{selectedLeader.message}"
              </p>
            </div>

            {selectedLeader.bio && (
              <div>
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Professional Profile & Background
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedLeader.bio}</p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
};
