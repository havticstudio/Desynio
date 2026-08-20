import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { subscribeToConsultations } from '../services/db';

export default function AdminHeader({ title, onNewAction, actionLabel = 'New Item' }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [pendingLeads, setPendingLeads] = useState([]);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = subscribeToConsultations((leads) => {
      setPendingLeads(leads.filter((l) => l.status === 'Pending Review').slice(0, 5));
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-background dark:text-white">
          {title}
        </h2>
        <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-0.5">
          DESYNIO Admin Portal
        </p>
      </div>

      <div className="flex items-center gap-3 md:gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-grow md:flex-grow-0 w-full md:w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[19px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search portal..."
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-sm text-on-surface dark:text-white placeholder-outline focus:outline-none focus:ring-2 focus:ring-[#8fafa3]/50"
          />
        </div>

        {/* Action Button */}
        {onNewAction && (
          <button
            onClick={onNewAction}
            className="bg-[#2C402E] hover:bg-[#233525] text-white px-4 py-2 rounded-full font-label-md text-sm font-semibold shadow-sm transition-all active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[17px]">add</span>
            <span>{actionLabel}</span>
          </button>
        )}

        {/* Notifications Bell */}
        <div className="relative">
          <button
            id="notif-bell"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 rounded-full bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-on-surface-variant dark:text-gray-300 hover:text-primary transition-colors"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[21px]">notifications</span>
            {pendingLeads.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-[#1a2628]" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1a2628] rounded-2xl shadow-2xl border border-outline-variant/20 dark:border-white/10 p-4 z-50 animate-fade-in">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-outline-variant/20">
                <span className="font-label-md text-sm font-bold text-on-surface dark:text-white">
                  Pending Leads
                  {pendingLeads.length > 0 && (
                    <span className="ml-2 px-1.5 py-0.5 bg-red-100 text-red-600 text-[10px] rounded-full font-bold">
                      {pendingLeads.length}
                    </span>
                  )}
                </span>
                <button
                  onClick={() => { setNotificationsOpen(false); navigate('/admin/leads'); }}
                  className="text-xs text-primary dark:text-[#8FAFA3] font-semibold hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
                {pendingLeads.length === 0 ? (
                  <p className="text-center text-on-surface-variant dark:text-gray-400 py-4">
                    No pending leads
                  </p>
                ) : (
                  pendingLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-2.5 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant/20 cursor-pointer hover:bg-[#8FAFA3]/10 transition-colors"
                      onClick={() => { setNotificationsOpen(false); navigate('/admin/leads'); }}
                    >
                      <p className="font-semibold text-on-surface dark:text-white">
                        {lead.name || 'Anonymous'} — {lead.serviceType || 'Consultation'}
                      </p>
                      <p className="text-on-surface-variant dark:text-gray-400 mt-0.5">
                        {lead.email}
                      </p>
                      <span className="text-[10px] text-outline mt-1 block">Pending Review</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar with Logout */}
        <div className="relative group">
          <div className="w-9 h-9 rounded-full bg-[#46645a]/40 flex items-center justify-center text-[#8FAFA3] font-bold text-sm border border-[#8FAFA3]/30 cursor-pointer">
            {currentUser?.displayName?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1a2628] rounded-xl shadow-xl border border-outline-variant/20 p-3 hidden group-hover:block z-50 animate-fade-in">
            <p className="font-semibold text-sm text-on-surface dark:text-white truncate">{currentUser?.displayName || 'Admin'}</p>
            <p className="text-xs text-outline truncate mb-3">{currentUser?.email}</p>
            <button
              onClick={handleLogout}
              className="w-full text-left text-xs text-red-500 font-semibold flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
