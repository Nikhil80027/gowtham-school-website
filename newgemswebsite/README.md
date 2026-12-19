# Gowtham English Medium High School — Official Portal & Admin Dashboard

> **Motto:** *Sramayeva Jayathe* (Victory Belongs to Hard Work)  
> **Location:** Mylavaram - 521230, NTR District, Andhra Pradesh, India  
> **Established:** 1998 | Recognized by Govt. of Andhra Pradesh

A complete, modern, responsive educational web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**. The application features an interactive public school portal alongside a hidden, fully functional **Admin Content Management Dashboard** backed by client-side persistence (**IndexedDB** for high-resolution images and **LocalStorage** for settings and form enquiries).

---

## 🌟 Key Highlights & Features

### 1. Public School Website
- **Sticky Institutional Header**:
  - Official school emblem (Buddha crest - Gowtham High School, Mylavaram).
  - Multi-level responsive navigation with active link highlighting.
  - Quick utility top-bar with direct phone, email, and board affiliation badges.
  - "Admission Enquiry" quick action CTA button.
  - Mobile touch drawer navigation.
- **Section A: Hero Banner**:
  - Immersive campus imagery with dark transparent overlay.
  - Educational headline, two-line mission statement, and dual CTA action buttons.
  - 100% editable via Admin Dashboard.
- **Section B: Welcome & School Introduction**:
  - Split layout with school photography and "28+ Years of Excellence" experience badge.
  - Institutional overview, checkpoints, and direct link to the About Us page.
- **Section C: School Statistics Cards**:
  - 5 interactive milestone cards (Total Student Strength, Experienced Faculty, Highest Academic Score, Pass Percentage, Years of Excellence).
- **Section D: Top Achievers & Board Toppers**:
  - **Strict 3:4 portrait aspect ratio** student photograph cards with uniform dimensions.
  - Marks obtained, percentage, and state/mandal ranks.
  - **Felicitation Poster Viewer**: Prominent teaser and full interactive modal lightbox viewer.
- **Section E: Leadership Column**:
  - Distinct message cards for **Principal Sri. K. Venkateswara Rao** and **Headmistress Smt. P. Sarada Devi** with expandable bio modals.
- **Section F: Latest News & Celebrations**:
  - 3 latest published events with categories, dates, and full multi-photo story view.
- **Section G: School Gallery Preview**:
  - 6-image curated grid linking to the full interactive Lightbox viewer.
- **Section H: Admission Call to Action Banner**:
  - Direct admission helpline, highlighted USPs, and immediate application trigger.
- **Section I: Professional Footer**:
  - Campus address, contact coordinates, school timings, navigation links, and a **small discreet Admin Login link** at the very bottom.

---

### 2. Comprehensive Pages
1. **Home (`/`)**: All 8 homepage sections cleanly orchestrated.
2. **About Us (`/about`)**: School introduction, history timeline (1998–present), vision, mission, educational philosophy, objectives, accolades, and leadership biographies.
3. **Academics (`/academics`)**:
   - Tabbed wing exploration: Pre-Primary (Playgroup to UKG), Primary (1-5), Upper Primary (6-7), and Secondary (8-10).
   - Core subjects, pedagogical highlights, learning objectives, CCE examination system, and interactive **Annual Academic Calendar**.
4. **Campus Facilities (`/facilities`)**:
   - 10 modern facilities (Smart Classrooms, Science Labs, Computer Lab, Central Library, Sports Complex, GPS School Fleet, RO Water, Performing Arts Studio, CCTV Security).
5. **Top Achievers (`/achievers`)**:
   - All student achievers with 3:4 portraits.
   - Dynamic filters by **Academic Year**, **Class / Grade**, and **Examination**.
   - Official felicitation results poster viewer.
6. **News & Events (`/news` & `/news/:id`)**:
   - Filterable announcements and celebrations.
   - Dedicated detail page supporting **up to 10 high-resolution photographs per event** with fullscreen Lightbox navigation.
7. **School Gallery (`/gallery`)**:
   - Category filtering (Campus, Cultural, Sports, Academics, Pre-Primary, Trips).
   - Album cards with cover photos and thumbnail counts.
   - Lightbox viewer supporting keyboard arrows (`←`, `→`), zoom in/out, and full image strip.
8. **Admissions (`/admissions`)**:
   - Admission announcements, 4-step procedure, age eligibility matrix, document checklist, fee policy, and interactive FAQs.
   - **Admission Enquiry Form**: Validated submission with instant local recording and status tracking.
9. **Contact Us (`/contact`)**:
   - Address, contact cards, working hours, responsive Google Maps embed, and direct contact form.

---

### 3. Hidden Admin Management Dashboard (`/admin`)

Access through the discreet **Admin Login** link in the footer or directly via `/admin/login`.

- **Pre-configured Demo Credentials**:
  - **Username:** `admin`
  - **Password:** `admin`
  *(Password and username can be updated at any time inside Website Settings).*

#### Admin Modules:
1. **Dashboard Overview**: Key metrics (Total Enquiries, New Inquiries, Messages, Achievers, News, Albums), quick action shortcuts, recent submissions, and storage health.
2. **Website Settings**: School name, logo upload, address, contact numbers, email, social links, working hours, copyright, and admin credential manager.
3. **Homepage Management**: Hero banner, introduction narrative, checkpoints, statistics cards, and admission CTA.
4. **About School**: History narrative, vision, mission, philosophy, objectives, and accolades.
5. **Academics Management**: Wing descriptions, curriculum standards, subjects, and academic calendar events.
6. **Facilities Management**: Add, edit, delete, and reorder campus facilities.
7. **Top Achievers**: Add unlimited student records with **3:4 aspect ratio photo uploader**, marks, percentage, and toggle for homepage display.
8. **Achievers Poster**: Upload/replace/remove high-resolution felicitation results poster with live interactive preview.
9. **Principal & HM Messages**: Update leadership photos, credentials, messages, and bios.
10. **News & Events**: CRUD for events, category assignment, publish/draft toggle, and **up to 10 photos per event**.
11. **Gallery Management**: CRUD for albums, categories, cover photo, and up to 10 photos per album.
12. **Admissions Inbox**: View applications, change status (*New*, *Under Review*, *Confirmed*, *Cancelled*), view full application modals, and **Export to CSV**.
13. **Contact Messages**: View incoming inquiries, change status (*New*, *Reviewed*, *Resolved*), and delete messages.
14. **Central Image Management**: One-click asset replacement for school logo, hero banner, intro photo, leadership portraits, and posters with immediate IndexedDB synchronization.
15. **Backup & Restore Center**:
    - **Export Backup**: Downloads a single complete `.json` file containing all text records and IndexedDB image data.
    - **Restore Backup**: One-click upload to restore any saved state.
    - **Factory Reset**: Resets data to initial school defaults.

---

## 🛠️ Technology Stack & Architecture

- **Framework**: React 18 / 19 with Vite
- **Styling**: Tailwind CSS v3 with custom educational color palette (`sky`, `amber`, `emerald`, `indigo`, `rose`)
- **Icons**: Lucide React
- **Routing**: React Router DOM v7
- **Data Persistence**:
  - **IndexedDB** (via `idb`): Stores high-resolution image blobs and Base64 DataURLs without LocalStorage quota limitations.
  - **LocalStorage**: Stores structured application data, school settings, and enquiry registries.
- **Zero Backend Required**: Runs completely client-side.

---

## 📂 Project Structure

```
newgemswebsite/
├── public/
│   ├── logo.jpg               # Uploaded school logo (Buddha crest)
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── logo.jpg           # School logo asset
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx      # Sticky responsive navigation & topbar
│   │   │   ├── Footer.jsx      # Footer with discreet admin link
│   │   │   ├── Modal.jsx       # Reusable accessible dialog modal
│   │   │   ├── ConfirmDialog.jsx # Confirmation dialog before deletion
│   │   │   ├── Lightbox.jsx    # Fullscreen image viewer with arrows/zoom
│   │   │   └── Toast.jsx       # Toast feedback notifications
│   │   ├── home/
│   │   │   ├── HeroBanner.jsx
│   │   │   ├── SchoolIntro.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── AchieversSection.jsx # 3:4 aspect ratio cards
│   │   │   ├── PosterModal.jsx # Achievers poster lightbox
│   │   │   ├── LeadershipMessages.jsx
│   │   │   ├── LatestNews.jsx
│   │   │   ├── GalleryPreview.jsx
│   │   │   └── AdmissionCTA.jsx
│   │   └── admin/
│   │       ├── AdminLayout.jsx  # Protected admin layout & header
│   │       ├── AdminSidebar.jsx # 15-module sidebar navigation
│   │       └── ImageUploader.jsx# IndexedDB drag & drop / URL image uploader
│   ├── context/
│   │   └── SchoolContext.jsx   # Global state, auth, and CRUD handlers
│   ├── data/
│   │   └── defaultData.js      # Rich default sample institutional content
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Academics.jsx
│   │   ├── Facilities.jsx
│   │   ├── TopAchievers.jsx
│   │   ├── NewsEvents.jsx
│   │   ├── NewsDetail.jsx
│   │   ├── Gallery.jsx
│   │   ├── Admissions.jsx
│   │   ├── Contact.jsx
│   │   ├── NotFound.jsx
│   │   └── admin/
│   │       ├── AdminLogin.jsx
│   │       ├── DashboardOverview.jsx
│   │       ├── WebsiteSettings.jsx
│   │       ├── HomepageMgmt.jsx
│   │       ├── AboutMgmt.jsx
│   │       ├── AcademicsMgmt.jsx
│   │       ├── FacilitiesMgmt.jsx
│   │       ├── AchieversMgmt.jsx
│   │       ├── AchieversPosterMgmt.jsx
│   │       ├── LeadershipMgmt.jsx
│   │       ├── NewsMgmt.jsx
│   │       ├── GalleryMgmt.jsx
│   │       ├── AdmissionsMgmt.jsx
│   │       ├── ContactsMgmt.jsx
│   │       ├── ImageMgmt.jsx
│   │       └── BackupRestore.jsx
│   ├── services/
│   │   └── storage.js          # IndexedDB & LocalStorage service + Backup
│   ├── App.jsx                 # Router config & ScrollToTop
│   ├── main.jsx                # React root entry
│   └── index.css               # Tailwind directives & typography
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── vite.config.js
```

---

## 🚀 Setup & Development Instructions

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn

### 1. Installation
```bash
# Navigate to the project root
cd d:\newgemswebsite

# Install dependencies
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Production Build
```bash
npm run build
```
The optimized, minified production assets will be built in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

### Deploying to Netlify
1. Create a free account on [Netlify](https://www.netlify.com).
2. Connect your Git repository or use the Netlify CLI / Manual drag-and-drop.
3. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add single-page application (SPA) redirect rule in `public/_redirects`:
   ```
   /*    /index.html   200
   ```
5. Click **Deploy Site**.

### Deploying to Vercel
1. Create an account on [Vercel](https://vercel.com).
2. Import the Git repository.
3. Vercel automatically detects Vite:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add a `vercel.json` if needed for SPA client-side routing:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
5. Click **Deploy**.

---

## 🔒 Security Notice (Frontend Administration)

This project is built as a complete frontend solution. While data persists across page reloads in the user's browser (via `LocalStorage` and `IndexedDB`), browser storage is local to each client device. 

For full production multi-user deployment where submissions must reach central school administration email inboxes, connect the form submit hooks in `SchoolContext.jsx` to an external API (such as Firebase, Supabase, Formspree, or a REST backend).
