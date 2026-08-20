import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Events', path: '/events' },
    { label: 'Blog', path: '/blog' },
    { label: 'Admin', path: '/admin/login' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="w-[95%] max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-3 bg-white/75 dark:bg-[#131d1f]/80 backdrop-blur-xl rounded-full border border-white/40 dark:border-white/10 shadow-sm transition-all duration-300">
          {/* Navigation Links - Left (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-label-md text-[14px] font-medium transition-all duration-200 relative py-1 ${
                  isActive(link.path)
                    ? 'text-primary dark:text-[#8FAFA3] font-semibold'
                    : 'text-on-surface-variant dark:text-gray-300 hover:text-primary dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary dark:bg-[#8FAFA3] rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Centered Brand Logo */}
          <div className="flex items-center md:absolute md:left-1/2 md:-translate-x-1/2">
            <Link
              to="/"
              className="font-headline-md text-xl md:text-2xl font-bold text-primary dark:text-[#8FAFA3] tracking-widest uppercase flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-primary text-[24px]">architecture</span>
              <span>DESYNIO</span>
            </Link>
          </div>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <button
              onClick={toggleTheme}
              className="text-on-surface-variant dark:text-gray-300 hover:text-primary dark:hover:text-white p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center justify-center"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              <span className="material-symbols-outlined text-[20px]">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              onClick={onOpenConsultation}
              className="bg-[#8FAFA3] hover:bg-[#7b9f93] text-white font-label-md text-[14px] font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm active:scale-95 flex items-center gap-1.5"
            >
              <span>Get Consultation</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>

          {/* Mobile Actions & Menu Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="text-on-surface-variant dark:text-gray-300 p-2 rounded-full"
              aria-label="Toggle theme"
            >
              <span className="material-symbols-outlined text-[20px]">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-primary dark:text-[#8FAFA3] bg-primary/10 dark:bg-white/10"
              aria-label="Toggle mobile menu"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden animate-fade-in">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute top-24 left-4 right-4 bg-white/95 dark:bg-[#131d1f]/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20 dark:border-white/10 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl font-medium text-base transition-colors flex items-center justify-between ${
                    isActive(link.path)
                      ? 'bg-[#8FAFA3]/15 text-primary dark:text-[#8FAFA3] font-semibold'
                      : 'text-on-surface-variant dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="material-symbols-outlined text-[18px] opacity-60">chevron_right</span>
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full bg-[#8FAFA3] text-white font-label-md py-3 rounded-full font-semibold shadow-md text-center flex items-center justify-center gap-2"
              >
                <span>Get Consultation</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
