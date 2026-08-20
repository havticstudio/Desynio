import { useState } from 'react';

export default function Services({ onOpenConsultation }) {
  const [activeTab, setActiveTab] = useState('planning');
  const [sqm, setSqm] = useState(250);

  const baseFee = 2500;
  const ratePerSqm = 40;
  const estimatedCost = baseFee + sqm * ratePerSqm;
  const formattedCost = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(estimatedCost);

  const tabs = [
    { id: 'planning', label: 'Architectural Planning' },
    { id: 'styling', label: 'Interior Styling' },
    { id: 'consultancy', label: 'Site Consultancy' },
  ];

  const handleRequestQuote = () => {
    if (onOpenConsultation) {
      onOpenConsultation({
        serviceType: 'Architectural Planning',
        projectSize: String(sqm),
        estimatedCost: formattedCost,
        message: `Quote generated via Live Estimator for ${sqm} m² (${formattedCost}).`,
      });
    }
  };

  return (
    <main className="flex-grow pt-28 md:pt-32 pb-xl flex flex-col items-center w-full max-w-[1440px] mx-auto px-5 md:px-md lg:px-xl">
      {/* Hero Header */}
      <header className="w-full mb-12 md:mb-16 relative rounded-2xl md:rounded-3xl overflow-hidden organic-shadow h-[380px] md:h-[420px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAzAVGoB5RqjmR1IHGhuYxhggL1W3o5BtrXpqH4_kLrd-7qgIMstCpWFgC0s-T90Wmv7co76svYAs-5l7dZ4qyQXAvXJujrmzGmKmL9f5xaLGmKIT51ILoRpK6qZnwLnvOOdQB-HnSKWBABsVqQcZEkNPhQRNsZ0Pdh6QBRtwkU-ccdCNzWCLBOVpf4WN5CRQf6yvEQH8rUKjt4Sn7-nf5hMul3DBGpYa1okBXnp3WWaMxEO1Y2MsTU')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 text-center glass-panel p-6 md:p-10 rounded-2xl max-w-3xl mx-4 border border-white/40 shadow-xl">
          <span className="text-xs uppercase tracking-widest text-[#46645a] font-bold mb-2 block">Our Expertise</span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-3xl md:text-5xl font-bold text-primary mb-3">
            Designing Harmony
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            We bridge the gap between structural precision and organic warmth. Explore our comprehensive services designed to bring your biophilic vision to life.
          </p>
        </div>
      </header>

      {/* Services Section (Tabs) */}
      <section className="w-full mb-16">
        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-8" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-label-md text-sm transition-all duration-200 shadow-sm ${
                activeTab === tab.id
                  ? 'bg-primary text-on-primary font-semibold shadow-md'
                  : 'bg-surface-container dark:bg-[#1a2628] text-on-surface-variant dark:text-gray-300 hover:bg-surface-container-high'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Container */}
        <div className="w-full relative">
          {/* Tab 1: Architectural Planning */}
          {activeTab === 'planning' && (
            <div className="glass-panel rounded-2xl md:rounded-3xl p-6 md:p-10 animate-fade-in border border-white/60 dark:border-white/10 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  <div className="flex items-center space-x-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      architecture
                    </span>
                    <span className="font-label-sm text-xs uppercase tracking-widest">Phase 01</span>
                  </div>
                  <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface dark:text-white font-bold">
                    Architectural Planning
                  </h2>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant dark:text-gray-300 leading-relaxed">
                    Our planning process is deeply rooted in site-specific ecology. We design structures that breathe with their environment, utilizing passive cooling, natural light optimization, and sustainable material sourcing to create spaces that feel alive.
                  </p>

                  {/* Narrative Box */}
                  <div className="mt-4 p-4 bg-primary/10 border-l-4 border-primary rounded-r-xl">
                    <h3 className="font-headline-md text-base font-semibold text-primary dark:text-[#8FAFA3] mb-1">
                      Blueprint to Reality
                    </h3>
                    <p className="font-body-md text-xs md:text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">
                      From topographical surveys to final municipal approvals, our structural engineers ensure your organic vision meets uncompromising safety and longevity standards.
                    </p>
                  </div>

                  <button
                    onClick={handleRequestQuote}
                    className="mt-4 w-max font-label-md text-sm font-semibold flex items-center space-x-2 text-primary dark:text-[#8FAFA3] hover:translate-x-1 transition-all"
                  >
                    <span>Request Planning Consultation</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>

                <div className="lg:col-span-7 relative min-h-[320px] md:min-h-[380px] rounded-2xl overflow-hidden shadow-md">
                  <div
                    className="absolute inset-0 bg-cover bg-center rounded-2xl border border-outline-variant/30 hover:scale-105 transition-transform duration-700"
                    style={{
                      backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuACMdBEhcKuNtceUjkiO16x1NrmjV-fXVRwZtQAHNzyYo8wPR4i6Syc8P3SXj1bgmd4aIqhUMsjuq3LoyPLWytP1eVofCuojqqUyfqhK0wWQlfbDbuL9KYADAVWO9vyq2TOryl27m_97_H9soNWRYrHbiM_OIGIJcV50NRMR749gjAgPQllikjsZs4aIh6dlzUYt-lBqpK91druhV0ehvdAT4P0rl1I7q11fAtQP1Xj9dTy7IvCyDCH')`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Interior Styling */}
          {activeTab === 'styling' && (
            <div className="glass-panel rounded-2xl md:rounded-3xl p-6 md:p-10 animate-fade-in border border-white/60 dark:border-white/10 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  <div className="flex items-center space-x-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      chair
                    </span>
                    <span className="font-label-sm text-xs uppercase tracking-widest">Phase 02</span>
                  </div>
                  <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface dark:text-white font-bold">
                    Interior Styling
                  </h2>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant dark:text-gray-300 leading-relaxed">
                    We curate interior atmospheres that evoke tranquility. By selecting natural textures—raw stone, brushed oak, and soft linens—we blur the boundaries between the indoors and the natural world outside.
                  </p>

                  <div className="mt-4 p-4 bg-primary/10 border-l-4 border-primary rounded-r-xl">
                    <h3 className="font-headline-md text-base font-semibold text-primary dark:text-[#8FAFA3] mb-1">
                      Sensory Curation
                    </h3>
                    <p className="font-body-md text-xs md:text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">
                      We manage procurement and installation, working closely with artisan craftspeople to ensure every fixture and texture aligns perfectly with the initial sensory intent.
                    </p>
                  </div>

                  <button
                    onClick={handleRequestQuote}
                    className="mt-4 w-max font-label-md text-sm font-semibold flex items-center space-x-2 text-primary dark:text-[#8FAFA3] hover:translate-x-1 transition-all"
                  >
                    <span>Explore Interior Packages</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>

                <div className="lg:col-span-7 relative min-h-[320px] md:min-h-[380px] rounded-2xl overflow-hidden shadow-md">
                  <div
                    className="absolute inset-0 bg-cover bg-center rounded-2xl border border-outline-variant/30 hover:scale-105 transition-transform duration-700"
                    style={{
                      backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPfX-8jtZ40xjYpGf7PfTxC3c5D2MpHFqqK7thj2AEXvG71uka1I5OMxNRcX_iR1tXLijiRUJ_siAGZ6z4Q0zDODMlSunvPqhqSrV4NbrZwBvFiEKB8s6lInBexH6qhMF1JV-byVy3u7Fh2EZ1qVU120nKUG5WwxYFmA9IECsFjNfSJGQ0nieFglpAQUjzGG3D76l5gcGfoZguOzi6h3evmKbCGRi7rlUlv6rGvi_5iEBU5xE5JGlI')`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Site Consultancy */}
          {activeTab === 'consultancy' && (
            <div className="glass-panel rounded-2xl md:rounded-3xl p-6 md:p-10 animate-fade-in border border-white/60 dark:border-white/10 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  <div className="flex items-center space-x-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      terrain
                    </span>
                    <span className="font-label-sm text-xs uppercase tracking-widest">Phase 03</span>
                  </div>
                  <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface dark:text-white font-bold">
                    Site Consultancy
                  </h2>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant dark:text-gray-300 leading-relaxed">
                    Before a single line is drawn, we understand the land. Our consultancy services evaluate soil composition, solar trajectories, and local flora to ensure the architecture serves as a natural extension of its environment.
                  </p>

                  <div className="mt-4 p-4 bg-primary/10 border-l-4 border-primary rounded-r-xl">
                    <h3 className="font-headline-md text-base font-semibold text-primary dark:text-[#8FAFA3] mb-1">
                      Ecological Feasibility
                    </h3>
                    <p className="font-body-md text-xs md:text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">
                      Our environmental reports translate raw ecological data into actionable design constraints, providing a clear, sustainable roadmap for the entire development lifecycle.
                    </p>
                  </div>

                  <button
                    onClick={handleRequestQuote}
                    className="mt-4 w-max font-label-md text-sm font-semibold flex items-center space-x-2 text-primary dark:text-[#8FAFA3] hover:translate-x-1 transition-all"
                  >
                    <span>Schedule Environmental Survey</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>

                <div className="lg:col-span-7 relative min-h-[320px] md:min-h-[380px] rounded-2xl overflow-hidden shadow-md">
                  <div
                    className="absolute inset-0 bg-cover bg-center rounded-2xl border border-outline-variant/30 hover:scale-105 transition-transform duration-700"
                    style={{
                      backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDshCyKbSHNKBUiPubam6pml1vmy0imHR1g129xRxCTeWLGoOLvxP0RGEQxaeiI18g1C37eAOO-6aD9ZjmWQ9NxD9MTfPdgVvb8DGVFZFM9H3LSh1ajLIJ1dzUCLgpTYl3C3uXhBMVb_Xj49tZLgM6T9KD1q1r1fRDOYhAY_Bn1shKY7QTltITg3tNKxOAVgYZiAb1F675ZROoGt6ZuU7cFKb-xChlXgCfJftryCjcOHuP_ij6LxsIt')`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Project Cost Estimator Widget */}
      <section className="w-full max-w-4xl mx-auto my-12 relative">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-primary-container/25 rounded-full blur-3xl z-0 pointer-events-none" />

        <div className="glass-panel relative z-10 rounded-3xl p-6 md:p-10 border-t-4 border-t-[#8FAFA3] shadow-xl">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1 block">Live Calculator</span>
            <h2 className="font-headline-lg text-2xl md:text-3xl text-primary dark:text-[#8FAFA3] font-bold mb-2">
              Project Cost Estimator
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant dark:text-gray-300">
              Get an instant preliminary estimate for your architectural planning phase based on footprint area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Input Area */}
            <div className="space-y-6">
              <div>
                <label className="flex justify-between font-label-md text-sm text-on-surface dark:text-white font-medium mb-3">
                  <span>Project Area (SQM)</span>
                  <span className="text-primary dark:text-[#8FAFA3] font-bold text-base">{sqm} m²</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={sqm}
                  onChange={(e) => setSqm(parseInt(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-outline mt-2 font-label-sm">
                  <span>50 m² (Studio)</span>
                  <span>500 m²</span>
                  <span>1000+ m² (Estate)</span>
                </div>
              </div>

              <div className="bg-surface-container-low dark:bg-[#1a2628] p-5 rounded-2xl border border-outline-variant/40">
                <h4 className="font-label-md text-xs font-semibold text-on-surface-variant dark:text-gray-300 uppercase tracking-wider mb-2.5 flex items-center space-x-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                  <span>Included in Phase 01 Estimate</span>
                </h4>
                <ul className="font-body-md text-xs md:text-sm text-on-surface-variant dark:text-gray-300 space-y-1.5 ml-5 list-disc">
                  <li>Initial Site &amp; Solar Trajectory Analysis</li>
                  <li>3D Biophilic Concept Development</li>
                  <li>Structural Drafting &amp; Material Schedule</li>
                  <li>Municipal Feasibility Review</li>
                </ul>
              </div>
            </div>

            {/* Output Area */}
            <div className="bg-primary/5 dark:bg-white/5 rounded-2xl p-8 flex flex-col items-center justify-center text-center h-full border border-primary/15 shadow-inner">
              <span className="font-label-sm text-xs text-primary dark:text-[#8FAFA3] uppercase tracking-widest font-semibold mb-2">
                Estimated Planning Budget
              </span>
              <div className="font-display-lg-mobile text-4xl md:text-5xl font-bold text-on-surface dark:text-white mb-2 tracking-tight">
                {formattedCost}
              </div>
              <p className="font-body-md text-xs text-on-surface-variant dark:text-gray-400 mb-6 max-w-xs">
                *Estimated indicative range ($2,500 base + $40/m²). Directly stores into consultation dashboard.
              </p>
              <button
                onClick={handleRequestQuote}
                className="bg-[#2C402E] hover:bg-[#233525] text-white font-label-md text-sm font-semibold px-6 py-3 rounded-full shadow-md active:scale-95 transition-all w-full max-w-[240px] flex items-center justify-center gap-2"
              >
                <span>Request Detailed Quote</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
