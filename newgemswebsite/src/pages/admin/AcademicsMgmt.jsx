import React, { useState } from 'react';
import { Save, Plus, Trash2, GraduationCap, Calendar, Layers, Image as ImageIcon } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const AcademicsMgmt = () => {
  const { data, updateAcademics } = useSchool();
  const [form, setForm] = useState(JSON.parse(JSON.stringify(data.academics)));

  const handleLevelChange = (index, field, value) => {
    const levels = [...(form.levels || [])];
    levels[index] = { ...levels[index], [field]: value };
    setForm((prev) => ({ ...prev, levels }));
  };

  const handleCalendarChange = (index, field, value) => {
    const calendar = [...(form.academicCalendar || [])];
    calendar[index] = { ...calendar[index], [field]: value };
    setForm((prev) => ({ ...prev, academicCalendar: calendar }));
  };

  const handleAddCalendar = () => {
    setForm((prev) => ({
      ...prev,
      academicCalendar: [...(prev.academicCalendar || []), { month: 'New Month', event: 'New Event/Exam' }],
    }));
  };

  const handleRemoveCalendar = (index) => {
    setForm((prev) => ({
      ...prev,
      academicCalendar: prev.academicCalendar.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAcademics(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Academics & Wings Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Update pedagogical standards, subjects, curriculum descriptions, and annual academic calendar.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" />
          <span>Save Academic Content</span>
        </button>
      </div>

      {/* Academic Wings */}
      <div className="space-y-6">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-600" />
          <span>Academic Wings (Pre-Primary, Primary, Upper Primary, Secondary)</span>
        </h3>

        <div className="space-y-6">
          {form.levels?.map((level, idx) => (
            <div key={level.id || idx} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-black uppercase tracking-wider text-sky-700">
                  Wing #{idx + 1}: {level.title}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">ID: {level.id}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Wing Title & Grades</label>
                  <input
                    type="text"
                    value={level.title}
                    onChange={(e) => handleLevelChange(idx, 'title', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Target Age Group</label>
                  <input
                    type="text"
                    value={level.ageGroup}
                    onChange={(e) => handleLevelChange(idx, 'ageGroup', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Curriculum Standard</label>
                  <input
                    type="text"
                    value={level.curriculum}
                    onChange={(e) => handleLevelChange(idx, 'curriculum', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Pedagogical Description</label>
                  <textarea
                    rows={2}
                    value={level.description}
                    onChange={(e) => handleLevelChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>

                <div className="md:col-span-3">
                  <ImageUploader
                    label="Wing Illustration Photograph"
                    tag={`level_${level.id}`}
                    value={level.image}
                    onChange={(url) => handleLevelChange(idx, 'image', url)}
                    aspectRatio="aspect-[16/9]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Annual Academic Calendar Editor */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Annual Academic Calendar & Exam Schedule</span>
          </h3>
          <button
            type="button"
            onClick={handleAddCalendar}
            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-xs rounded-xl transition flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Month Entry
          </button>
        </div>

        <div className="space-y-3">
          {form.academicCalendar?.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Month (e.g. June)"
                value={item.month}
                onChange={(e) => handleCalendarChange(i, 'month', e.target.value)}
                className="w-32 px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-slate-50"
              />
              <input
                type="text"
                placeholder="Event / Assessment (e.g. Formative Assessment - 1)"
                value={item.event}
                onChange={(e) => handleCalendarChange(i, 'event', e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
              <button
                type="button"
                onClick={() => handleRemoveCalendar(i)}
                className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
