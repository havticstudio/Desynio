import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import { useAuth } from '../context/AuthContext';

export default function AdminSettings() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [displayName, setDisplayName] = useState(currentUser?.displayName || 'Admin User');
  const [saved, setSaved] = useState(false);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      await logout();
      navigate('/admin/login');
    }
  };

  const settingsSections = [
    {
      id: 'profile',
      icon: 'manage_accounts',
      label: 'Profile Settings',
      description: 'Update your display name and portal identity',
      content: (
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full max-w-sm px-4 py-2.5 rounded-xl bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8fafa3]/40"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email Address</label>
            <input
              type="email"
              value={currentUser?.email || 'admin@desynio.com'}
              readOnly
              className="w-full max-w-sm px-4 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628]/80 border border-outline-variant/20 text-sm text-on-surface-variant dark:text-gray-400 cursor-not-allowed"
            />
            <p className="text-[11px] text-outline mt-1">Email is managed by Firebase Auth</p>
          </div>
          <button
            type="submit"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              saved
                ? 'bg-green-500 text-white'
                : 'bg-[#2C402E] hover:bg-[#233525] text-white'
            }`}
          >
            {saved ? (
              <><span className="material-symbols-outlined text-[18px]">check</span> Saved!</>
            ) : (
              <><span className="material-symbols-outlined text-[18px]">save</span> Save Profile</>
            )}
          </button>
        </form>
      ),
    },
    {
      id: 'appearance',
      icon: 'palette',
      label: 'Appearance',
      description: 'Choose your preferred theme for the admin portal',
      content: (
        <div className="flex gap-3">
          {[
            { id: 'light', label: 'Light Mode', icon: 'light_mode', desc: 'Clean beige tones' },
            { id: 'dark', label: 'Dark Mode', icon: 'dark_mode', desc: 'Deep architectural dark' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => handleThemeChange(t.id)}
              className={`flex-1 flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all ${
                theme === t.id
                  ? 'border-[#46645a] bg-[#d1e9cf]/40 dark:bg-[#2C402E]/20'
                  : 'border-outline-variant/30 dark:border-white/10 hover:border-[#8FAFA3]/50'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[28px] ${theme === t.id ? 'text-[#2C402E] dark:text-[#8FAFA3]' : 'text-outline'}`}
                style={{ fontVariationSettings: theme === t.id ? "'FILL' 1" : "'FILL' 0" }}
              >
                {t.icon}
              </span>
              <span className="font-semibold text-sm text-on-surface dark:text-white">{t.label}</span>
              <span className="text-[11px] text-on-surface-variant">{t.desc}</span>
              {theme === t.id && (
                <span className="text-[10px] bg-[#2C402E] text-white px-2 py-0.5 rounded-full font-bold">Active</span>
              )}
            </button>
          ))}
        </div>
      ),
    },
    {
      id: 'portal',
      icon: 'info',
      label: 'Portal Information',
      description: 'About this admin system',
      content: (
        <div className="space-y-3">
          {[
            { label: 'Platform', value: 'DESYNIO Admin Portal v1.0' },
            { label: 'Framework', value: 'React 19 + Vite' },
            { label: 'Database', value: 'Google Firebase Firestore' },
            { label: 'Auth Provider', value: 'Firebase Authentication' },
            { label: 'Image Hosting', value: 'ImgBB API' },
            { label: 'Build', value: 'Production Ready' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-outline-variant/15 last:border-0">
              <span className="text-sm text-on-surface-variant dark:text-gray-400">{label}</span>
              <span className="text-sm font-semibold text-on-surface dark:text-white">{value}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'danger',
      icon: 'warning',
      label: 'Danger Zone',
      description: 'Irreversible and destructive actions',
      danger: true,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-on-surface-variant dark:text-gray-400">
            Signing out will end your current admin session. You will need to log in again to access the portal.
          </p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Sign Out of Portal
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex">
      <AdminSidebar isCompact={false} />

      <main className="lg:ml-64 flex-1 p-5 md:p-8 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="mb-8">
          <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-background dark:text-white">Settings</h2>
          <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-0.5">DESYNIO Admin Portal</p>
        </div>

        {/* User Card */}
        <div className="glass-panel rounded-3xl border border-outline-variant/20 dark:border-white/10 p-6 mb-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-[#46645a]/30 border-2 border-[#8FAFA3]/40 flex items-center justify-center text-[#8FAFA3] text-2xl font-bold shadow-md">
            {currentUser?.displayName?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div>
            <h3 className="font-bold text-xl text-on-surface dark:text-white">{currentUser?.displayName || 'Admin User'}</h3>
            <p className="text-sm text-on-surface-variant dark:text-gray-400">{currentUser?.email || 'admin@desynio.com'}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 bg-[#d1e9cf] text-[#0c2010] text-[11px] font-bold rounded-full">
              System Administrator
            </span>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-4">
          {settingsSections.map((section) => (
            <div
              key={section.id}
              className={`glass-panel rounded-3xl border p-6 ${
                section.danger
                  ? 'border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-900/10'
                  : 'border-outline-variant/20 dark:border-white/10'
              }`}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  section.danger ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-primary/10 text-primary dark:text-[#8FAFA3]'
                }`}>
                  <span className="material-symbols-outlined text-[20px]">{section.icon}</span>
                </div>
                <div>
                  <h4 className={`font-bold text-base ${section.danger ? 'text-red-600 dark:text-red-400' : 'text-on-surface dark:text-white'}`}>
                    {section.label}
                  </h4>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-0.5">{section.description}</p>
                </div>
              </div>
              {section.content}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
