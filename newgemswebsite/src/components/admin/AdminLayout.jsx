import React, { useState } from 'react';
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, ExternalLink } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { AdminSidebar } from './AdminSidebar';

export const AdminLayout = () => {
  const { isAdminAuthenticated, authLoading, cloudStatus, cloudError, adminCloudReady, refreshCloud, adminLogout } = useSchool();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-100">
        <p role="status" className="text-sm font-semibold text-slate-600">Verifying administrator access…</p>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  if (cloudStatus === 'error') {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-100 p-5">
        <div className="max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 text-center">
          <h2 className="font-bold text-slate-900">Unable to load website content</h2>
          <p role="alert" className="text-sm text-slate-600">{cloudError}</p>
          <div className="flex justify-center gap-3">
            <button onClick={refreshCloud} className="rounded-lg bg-sky-700 px-4 py-2 text-sm text-white">Retry</button>
            <button onClick={adminLogout} className="rounded-lg bg-slate-100 px-4 py-2 text-sm">Sign out</button>
          </div>
        </div>
      </div>
    );
  }

  if (cloudStatus !== 'ready' || !adminCloudReady) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-100">
        <p role="status" className="text-sm font-semibold text-slate-600">Loading website data from Supabase…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col antialiased">
      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex flex-col flex-1 min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
              aria-label="Open Sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs sm:text-sm font-bold text-slate-700 hidden sm:inline">
              Gowtham English Medium High School Content Management System
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => {
              if (window.confirm('Reload website data? Unsaved form edits will be lost.')) refreshCloud();
            }} className="hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 border border-slate-200">Refresh data</button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview Website</span>
            </Link>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center font-black text-xs shadow-sm">
                A
              </div>
              <span className="text-xs font-bold text-slate-800 hidden md:inline">
                Administrator
              </span>
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
