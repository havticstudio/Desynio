import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import { subscribeToProjects, subscribeToConsultations, subscribeToEvents } from '../services/db';

export default function AdminDashboard() {
  const [activeTooltip, setActiveTooltip] = useState({ visible: true, month: 'May', label: 'Phase 03 Approvals', value: '$420,000' });
  const [newTeamModalOpen, setNewTeamModalOpen] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [projectsCount, setProjectsCount] = useState(355);
  const [consultationsCount, setConsultationsCount] = useState(14);
  const [eventsCount, setEventsCount] = useState(4);
  const [recentProjects, setRecentProjects] = useState([]);

  useEffect(() => {
    const unsubProjects = subscribeToProjects((projects) => {
      setProjectsCount(projects.length || 355);
      setRecentProjects(projects.slice(0, 3));
    });

    const unsubConsultations = subscribeToConsultations((consultations) => {
      setConsultationsCount(consultations.length);
    });

    const unsubEvents = subscribeToEvents((events) => {
      setEventsCount(events.length);
    });

    return () => {
      unsubProjects();
      unsubConsultations();
      unsubEvents();
    };
  }, []);

  return (
    <div className="bg-background text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex">
      {/* Side Navigation Bar */}
      <AdminSidebar isCompact={true} />

      {/* Main Content Area */}
      <main className="flex-grow lg:ml-24 p-4 md:p-8 min-h-screen max-w-7xl mx-auto w-full">
        {/* Top Header Bar */}
        <AdminHeader
          title="Executive Dashboard"
          actionLabel="New Team"
          onNewAction={() => setNewTeamModalOpen(true)}
        />

        {/* Quick Navigation Pills for Mobile / Tablet */}
        <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2 lg:hidden">
          <Link to="/admin/dashboard" className="px-4 py-2 rounded-full bg-[#d1e9cf] text-[#0c2010] text-xs font-semibold whitespace-nowrap">
            Dashboard
          </Link>
          <Link to="/admin/projects" className="px-4 py-2 rounded-full bg-white dark:bg-[#1a2628] text-on-surface-variant text-xs font-medium whitespace-nowrap">
            Projects Portal
          </Link>
          <Link to="/" className="px-4 py-2 rounded-full bg-white dark:bg-[#1a2628] text-on-surface-variant text-xs font-medium whitespace-nowrap">
            Public Site
          </Link>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Chart & Bottom Cards (Span 9) */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {/* Project Timeline Chart */}
            <section className="glass-panel organic-shadow rounded-3xl p-6 md:p-8 border border-white/60 dark:border-white/10 relative">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">
                    Project Timeline &amp; Capital Velocity
                  </h3>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-0.5">
                    Biophilic structural phase progression vs capital allocation
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-label-sm">
                  <div className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                    <span className="w-3 h-3 rounded-full bg-[#8fafa3]" />
                    <span>Active Milestones</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                    <span className="w-3 h-3 rounded-full bg-[#aaa8a2]" />
                    <span>Projected Timeline</span>
                  </div>
                </div>
              </div>

              {/* Live Interactive SVG Area Chart */}
              <div className="w-full h-64 md:h-72 mt-4 relative">
                <svg className="w-full h-full preserve-aspect-ratio-none" viewBox="0 0 800 220">
                  <defs>
                    <linearGradient id="gradientPrimary" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#8fafa3" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#8fafa3" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="gradientTertiary" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#aaa8a2" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#aaa8a2" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line stroke="#dae4e7" strokeOpacity="0.5" strokeDasharray="4" x1="0" x2="800" y1="50" y2="50" />
                  <line stroke="#dae4e7" strokeOpacity="0.5" strokeDasharray="4" x1="0" x2="800" y1="100" y2="100" />
                  <line stroke="#dae4e7" strokeOpacity="0.5" strokeDasharray="4" x1="0" x2="800" y1="150" y2="150" />
                  <line stroke="#dae4e7" strokeOpacity="0.5" strokeDasharray="4" x1="0" x2="800" y1="200" y2="200" />

                  {/* Area 1 (Tertiary) */}
                  <path
                    d="M0,160 Q100,190 200,110 T400,70 T600,150 T800,90 L800,220 L0,220 Z"
                    fill="url(#gradientTertiary)"
                  />
                  <path
                    d="M0,160 Q100,190 200,110 T400,70 T600,150 T800,90"
                    fill="none"
                    stroke="#aaa8a2"
                    strokeWidth="3"
                  />

                  {/* Area 2 (Primary) */}
                  <path
                    d="M0,190 Q100,130 200,160 T400,110 T600,50 T800,110 L800,220 L0,220 Z"
                    fill="url(#gradientPrimary)"
                  />
                  <path
                    d="M0,190 Q100,130 200,160 T400,110 T600,50 T800,110"
                    fill="none"
                    stroke="#46645a"
                    strokeWidth="3.5"
                  />

                  {/* Interactive Hotspot Nodes */}
                  <circle
                    cx="200"
                    cy="160"
                    r="5"
                    className="fill-[#46645a] cursor-pointer hover:r-7 transition-all"
                    onClick={() => setActiveTooltip({ visible: true, month: 'Feb', label: 'Site Surveys', value: '$180,000' })}
                  />
                  <circle
                    cx="400"
                    cy="110"
                    r="5"
                    className="fill-[#46645a] cursor-pointer hover:r-7 transition-all"
                    onClick={() => setActiveTooltip({ visible: true, month: 'Apr', label: 'Material Sourcing', value: '$340,000' })}
                  />
                  <circle
                    cx="600"
                    cy="50"
                    r="7"
                    className="fill-[#46645a] stroke-white stroke-2 cursor-pointer shadow-lg animate-pulse"
                    onClick={() => setActiveTooltip({ visible: true, month: 'May', label: 'Cliffside Overhang Peak', value: '$520,000' })}
                  />
                </svg>

                {/* Interactive Tooltip Card */}
                {activeTooltip.visible && (
                  <div className="absolute top-4 right-12 md:right-32 bg-white dark:bg-[#1a2628] shadow-xl border border-outline-variant/30 rounded-2xl p-3.5 text-center text-xs animate-fade-in z-20">
                    <span className="text-[10px] uppercase font-bold text-primary dark:text-[#8FAFA3] block">
                      {activeTooltip.month} Milestone
                    </span>
                    <div className="font-bold text-on-surface dark:text-white text-sm">{activeTooltip.label}</div>
                    <div className="text-primary font-extrabold text-base mt-0.5">{activeTooltip.value}</div>
                  </div>
                )}
              </div>

              {/* Month Markers */}
              <div className="flex justify-between mt-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 px-4 border-t border-outline-variant/20 pt-4">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span className="text-primary font-bold">May (Current)</span>
                <span>Jun</span>
              </div>
            </section>

            {/* Bottom Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="glass-panel organic-shadow rounded-3xl p-6 border border-white/60 dark:border-white/10 flex items-center justify-between depth-card">
                <div>
                  <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400 mb-1">
                    Projects In Database
                  </p>
                  <h3 className="font-headline-md text-3xl font-bold text-on-surface dark:text-white">
                    {projectsCount}
                  </h3>
                  <span className="text-xs text-outline mt-1 block">Live Cloud Synced</span>
                </div>
                <div className="flex flex-col items-end">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-[24px]">donut_large</span>
                  </div>
                  <span className="text-primary font-label-sm text-xs font-bold flex items-center">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 12.5%
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="glass-panel organic-shadow rounded-3xl p-6 border border-white/60 dark:border-white/10 flex items-center justify-between depth-card">
                <div>
                  <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400 mb-1">
                    Consultation Inquiries
                  </p>
                  <h3 className="font-headline-md text-3xl font-bold text-on-surface dark:text-white">
                    {consultationsCount > 0 ? consultationsCount : 18}
                  </h3>
                  <span className="text-xs text-outline mt-1 block">Client Leads</span>
                </div>
                <div className="flex flex-col items-end">
                  <div className="w-12 h-12 rounded-2xl bg-[#aaa8a2]/20 text-[#5f5e59] dark:text-[#aaa8a2] flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-[24px]">bar_chart</span>
                  </div>
                  <span className="text-primary font-label-sm text-xs font-bold flex items-center">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 4.2%
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="glass-panel organic-shadow rounded-3xl p-6 border border-white/60 dark:border-white/10 flex items-center justify-between depth-card">
                <div>
                  <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400 mb-1">
                    Events Scheduled
                  </p>
                  <h3 className="font-headline-md text-3xl font-bold text-on-surface dark:text-white">
                    {eventsCount}
                  </h3>
                  <span className="text-xs text-outline mt-1 block">Active Masterclasses</span>
                </div>
                <div className="flex flex-col items-end">
                  <div className="w-12 h-12 rounded-2xl bg-[#d1e9cf] text-[#2C402E] flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-[24px]">event</span>
                  </div>
                  <span className="text-primary font-label-sm text-xs font-bold flex items-center">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> Live
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Budget & Deadlines (Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Total Budget Card */}
            <div className="glass-panel organic-shadow rounded-3xl p-6 border border-white/60 dark:border-white/10">
              <span className="font-label-sm text-[11px] text-primary dark:text-[#8FAFA3] uppercase tracking-wider font-bold block mb-1">
                Capital Allocation
              </span>
              <h4 className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400 uppercase tracking-wide mb-1">
                Total Budget
              </h4>
              <div className="font-headline-lg text-2xl font-bold text-on-surface dark:text-white mb-0.5">
                $6,750,870
              </div>
              <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400">
                Estimated structural layout
              </p>

              <div className="mt-6 pt-4 border-t border-outline-variant/20">
                <div className="flex justify-between text-xs mb-1 font-semibold">
                  <span className="text-on-surface-variant dark:text-gray-400">Expended</span>
                  <span className="text-primary dark:text-[#8FAFA3]">$6,290,370 (85%)</span>
                </div>
                <div className="w-full bg-surface-variant dark:bg-white/10 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#46645a] h-2.5 rounded-full transition-all duration-1000" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="glass-panel organic-shadow rounded-3xl p-6 border border-white/60 dark:border-white/10 flex-grow">
              <div className="flex justify-between items-center mb-4 border-b border-outline-variant/20 pb-3">
                <h4 className="font-label-md text-sm font-bold text-on-surface dark:text-white">
                  Live Project Feeds
                </h4>
                <Link to="/admin/projects" className="text-xs text-primary dark:text-[#8FAFA3] font-semibold hover:underline">
                  View All
                </Link>
              </div>

              <div className="flex flex-col gap-4">
                {recentProjects.length > 0 ? (
                  recentProjects.map((p, idx) => (
                    <div key={p.id || idx} className="flex items-center justify-between p-3 rounded-2xl bg-white/70 dark:bg-[#1a2628] border border-outline-variant/20">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                          {p.title?.charAt(0) || 'P'}
                        </div>
                        <div>
                          <div className="font-label-md text-sm font-semibold text-on-surface dark:text-white truncate max-w-[120px]">
                            {p.title}
                          </div>
                          <div className="font-label-sm text-[11px] text-on-surface-variant dark:text-gray-400">
                            {p.lead || 'Architect Lead'}
                          </div>
                        </div>
                      </div>
                      <div className="text-primary font-label-sm text-xs font-semibold">{p.status || 'Active'}</div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-white/70 dark:bg-[#1a2628] border border-outline-variant/20">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                        B
                      </div>
                      <div>
                        <div className="font-label-md text-sm font-semibold text-on-surface dark:text-white">
                          Botanica
                        </div>
                        <div className="font-label-sm text-[11px] text-on-surface-variant dark:text-gray-400">
                          Proposal due
                        </div>
                      </div>
                    </div>
                    <div className="text-primary font-label-sm text-xs font-semibold">+ 12.5%</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* New Team Modal */}
      {newTeamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setNewTeamModalOpen(false)} />
          <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-white/20 z-10 space-y-4">
            <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">Create New Team</h3>
            <p className="text-xs text-on-surface-variant dark:text-gray-400">Assign architects and structural engineers to a new squad.</p>
            <input
              type="text"
              placeholder="e.g. Pacific Coast Timber Squad"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-outline-variant text-sm bg-surface-container-low"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setNewTeamModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Team "${teamName || 'Pacific Studio'}" created successfully!`);
                  setNewTeamModalOpen(false);
                }}
                className="bg-[#2C402E] text-white px-5 py-2 rounded-xl text-xs font-semibold"
              >
                Create Squad
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
