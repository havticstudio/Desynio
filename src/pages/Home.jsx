import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero3DCanvas from '../components/Hero3DCanvas';
import { subscribeToProjects } from '../services/db';

export default function Home({ onOpenConsultation }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToProjects((projects) => {
      setPortfolioItems(projects);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter(
          (item) =>
            item.category === activeFilter ||
            item.type?.toLowerCase() === activeFilter.toLowerCase()
        );

  const testimonials = [
    {
      quote:
        "The integration of nature into our office space has completely transformed our team's energy. It's a sanctuary for productivity.",
      author: 'Elena Silva',
      role: 'CEO, TechNova',
      initials: 'ES',
    },
    {
      quote:
        "DESYNIO didn't just design a house; they crafted an experience. The flow between the indoors and the forest outside is seamless.",
      author: 'Marcus Johnson',
      role: 'Private Client',
      initials: 'MJ',
    },
    {
      quote:
        "Their sustainable approach matched our eco-resort's vision perfectly. A masterpiece of modern biophilic architecture.",
      author: 'Aisha Rahman',
      role: 'Director, Green Haven Resorts',
      initials: 'AR',
    },
  ];

  return (
    <main className="flex-grow flex flex-col w-full relative z-10 p-4 md:p-8 max-w-[1440px] mx-auto">
      {/* Hero Section with Three.js Interactive 3D Villa Canvas */}
      <section className="h-[calc(100vh-2rem)] min-h-[700px] w-full relative rounded-[2rem] overflow-hidden shadow-2xl mt-16 md:mt-20 border border-black/10">
        {/* Three.js Background Canvas */}
        <div className="absolute inset-0 z-0 bg-[#0c1416]">
          <Hero3DCanvas />
        </div>

        {/* Overlay Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10 pointer-events-none" />

        {/* Hero Content */}
        <div className="absolute bottom-12 md:bottom-16 left-0 right-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-label-sm text-xs uppercase tracking-widest mb-3 border border-white/20">
            Biophilic Modernity
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-[36px] sm:text-[46px] md:text-[62px] text-white max-w-[920px] leading-[1.1] mb-4 drop-shadow-lg font-normal">
            DESYNIO: Elevating Living<br />Through Architecture &amp; Design
          </h1>
          <p className="font-body-lg text-white/90 max-w-[620px] mb-8 drop-shadow-md text-base md:text-lg">
            Harmonizing high-end structural precision with organic warmth for timeless, sustainable spaces.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
            <a
              href="#portfolio"
              className="bg-[#8FAFA3] hover:bg-[#7ba093] text-white font-label-md text-[15px] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg active:scale-95 flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
            </a>
            <Link
              to="/services"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white font-label-md text-[15px] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg active:scale-95 flex items-center gap-2"
            >
              <span>View Consultancy</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us / Philosophy Section */}
      <section className="w-full py-[100px] md:py-[120px] max-w-container-max mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Imagery */}
          <div className="w-full lg:w-1/2 relative h-[450px] md:h-[580px] rounded-[2rem] overflow-hidden flex gap-4">
            <img
              className="w-1/2 h-full object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-500"
              alt="Raw stone texture"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyiqKAkLp9UZmWe1MK56A92Wy94-9FBD50PRuFXDZnXBxRVkNbtujVJnnzv_rL9H_Ip4ua_fOQ2YsZB2tHcQqd9LQzQ0Xewbc6T6OAIWk47ouSOckNadQLJ7pXCxcqdm4wIxL2-zjxt55ZV8gesFljqzoDTFbqu4AXLfxM5Svj85ox_OeoFnP_OwvS2AxTaeRx5Ze8ZqobdK1loLCrgLD_bVwpxOn94u20SyE-CexEjhtOuVhv8UU"
            />
            <img
              className="w-1/2 h-full object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-500"
              alt="Vertical wood slats texture"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyiqKAkLp9UZmWe1MK56A92Wy94-9FBD50PRuFXDZnXBxRVkNbtujVJnnzv_rL9H_Ip4ua_fOQ2YsZB2tHcQqd9LQzQ0Xewbc6T6OAIWk47ouSOckNadQLJ7pXCxcqdm4wIxL2-zjxt55ZV8gesFljqzoDTFbqu4AXLfxM5Svj85ox_OeoFnP_OwvS2AxTaeRx5Ze8ZqobdK1loLCrgLD_bVwpxOn94u20SyE-CexEjhtOuVhv8UU"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center max-w-[560px]">
            <span className="text-xs uppercase tracking-widest text-primary font-bold mb-2">Our Philosophy</span>
            <h2 className="font-headline-lg text-[32px] md:text-[40px] text-on-background dark:text-white mb-6 font-normal">
              About Us
            </h2>
            <p className="font-body-md text-[16px] text-on-surface-variant dark:text-gray-300 mb-4 leading-relaxed">
              DESYNIO is a design and architecture firm specializing in modern, biophilic spaces. We create environments that foster well-being by harmonizing structured aesthetics with the organic rhythms of nature.
            </p>
            <p className="font-body-md text-[16px] text-on-surface-variant dark:text-gray-300 mb-8 leading-relaxed">
              Our process blends innovative technology with timeless materials to ensure every project is sustainable, beautiful, and deeply connected to its surroundings.
            </p>

            {/* Isometric Illustration Card */}
            <div className="w-full aspect-video bg-white dark:bg-[#1a2628] rounded-2xl mb-8 flex items-center justify-center border border-outline-variant/20 relative overflow-hidden shadow-sm">
              <div className="flex flex-col items-center gap-2 text-primary/60 dark:text-[#8FAFA3]/80">
                <span className="material-symbols-outlined text-[64px]">architecture</span>
                <span className="font-label-md text-sm font-semibold">Precision Structural Planning</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium text-primary dark:text-[#8FAFA3] border border-outline-variant/20">
                Isometric View
              </div>
            </div>

            {/* Feature Icons Grid */}
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1a2628] shadow-sm flex items-center justify-center text-primary dark:text-[#8FAFA3] border border-outline-variant/20">
                  <span className="material-symbols-outlined text-[22px]">eco</span>
                </div>
                <span className="font-label-sm text-[12px] text-on-background dark:text-gray-300 font-medium">Nature</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1a2628] shadow-sm flex items-center justify-center text-primary dark:text-[#8FAFA3] border border-outline-variant/20">
                  <span className="material-symbols-outlined text-[22px]">forest</span>
                </div>
                <span className="font-label-sm text-[12px] text-on-background dark:text-gray-300 font-medium">Natural</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1a2628] shadow-sm flex items-center justify-center text-primary dark:text-[#8FAFA3] border border-outline-variant/20">
                  <span className="material-symbols-outlined text-[22px]">water_drop</span>
                </div>
                <span className="font-label-sm text-[12px] text-on-background dark:text-gray-300 font-medium">Water</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1a2628] shadow-sm flex items-center justify-center text-primary dark:text-[#8FAFA3] border border-outline-variant/20">
                  <span className="material-symbols-outlined text-[22px]">recycling</span>
                </div>
                <span className="font-label-sm text-[12px] text-on-background dark:text-gray-300 font-medium">Sustainable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Portfolio Section */}
      <section id="portfolio" className="w-full py-[80px] max-w-container-max mx-auto px-4 md:px-8 scroll-mt-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Curated Works</span>
          <h2 className="font-headline-lg text-[36px] md:text-[40px] text-on-background dark:text-white font-normal mb-8">
            Project Portfolio
          </h2>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['All', 'Interior', 'Exterior', 'Consultancy'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full font-label-md text-sm transition-all duration-200 shadow-sm ${
                  activeFilter === category
                    ? 'bg-primary text-white font-semibold shadow-md'
                    : 'bg-white dark:bg-[#1a2628] text-on-surface-variant dark:text-gray-300 hover:bg-[#8FAFA3]/15'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={onOpenConsultation}
                className="group relative rounded-[2rem] overflow-hidden bg-white dark:bg-[#1a2628] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3] depth-card border border-outline-variant/10"
              >
                <div className="w-full h-[75%] overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    alt={project.title}
                    src={project.imageUrl || project.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH'}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-[#8FAFA3] dark:bg-[#344b43] p-4 flex flex-col justify-center rounded-b-[2rem] transition-colors">
                  <h3 className="font-headline-md text-[16px] text-white font-semibold group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h3>
                  <p className="font-label-sm text-[12px] text-white/80">{project.tag || project.category || 'Architecture'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sustainable Materials / The Essence of Biophilic Design */}
      <section className="w-full py-[100px] max-w-container-max mx-auto px-4 md:px-8 bg-white dark:bg-[#152022] rounded-[3rem] my-12 organic-shadow border border-outline-variant/20 transition-colors">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Material &amp; Space</span>
          <h2 className="font-headline-lg text-[36px] md:text-[40px] text-on-background dark:text-white font-normal mb-4">
            The Essence of Biophilic Design
          </h2>
          <p className="font-body-md text-on-surface-variant dark:text-gray-300 max-w-2xl mx-auto">
            Rooted in nature, our material palette brings the outside in, creating spaces that breathe and evolve.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[#1e282a] text-3xl">nature_people</span>
              </div>
              <div>
                <h3 className="font-headline-md text-xl font-semibold mb-2 text-on-surface dark:text-white">Organic Integration</h3>
                <p className="font-body-md text-on-surface-variant dark:text-gray-300 leading-relaxed">
                  We seamlessly weave natural elements into structural design, ensuring every space feels like a natural extension of its environment.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[#1e282a] text-3xl">layers</span>
              </div>
              <div>
                <h3 className="font-headline-md text-xl font-semibold mb-2 text-on-surface dark:text-white">Material Truth</h3>
                <p className="font-body-md text-on-surface-variant dark:text-gray-300 leading-relaxed">
                  Embracing the raw beauty of stone, reclaimed wood, and natural light to create honest, sustainable architecture.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 h-[440px] md:h-[500px]">
            <div className="rounded-2xl overflow-hidden shadow-md h-full">
              <img
                alt="Natural wood texture"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyiqKAkLp9UZmWe1MK56A92Wy94-9FBD50PRuFXDZnXBxRVkNbtujVJnnzv_rL9H_Ip4ua_fOQ2YsZB2tHcQqd9LQzQ0Xewbc6T6OAIWk47ouSOckNadQLJ7pXCxcqdm4wIxL2-zjxt55ZV8gesFljqzoDTFbqu4AXLfxM5Svj85ox_OeoFnP_OwvS2AxTaeRx5Ze8ZqobdK1loLCrgLD_bVwpxOn94u20SyE-CexEjhtOuVhv8UU"
              />
            </div>
            <div className="grid grid-rows-2 gap-4 h-full">
              <div className="rounded-2xl overflow-hidden shadow-md">
                <img
                  alt="Lush greenery in interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md bg-surface-container-high flex items-center justify-center">
                <img
                  alt="Raw stone texture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyiqKAkLp9UZmWe1MK56A92Wy94-9FBD50PRuFXDZnXBxRVkNbtujVJnnzv_rL9H_Ip4ua_fOQ2YsZB2tHcQqd9LQzQ0Xewbc6T6OAIWk47ouSOckNadQLJ7pXCxcqdm4wIxL2-zjxt55ZV8gesFljqzoDTFbqu4AXLfxM5Svj85ox_OeoFnP_OwvS2AxTaeRx5Ze8ZqobdK1loLCrgLD_bVwpxOn94u20SyE-CexEjhtOuVhv8UU"
                  style={{ filter: 'grayscale(50%) contrast(1.2)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="w-full py-[100px] max-w-container-max mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Client Stories</span>
          <h2 className="font-headline-lg text-[36px] md:text-[40px] text-on-background dark:text-white font-normal mb-4">
            Voices of Visionaries
          </h2>
          <p className="font-body-md text-on-surface-variant dark:text-gray-300">
            Hear from those who have experienced the DESYNIO transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#1a2628] p-8 rounded-[2rem] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full border border-outline-variant/10 depth-card"
            >
              <div>
                <span className="material-symbols-outlined text-primary/40 text-4xl mb-4">format_quote</span>
                <p className="font-body-md text-on-background dark:text-gray-200 italic mb-8 leading-relaxed">
                  "{test.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/15">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-white/10 flex items-center justify-center text-primary dark:text-[#8FAFA3] font-bold">
                  {test.initials}
                </div>
                <div>
                  <h4 className="font-label-md font-semibold text-on-background dark:text-white">{test.author}</h4>
                  <p className="font-label-sm text-on-surface-variant dark:text-gray-400">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
