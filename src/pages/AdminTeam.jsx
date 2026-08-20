import { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import {
  subscribeToTeam,
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../services/db';
import { uploadImageToImgBB } from '../services/imgbb';

const ROLES = [
  'Principal Architect',
  'Interior Stylist',
  'Site Ecologist',
  'Structural Engineer',
  'Project Manager',
  'Visualization Artist',
  'Consultant',
];

const STATUS_COLORS = {
  Active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'On Leave': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  Inactive: 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400',
};

function MemberModal({ member, onSave, onClose }) {
  const [form, setForm] = useState({
    name: member?.name || '',
    role: member?.role || 'Principal Architect',
    email: member?.email || '',
    specialty: member?.specialty || '',
    status: member?.status || 'Active',
    avatarUrl: member?.avatarUrl || '',
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(member?.avatarUrl || null);
  const [saving, setSaving] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) { setFile(f); setPreview(URL.createObjectURL(f)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    let avatarUrl = form.avatarUrl;
    if (file) {
      const res = await uploadImageToImgBB(file);
      if (res.success) avatarUrl = res.url;
    }
    await onSave({ ...form, avatarUrl });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white dark:bg-[#131d1f] rounded-3xl p-6 md:p-8 max-w-md w-full z-10 shadow-2xl border border-white/20 animate-fade-in">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-headline-md text-xl font-bold text-on-surface dark:text-white">
            {member ? 'Edit Member' : 'Add Team Member'}
          </h3>
          <button onClick={onClose} className="p-1 text-outline hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Upload */}
          <div className="flex justify-center">
            <label className="cursor-pointer group relative">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center border-2 border-[#8FAFA3]/30">
                {preview ? (
                  <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="material-symbols-outlined text-3xl text-primary/50">person</span>
                )}
              </div>
              <div className="absolute inset-0 rounded-full bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white text-[20px]">photo_camera</span>
              </div>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Name *</label>
            <input
              required type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Marcus Vance"
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              >
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
              >
                <option>Active</option>
                <option>On Leave</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@desynio.com"
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Specialty</label>
            <input
              type="text"
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              placeholder="e.g. Structural Biophilic Design"
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low dark:bg-[#1a2628] border border-outline-variant/30 text-sm text-on-surface dark:text-white outline-none"
            />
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
              {member ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminTeam() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  useEffect(() => {
    const unsub = subscribeToTeam((data) => {
      setMembers(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleSave = async (formData) => {
    if (editingMember) {
      await updateTeamMember(editingMember.id, formData);
    } else {
      await addTeamMember(formData);
    }
    setShowModal(false);
    setEditingMember(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this member from the team?')) return;
    await deleteTeamMember(id);
  };

  const activeCnt = members.filter((m) => m.status === 'Active').length;

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex">
      <AdminSidebar isCompact={false} />

      <main className="lg:ml-64 flex-1 p-5 md:p-8 max-w-7xl mx-auto w-full">
        <AdminHeader
          title="Team Members"
          actionLabel="Add Member"
          onNewAction={() => { setEditingMember(null); setShowModal(true); }}
        />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Members', value: members.length, icon: 'group', color: 'text-primary bg-primary/10' },
            { label: 'Active', value: activeCnt, icon: 'check_circle', color: 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400' },
            { label: 'Roles', value: [...new Set(members.map((m) => m.role))].length, icon: 'badge', color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400' },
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

        {/* Members Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : members.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center border border-outline-variant/20">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">group_off</span>
            <p className="text-sm text-on-surface-variant">No team members yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {members.map((member) => (
              <div key={member.id} className="glass-panel rounded-2xl border border-outline-variant/20 dark:border-white/10 p-5 flex flex-col items-center text-center group hover:shadow-lg transition-all">
                {/* Avatar */}
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-primary/10 border-2 border-[#8FAFA3]/30 shadow-md">
                    {member.avatarUrl ? (
                      <img src={member.avatarUrl} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-primary text-2xl font-bold">
                        {(member.name || 'A').charAt(0)}
                      </div>
                    )}
                  </div>
                  <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-[#1a2628] ${
                    member.status === 'Active' ? 'bg-green-500' : member.status === 'On Leave' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`} />
                </div>

                <h4 className="font-bold text-on-surface dark:text-white">{member.name}</h4>
                <p className="text-xs text-primary dark:text-[#8FAFA3] font-semibold mt-0.5">{member.role}</p>
                {member.specialty && (
                  <p className="text-[11px] text-on-surface-variant dark:text-gray-400 mt-1 line-clamp-2">{member.specialty}</p>
                )}

                <span className={`mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${STATUS_COLORS[member.status] || ''}`}>
                  {member.status}
                </span>

                {member.email && (
                  <p className="text-[11px] text-outline mt-2 truncate max-w-full">{member.email}</p>
                )}

                {/* Actions */}
                <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => { setEditingMember(member); setShowModal(true); }}
                    className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-semibold hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">edit</span>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">delete</span>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <MemberModal
          member={editingMember}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingMember(null); }}
        />
      )}
    </div>
  );
}
