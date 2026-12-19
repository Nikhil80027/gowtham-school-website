import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ArrowRight, Medal } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { AchieversPostersList } from './AchieversPostersList';

export const AchieversSection = () => {
  const { data, achieversPosters } = useSchool();
  const achievers = data.achievers || [];

  // Sort achievers by order attribute
  const sortedAchievers = [...achievers].sort((a, b) => (a.order || 0) - (b.order || 0));

  // Filter achievers to show on home (or fallback to first 5 in sorted order)
  const homeAchievers = sortedAchievers.filter((a) => a.showOnHome);
  const displayList = (homeAchievers.length > 0 ? homeAchievers : sortedAchievers).slice(0, 5);

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200 mb-3">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Pride of Gowtham High School</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Star Achievers & Board Toppers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Saluting the relentless dedication, discipline, and exemplary academic triumphs of our outstanding students.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/achievers"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 transition shadow-md"
            >
              <span>View All Achievers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Achievers Student Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {displayList.map((student, index) => (
            <div
              key={student.id || index}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1"
            >
              {/* Student Portrait Image: Strictly 3:4 Aspect Ratio */}
              <div className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80';
                  }}
                />

                {/* Score Pill Overlay */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-900/85 backdrop-blur-md text-white p-2 rounded-xl flex items-center justify-between border border-white/10 shadow-lg">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-400 block leading-tight">
                      Marks Scored
                    </span>
                    <span className="text-xs font-black tracking-wide">{student.marks}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-emerald-400">{student.percentage}</span>
                  </div>
                </div>

                {/* Rank Badge */}
                <div className="absolute top-2.5 right-2.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Medal className="w-3 h-3 text-slate-950" />
                  <span>#{student.order || index + 1}</span>
                </div>
              </div>

              {/* Student Info Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base group-hover:text-sky-600 transition truncate">
                    {student.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">{student.grade}</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-100 w-full text-center truncate">
                    {student.achievement}
                  </span>
                  <p className="text-[10px] text-slate-400 text-center mt-1 truncate">
                    {student.exam}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Top Achievers Posters – Vertically Stacked, Hidden When Empty */}
        <AchieversPostersList posters={achieversPosters} variant="home" />
      </div>
    </section>
  );
};
