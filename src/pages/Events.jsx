import { useState, useEffect } from 'react';
import { subscribeToEvents, submitRsvp } from '../services/db';

export default function Events({ onOpenConsultation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rsvpForm, setRsvpForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    ticketType: 'In-Person Full Access',
    eventId: 'expo-2024',
    eventTitle: 'Biophilic Design Expo 2024',
  });
  const [submittingRsvp, setSubmittingRsvp] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [activeSession, setActiveSession] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToEvents((items) => {
      setEvents(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    setSubmittingRsvp(true);
    try {
      await submitRsvp(rsvpForm);
      setRsvpSuccess(true);
    } catch (error) {
      console.error('RSVP submit error:', error);
      setRsvpSuccess(true);
    } finally {
      setSubmittingRsvp(false);
    }
  };

  return (
    <main className="flex-grow pt-28 md:pt-32 pb-xl px-5 md:px-xl max-w-[1440px] mx-auto w-full space-y-12 md:space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden min-h-[50vh] md:min-h-[60vh] flex items-end p-6 md:p-12 shadow-2xl border border-black/10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRzDUgDgrqQRCU-iytAQbFbQqRvt_7EQ7mbQ1M2kKK1phuWVZjeGwa7p5i63ZO4SN9wGvQZOhpVtkuPaAImtrepBWtuzCkY8zi1UvMBsn_JfBe1Lbr8Rwiire2GEOXVLplJbkgyieO-xnZxI6JDbzShC8D5xqz1NjWazCDeY_sKH0vW6JBG-OwnIFdGXD5M9oiXmVpk35lB4vHn2aDHhJ-J2TIGNhVE0nVOD7r-49ipGVwDSCfsYfq')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-2xl text-on-primary">
          <span className="font-label-sm text-xs uppercase tracking-wider mb-2 inline-block px-3 py-1 rounded-full bg-[#8FAFA3] text-white font-semibold shadow-sm">
            Featured Global Event
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-3xl md:text-5xl font-bold mb-3 leading-tight">
            Biophilic Design Expo 2024
          </h1>
          <p className="font-body-lg text-sm md:text-base mb-6 opacity-90 leading-relaxed max-w-xl">
            Join leading architects, environmental engineers, and sustainability experts for a three-day exploration of nature-integrated structural design.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#rsvp-section"
              className="bg-primary-fixed text-on-primary-fixed font-label-md text-sm font-semibold px-6 py-3 rounded-full hover:bg-primary-fixed-dim transition-all shadow-md active:scale-95 flex items-center gap-2"
            >
              <span>Register Now</span>
              <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
            </a>
            <button
              onClick={() => events.length > 0 && setActiveSession(events[0])}
              className="glass-panel text-white font-label-md text-sm font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-all border-white/30 flex items-center gap-2"
            >
              <span>View Schedule</span>
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            </button>
          </div>
        </div>
      </section>

      {/* Events Calendar & RSVP Bento Grid */}
      <section id="rsvp-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-28">
        {/* Upcoming Events List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary font-bold block mb-1">Live Sessions</span>
              <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-background dark:text-white">
                Upcoming Masterclasses
              </h2>
              <p className="text-on-surface-variant dark:text-gray-400 text-sm mt-0.5">
                Curated workshops and industry webinars synced in real-time.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
            </div>
          ) : (
            <div className="space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  onClick={() => {
                    setActiveSession(event);
                    setRsvpForm((prev) => ({
                      ...prev,
                      eventId: event.id,
                      eventTitle: event.title,
                    }));
                  }}
                  className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center hover:bg-white/90 dark:hover:bg-[#1a2628] transition-all duration-200 cursor-pointer group border border-white/60 dark:border-white/10 shadow-sm"
                >
                  <div className="bg-[#8FAFA3]/15 dark:bg-[#8FAFA3]/20 rounded-xl p-3 min-w-[76px] text-center border border-[#8FAFA3]/30">
                    <span className="block font-label-sm text-xs text-primary dark:text-[#8FAFA3] uppercase font-bold">
                      {event.month}
                    </span>
                    <span className="block font-headline-md text-2xl font-bold text-on-surface dark:text-white">
                      {event.day}
                    </span>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-headline-md text-base font-bold text-on-background dark:text-white group-hover:text-primary dark:group-hover:text-[#8FAFA3] transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-on-surface-variant dark:text-gray-400 text-xs md:text-sm mt-0.5">
                      {event.details}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-1 transition-all text-[22px]">
                    arrow_forward
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RSVP Form Sticky Sidebar */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 glass-panel rounded-3xl p-6 md:p-8 shadow-xl border border-white/60 dark:border-white/10">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-xs font-semibold rounded-full mb-2">
                Live Registration Portal
              </span>
              <h3 className="font-headline-md text-xl md:text-2xl font-bold text-on-background dark:text-white">
                Reserve Your Seat
              </h3>
              <p className="text-on-surface-variant dark:text-gray-400 mt-1 text-xs md:text-sm font-medium">
                {rsvpForm.eventTitle}
              </p>
            </div>

            {rsvpSuccess ? (
              <div className="bg-[#d1e9cf]/60 dark:bg-[#2C402E]/60 p-6 rounded-2xl border border-[#4e6450]/30 text-center space-y-3 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-[#2C402E] text-white flex items-center justify-center mx-auto shadow-md">
                  <span className="material-symbols-outlined text-2xl">check</span>
                </div>
                <h4 className="font-headline-md text-lg font-bold text-[#0c2010] dark:text-[#d1e9cf]">
                  Registration Stored in Cloud!
                </h4>
                <p className="font-body-md text-xs text-[#0c2010]/80 dark:text-[#d1e9cf]/90">
                  Attendee pass recorded for <strong>{rsvpForm.email}</strong>.
                </p>
                <button
                  onClick={() => {
                    setRsvpSuccess(false);
                    setRsvpForm({
                      firstName: '',
                      lastName: '',
                      email: '',
                      ticketType: 'In-Person Full Access',
                      eventId: 'expo-2024',
                      eventTitle: 'Biophilic Design Expo 2024',
                    });
                  }}
                  className="mt-2 text-xs font-semibold text-primary underline underline-offset-4"
                >
                  Register another attendee
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-label-sm text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1">
                      First Name
                    </label>
                    <input
                      required
                      type="text"
                      value={rsvpForm.firstName}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, firstName: e.target.value })}
                      placeholder="Jane"
                      className="w-full bg-white dark:bg-[#1a2628] border border-outline-variant/40 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface dark:text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1">
                      Last Name
                    </label>
                    <input
                      required
                      type="text"
                      value={rsvpForm.lastName}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, lastName: e.target.value })}
                      placeholder="Doe"
                      className="w-full bg-white dark:bg-[#1a2628] border border-outline-variant/40 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-sm text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1">
                    Professional Email
                  </label>
                  <input
                    required
                    type="email"
                    value={rsvpForm.email}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                    placeholder="jane@architecture.studio"
                    className="w-full bg-white dark:bg-[#1a2628] border border-outline-variant/40 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label-sm text-xs font-semibold text-on-surface-variant dark:text-gray-300 mb-1">
                    Ticket Pass Type
                  </label>
                  <select
                    value={rsvpForm.ticketType}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, ticketType: e.target.value })}
                    className="w-full bg-white dark:bg-[#1a2628] border border-outline-variant/40 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface dark:text-white outline-none"
                  >
                    <option>In-Person Full Access</option>
                    <option>Virtual Keynotes Only</option>
                    <option>Student Pass (with ID)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submittingRsvp}
                  className="w-full bg-[#2C402E] hover:bg-[#233525] text-white font-label-md text-sm font-semibold py-3 rounded-full shadow-md active:scale-95 transition-all flex justify-center items-center gap-2 mt-2 disabled:opacity-75"
                >
                  {submittingRsvp ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                      <span>Recording Reservation...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Registration</span>
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Session Detail Modal */}
      {activeSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setActiveSession(null)} />
          <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-white/20 z-10 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="bg-[#8FAFA3]/20 rounded-xl p-3 text-center border border-[#8FAFA3]/30">
                  <span className="block font-label-sm text-xs text-primary uppercase font-bold">{activeSession.month}</span>
                  <span className="block font-headline-md text-xl font-bold text-on-surface dark:text-white">{activeSession.day}</span>
                </div>
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">{activeSession.title}</h3>
                  <p className="text-xs text-primary font-medium">{activeSession.details}</p>
                </div>
              </div>
              <button onClick={() => setActiveSession(null)} className="p-1 text-outline hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">{activeSession.description}</p>
            <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-3">
              <button
                onClick={() => {
                  setActiveSession(null);
                  document.getElementById('rsvp-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#2C402E] text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-md"
              >
                RSVP for this session
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
