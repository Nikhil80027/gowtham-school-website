import React from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { SchoolIntro } from '../components/home/SchoolIntro';
import { StatsSection } from '../components/home/StatsSection';
import { AchieversSection } from '../components/home/AchieversSection';
import { LeadershipMessages } from '../components/home/LeadershipMessages';
import { LatestNews } from '../components/home/LatestNews';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { AdmissionCTA } from '../components/home/AdmissionCTA';

export const Home = () => {
  return (
    <div className="space-y-0">
      {/* Section A: Hero Banner */}
      <HeroBanner />

      {/* Section B: School Introduction */}
      <SchoolIntro />

      {/* Section C: School Statistics */}
      <StatsSection />

      {/* Section D: Top Achievers */}
      <AchieversSection />

      {/* Section E: Principal & Headmaster Messages */}
      <LeadershipMessages />

      {/* Section F: Latest News and Events */}
      <LatestNews />

      {/* Section G: School Gallery Preview */}
      <GalleryPreview />

      {/* Section H: Admission Call to Action */}
      <AdmissionCTA />
    </div>
  );
};
