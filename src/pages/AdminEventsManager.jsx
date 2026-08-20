import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import {
  subscribeToEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  subscribeToRsvps,
} from '../services/db';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function EventModal({ event, onSave, onClose }) {
  const [form, setForm] = useState({
    month: event?.month || 'Oct',
    day: event?.day || '',
    title: event?.title || '',
    details: event?.details || '',
    description: event?.description || '',
    totalSeats: event?.totalSeats || 50,
    seatsRemaining: event?.seatsRemaining || 50,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl p-6 md:p-8 max-w-lg w-full z-10 shadow-2xl border border-white/20 animate-fade-in">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">
            {event ? 'Edit Event' : 'Create New Event'}
          </h3>
          <button onClick={onClose} className="p-1 text-outline hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Month</label>
              <select
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              >
                {MONTHS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Day</label>
              <input
                type="number"
                min="1" max="31"
                required
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Event Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Sustainable Materials Masterclass"
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Details (Location / Time)</label>
            <input
              type="text"
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              placeholder="e.g. Online Webinar • 2:00 PM EST"
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Description</label>
            <textarea
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Full session description..."
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Total Seats</label>
              <input
                type="number"
                value={form.totalSeats}
                onChange={(e) => setForm({ ...form, totalSeats: parseInt(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Seats Remaining</label>
              <input
                type="number"
                value={form.seatsRemaining}
                onChange={(e) => setForm({ ...form, seatsRemaining: parseInt(e.target.value) })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#2C402E] hover:bg-[#233525] text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-70"
            >
              {saving ? <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> : <span className="material-symbols-outlined text-[18px]">check</span>}
              {event ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const unsubEvents = subscribeToEvents((items) => {
      setEvents(items);
      setLoading(false);
    });
    const unsubRsvps = subscribeToRsvps((items) => setRsvps(items));
    return () => { unsubEvents(); unsubRsvps(); };
  }, []);

  const getRsvpsForEvent = (eventId) =>
    rsvps.filter((r) => r.eventId === eventId);

  const handleSave = async (formData) => {
    if (editingEvent) {
      await updateEvent(editingEvent.id, formData);
    } else {
      await addEvent(formData);
    }
    setShowModal(false);
    setEditingEvent(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await deleteEvent(id);
    if (selectedEvent?.id === id) setSelectedEvent(null);
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex">
      <AdminSidebar isCompact={false} />

      <main className="lg:ml-64 flex-1 p-5 md:p-8 max-w-7xl mx-auto w-full">
        <AdminHeader
          title="Events & RSVPs"
          actionLabel="New Event"
          onNewAction={() => { setEditingEvent(null); setShowModal(true); }}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Events', value: events.length, icon: 'event', color: 'text-primary bg-primary/10' },
            { label: 'Total RSVPs', value: rsvps.length, icon: 'how_to_reg', color: 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400' },
            { label: 'Avg Attendance', value: events.length ? Math.round(rsvps.length / events.length) : 0, icon: 'bar_chart', color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400' },
          ].map((s) => (
            <div key={s.label} className="glass-panel rounded-2xl p-5 border border-outline-variant/20 dark:border-white/10 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.color}`}>
                <span className="material-symbols-outlined text-[22px]">{s.icon}</span>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant">{s.label}</p>
                <p className="text-2xl font-bold text-on-surface dark:text-white">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          {/* Events List */}
          <div className="flex-1 space-y-3">
            {loading ? (
              <div className="flex justify-center py-20">
                <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
              </div>
            ) : events.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center border border-outline-variant/20">
                <span className="material-symbols-outlined text-4xl text-outline mb-2">event_busy</span>
                <p className="text-sm text-on-surface-variant">No events yet. Create your first event.</p>
              </div>
            ) : (
              events.map((event) => {
                const eventRsvps = getRsvpsForEvent(event.id);
                const occupancy = event.totalSeats > 0 ? Math.round((eventRsvps.length / event.totalSeats) * 100) : 0;
                return (
                  <div
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`glass-panel rounded-2xl p-5 border cursor-pointer transition-all hover:shadow-md ${
                      selectedEvent?.id === event.id
                        ? 'border-[#8FAFA3]/60 bg-[#8FAFA3]/5 dark:bg-[#8FAFA3]/5'
                        : 'border-outline-variant/20 dark:border-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-[#8FAFA3]/15 rounded-xl p-3 min-w-[68px] text-center border border-[#8FAFA3]/30 shrink-0">
                        <span className="block text-xs text-primary dark:text-[#8FAFA3] uppercase font-bold">{event.month}</span>
                        <span className="block text-2xl font-bold text-on-surface dark:text-white">{event.day}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-on-surface dark:text-white mb-0.5">{event.title}</h4>
                        <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-3">{event.details}</p>
                        {/* Occupancy Bar */}
                        <div>
                          <div className="flex justify-between text-[11px] mb-1 text-on-surface-variant">
                            <span>{eventRsvps.length} RSVPs</span>
                            <span>{event.totalSeats} seats ({occupancy}%)</span>
                          </div>
                          <div className="w-full bg-surface-variant dark:bg-white/10 rounded-full h-1.5">
                            <div
                              className="bg-[#46645a] h-1.5 rounded-full transition-all"
                              style={{ width: `${Math.min(occupancy, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={(e) => { e.stopPropagation(); setEditingEvent(event); setShowModal(true); }}
                          className="p-2 text-outline hover:text-primary transition-colors rounded-lg hover:bg-primary/10"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(event.id); }}
                          className="p-2 text-outline hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* RSVP Detail Panel */}
          {selectedEvent && (
            <div className="w-80 shrink-0 glass-panel rounded-3xl border border-outline-variant/20 dark:border-white/10 p-6 space-y-4 self-start sticky top-8 animate-fade-in">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-on-surface dark:text-white">RSVPs</h3>
                <button onClick={() => setSelectedEvent(null)} className="p-1 text-outline hover:text-on-surface">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <p className="text-sm font-semibold text-primary dark:text-[#8FAFA3]">{selectedEvent.title}</p>

              {getRsvpsForEvent(selectedEvent.id).length === 0 ? (
                <div className="text-center py-8 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-3xl block mb-1">person_off</span>
                  No registrations yet
                </div>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {getRsvpsForEvent(selectedEvent.id).map((rsvp) => (
                    <div key={rsvp.id} className="p-3 bg-surface-container-low dark:bg-white/5 rounded-xl text-xs border border-outline-variant/20">
                      <p className="font-semibold text-on-surface dark:text-white">
                        {rsvp.firstName} {rsvp.lastName}
                      </p>
                      <p className="text-on-surface-variant dark:text-gray-400">{rsvp.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-[#d1e9cf] text-[#0c2010] rounded-full text-[10px] font-bold">
                        {rsvp.ticketType}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <EventModal
          event={editingEvent}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingEvent(null); }}
        />
      )}
    </div>
  );
}
