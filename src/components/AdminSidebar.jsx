import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
  { label: 'Projects', path: '/admin/projects', icon: 'architecture' },
  { label: 'Leads', path: '/admin/leads', icon: 'person_search' },
  { label: 'Events', path: '/admin/events', icon: 'event' },
  { label: 'Blog', path: '/admin/blog', icon: 'article' },
  { label: 'Team', path: '/admin/team', icon: 'group' },
  { label: 'Settings', path: '/admin/settings', icon: 'settings' },
];

export default function AdminSidebar({ isCompact = false }) {
  const location = useLocation();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <aside
      className={`bg-[#0f1c1e] border-r border-white/10 h-screen fixed left-0 top-0 hidden lg:flex flex-col p-4 z-40 transition-all duration-300 ${
        isCompact ? 'w-[80px] items-center' : 'w-64'
      }`}
    >
      {/* Brand */}
      <div className={`mb-8 ${isCompact ? 'flex flex-col items-center' : 'px-2'}`}>
        {isCompact ? (
          <Link
            to="/"
            className="w-12 h-12 rounded-2xl bg-[#46645a] flex items-center justify-center text-white font-bold text-xl shadow-md hover:opacity-90 transition-opacity"
            title="DESYNIO"
          >
            <span className="material-symbols-outlined text-[22px]">architecture</span>
          </Link>
        ) : (
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#46645a] flex items-center justify-center text-white shadow-md">
              <span className="material-symbols-outlined text-[22px]">architecture</span>
            </div>
            <div>
              <h1 className="font-headline-md text-lg font-bold text-[#8FAFA3] leading-tight tracking-tight">DESYNIO</h1>
              <p className="font-label-sm text-[11px] text-white/40">Admin Portal</p>
            </div>
          </Link>
        )}
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-grow w-full">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.label}
              to={item.path}
              title={item.label}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-label-md text-sm transition-all duration-200 ${
                active
                  ? 'bg-[#2C402E] text-[#d1e9cf] font-semibold shadow-sm'
                  : 'text-white/50 hover:bg-white/5 hover:text-white'
              } ${isCompact ? 'justify-center' : ''}`}
            >
              <span
                className="material-symbols-outlined text-[21px] shrink-0"
                style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              {!isCompact && <span>{item.label}</span>}
              {!isCompact && active && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#8FAFA3]" />
              )}
            </Link>
          );
        })}

        <div className="pt-3 mt-2 border-t border-white/10">
          <Link
            to="/"
            title="Public Website"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-label-md text-sm text-white/40 hover:bg-white/5 hover:text-white transition-all ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[21px]">public</span>
            {!isCompact && <span>Public Website</span>}
          </Link>
        </div>
      </nav>

      {/* User Profile + Logout */}
      <div className="mt-auto pt-4 border-t border-white/10">
        <div className={`flex items-center gap-3 ${isCompact ? 'justify-center flex-col' : ''}`}>
          <div className="w-9 h-9 rounded-full bg-[#46645a]/40 flex items-center justify-center text-[#8FAFA3] font-bold text-sm shrink-0 border border-[#8FAFA3]/30">
            {currentUser?.displayName?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          {!isCompact && (
            <div className="flex-1 overflow-hidden">
              <p className="font-label-md text-sm font-semibold text-white truncate leading-tight">
                {currentUser?.displayName || 'Admin User'}
              </p>
              <p className="font-label-sm text-[11px] text-white/40 truncate">
                {currentUser?.email || 'admin@desynio.com'}
              </p>
            </div>
          )}
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
