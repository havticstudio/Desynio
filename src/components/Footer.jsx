import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-12 md:py-16 bg-white/80 dark:bg-[#131d1f] border-t border-outline-variant/30 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="font-headline-md text-2xl font-bold tracking-wider text-primary dark:text-[#8FAFA3] flex items-center gap-2">
            <span className="material-symbols-outlined text-[26px]">architecture</span>
            <span>DESYNIO</span>
          </div>
          <p className="font-body-md text-sm text-on-surface-variant dark:text-gray-400 text-center md:text-left">
            © {new Date().getFullYear()} DESYNIO Architecture. Harmonizing nature and structure.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-label-md text-sm">
          <Link to="/services" className="text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-[#8FAFA3] transition-colors">
            Services
          </Link>
          <Link to="/events" className="text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-[#8FAFA3] transition-colors">
            Events & Workshops
          </Link>
          <Link to="/blog" className="text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-[#8FAFA3] transition-colors">
            Design Stories
          </Link>
          <Link to="/admin/login" className="text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-[#8FAFA3] transition-colors">
            Admin Portal
          </Link>
          <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("DESYNIO Privacy Policy: We prioritize sustainability and data privacy for all our clients."); }} className="text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-[#8FAFA3] transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
