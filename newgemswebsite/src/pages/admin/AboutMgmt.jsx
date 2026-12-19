import React, { useState } from 'react';
import { Save, Plus, Trash2, Info, Eye } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const AboutMgmt = () => {
  const { data, updateAbout } = useSchool();
  const [form, setForm] = useState(JSON.parse(JSON.stringify(data.about)));

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field, index, value) => {
    const arr = [...(form[field] || [])];
    arr[index] = value;
    setForm((prev) => ({ ...prev, [field]: arr }));
  };

  const handleAddItem = (field) => {
    setForm((prev) => ({ ...prev, [field]: [...(prev[field] || []), ''] }));
  };

  const handleRemoveItem = (field, index) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAbout(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">About School Information</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage founding history, institutional vision & mission, philosophy, and accolades.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" />
          <span>Save About Info</span>
        </button>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Founding History Narrative</label>
          <textarea
            rows={4}
            value={form.history || ''}
            onChange={(e) => handleChange('history', e.target.value)}
            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Institutional Vision</label>
            <textarea
              rows={3}
              value={form.vision || ''}
              onChange={(e) => handleChange('vision', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Institutional Mission</label>
            <textarea
              rows={3}
              value={form.mission || ''}
              onChange={(e) => handleChange('mission', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Educational Philosophy ('Sramayeva Jayathe')</label>
          <textarea
            rows={3}
            value={form.philosophy || ''}
            onChange={(e) => handleChange('philosophy', e.target.value)}
            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Objectives */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Academic Objectives & Cornerstones
            </label>
            <button
              type="button"
              onClick={() => handleAddItem('objectives')}
              className="text-xs text-sky-600 font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Objective
            </button>
          </div>

          <div className="space-y-2">
            {form.objectives?.map((obj, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={obj}
                  onChange={(e) => handleArrayChange('objectives', i, e.target.value)}
                  className="flex-1 px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveItem('objectives', i)}
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              School Achievements & Accolades
            </label>
            <button
              type="button"
              onClick={() => handleAddItem('achievements')}
              className="text-xs text-amber-600 font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Achievement
            </button>
          </div>

          <div className="space-y-2">
            {form.achievements?.map((ach, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={ach}
                  onChange={(e) => handleArrayChange('achievements', i, e.target.value)}
                  className="flex-1 px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveItem('achievements', i)}
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
};
