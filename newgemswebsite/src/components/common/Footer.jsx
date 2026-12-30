import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ShieldAlert,
  GraduationCap,
  Sparkles,
  Lock
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

// Clean SVG Icons for Social Media
const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7v-3h3V9.5C10 6.57 11.78 5 14.44 5c1.28 0 2.62.23 2.62.23v2.88h-1.48c-1.45 0-1.9.9-1.9 1.83V12h3.25l-.52 3H13.68v6.8c4.56-.93 8-4.96 8-9.8z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export const Footer = () => {
  const { data } = useSchool();
  const { settings } = data;

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-white p-0.5 border-2 border-amber-400 flex-shrink-0 shadow-lg">
                <img
                  src={settings.logo || '/logo.jpg'}
                  alt={settings.schoolName}
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.src = '/logo.jpg';
                  }}
                />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-base leading-tight">
                  {settings.schoolName}
                </h3>
                <p className="text-xs text-amber-400 font-semibold mt-0.5">
                  Sramayeva Jayathe • Mylavaram
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              Nurturing enlightened, disciplined, and resilient young minds through value-oriented,
              comprehensive English medium education since 2006.
            </p>

            <div className="pt-2">
              <span className="text-xs font-semibold text-sky-400 bg-sky-950/70 border border-sky-800/80 px-2.5 py-1 rounded-md inline-block">
                {settings.affiliation || 'Govt. Recognized High School'}
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.socialLinks?.facebook || '#'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={settings.socialLinks?.instagram || '#'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={settings.socialLinks?.youtube || '#'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition"
                aria-label="YouTube"
              >
                <YoutubeIcon />
              </a>
              <a
                href={settings.socialLinks?.twitter || '#'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-sky-500 pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> About Our School
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Academic Wings & Curriculum
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Campus Facilities
                </Link>
              </li>
              <li>
                <Link to="/achievers" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Top Achievers & Board Toppers
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Latest News & Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">›</span> Photo & Video Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Admissions & Important Pages */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
              Admissions & Info
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/admissions" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Admission Guidelines 2026-27
                </Link>
              </li>
              <li>
                <Link to="/admissions#procedure" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Step-by-Step Admission Procedure
                </Link>
              </li>
              <li>
                <Link to="/admissions#eligibility" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Age & Eligibility Criteria
                </Link>
              </li>
              <li>
                <Link to="/admissions#documents" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Required Documents Checklist
                </Link>
              </li>
              <li>
                <Link to="/admissions#faqs" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Frequently Asked Questions (FAQ)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">›</span> Campus Location & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Working Hours */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-amber-500 pl-2">
              Get In Touch
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">{settings.workingHours}</span>
              </div>
              <div className="pt-5">
                <p className="text-[11px] italic font-light text-slate-400">
                 Developed &amp; Designed by
                </p>
                <p className="text-xs font-light text-slate-300">
                    <a href="https://www.linkedin.com/in/sreepathinikhil/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 transition">Sreepathi Nikhil</a>
                </p>
                 </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Discreet Admin Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{settings.copyrightText}</p>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-slate-400 transition">
              Terms & Privacy
            </Link>
            <span className="text-slate-700">•</span>
            {/* Discreet Admin Login */}
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-300 hover:underline transition py-1 px-2 rounded hover:bg-slate-800"
              title="Restricted Staff Portal"
            >
              <Lock className="w-3 h-3 text-slate-500" />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
