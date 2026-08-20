# Desynio

**DESYNIO - Biophilic Architecture & Modern Design Platform**

DESYNIO is a state-of-the-art web application and portal for biophilic architecture and sustainable interior/exterior design.

## Features

- **Interactive 3D Villa Experience**: Built with Three.js featuring 360-degree rotation and ambient lighting.
- **Biophilic Design System**: Custom modern color palette, typography (Montserrat & Inter), glassmorphism, and responsive layouts.
- **Architectural Services**:
  - Phase 01: Architectural Planning
  - Phase 02: Interior Styling
  - Phase 03: Site Consultancy
- **Live Project Cost Estimator**: Interactive SQM slider with real-time budget calculation and quotation requests.
- **Design Stories & Blog**: Filterable by trends, case studies, and sustainability with search functionality and modal previews.
- **Events & Masterclasses**: Calendar sessions and real-time RSVP pass registration.
- **Admin Management Portal**:
  - Executive Dashboard with SVG timeline metrics & capital allocation tracking.
  - Project Management with Geospatial map overview, search, filtering, and CRUD operations.
- **Cloud Backend Integration**:
  - **Firebase Authentication**: Email/Password and Google Workspace SSO.
  - **Cloud Firestore**: Real-time subscriptions for projects, stories, events, RSVPs, and consultations.
  - **ImgBB Cloud Uploads**: API-driven blueprint and image file uploading.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Three.js, Lucide/Material Icons
- **Routing**: React Router DOM v7
- **Backend & Database**: Google Firebase (Auth, Firestore, Analytics)
- **Image Hosting**: ImgBB API

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/havticstudio/Desynio.git

# Navigate to project directory
cd Desynio

# Install dependencies
npm install

# Start local development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

© 2024-2026 DESYNIO Architecture. Harmonizing nature and structure.
