import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import {
  subscribeToConsultations,
  updateConsultation,
  deleteConsultation,
} from '../services/db';

const STATUS_OPTIONS = ['Pending Review', 'Contacted', 'Proposal Sent', 'Closed Won', 'Closed Lost'];

const STATUS_COLORS = {
  'Pending Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  'Contacted': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'Proposal Sent': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  'Closed Won': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  'Closed Lost': 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-400',
};

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const unsub = subscribeToConsultations((data) => {
      setLeads(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await updateConsultation(id, { status: newStatus });
      if (selectedLead?.id === id) {
        setSelectedLead((prev) => ({ ...prev, status: newStatus }));
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this lead from the database?')) return;
    await deleteConsultation(id);
    if (selectedLead?.id === id) setSelectedLead(null);
  };

  const filtered = leads.filter((l) => {
    const matchesFilter = filter === 'All' || l.status === filter;
    const matchesSearch =
      (l.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.serviceType || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const counts = {
    All: leads.length,
    'Pending Review': leads.filter((l) => l.status === 'Pending Review').length,
    Contacted: leads.filter((l) => l.status === 'Contacted').length,
    'Closed Won': leads.filter((l) => l.status === 'Closed Won').length,
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex">
      <AdminSidebar isCompact={false} />

      <main className="lg:ml-64 flex-1 p-5 md:p-8 max-w-7xl mx-auto w-full">
        <AdminHeader title="Consultation Leads" />

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Leads', value: leads.length, icon: 'people', color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' },
            { label: 'Pending Review', value: counts['Pending Review'], icon: 'pending', color: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300' },
            { label: 'Contacted', value: counts['Contacted'], icon: 'call', color: 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300' },
            { label: 'Closed Won', value: counts['Closed Won'], icon: 'check_circle', color: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300' },
          ].map((stat) => (
            <div key={stat.label} className="glass-panel rounded-2xl p-5 border border-outline-variant/20 dark:border-white/10 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                <span className="material-symbols-outlined text-[22px]">{stat.icon}</span>
              </div>
              <div>
                <p className="font-label-sm text-xs text-on-surface-variant dark:text-gray-400">{stat.label}</p>
                <p className="font-headline-md text-2xl font-bold text-on-surface dark:text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter + Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
          <div className="flex flex-wrap gap-2">
            {['All', 'Pending Review', 'Contacted', 'Proposal Sent', 'Closed Won', 'Closed Lost'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filter === f
                    ? 'bg-[#2C402E] text-white shadow-sm'
                    : 'bg-white dark:bg-[#1a2628] text-on-surface-variant dark:text-gray-300 border border-outline-variant/30'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-60">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant/30 bg-white dark:bg-[#1a2628] text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8fafa3]/40"
            />
          </div>
        </div>

        {/* Main Grid: Table + Side Panel */}
        <div className="flex gap-6">
          {/* Leads Table */}
          <div className={`flex-1 glass-panel rounded-3xl border border-outline-variant/20 dark:border-white/10 overflow-hidden ${selectedLead ? 'hidden md:block' : ''}`}>
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center">
                <span className="material-symbols-outlined text-4xl text-outline mb-2">person_off</span>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">No leads found for this filter.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-outline-variant/20 bg-surface-container-lowest/60 dark:bg-white/5">
                      <th className="p-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Client</th>
                      <th className="p-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Service</th>
                      <th className="p-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Area</th>
                      <th className="p-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Status</th>
                      <th className="p-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {filtered.map((lead) => (
                      <tr
                        key={lead.id}
                        className={`hover:bg-surface-container-low dark:hover:bg-white/5 cursor-pointer transition-colors ${
                          selectedLead?.id === lead.id ? 'bg-[#8FAFA3]/10 dark:bg-[#8FAFA3]/5' : ''
                        }`}
                        onClick={() => setSelectedLead(lead)}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 dark:bg-[#8FAFA3]/10 flex items-center justify-center text-primary dark:text-[#8FAFA3] font-bold text-sm shrink-0">
                              {(lead.name || 'A').charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-on-surface dark:text-white">{lead.name || 'Anonymous'}</p>
                              <p className="text-xs text-on-surface-variant dark:text-gray-400">{lead.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-on-surface-variant dark:text-gray-300">{lead.serviceType || '—'}</td>
                        <td className="p-4 text-sm text-on-surface-variant dark:text-gray-300">{lead.projectSize ? `${lead.projectSize} m²` : '—'}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-500'}`}>
                            {lead.status || 'Pending Review'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(lead.id); }}
                            className="p-1.5 text-outline hover:text-red-500 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Side Detail Panel */}
          {selectedLead && (
            <div className="w-full md:w-80 lg:w-96 shrink-0 glass-panel rounded-3xl border border-outline-variant/20 dark:border-white/10 p-6 space-y-5 animate-fade-in self-start sticky top-8">
              <div className="flex justify-between items-center">
                <h3 className="font-headline-md text-lg font-bold text-on-surface dark:text-white">Lead Detail</h3>
                <button onClick={() => setSelectedLead(null)} className="p-1 text-outline hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-3 p-4 bg-[#8FAFA3]/10 rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-[#46645a] flex items-center justify-center text-white font-bold text-lg">
                  {(selectedLead.name || 'A').charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-on-surface dark:text-white">{selectedLead.name || 'Anonymous'}</p>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400">{selectedLead.email}</p>
                </div>
              </div>

              {/* Details List */}
              <div className="space-y-3 text-sm">
                {[
                  { icon: 'design_services', label: 'Service', value: selectedLead.serviceType },
                  { icon: 'straighten', label: 'Project Area', value: selectedLead.projectSize ? `${selectedLead.projectSize} m²` : null },
                  { icon: 'phone', label: 'Phone', value: selectedLead.phone },
                  { icon: 'request_quote', label: 'Estimated Cost', value: selectedLead.estimatedCost },
                ].map(
                  ({ icon, label, value }) =>
                    value && (
                      <div key={label} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-[18px] text-primary dark:text-[#8FAFA3] mt-0.5">{icon}</span>
                        <div>
                          <p className="text-[11px] text-on-surface-variant dark:text-gray-400 uppercase tracking-wider font-semibold">{label}</p>
                          <p className="text-on-surface dark:text-white font-medium">{value}</p>
                        </div>
                      </div>
                    )
                )}
                {selectedLead.message && (
                  <div className="p-3 bg-surface-container-low dark:bg-white/5 rounded-xl text-xs text-on-surface-variant dark:text-gray-300 leading-relaxed border border-outline-variant/20">
                    "{selectedLead.message}"
                  </div>
                )}
              </div>

              {/* Status Update */}
              <div>
                <label className="block font-label-sm text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">
                  Update Status
                </label>
                <select
                  value={selectedLead.status || 'Pending Review'}
                  disabled={updatingId === selectedLead.id}
                  onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1a2628] border border-outline-variant/30 dark:border-white/10 text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8fafa3]/40"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => handleDelete(selectedLead.id)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Delete Lead
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
