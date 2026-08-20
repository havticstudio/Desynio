import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import {
  subscribeToStories,
  addStory,
  updateStory,
  deleteStory,
} from '../services/db';
import { uploadImageToImgBB } from '../services/imgbb';

const CATEGORIES = ['Trends', 'Case Studies', 'Sustainability', 'Research'];

function StoryModal({ story, onSave, onClose }) {
  const [form, setForm] = useState({
    title: story?.title || '',
    category: story?.category || 'Trends',
    tag: story?.tag || 'Trends',
    readTime: story?.readTime || '5 min read',
    excerpt: story?.excerpt || '',
    content: story?.content || '',
    image: story?.image || story?.imageUrl || '',
    featured: story?.featured || false,
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(story?.image || story?.imageUrl || null);
  const [saving, setSaving] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) { setFile(f); setPreview(URL.createObjectURL(f)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    let imageUrl = form.image;
    if (file) {
      const res = await uploadImageToImgBB(file);
      if (res.success) imageUrl = res.url;
    }
    await onSave({ ...form, image: imageUrl, imageUrl });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl p-6 md:p-8 max-w-2xl w-full z-10 shadow-2xl border border-white/20 max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">
            {story ? 'Edit Story' : 'New Design Story'}
          </h3>
          <button onClick={onClose} className="p-1 text-outline hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Title *</label>
            <input
              required type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Story headline..."
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value, tag: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              >
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Read Time</label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                placeholder="5 min read"
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              />
            </div>
            <div className="flex items-end pb-0.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="accent-[#2C402E] w-4 h-4"
                />
                <span className="text-xs font-semibold text-on-surface dark:text-white">Featured Story</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Excerpt *</label>
            <textarea
              required rows="2"
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Short compelling summary (1-2 sentences)..."
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Content</label>
            <textarea
              rows="5"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Full article text..."
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none resize-none"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1 flex justify-between">
              <span>Cover Image</span>
              <span className="text-primary text-[10px]">ImgBB Powered</span>
            </label>
            <label className="block border-2 border-dashed border-outline-variant/40 rounded-xl p-4 text-center cursor-pointer hover:border-primary/40 transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              {preview ? (
                <img src={preview} alt="preview" className="h-32 mx-auto rounded-lg object-cover shadow" />
              ) : (
                <>
                  <span className="material-symbols-outlined text-3xl text-outline mb-1">cloud_upload</span>
                  <p className="text-xs text-on-surface-variant">Click to upload cover image</p>
                </>
              )}
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container-highest">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#2C402E] text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-70"
            >
              {saving ? <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> : <span className="material-symbols-outlined text-[18px]">check</span>}
              {story ? 'Save Changes' : 'Publish Story'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminBlog() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStory, setEditingStory] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const unsub = subscribeToStories((data) => {
      setStories(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleSave = async (formData) => {
    if (editingStory) {
      await updateStory(editingStory.id, formData);
    } else {
      await addStory(formData);
    }
    setShowModal(false);
    setEditingStory(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this story permanently?')) return;
    await deleteStory(id);
  };

  const handleFeatureToggle = async (story) => {
    await updateStory(story.id, { featured: !story.featured });
  };

  const filtered = stories.filter((s) => {
    const matchesCat = filterCategory === 'All' || s.category === filterCategory;
    const matchesSearch =
      (s.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.excerpt || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex">
      <AdminSidebar isCompact={false} />

      <main className="lg:ml-64 flex-1 p-5 md:p-8 max-w-7xl mx-auto w-full">
        <AdminHeader
          title="Design Stories"
          actionLabel="New Story"
          onNewAction={() => { setEditingStory(null); setShowModal(true); }}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {(['All', ...CATEGORIES]).slice(0, 4).map((cat) => (
            <div key={cat} className="glass-panel rounded-2xl p-4 border border-outline-variant/20 dark:border-white/10">
              <p className="text-xs text-on-surface-variant mb-1">{cat === 'All' ? 'Total Stories' : cat}</p>
              <p className="text-2xl font-bold text-on-surface dark:text-white">
                {cat === 'All' ? stories.length : stories.filter((s) => s.category === cat).length}
              </p>
            </div>
          ))}
        </div>

        {/* Filter + Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
          <div className="flex flex-wrap gap-2">
            {['All', ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filterCategory === c
                    ? 'bg-[#2C402E] text-white'
                    : 'bg-white dark:bg-[#1a2628] text-on-surface-variant border border-outline-variant/30'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-60">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stories..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline-variant/30 bg-white dark:bg-[#1a2628] text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8fafa3]/40"
            />
          </div>
        </div>

        {/* Stories Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center border border-outline-variant/20">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">article</span>
            <p className="text-sm text-on-surface-variant">No stories found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((story) => (
              <div key={story.id} className="glass-panel rounded-2xl border border-outline-variant/20 dark:border-white/10 overflow-hidden group hover:shadow-lg transition-all">
                {/* Cover Image */}
                <div className="relative h-44 overflow-hidden bg-surface-container-low">
                  <img
                    src={story.image || story.imageUrl}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {story.featured && (
                    <span className="absolute top-3 left-3 bg-[#2C402E] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      ★ Featured
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 text-primary dark:text-[#8FAFA3] text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {story.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h4 className="font-bold text-sm text-on-surface dark:text-white mb-1 line-clamp-2 leading-snug">{story.title}</h4>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-2 mb-4 leading-relaxed">{story.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-outline">{story.readTime || '5 min'}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleFeatureToggle(story)}
                        title={story.featured ? 'Unfeature' : 'Set as Featured'}
                        className={`p-1.5 rounded-lg transition-colors ${story.featured ? 'text-[#2C402E] bg-[#d1e9cf]' : 'text-outline hover:text-primary hover:bg-primary/10'}`}
                      >
                        <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: story.featured ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                      </button>
                      <button
                        onClick={() => { setEditingStory(story); setShowModal(true); }}
                        className="p-1.5 text-outline hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(story.id)}
                        className="p-1.5 text-outline hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <StoryModal
          story={editingStory}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingStory(null); }}
        />
      )}
    </div>
  );
}
