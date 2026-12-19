import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileImage,
  ArrowRight,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { MAX_ACHIEVERS_POSTERS } from '../../services/storage';
import { ImageUploader } from '../../components/admin/ImageUploader';

export const ImageMgmt = () => {
  const { data, achieversPosters, updateSettings, updateHomepage, updateLeadership, showToast } = useSchool();

  const handleUpdateLogo = (url) => {
    updateSettings({ logo: url });
    showToast('School logo updated site-wide!');
  };

  const handleUpdateHeroBg = (url) => {
    updateHomepage({
      hero: { ...data.homepage.hero, bgImage: url },
    });
    showToast('Hero background photo updated!');
  };

  const handleUpdateIntroPhoto = (url) => {
    updateHomepage({
      intro: { ...data.homepage.intro, photo: url },
    });
    showToast('Campus intro photo updated!');
  };

  const handleUpdatePrincipalPhoto = (url) => {
    updateLeadership({
      principal: { ...data.leadership.principal, photo: url },
    });
    showToast('Principal photograph updated!');
  };

  const handleUpdateHeadmasterPhoto = (url) => {
    updateLeadership({
      headmaster: { ...data.leadership.headmaster, photo: url },
    });
    showToast('Headmaster photograph updated!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Central Image Management</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Replace core visual identity assets across the website.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. School Logo */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">Official School Logo</h4>
            <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">
              Global Header & Footer
            </span>
          </div>
          <ImageUploader
            label="Replace School Crest / Logo"
            tag="site_logo"
            value={data.settings.logo}
            onChange={handleUpdateLogo}
            aspectRatio="aspect-square"
            recommended="Square format (500x500px)"
          />
        </div>

        {/* 2. Hero Banner Background */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">Hero Banner Campus View</h4>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Homepage Top
            </span>
          </div>
          <ImageUploader
            label="Replace Hero Background"
            tag="hero_bg"
            value={data.homepage.hero.bgImage}
            onChange={handleUpdateHeroBg}
            aspectRatio="aspect-video"
            recommended="1920x1080px landscape photo"
          />
        </div>

        {/* 3. School Intro Photo */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">School Introduction Photo</h4>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Homepage & About
            </span>
          </div>
          <ImageUploader
            label="Replace Welcome Photo"
            tag="intro_photo"
            value={data.homepage.intro.photo}
            onChange={handleUpdateIntroPhoto}
            aspectRatio="aspect-[4/3]"
          />
        </div>

        {/* 4. Principal Photo */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">Principal's Photograph</h4>
            <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
              Leadership Section
            </span>
          </div>
          <ImageUploader
            label="Replace Principal Portrait"
            tag="principal_photo"
            value={data.leadership.principal.photo}
            onChange={handleUpdatePrincipalPhoto}
            aspectRatio="aspect-[4/3]"
          />
        </div>

        {/* 5. Headmaster Photo */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm">Headmaster's Photograph</h4>
            <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full">
              Leadership Section
            </span>
          </div>
          <ImageUploader
            label="Replace Headmaster Portrait"
            tag="hm_photo"
            value={data.leadership.headmaster.photo}
            onChange={handleUpdateHeadmasterPhoto}
            aspectRatio="aspect-[4/3]"
          />
        </div>

        {/* 6. Top Achievers Posters */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="font-bold text-slate-900 text-sm">Top Achievers Posters</h4>
              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                {achieversPosters.length}/{MAX_ACHIEVERS_POSTERS}
              </span>
            </div>

            {achieversPosters.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center text-slate-400">
                <FileImage className="w-8 h-8 mx-auto mb-1 opacity-60" />
                <p className="text-xs font-semibold">No posters uploaded</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {achieversPosters.map((poster, idx) => (
                  <div
                    key={poster.id || idx}
                    className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[3/4] flex items-center justify-center p-1"
                  >
                    {poster.image && (
                      <img
                        src={poster.image}
                        alt={poster.title || `Poster ${idx + 1}`}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/admin/poster"
            className="w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
          >
            <span>Manage Posters</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
