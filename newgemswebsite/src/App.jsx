import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Academics } from './pages/Academics';
import { Facilities } from './pages/Facilities';
import { TopAchievers } from './pages/TopAchievers';
import { NewsEvents } from './pages/NewsEvents';
import { NewsDetail } from './pages/NewsDetail';
import { Gallery } from './pages/Gallery';
import { Admissions } from './pages/Admissions';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { DashboardOverview } from './pages/admin/DashboardOverview';
import { WebsiteSettings } from './pages/admin/WebsiteSettings';
import { HomepageMgmt } from './pages/admin/HomepageMgmt';
import { AboutMgmt } from './pages/admin/AboutMgmt';
import { AcademicsMgmt } from './pages/admin/AcademicsMgmt';
import { FacilitiesMgmt } from './pages/admin/FacilitiesMgmt';
import { AchieversMgmt } from './pages/admin/AchieversMgmt';
import { AchieversPosterMgmt } from './pages/admin/AchieversPosterMgmt';
import { LeadershipMgmt } from './pages/admin/LeadershipMgmt';
import { NewsMgmt } from './pages/admin/NewsMgmt';
import { GalleryMgmt } from './pages/admin/GalleryMgmt';
import { AdmissionsMgmt } from './pages/admin/AdmissionsMgmt';
import { ContactsMgmt } from './pages/admin/ContactsMgmt';
import { ImageMgmt } from './pages/admin/ImageMgmt';
import { BackupRestore } from './pages/admin/BackupRestore';

// Helper to scroll to top on page navigation
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
};

// Layout for Public Pages
const PublicLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toast />

        <Routes>
          {/* Public Website Routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <About />
              </PublicLayout>
            }
          />
          <Route
            path="/academics"
            element={
              <PublicLayout>
                <Academics />
              </PublicLayout>
            }
          />
          <Route
            path="/facilities"
            element={
              <PublicLayout>
                <Facilities />
              </PublicLayout>
            }
          />
          <Route
            path="/achievers"
            element={
              <PublicLayout>
                <TopAchievers />
              </PublicLayout>
            }
          />
          <Route
            path="/news"
            element={
              <PublicLayout>
                <NewsEvents />
              </PublicLayout>
            }
          />
          <Route
            path="/news/:id"
            element={
              <PublicLayout>
                <NewsDetail />
              </PublicLayout>
            }
          />
          <Route
            path="/gallery"
            element={
              <PublicLayout>
                <Gallery />
              </PublicLayout>
            }
          />
          <Route
            path="/admissions"
            element={
              <PublicLayout>
                <Admissions />
              </PublicLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicLayout>
                <Contact />
              </PublicLayout>
            }
          />

          {/* Admin Hidden Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Dashboard Protected Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="settings" element={<WebsiteSettings />} />
            <Route path="homepage" element={<HomepageMgmt />} />
            <Route path="about" element={<AboutMgmt />} />
            <Route path="academics" element={<AcademicsMgmt />} />
            <Route path="facilities" element={<FacilitiesMgmt />} />
            <Route path="achievers" element={<AchieversMgmt />} />
            <Route path="poster" element={<AchieversPosterMgmt />} />
            <Route path="leadership" element={<LeadershipMgmt />} />
            <Route path="news" element={<NewsMgmt />} />
            <Route path="gallery" element={<GalleryMgmt />} />
            <Route path="admissions" element={<AdmissionsMgmt />} />
            <Route path="contacts" element={<ContactsMgmt />} />
            <Route path="images" element={<ImageMgmt />} />
            <Route path="backup" element={<BackupRestore />} />
          </Route>

          {/* Fallback 404 */}
          <Route
            path="*"
            element={
              <PublicLayout>
                <NotFound />
              </PublicLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </SchoolProvider>
  );
}
