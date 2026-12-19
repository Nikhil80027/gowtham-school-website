import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  Mail,
  ChevronDown,
  GraduationCap,
  Sparkles,
  Award,
  BookOpen,
  Calendar,
  Shield,
  ArrowRight
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const Navbar = () => {
  const { data } = useSchool();
  const { settings } = data;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [academicsDropdown, setAcademicsDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAcademicsDropdown(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    {
      name: 'Academics',
      path: '/academics',
      hasDropdown: true,
      subItems: [
        { name: 'Academic Wings (Pre-Primary to 10th)', path: '/academics' },
        { name: 'Teaching Methodology', path: '/academics#methodology' },
        { name: 'Academic Calendar & Exams', path: '/academics#calendar' },
      ],
    },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Top Achievers', path: '/achievers' },
    { name: 'News & Events', path: '/news' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Utility Bar */}
      <div className="bg-sky-950 text-sky-100 text-xs py-2 px-3 sm:px-5 lg:px-6 xl:px-8 border-b border-sky-900/50 hidden md:block">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{settings.email}</span>
            </a>
            <span className="text-sky-300/80 pl-2 border-l border-sky-800">
              {settings.affiliation || 'Govt. Recognized High School'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-amber-300 font-medium tracking-wide flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Admissions Open 2026-27
            </span>
            <Link
              to="/admissions"
              className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-400 text-slate-900 hover:bg-amber-300 transition"
            >
              Apply Online
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
            : 'bg-white shadow-sm py-2.5 sm:py-3'
        }`}
      >
        <div className="w-full px-3 sm:px-5 lg:px-6 xl:px-8 flex items-center justify-between gap-2 lg:gap-4">
          {/* Logo & School Name - Left Aligned */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0 min-w-0">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 lg:w-13 lg:h-13 rounded-full overflow-hidden border-2 border-sky-600 shadow-sm bg-white p-0.5 flex-shrink-0 group-hover:scale-105 transition transform">
              <img
                src={settings.logo || '/logo.jpg'}
                alt={settings.schoolName}
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  e.target.src = '/logo.jpg';
                }}
              />
            </div>
            <div className="flex flex-col min-w-0 justify-center">
              <span className="font-extrabold text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-slate-900 tracking-tight leading-tight group-hover:text-sky-600 transition whitespace-nowrap">
                {settings.schoolName || 'Gowtham English Medium High School'}
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-bold text-amber-600 tracking-wider uppercase mt-0.5 leading-tight whitespace-nowrap truncate max-w-[210px] sm:max-w-none">
                {settings.tagline || 'SRAMAYE JAYATHE – EXCELLENCE THROUGH HARD WORK & CHARACTER'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5 flex-shrink-0">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setAcademicsDropdown(true)}
                    onMouseLeave={() => setAcademicsDropdown(false)}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center gap-1 px-2.5 2xl:px-3 py-2 text-xs 2xl:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                          isActive
                            ? 'text-sky-600 bg-sky-50 font-bold'
                            : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                        }`
                      }
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          academicsDropdown ? 'rotate-180' : ''
                        }`}
                      />
                    </NavLink>

                    {/* Dropdown Menu */}
                    {academicsDropdown && (
                      <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-2 space-y-1">
                          {link.subItems.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              className="block px-3 py-2 text-xs font-medium text-slate-700 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-2.5 2xl:px-3 py-2 text-xs 2xl:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                      isActive
                        ? 'text-sky-600 bg-sky-50 shadow-sm font-bold'
                        : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              );
            })}
          </div>

          {/* Admission Enquiry Button (CTA) */}
          <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1.5 2xl:gap-2 px-3.5 2xl:px-4 py-2 text-xs 2xl:text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-2 flex-shrink-0">
            <Link
              to="/admissions"
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-white bg-sky-600 rounded-lg shadow whitespace-nowrap"
            >
              Enquire
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-sky-600 hover:bg-slate-100 rounded-xl transition"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fadeIn max-h-[85vh] overflow-y-auto">
          <div className="pb-2 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Navigation Menu
            </p>
          </div>

          <div className="grid gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-sky-600 text-white shadow'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-sky-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <Link
              to="/admissions"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md text-sm transition"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply for Admission (2026-27)</span>
            </Link>

            <div className="p-3 bg-slate-50 rounded-xl space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <span>{settings.email}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
