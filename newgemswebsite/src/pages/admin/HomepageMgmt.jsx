import React, { useState } from 'react';
import { Save, Eye, Home, Sparkles, BarChart3, Plus, Trash2 } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const HomepageMgmt = () => {
  const { data, updateHomepage } = useSchool();
  const [form, setForm] = useState(JSON.parse(JSON.stringify(data.homepage)));

  const handleHeroChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };

  const handleIntroChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      intro: { ...prev.intro, [field]: value },
    }));
  };

  const handleIntroPointChange = (index, value) => {
    const updated = [...(form.intro.points || [])];
    updated[index] = value;
    setForm((prev) => ({
      ...prev,
      intro: { ...prev.intro, points: updated },
    }));
  };

  const handleAddIntroPoint = () => {
    setForm((prev) => ({
      ...prev,
      intro: { ...prev.intro, points: [...(prev.intro.points || []), ''] },
    }));
  };

  const handleRemoveIntroPoint = (index) => {
    setForm((prev) => ({
      ...prev,
      intro: { ...prev.intro, points: prev.intro.points.filter((_, i) => i !== index) },
    }));
  };

  const handleStatChange = (index, field, value) => {
    const updated = [...(form.stats || [])];
    updated[index] = { ...updated[index], [field]: value };
    setForm((prev) => ({ ...prev, stats: updated }));
  };

  const handleCtaChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      ctaBanner: { ...prev.ctaBanner, [field]: value },
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateHomepage(form);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Homepage Content Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Customize hero banner, welcome narrative, school statistics, and admission banners.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            <span>Preview Home</span>
          </a>

          <button
            type="submit"
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save All Changes</span>
          </button>
        </div>
      </div>

      {/* 1. Hero Banner Editor */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Home className="w-4 h-4 text-sky-600" />
          <span>Section A: Hero Banner Setup</span>
        </h3>

        <div className="space-y-4">
          <ImageUploader
            label="Hero Banner Background Photograph"
            tag="hero_bg"
            value={form.hero.bgImage}
            onChange={(url) => handleHeroChange('bgImage', url)}
            aspectRatio="aspect-video"
            recommended="High-resolution campus photo (1920x1080px)"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Hero Main Title / Headline</label>
              <input
                type="text"
                value={form.hero.title || ''}
                onChange={(e) => handleHeroChange('title', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Hero Subtitle / 2-Line Introduction</label>
              <textarea
                rows={2}
                value={form.hero.subtitle || ''}
                onChange={(e) => handleHeroChange('subtitle', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Button Text</label>
              <input
                type="text"
                value={form.hero.ctaPrimaryText || ''}
                onChange={(e) => handleHeroChange('ctaPrimaryText', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Secondary Button Text</label>
              <input
                type="text"
                value={form.hero.ctaSecondaryText || ''}
                onChange={(e) => handleHeroChange('ctaSecondaryText', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. School Intro Split Section Editor */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Section B: Welcome & School Introduction</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <ImageUploader
            label="Introduction Photograph"
            tag="intro_photo"
            value={form.intro.photo}
            onChange={(url) => handleIntroChange('photo', url)}
            aspectRatio="aspect-[4/3]"
          />

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Top Badge Label</label>
              <input
                type="text"
                value={form.intro.badge || ''}
                onChange={(e) => handleIntroChange('badge', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Welcome Headline</label>
              <input
                type="text"
                value={form.intro.title || ''}
                onChange={(e) => handleIntroChange('title', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Experience Years Text</label>
              <input
                type="text"
                value={form.intro.experienceYears || ''}
                onChange={(e) => handleIntroChange('experienceYears', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description Narrative</label>
              <textarea
                rows={3}
                value={form.intro.description || ''}
                onChange={(e) => handleIntroChange('description', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-700">Highlights / Checkpoints</label>
                <button
                  type="button"
                  onClick={handleAddIntroPoint}
                  className="text-xs text-sky-600 font-bold hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Point
                </button>
              </div>

              <div className="space-y-2">
                {form.intro.points?.map((pt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={pt}
                      onChange={(e) => handleIntroPointChange(i, e.target.value)}
                      className="flex-1 px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveIntroPoint(i)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. School Statistics Cards Editor */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          <span>Section C: School Statistics Cards</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {form.stats?.map((stat, i) => (
            <div key={stat.id || i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase">Card #{i + 1}</span>
              <div>
                <label className="block text-[11px] font-bold text-slate-600">Metric Value / Number</label>
                <input
                  type="text"
                  value={stat.number}
                  onChange={(e) => handleStatChange(i, 'number', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-black rounded-lg border border-slate-200 bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600">Metric Title</label>
                <input
                  type="text"
                  value={stat.title}
                  onChange={(e) => handleStatChange(i, 'title', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600">Short Sub-caption</label>
                <input
                  type="text"
                  value={stat.description}
                  onChange={(e) => handleStatChange(i, 'description', e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Admission CTA Banner Editor */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900">Section H: Admission Call-To-Action Banner</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Badge Text</label>
            <input
              type="text"
              value={form.ctaBanner?.badge || ''}
              onChange={(e) => handleCtaChange('badge', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Direct Helpdesk Phone</label>
            <input
              type="text"
              value={form.ctaBanner?.phone || ''}
              onChange={(e) => handleCtaChange('phone', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Main Heading</label>
            <input
              type="text"
              value={form.ctaBanner?.heading || ''}
              onChange={(e) => handleCtaChange('heading', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Banner Description</label>
            <textarea
              rows={2}
              value={form.ctaBanner?.description || ''}
              onChange={(e) => handleCtaChange('description', e.target.value)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-lg transition flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Homepage Changes</span>
        </button>
      </div>
    </form>
  );
};
