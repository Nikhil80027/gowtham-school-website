import React, { useState } from 'react';
import { Save, MessageSquareQuote, UserCheck } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const LeadershipMgmt = () => {
  const { data, updateLeadership } = useSchool();
  const [form, setForm] = useState(JSON.parse(JSON.stringify(data.leadership)));

  const handlePrincipalChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      principal: { ...prev.principal, [field]: value },
    }));
  };

  const handleHeadmasterChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      headmaster: { ...prev.headmaster, [field]: value },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateLeadership(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Principal & Headmaster Messages</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Update executive leadership profiles, credentials, welcome messages, and photographs.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" />
          <span>Save Leadership Messages</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Principal Column */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <UserCheck className="w-5 h-5 text-sky-600" />
            <h3 className="text-base font-bold text-slate-900">Principal / Academic Director</h3>
          </div>

          <div className="space-y-4">
            <ImageUploader
              label="Principal Photograph"
              tag="principal_photo"
              value={form.principal.photo}
              onChange={(url) => handlePrincipalChange('photo', url)}
              aspectRatio="aspect-[4/3]"
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.principal.name || ''}
                onChange={(e) => handlePrincipalChange('name', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
                <input
                  type="text"
                  required
                  value={form.principal.designation || ''}
                  onChange={(e) => handlePrincipalChange('designation', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Academic Qualification</label>
                <input
                  type="text"
                  value={form.principal.qualification || ''}
                  onChange={(e) => handlePrincipalChange('qualification', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Welcome Message to Students & Parents</label>
              <textarea
                rows={4}
                required
                value={form.principal.message || ''}
                onChange={(e) => handlePrincipalChange('message', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Professional Bio / Experience Summary</label>
              <textarea
                rows={3}
                value={form.principal.bio || ''}
                onChange={(e) => handlePrincipalChange('bio', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>
          </div>
        </div>

        {/* Headmaster Column */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <UserCheck className="w-5 h-5 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">Headmaster / Headmistress</h3>
          </div>

          <div className="space-y-4">
            <ImageUploader
              label="Headmaster Photograph"
              tag="headmaster_photo"
              value={form.headmaster.photo}
              onChange={(url) => handleHeadmasterChange('photo', url)}
              aspectRatio="aspect-[4/3]"
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.headmaster.name || ''}
                onChange={(e) => handleHeadmasterChange('name', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Designation</label>
                <input
                  type="text"
                  required
                  value={form.headmaster.designation || ''}
                  onChange={(e) => handleHeadmasterChange('designation', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Academic Qualification</label>
                <input
                  type="text"
                  value={form.headmaster.qualification || ''}
                  onChange={(e) => handleHeadmasterChange('qualification', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Welcome Message to Students & Parents</label>
              <textarea
                rows={4}
                required
                value={form.headmaster.message || ''}
                onChange={(e) => handleHeadmasterChange('message', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Professional Bio / Experience Summary</label>
              <textarea
                rows={3}
                value={form.headmaster.bio || ''}
                onChange={(e) => handleHeadmasterChange('bio', e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
