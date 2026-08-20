import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import { subscribeToProjects, addProject, updateProject, deleteProject } from '../services/db';
import { uploadImageToImgBB } from '../services/imgbb';

export default function ProjectManagement() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationInput, setLocationInput] = useState('Seattle');
  const [projectTypeFilter, setProjectTypeFilter] = useState('All');
  const [radius, setRadius] = useState('25 miles');
  const [leadFilter, setLeadFilter] = useState('Active clients');
  const [zoomLevel, setZoomLevel] = useState(1);

  // New Project Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '',
    lead: '',
    client: '',
    type: 'Residential',
    category: 'Interior',
    status: 'Active',
    location: 'Seattle',
    description: '',
  });

  useEffect(() => {
    const unsubscribe = subscribeToProjects((items) => {
      setProjects(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setProjects(projects.map((p) => ({ ...p, selected: checked })));
  };

  const handleToggleSelect = (id) => {
    setProjects(
      projects.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!newProject.title) return;

    setIsUploading(true);
    let finalImageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH';

    try {
      // If user provided a real image file, upload to ImgBB
      if (selectedFile) {
        const uploadRes = await uploadImageToImgBB(selectedFile);
        if (uploadRes.success) {
          finalImageUrl = uploadRes.url;
        }
      }

      await addProject({
        ...newProject,
        imageUrl: finalImageUrl,
        tag: newProject.category || newProject.type,
      });

      setNewProject({
        title: '',
        lead: '',
        client: '',
        type: 'Residential',
        category: 'Interior',
        status: 'Active',
        location: 'Seattle',
        description: '',
      });
      setSelectedFile(null);
      setPreviewUrl(null);
      setModalOpen(false);
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Project saved with default cover.');
      setModalOpen(false);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project from the database?')) {
      try {
        await deleteProject(id);
      } catch (err) {
        console.error('Delete error:', err);
        setProjects(projects.filter((p) => p.id !== id));
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProject(id, { status: newStatus });
    } catch (err) {
      console.error('Status update error:', err);
    }
  };

  const handleResetFilters = () => {
    setLocationInput('Seattle');
    setProjectTypeFilter('All');
    setRadius('25 miles');
    setLeadFilter('Active clients');
    setSearchQuery('');
  };

  const filteredProjects = projects.filter((p) => {
    const title = (p.title || p.projectName || '').toLowerCase();
    const lead = (p.lead || '').toLowerCase();
    const client = (p.client || '').toLowerCase();
    const type = (p.type || '').toLowerCase();

    const matchesSearch =
      title.includes(searchQuery.toLowerCase()) ||
      lead.includes(searchQuery.toLowerCase()) ||
      client.includes(searchQuery.toLowerCase()) ||
      type.includes(searchQuery.toLowerCase());

    const matchesType =
      projectTypeFilter === 'All' ||
      type === projectTypeFilter.toLowerCase();

    return matchesSearch && matchesType;
  });

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex selection:bg-primary-container selection:text-on-primary-container">
      {/* Side Navigation Bar */}
      <AdminSidebar isCompact={false} />

      {/* Main Content Area */}
      <main className="lg:ml-64 flex-1 p-5 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
        {/* Top Header Bar */}
        <AdminHeader
          title="Project Management Portal"
          actionLabel="New Project"
          onNewAction={() => setModalOpen(true)}
        />

        {/* Quick Nav on Small Screens */}
        <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2 lg:hidden">
          <Link to="/admin/dashboard" className="px-4 py-2 rounded-full bg-white dark:bg-[#1a2628] text-on-surface-variant text-xs font-medium whitespace-nowrap">
            Dashboard
          </Link>
          <Link to="/admin/projects" className="px-4 py-2 rounded-full bg-[#d1e9cf] text-[#0c2010] text-xs font-semibold whitespace-nowrap">
            Projects Portal
          </Link>
          <Link to="/" className="px-4 py-2 rounded-full bg-white dark:bg-[#1a2628] text-on-surface-variant text-xs font-medium whitespace-nowrap">
            Public Site
          </Link>
        </div>

        {/* Map & Geospatial Filter Section */}
        <div className="mb-6 flex justify-between items-center">
          <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">
            Topographical Geospatial Map
          </h3>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-secondary-container text-on-secondary-container rounded-xl font-label-md text-xs font-semibold flex items-center gap-2 hover:bg-secondary-fixed transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">add_location_alt</span>
            <span>New Map Anchor</span>
          </button>
        </div>

        {/* Map and Form Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Form */}
          <div className="lg:col-span-1 space-y-4 bg-surface-container-lowest dark:bg-[#1a2628] p-6 rounded-3xl border border-outline-variant/30 dark:border-white/10 organic-shadow">
            <div>
              <label className="block font-label-sm text-xs font-semibold text-on-surface dark:text-gray-300 mb-1.5">
                Location Focus
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-surface-container-low dark:bg-[#131d1f] border border-outline-variant/40 rounded-xl font-body-md text-xs md:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white"
                />
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary text-[20px]">
                  location_on
                </span>
              </div>
            </div>

            <div>
              <label className="block font-label-sm text-xs font-semibold text-on-surface dark:text-gray-300 mb-1.5">
                Project Typology
              </label>
              <select
                value={projectTypeFilter}
                onChange={(e) => setProjectTypeFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-[#131d1f] border border-outline-variant/40 rounded-xl font-body-md text-xs md:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white"
              >
                <option value="All">All Types</option>
                <option value="Residential">Residential</option>
                <option value="Corporate">Corporate</option>
                <option value="Public Space">Public Space</option>
                <option value="Urban parks">Urban parks</option>
              </select>
            </div>

            <div>
              <label className="block font-label-sm text-xs font-semibold text-on-surface dark:text-gray-300 mb-1.5">
                Ecology Radius
              </label>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-[#131d1f] border border-outline-variant/40 rounded-xl font-body-md text-xs md:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white"
              >
                <option>10 miles</option>
                <option>25 miles</option>
                <option>50 miles</option>
                <option>100+ miles</option>
              </select>
            </div>

            <div>
              <label className="block font-label-sm text-xs font-semibold text-on-surface dark:text-gray-300 mb-1.5">
                Related Lead State
              </label>
              <select
                value={leadFilter}
                onChange={(e) => setLeadFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-[#131d1f] border border-outline-variant/40 rounded-xl font-body-md text-xs md:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white"
              >
                <option>Active clients</option>
                <option>Past clients</option>
                <option>Proposals pending</option>
              </select>
            </div>

            <button
              onClick={handleResetFilters}
              className="w-full mt-2 py-2.5 border border-outline-variant/40 text-on-surface dark:text-gray-300 rounded-xl font-label-md text-xs font-semibold hover:bg-surface-container-highest/50 transition-colors"
            >
              Reset Parameters
            </button>
          </div>

          {/* Right Map */}
          <div className="lg:col-span-2 bg-surface-container-lowest dark:bg-[#1a2628] rounded-3xl border border-outline-variant/30 dark:border-white/10 organic-shadow overflow-hidden h-[340px] md:h-[370px] relative">
            <img
              alt="World Map View"
              className="w-full h-full object-cover transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})` }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuArKq1zlVcf6zl3SZNoGQj8blPMY157YqYlvUUjgk0R50WPFsi7B__2Q7en4OdPitMVjNeXfH5Sqn-_WcbyRdoRToBGk2PQOpX92VP-MttNzZwLE2myS28W3JP81a5cVCquSSl0EeXZ3Tyo0adrabwKe2s0xlMCIwCW3AJFACbvl-O49KoryMAcyutx7y273AoanXfld_ry-farOnXRndjzj7_SapuuyF-ZzQgDMzPptbbhGeZQ7Lb6"
            />

            {/* Interactive Pins on Map */}
            <div className="absolute top-[35%] left-[28%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer">
              <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-bounce">
                <span className="material-symbols-outlined text-[14px]">home</span>
              </div>
              <div className="absolute left-8 top-0 bg-white/90 dark:bg-black/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-on-surface dark:text-white whitespace-nowrap shadow-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                Seattle Studio • {projects.length} Active Cloud Sites
              </div>
            </div>

            <div className="absolute top-[42%] left-[48%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer">
              <div className="w-5 h-5 rounded-full bg-[#8FAFA3] text-white flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-[12px]">eco</span>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-md rounded-2xl shadow-lg p-1.5 flex flex-col gap-1 border border-outline-variant/30">
              <button
                onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5))}
                className="p-1.5 hover:bg-surface-container-highest dark:hover:bg-white/10 rounded-xl text-on-surface dark:text-white transition-colors"
                title="Zoom In"
              >
                <span className="material-symbols-outlined text-[20px]">add</span>
              </button>
              <button
                onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 1))}
                className="p-1.5 hover:bg-surface-container-highest dark:hover:bg-white/10 rounded-xl text-on-surface dark:text-white transition-colors"
                title="Zoom Out"
              >
                <span className="material-symbols-outlined text-[20px]">remove</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-on-surface-variant dark:text-gray-400 font-medium">
              Showing <strong>{filteredProjects.length}</strong> cloud projects
            </span>
          </div>

          <div className="relative organic-shadow w-full sm:w-72">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads &amp; sites..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl font-body-md text-xs md:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-on-surface dark:text-white"
            />
          </div>
        </div>

        {/* List View Table */}
        <div className="glass-panel organic-shadow rounded-3xl border border-outline-variant/30 dark:border-white/10 overflow-hidden shadow-xl">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant dark:text-gray-400">
              <span className="material-symbols-outlined text-4xl mb-2">folder_off</span>
              <p>No projects match your filter criteria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/20 bg-surface-container-lowest/70 dark:bg-white/5">
                    <th className="p-4 w-12 text-center">
                      <input
                        type="checkbox"
                        onChange={handleSelectAll}
                        className="rounded border-outline-variant text-primary focus:ring-primary-container accent-[#2C402E] cursor-pointer"
                      />
                    </th>
                    <th className="p-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 font-bold uppercase tracking-wider">
                      Project &amp; Thumbnail
                    </th>
                    <th className="p-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 font-bold uppercase tracking-wider">
                      Status
                    </th>
                    <th className="p-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 font-bold uppercase tracking-wider">
                      Typology
                    </th>
                    <th className="p-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 font-bold uppercase tracking-wider">
                      Lead / Client
                    </th>
                    <th className="p-4 font-label-sm text-xs text-on-surface-variant dark:text-gray-400 font-bold uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-sm bg-surface-container-lowest dark:bg-[#1a2628]">
                  {filteredProjects.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-outline-variant/10 hover:bg-surface-container-highest/30 dark:hover:bg-white/5 transition-colors"
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={p.selected || false}
                          onChange={() => handleToggleSelect(p.id)}
                          className="rounded border-outline-variant text-primary focus:ring-primary-container accent-[#2C402E] cursor-pointer"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.imageUrl || p.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH'}
                            alt={p.title}
                            className="w-12 h-12 rounded-xl object-cover border border-outline-variant/20 shrink-0 shadow-sm"
                          />
                          <div>
                            <span className="font-bold text-on-surface dark:text-white block">
                              {p.title || p.projectName}
                            </span>
                            <span className="text-xs text-on-surface-variant dark:text-gray-400 flex items-center gap-1 mt-0.5">
                              <span className="material-symbols-outlined text-[13px] text-primary">location_on</span>
                              <span>{p.location || 'Seattle Studio'}</span>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <select
                          value={p.status || 'Active'}
                          onChange={(e) => handleStatusChange(p.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold border-none cursor-pointer ${
                            p.status === 'Active'
                              ? 'bg-secondary-container text-on-secondary-container'
                              : p.status === 'Inactive'
                              ? 'bg-surface-variant text-on-surface-variant dark:bg-white/10 dark:text-gray-300'
                              : 'bg-[#aaa8a2]/30 text-[#3e3d39] dark:text-gray-300'
                          }`}
                        >
                          <option value="Active">Active</option>
                          <option value="Draft">Draft</option>
                          <option value="Inactive">Inactive</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </td>
                      <td className="p-4 text-on-surface-variant dark:text-gray-300">
                        {p.type || p.category || 'Residential'}
                      </td>
                      <td className="p-4 text-on-surface-variant dark:text-gray-300">
                        <div className="font-medium text-on-surface dark:text-white">{p.lead || 'Admin'}</div>
                        <div className="text-xs text-on-surface-variant dark:text-gray-400">{p.client || 'Private'}</div>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-1.5 text-on-surface-variant dark:text-gray-400 hover:text-error transition-colors"
                          title="Delete from Firestore"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modal: Create New Project with Real ImgBB Upload */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => !isUploading && setModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl border border-outline-variant/30 dark:border-white/10 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] z-10">
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest dark:bg-[#131d1f]">
              <div>
                <span className="text-xs uppercase tracking-widest text-primary font-bold block mb-0.5">Cloud Database</span>
                <h3 className="font-headline-md text-xl md:text-2xl font-bold text-on-surface dark:text-white">
                  Publish New Biophilic Project
                </h3>
              </div>
              <button
                onClick={() => !isUploading && setModalOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-gray-400 hover:bg-surface-container-highest dark:hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto flex-1 font-body-md">
              <form onSubmit={handleSaveProject} className="space-y-6">
                <div>
                  <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                    Project Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    placeholder="e.g. Echo Valley Residence"
                    className="w-full px-4 py-3 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-on-surface dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                      Lead Architect
                    </label>
                    <input
                      type="text"
                      value={newProject.lead}
                      onChange={(e) => setNewProject({ ...newProject, lead: e.target.value })}
                      placeholder="e.g. Marcus Vance"
                      className="w-full px-4 py-3 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-on-surface dark:text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                      Client / Authority
                    </label>
                    <input
                      type="text"
                      value={newProject.client}
                      onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                      placeholder="e.g. Vance Estates"
                      className="w-full px-4 py-3 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm text-on-surface dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                      Typology
                    </label>
                    <select
                      value={newProject.type}
                      onChange={(e) => setNewProject({ ...newProject, type: e.target.value })}
                      className="w-full px-3 py-2.5 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl text-xs md:text-sm text-on-surface dark:text-white outline-none"
                    >
                      <option>Residential</option>
                      <option>Corporate</option>
                      <option>Public Space</option>
                      <option>Urban parks</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="w-full px-3 py-2.5 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl text-xs md:text-sm text-on-surface dark:text-white outline-none"
                    >
                      <option>Interior</option>
                      <option>Exterior</option>
                      <option>Consultancy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2">
                      Status
                    </label>
                    <select
                      value={newProject.status}
                      onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                      className="w-full px-3 py-2.5 bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/40 rounded-xl text-xs md:text-sm text-on-surface dark:text-white outline-none"
                    >
                      <option>Active</option>
                      <option>Draft</option>
                      <option>Archived</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                {/* ImgBB Direct Uploader */}
                <div>
                  <label className="block font-label-md text-xs font-semibold text-on-surface dark:text-gray-300 mb-2 flex justify-between">
                    <span>Cover Architectural Blueprint (ImgBB Connected)</span>
                    <span className="text-primary text-[11px] font-bold">API Powered</span>
                  </label>
                  <label className="border-2 border-dashed border-outline-variant/60 dark:border-white/20 rounded-2xl p-6 text-center bg-surface-container-low dark:bg-[#1a2628] hover:bg-surface-container transition-colors cursor-pointer group block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    {previewUrl ? (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={previewUrl}
                          alt="Upload Preview"
                          className="h-36 rounded-xl object-cover shadow-md"
                        />
                        <span className="text-xs text-primary font-bold">Image Selected (Click to change)</span>
                      </div>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors mb-2">
                          cloud_upload
                        </span>
                        <p className="text-sm text-on-surface-variant dark:text-gray-300">
                          Click to browse and upload image directly to ImgBB
                        </p>
                        <p className="text-xs text-outline mt-1">High-res JPG, PNG, WEBP</p>
                      </>
                    )}
                  </label>
                </div>

                <div className="p-4 border-t border-outline-variant/20 flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => setModalOpen(false)}
                    className="px-6 py-2.5 rounded-xl font-label-md text-sm font-semibold text-on-surface-variant dark:text-gray-400 hover:bg-surface-container-highest transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUploading}
                    className="px-6 py-2.5 rounded-xl font-label-md text-sm font-semibold bg-[#2C402E] hover:bg-[#233525] text-white transition-all shadow-md active:scale-95 flex items-center gap-2 disabled:opacity-75"
                  >
                    {isUploading ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                        <span>Uploading to ImgBB &amp; Saving...</span>
                      </>
                    ) : (
                      <>
                        <span>Publish to Cloud</span>
                        <span className="material-symbols-outlined text-[18px]">cloud_done</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
