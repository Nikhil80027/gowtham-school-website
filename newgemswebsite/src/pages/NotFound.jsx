import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-slate-50">
      <div className="text-7xl sm:text-8xl font-black text-sky-600 mb-2 font-heading">404</div>
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">Page Not Found</h1>
      <p className="text-xs sm:text-sm text-slate-500 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 text-white font-bold text-xs shadow hover:bg-sky-700 transition"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-200 text-slate-800 font-bold text-xs hover:bg-slate-300 transition"
        >
          <span>Contact School</span>
        </Link>
      </div>
    </div>
  );
};
