import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import { AuthProvider } from './context/AuthContext';
import { seedInitialDataIfEmpty } from './services/db';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Events from './pages/Events';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProjectManagement from './pages/ProjectManagement';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout({ children, onOpenConsultation }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] dark:bg-[#0c1416] text-[#131d1f] dark:text-[#f0fbfe] transition-colors duration-300">
      {!isAdminRoute && <Navbar onOpenConsultation={() => onOpenConsultation({})} />}
      <div className="flex-grow flex flex-col">{children}</div>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationInitialData, setConsultationInitialData] = useState({});

  useEffect(() => {
    // Seed initial dataset in Firestore if empty
    seedInitialDataIfEmpty();
  }, []);

  const handleOpenConsultation = (data = {}) => {
    setConsultationInitialData(data || {});
    setConsultationOpen(true);
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <MainLayout onOpenConsultation={handleOpenConsultation}>
          <Routes>
            <Route path="/" element={<Home onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/services" element={<Services onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/events" element={<Events onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/projects" element={<ProjectManagement />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>

        <ConsultationModal
          isOpen={consultationOpen}
          initialData={consultationInitialData}
          onClose={() => setConsultationOpen(false)}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
