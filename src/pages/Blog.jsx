import { useState, useEffect } from 'react';
import { subscribeToStories } from '../services/db';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToStories((stories) => {
      setArticles(stories);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const categories = ['All Stories', 'Trends', 'Case Studies', 'Sustainability'];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === 'All Stories' ||
      article.category?.toLowerCase() === activeCategory.toLowerCase();

    const matchesSearch =
      article.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tag?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const featuredArticle = filteredArticles.find((a) => a.featured) || filteredArticles[0];
  const remainingArticles = filteredArticles.filter((a) => a.id !== featuredArticle?.id);

  return (
    <main className="pt-28 md:pt-32 pb-xl px-5 md:px-[80px] max-w-[1440px] mx-auto w-full">
      {/* Header Section */}
      <header className="mb-12 md:mb-16 flex flex-col items-center text-center space-y-4">
        <span className="text-xs uppercase tracking-widest text-primary font-bold">Insights &amp; Research</span>
        <h1 className="font-display-lg-mobile text-3xl md:font-display-lg md:text-5xl font-bold text-primary dark:text-[#8FAFA3]">
          Design Stories
        </h1>
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant dark:text-gray-300 max-w-2xl">
          Exploring the intersection of high-end structural precision and the organic warmth of nature. Insights, case studies, and sustainable trends.
        </p>
      </header>

      {/* Filters and Search Bar */}
      <section className="mb-12 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Filters */}
        <div className="flex space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-label-md text-sm whitespace-nowrap transition-all duration-200 shadow-sm ${
                activeCategory === cat
                  ? 'bg-[#8FAFA3] text-white font-semibold'
                  : 'bg-surface-container-high dark:bg-[#1a2628] text-on-surface-variant dark:text-gray-300 hover:bg-surface-container-highest'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stories..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant/40 bg-surface dark:bg-[#1a2628] text-on-surface dark:text-white placeholder-outline focus:border-[#8FAFA3] focus:ring-2 focus:ring-[#8FAFA3]/20 focus:outline-none font-body-md text-sm transition-all"
          />
        </div>
      </section>

      {/* Bento Grid / Cards */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="text-center py-20 bg-white/60 dark:bg-[#1a2628] rounded-3xl p-10 border border-outline-variant/20">
          <span className="material-symbols-outlined text-5xl text-outline mb-2">article</span>
          <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">No stories found</h3>
          <p className="font-body-md text-sm text-on-surface-variant dark:text-gray-400 mt-1">
            Try adjusting your search query or selected category.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Featured Article (Span 8 cols) */}
          {featuredArticle && (
            <article
              onClick={() => setSelectedArticle(featuredArticle)}
              className="md:col-span-8 group rounded-3xl overflow-hidden relative shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-container-highest dark:border-white/10 bg-[#F4F1EA] dark:bg-[#1a2628] cursor-pointer"
            >
              <div className="relative h-80 md:h-96 w-full overflow-hidden">
                <div
                  className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url('${featuredArticle.image || featuredArticle.imageUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-label-sm uppercase tracking-wider mb-3 border border-white/30 font-semibold">
                    {featuredArticle.tag || featuredArticle.category}
                  </span>
                  <h2 className="font-headline-lg text-2xl md:text-3xl font-bold mb-2 leading-snug group-hover:text-[#8FAFA3] transition-colors">
                    {featuredArticle.title}
                  </h2>
                  <p className="font-body-md text-xs md:text-sm text-white/90 line-clamp-2 max-w-2xl mb-4 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-white/80 font-label-sm">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span>{featuredArticle.readTime || '5 min read'}</span>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Side & Standard Articles */}
          {remainingArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="md:col-span-4 group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-container-highest dark:border-white/10 bg-white dark:bg-[#1a2628] flex flex-col cursor-pointer"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <div
                  className="bg-cover bg-center w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url('${article.image || article.imageUrl}')` }}
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#8FAFA3]/15 text-primary dark:text-[#8FAFA3] rounded-full text-xs font-label-sm uppercase tracking-wider mb-3 font-semibold">
                    {article.tag || article.category}
                  </span>
                  <h3 className="font-headline-md text-lg font-bold text-on-surface dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-[#8FAFA3] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-body-md text-xs md:text-sm text-on-surface-variant dark:text-gray-300 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-outline-variant/15 flex items-center justify-between text-xs text-outline dark:text-gray-400 font-label-sm">
                  <div className="flex items-center space-x-1.5">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span>{article.readTime || '6 min read'}</span>
                  </div>
                  <span className="text-primary dark:text-[#8FAFA3] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Story <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedArticle(null)}
          />
          <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20 z-10">
            <div className="relative h-64 w-full">
              <img
                src={selectedArticle.image || selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
                  {selectedArticle.tag || selectedArticle.category} • {selectedArticle.readTime || '5 min read'}
                </span>
                <h2 className="font-headline-md text-xl md:text-2xl font-bold leading-tight">
                  {selectedArticle.title}
                </h2>
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <p className="font-body-lg text-base text-primary dark:text-[#8FAFA3] font-medium italic">
                "{selectedArticle.excerpt}"
              </p>
              <p className="font-body-md text-sm md:text-base text-on-surface-variant dark:text-gray-300 leading-relaxed">
                {selectedArticle.content}
              </p>
              <div className="pt-6 border-t border-outline-variant/20 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-label-md text-sm font-semibold transition-all"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
