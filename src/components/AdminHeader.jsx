import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminHeader({ title, onNewAction, actionLabel = 'New Project' }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-background dark:text-white">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-3 md:gap-4 flex-wrap">
        {/* Search Field */}
        <div className="relative flex-grow md:flex-grow-0 w-full md:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search portal..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-sm font-body-md text-on-surface dark:text-white placeholder-outline focus:outline-none focus:ring-2 focus:ring-[#8fafa3]"
          />
        </div>

        {/* Action Button */}
        {onNewAction && (
          <button
            onClick={onNewAction}
            className="bg-[#2C402E] hover:bg-[#233525] text-white px-5 py-2 rounded-full font-label-md text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>{actionLabel}</span>
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 rounded-full bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-on-surface-variant dark:text-gray-300 hover:text-primary transition-colors"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full ring-2 ring-white dark:ring-[#1a2628]" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1a2628] rounded-2xl shadow-xl border border-outline-variant/30 dark:border-white/10 p-4 z-50 animate-fade-in">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-outline-variant/20">
                <span className="font-label-md text-sm font-semibold text-on-surface dark:text-white">Notifications</span>
                <span className="text-xs text-primary font-medium cursor-pointer" onClick={() => setNotificationsOpen(false)}>Mark read</span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant/20">
                  <p className="font-semibold text-on-surface dark:text-white">New Consultation Lead</p>
                  <p className="text-on-surface-variant dark:text-gray-400 mt-0.5">Elena Silva requested a quote for 450 m².</p>
                  <span className="text-[10px] text-outline mt-1 block">10 mins ago</span>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant/20">
                  <p className="font-semibold text-on-surface dark:text-white">Project Milestone Reached</p>
                  <p className="text-on-surface-variant dark:text-gray-400 mt-0.5">The Cliffside Atrium completed phase 2.</p>
                  <span className="text-[10px] text-outline mt-1 block">2 hours ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <Link to="/admin/login">
          <img
            alt="Admin User"
            className="w-10 h-10 rounded-full object-cover border border-outline-variant/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdMtZp81U6W1kZdIJNO2Y3ra-nrCT-k9kY_AYxqHghmhlwy4uiIH9nxbiWHPgqnnfXC7oHQV1b4oXWsdd25MDRyxWO8gSwgdACwBa0Rk650gVpGUTGsrvNbi3zk2YIAcxxv4Oka9Reag0z9_dYK2j8_bhQzmlQK4S_evsHZ1QCGx-XSrT8cMqQA_YGzkJRfnU8uuRe-aks0mnChBHnHRtvWrEyxl-n9fOZnEqdvR_b4ecb_tt_y5Z9"
          />
        </Link>
      </div>
    </header>
  );
}
