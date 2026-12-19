import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Home,
  Info,
  GraduationCap,
  Building,
  Trophy,
  FileImage,
  MessageSquareQuote,
  Calendar,
  Image as ImageIcon,
  Inbox,
  Mail,
  Images,
  Database,
  LogOut,
  ExternalLink,
  X
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const AdminSidebar = ({ isOpen, onClose }) => {
  const { data, adminLogout } = useSchool();
  const { settings } = data;
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin', icon: <LayoutDashboard className="w-4 h-4" />, end: true },
    { name: 'Website Settings', path: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
    { name: 'Homepage Management', path: '/admin/homepage', icon: <Home className="w-4 h-4" /> },
    { name: 'About School', path: '/admin/about', icon: <Info className="w-4 h-4" /> },
    { name: 'Academics Management', path: '/admin/academics', icon: <GraduationCap className="w-4 h-4" /> },
    { name: 'Facilities Management', path: '/admin/facilities', icon: <Building className="w-4 h-4" /> },
    { name: 'Top Achievers', path: '/admin/achievers', icon: <Trophy className="w-4 h-4" /> },
    { name: 'Achievers Posters', path: '/admin/poster', icon: <FileImage className="w-4 h-4" /> },
    { name: 'Principal & HM Messages', path: '/admin/leadership', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { name: 'News & Events', path: '/admin/news', icon: <Calendar className="w-4 h-4" /> },
    { name: 'Gallery Management', path: '/admin/gallery', icon: <ImageIcon className="w-4 h-4" /> },
    {
      name: 'Admissions Inbox',
      path: '/admin/admissions',
      icon: <Inbox className="w-4 h-4" />,
      badge: data.admissionEnquiries?.filter((e) => e.status === 'New').length || 0,
    },
    {
      name: 'Contact Messages',
      path: '/admin/contacts',
      icon: <Mail className="w-4 h-4" />,
      badge: data.contactMessages?.filter((m) => m.status === 'New').length || 0,
    },
    { name: 'Image Management', path: '/admin/images', icon: <Images className="w-4 h-4" /> },
    { name: 'Backup & Restore', path: '/admin/backup', icon: <Database className="w-4 h-4" /> },
  ];

  const handleLogout = async () => {
    await adminLogout();
    navigate('/admin/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 border border-amber-400 flex-shrink-0">
              <img
                src={settings.logo || '/logo.jpg'}
                alt="Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <h2 className="text-sm font-black text-white leading-tight">Admin Console</h2>
              <p className="text-[10px] text-amber-400 font-semibold tracking-wide">
                Gowtham High School
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`
              }
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.name}</span>
              </div>
              {item.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-950">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2 bg-slate-950/50">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Public Website</span>
          </a>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-rose-400 hover:text-white hover:bg-rose-600/80 rounded-xl transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>
    </>
  );
};
