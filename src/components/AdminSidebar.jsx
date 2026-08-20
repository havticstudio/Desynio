import { Link, useLocation } from 'react-router-dom';

export default function AdminSidebar({ isCompact = false }) {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
    { label: 'Projects', path: '/admin/projects', icon: 'architecture' },
    { label: 'Leads', path: '#leads', icon: 'person_search' },
    { label: 'Schedule', path: '#schedule', icon: 'calendar_today' },
    { label: 'Events', path: '/events', icon: 'event' },
    { label: 'Settings', path: '#settings', icon: 'settings' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside
      className={`bg-surface-container-low dark:bg-[#152022] border-r border-outline-variant/20 h-screen fixed left-0 top-0 hidden lg:flex flex-col p-4 z-40 transition-all duration-300 ${
        isCompact ? 'w-24 items-center' : 'w-64'
      }`}
    >
      {/* Brand Icon / Title */}
      <div className={`mb-8 ${isCompact ? 'flex flex-col items-center' : 'px-2'}`}>
        {isCompact ? (
          <Link to="/" className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-bold text-xl shadow-sm hover:opacity-90">
            D
          </Link>
        ) : (
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm">
              <span className="material-symbols-outlined text-[22px]">architecture</span>
            </div>
            <div>
              <h1 className="font-headline-md text-lg font-bold text-primary dark:text-[#8FAFA3] leading-tight">DESYNIO</h1>
              <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400">Project Portal Admin</p>
            </div>
          </Link>
        )}
      </div>

      {/* Nav List */}
      <nav className="flex flex-col gap-2 flex-grow w-full">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.label}
              to={item.path}
              title={item.label}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl font-label-md text-sm transition-all duration-200 ${
                active
                  ? 'bg-[#d1e9cf] dark:bg-[#2C402E] text-[#0c2010] dark:text-[#d1e9cf] font-semibold shadow-sm'
                  : 'text-on-surface-variant dark:text-gray-400 hover:bg-surface-container-highest/60 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'
              } ${isCompact ? 'justify-center' : ''}`}
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              {!isCompact && <span>{item.label}</span>}
            </Link>
          );
        })}

        {/* Back to Public Website Link */}
        <div className="pt-4 mt-2 border-t border-outline-variant/20">
          <Link
            to="/"
            title="Public Website"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-label-md text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface-container-highest/60 dark:hover:bg-white/5 transition-all ${
              isCompact ? 'justify-center' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">public</span>
            {!isCompact && <span>Public Website</span>}
          </Link>
        </div>
      </nav>

      {/* User Profile Badge */}
      <div className="mt-auto pt-4 border-t border-outline-variant/20">
        <div className={`flex items-center gap-3 ${isCompact ? 'justify-center' : ''}`}>
          <img
            alt="Admin User Avatar"
            className="w-10 h-10 rounded-full object-cover border border-outline-variant/30 shrink-0"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCONSyPYN33gb77r1jOkRYDDMDojkLjRduV8XatG60EuyL4U0-vy3tgCMURjbo8ClM6lwVBeOgTyWehd_pQM8BLWrY_AdkDfTd_vD04tW3zNDLx5v4byRVOAaPpts3T4BqLZJwQdzLHtscO9qE-WsErPm2xDAv6mDUgqRr64C1y5Fs0Bjpsv56JBNtqP2DC8N8Zb2Ehm4dDt2kUeML3J8gitIhZK8ythBPqYbBfG9ZLzFlvjtZG_eDd"
          />
          {!isCompact && (
            <div className="overflow-hidden">
              <p className="font-label-md text-sm font-semibold text-on-surface dark:text-white truncate">Admin User</p>
              <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400 truncate">System Architect</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
