import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Filter,
  Medal,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { AchieversPostersList } from '../components/home/AchieversPostersList';

export const TopAchievers = () => {
  const { data, achieversPosters } = useSchool();
  const achievers = data.achievers || [];

  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedExam, setSelectedExam] = useState('All');

  // Sort achievers by order
  const sortedAchievers = useMemo(() => {
    return [...achievers].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [achievers]);

  // Extract unique filter options
  const years = useMemo(() => {
    const list = Array.from(new Set(sortedAchievers.map((a) => a.year).filter(Boolean)));
    return ['All', ...list];
  }, [sortedAchievers]);

  const classes = useMemo(() => {
    const list = Array.from(new Set(sortedAchievers.map((a) => a.grade).filter(Boolean)));
    return ['All', ...list];
  }, [sortedAchievers]);

  const exams = useMemo(() => {
    const list = Array.from(new Set(sortedAchievers.map((a) => a.exam).filter(Boolean)));
    return ['All', ...list];
  }, [sortedAchievers]);

  // Filter achievers
  const filteredAchievers = sortedAchievers.filter((a) => {
    const matchYear = selectedYear === 'All' || a.year === selectedYear;
    const matchClass = selectedClass === 'All' || a.grade === selectedClass;
    const matchExam = selectedExam === 'All' || a.exam === selectedExam;
    return matchYear && matchClass && matchExam;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-slate-900 bg-white/40 px-4 py-1.5 rounded-full inline-block mb-4">
            Wall of Fame
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Our Academic & Board Achievers
          </h1>
          <p className="text-base sm:text-lg text-slate-900/90 max-w-2xl mx-auto mt-4 font-medium">
            Celebrating the stellar milestones of students who demonstrated extraordinary dedication, academic mastery, and leadership.
          </p>
        </div>
      </section>

      {/* Prominent Top Achievers Posters Section – Vertically Stacked, Hidden When Empty */}
      {achieversPosters.some((p) => Boolean(p?.image)) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 mb-8">
          <AchieversPostersList posters={achieversPosters} variant="page" />
        </section>
      )}

      {/* Filter Toolbar */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <Filter className="w-4 h-4 text-sky-600" />
              <span>Filter Achievers:</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Year Filter */}
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="All">All Academic Years</option>
                {years.filter((y) => y !== 'All').map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>

              {/* Class Filter */}
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="All">All Grades / Classes</option>
                {classes.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              {/* Exam Filter */}
              <select
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="All">All Examinations</option>
                {exams.filter((ex) => ex !== 'All').map((ex) => (
                  <option key={ex} value={ex}>{ex}</option>
                ))}
              </select>

              {(selectedYear !== 'All' || selectedClass !== 'All' || selectedExam !== 'All') && (
                <button
                  onClick={() => {
                    setSelectedYear('All');
                    setSelectedClass('All');
                    setSelectedExam('All');
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline px-2"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Student Cards Grid (3:4 aspect ratio) */}
          {filteredAchievers.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
              <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-700">No Achievers Found</h3>
              <p className="text-xs text-slate-500 mt-1">Try adjusting the filter criteria above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredAchievers.map((student, idx) => (
                <div
                  key={student.id || idx}
                  className="group bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1.5"
                >
                  {/* Portrait 3:4 aspect ratio photo */}
                  <div className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                    <img
                      src={student.photo}
                      alt={student.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80';
                      }}
                    />

                    {/* Score Bar at bottom of photo */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-900/90 backdrop-blur-md text-white p-2.5 rounded-2xl flex items-center justify-between border border-white/10 shadow-lg">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-amber-400 block leading-tight">
                          Marks
                        </span>
                        <span className="text-xs font-black">{student.marks}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-black text-emerald-400">{student.percentage}</span>
                      </div>
                    </div>

                    {/* Order badge */}
                    <div className="absolute top-2.5 right-2.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Medal className="w-3 h-3 text-slate-950" />
                      <span>#{student.order || idx + 1}</span>
                    </div>

                    {/* Year badge */}
                    <div className="absolute top-2.5 left-2.5 bg-slate-900/70 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {student.year || '2024-25'}
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="font-black text-slate-900 text-lg group-hover:text-sky-600 transition truncate">
                        {student.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">{student.grade}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <span className="inline-block px-2.5 py-1 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/60 w-full text-center truncate">
                        {student.achievement}
                      </span>
                      <p className="text-[11px] text-slate-400 text-center mt-1.5 truncate">
                        {student.exam}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
