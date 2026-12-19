import React from 'react';
import {
  Users,
  GraduationCap,
  Trophy,
  Award,
  Sparkles,
  BookOpen,
  Star,
  CheckCircle2
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const StatsSection = () => {
  const { data } = useSchool();
  const stats = data.homepage?.stats || [];

  const iconMap = {
    Users: <Users className="w-7 h-7 text-sky-600" />,
    GraduationCap: <GraduationCap className="w-7 h-7 text-amber-600" />,
    Trophy: <Trophy className="w-7 h-7 text-emerald-600" />,
    Award: <Award className="w-7 h-7 text-orange-600" />,
    Sparkles: <Sparkles className="w-7 h-7 text-purple-600" />,
    BookOpen: <BookOpen className="w-7 h-7 text-sky-600" />,
    Star: <Star className="w-7 h-7 text-amber-600" />,
  };

  const colorStyles = [
    'border-sky-200 bg-sky-50/50 hover:border-sky-400',
    'border-amber-200 bg-amber-50/50 hover:border-amber-400',
    'border-emerald-200 bg-emerald-50/50 hover:border-emerald-400',
    'border-orange-200 bg-orange-50/50 hover:border-orange-400',
    'border-purple-200 bg-purple-50/50 hover:border-purple-400',
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100/70 px-3 py-1 rounded-full">
            Our Proud Milestones
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Excellence Defined in Numbers
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            A proven record of academic rigor, dedicated mentorship, and outstanding student achievements.
          </p>
        </div>

        {/* Responsive Grid for Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((item, index) => {
            const style = colorStyles[index % colorStyles.length];
            return (
              <div
                key={item.id || index}
                className={`p-6 rounded-2xl bg-white border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center flex flex-col items-center ${style}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mb-4 border border-slate-100">
                  {iconMap[item.icon] || <Trophy className="w-7 h-7 text-sky-600" />}
                </div>

                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-1 font-heading">
                  {item.number}
                </div>

                <h3 className="text-sm font-bold text-slate-800 mb-1">{item.title}</h3>

                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
