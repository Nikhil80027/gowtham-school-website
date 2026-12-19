import React from 'react';
import { Link } from 'react-router-dom';
import {
  Inbox,
  Mail,
  Calendar,
  Image as ImageIcon,
  Trophy,
  Users,
  ArrowRight,
  Sparkles,
  Database,
  ExternalLink,
  PlusCircle,
  FileImage,
  Settings,
  ShieldCheck
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const DashboardOverview = () => {
  const { data, achieversPosters } = useSchool();

  const totalEnquiries = data.admissionEnquiries?.length || 0;
  const newEnquiries = data.admissionEnquiries?.filter((e) => e.status === 'New').length || 0;
  const totalContacts = data.contactMessages?.length || 0;
  const newContacts = data.contactMessages?.filter((m) => m.status === 'New').length || 0;
  const totalNews = data.newsAndEvents?.length || 0;
  const totalGallery = data.gallery?.length || 0;
  const totalAchievers = data.achievers?.length || 0;
  const totalFacilities = data.facilities?.length || 0;
  const totalPosters = achieversPosters?.length || 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-sky-800 via-sky-700 to-indigo-900 text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider border border-white/15">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Control Center Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome to School Administration
          </h1>
          <p className="text-xs sm:text-sm text-sky-100 max-w-xl">
            Manage public website content, update board achievers, review incoming admission enquiries, and maintain campus galleries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/admissions"
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow transition flex items-center gap-1.5"
          >
            <Inbox className="w-4 h-4" />
            <span>Enquiries ({newEnquiries} New)</span>
          </Link>

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition flex items-center gap-1.5"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Live Site</span>
          </a>
        </div>
      </div>

      {/* 6 Metric KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Enquiries */}
        <Link
          to="/admin/admissions"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-sky-50 text-sky-600 group-hover:scale-110 transition">
              <Inbox className="w-5 h-5" />
            </span>
            {newEnquiries > 0 && (
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">
                {newEnquiries} New
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalEnquiries}</span>
            <span className="text-xs font-semibold text-slate-500">Admissions</span>
          </div>
        </Link>

        {/* Contacts */}
        <Link
          to="/admin/contacts"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-purple-50 text-purple-600 group-hover:scale-110 transition">
              <Mail className="w-5 h-5" />
            </span>
            {newContacts > 0 && (
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">
                {newContacts} New
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalContacts}</span>
            <span className="text-xs font-semibold text-slate-500">Messages</span>
          </div>
        </Link>

        {/* Achievers */}
        <Link
          to="/admin/achievers"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-amber-50 text-amber-600 group-hover:scale-110 transition">
              <Trophy className="w-5 h-5" />
            </span>
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalAchievers}</span>
            <span className="text-xs font-semibold text-slate-500">Achievers</span>
          </div>
        </Link>

        {/* News & Events */}
        <Link
          to="/admin/news"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition">
              <Calendar className="w-5 h-5" />
            </span>
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalNews}</span>
            <span className="text-xs font-semibold text-slate-500">News & Events</span>
          </div>
        </Link>

        {/* Gallery */}
        <Link
          to="/admin/gallery"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-pink-50 text-pink-600 group-hover:scale-110 transition">
              <ImageIcon className="w-5 h-5" />
            </span>
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalGallery}</span>
            <span className="text-xs font-semibold text-slate-500">Albums</span>
          </div>
        </Link>

        {/* Facilities */}
        <Link
          to="/admin/facilities"
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-cyan-50 text-cyan-600 group-hover:scale-110 transition">
              <Users className="w-5 h-5" />
            </span>
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 block">{totalFacilities}</span>
            <span className="text-xs font-semibold text-slate-500">Facilities</span>
          </div>
        </Link>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900">Quick Content Actions</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Link
            to="/admin/achievers"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <Trophy className="w-5 h-5 text-amber-500 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Add Achiever</span>
          </Link>

          <Link
            to="/admin/poster"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <FileImage className="w-5 h-5 text-sky-500 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Posters ({totalPosters}/4)</span>
          </Link>

          <Link
            to="/admin/news"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <Calendar className="w-5 h-5 text-emerald-500 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Post News/Event</span>
          </Link>

          <Link
            to="/admin/gallery"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <ImageIcon className="w-5 h-5 text-pink-500 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Upload Album</span>
          </Link>

          <Link
            to="/admin/settings"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <Settings className="w-5 h-5 text-slate-600 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Site Settings</span>
          </Link>

          <Link
            to="/admin/backup"
            className="p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition text-center flex flex-col items-center group"
          >
            <Database className="w-5 h-5 text-purple-500 mb-1.5 group-hover:scale-110 transition" />
            <span className="text-xs font-bold text-slate-800">Backup Data</span>
          </Link>
        </div>
      </div>

      {/* Two Column Section: Recent Admission Enquiries & Local Storage Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Enquiries Preview */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Admission Enquiries</h3>
              <p className="text-xs text-slate-500">Latest recorded admission enquiries</p>
            </div>
            <Link
              to="/admin/admissions"
              className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data.admissionEnquiries?.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No admission enquiries recorded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.admissionEnquiries?.slice(0, 4).map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block text-sm">
                      {enq.studentName} ({enq.applyingClass})
                    </span>
                    <span className="text-slate-500">Parent: {enq.parentName} • {enq.phone}</span>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                      enq.status === 'New'
                        ? 'bg-amber-100 text-amber-800'
                        : enq.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Data & Backup Quick Card */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-sky-600" />
              <h3 className="text-base font-bold text-slate-900">Data & Backup</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Export regular backups to keep a safe copy of your school website records, posters, and uploaded media.
            </p>

            <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 font-medium">Website Records:</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Saved
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 font-medium">Uploaded Posters:</span>
                <span className="font-bold text-sky-700">{totalPosters}/4</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 font-medium">Auto-Save:</span>
                <span className="font-bold text-sky-600">Enabled</span>
              </div>
            </div>
          </div>

          <Link
            to="/admin/backup"
            className="w-full py-2.5 px-3 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl shadow text-center transition block"
          >
            Open Backup & Restore
          </Link>
        </div>
      </div>
    </div>
  );
};
