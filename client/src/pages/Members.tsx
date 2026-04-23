import React, { useEffect, useState, useRef } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Search, Plus, RefreshCcw, MoreVertical, Phone, Tag, X, Check } from 'lucide-react';

const ALL_TAGS = ['Sheet Sync', 'New Member', 'Visitor', 'Outreached', 'Follow-up Needed', 'Birthday This Month', 'Prayer Request', 'Committed', 'Leader'];
const STATUS_FILTERS = ['All', 'Active', 'Inactive', 'New', 'Visitor', 'Backslider'];

interface Member {
  _id: string;
  memberId: string;
  fullName: string;
  phone: string[];
  email?: string;
  memberStatus: 'Active' | 'Inactive' | 'New' | 'Visitor' | 'Backslider';
  unit?: string;
  tags: string[];
  syncedAt?: string;
  createdAt: string;
}

const statusVariant = (s: string) => {
  if (s === 'Active') return 'success';
  if (s === 'Inactive' || s === 'Backslider') return 'error';
  if (s === 'New') return 'info';
  return 'warning';
};

const avatarGradients = [
  'from-indigo-500 to-purple-500',
  'from-rose-500 to-pink-500',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-500',
  'from-blue-500 to-cyan-500',
];

const TagEditor: React.FC<{ memberId: string; currentTags: string[]; onUpdate: (id: string, tags: string[]) => void; onClose: () => void }> = ({ memberId, currentTags, onUpdate, onClose }) => {
  const [selected, setSelected] = useState<string[]>(currentTags || []);
  const [saving, setSaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const toggle = (tag: string) => {
    setSelected(prev => (prev || []).includes(tag) ? prev.filter(t => t !== tag) : [...(prev || []), tag]);
  };

  const save = async () => {
    setSaving(true);
    try {
      await fetch(`http://localhost:5000/api/members/${memberId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tags: selected })
      });
      onUpdate(memberId, selected);
      onClose();
    } catch (err) {
      console.error('Save tags failed', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div ref={ref} className="absolute right-0 top-8 z-50 w-64 bg-[var(--surface-color)] border border-[var(--border-color)] rounded-xl shadow-xl p-3">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Tags</span>
        <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-color)]"><X className="w-3.5 h-3.5" /></button>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {ALL_TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            className={`px-2 py-0.5 rounded-full text-xs font-medium border transition-colors ${
              (selected || []).includes(tag)
                ? 'bg-[var(--accent-color)] text-white border-[var(--accent-color)]'
                : 'bg-[var(--surface-alt)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--accent-color)]'
            }`}
          >
            {(selected || []).includes(tag) && <Check className="w-2.5 h-2.5 inline mr-1" />}
            {tag}
          </button>
        ))}
      </div>
      <button
        onClick={save}
        disabled={saving}
        className="w-full py-1.5 bg-[var(--accent-color)] text-white rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Tags'}
      </button>
    </div>
  );
};

export const Members = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [tagFilter, setTagFilter] = useState('');
  const [search, setSearch] = useState('');
  const [tagEditorId, setTagEditorId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchMembers = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (statusFilter !== 'All') params.set('status', statusFilter);
        if (search) params.set('search', search);
        const res = await fetch(`http://localhost:5000/api/members?${params}`);
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();
        if (isMounted) setMembers(data.members ?? []);
      } catch (err) {
        console.error('Failed to fetch members', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchMembers();
    return () => { isMounted = false; };
  }, [statusFilter, search]);

  const handleTagUpdate = (id: string, tags: string[]) => {
    setMembers(prev => prev.map(m => m?._id === id ? { ...m, tags } : m));
  };

  const displayedMembers = tagFilter
    ? (members || []).filter(m => m && (m.tags || []).includes(tagFilter))
    : (members || []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          <select
            value={tagFilter}
            onChange={e => setTagFilter(e.target.value)}
            className="px-3 py-2 bg-[var(--surface-color)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-color)]"
          >
            <option value="">All Tags</option>
            {ALL_TAGS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[var(--surface-color)] text-[var(--text-color)] border border-[var(--border-color)] rounded-xl font-medium text-sm flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4 text-[var(--accent-color)]" />
            Refresh
          </button>
        </div>
        <button className="px-4 py-2 bg-[var(--brand-deep)] text-white rounded-xl font-medium text-sm flex items-center gap-2 shadow-[0_4px_14px_rgba(10,15,30,0.2)]">
          <Plus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      <Card className="flex flex-col">
        <div className="p-4 border-b border-[var(--border-color)] flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2 items-center overflow-x-auto pb-1 sm:pb-0">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  statusFilter === f ? 'bg-[var(--accent-color)] text-white' : 'bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text-color)]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, phone..."
              className="w-full pl-9 pr-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-color)]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[var(--text-muted)] uppercase bg-[var(--surface-color)] border-b border-[var(--border-color)]">
              <tr>
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium">Phone</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-[var(--text-muted)]">Loading members...</td></tr>
              ) : displayedMembers.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-[var(--text-muted)]">No members found.</td></tr>
              ) : displayedMembers.map((member, idx) => {
                if (!member) return null;
                return (
                  <tr key={member._id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--surface-alt)]/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} flex items-center justify-center text-white text-xs font-bold`}>
                          {(member.fullName || 'U').substring(0, 1)}
                        </div>
                        <div>
                          <div className="font-medium text-[var(--text-color)]">{member.fullName || 'Unknown'}</div>
                          <div className="text-xs text-[var(--text-muted)]">{member.memberId || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--text-muted)]">{member.phone?.[0] ?? '—'}</td>
                    <td className="px-6 py-4">
                      <Badge variant={statusVariant(member.memberStatus || 'New') as any}>
                        {member.memberStatus || 'New'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 relative">
                        <button className="p-1.5 text-[var(--accent-color)] rounded hover:bg-[var(--accent-color)]/10"><Phone className="w-4 h-4" /></button>
                        <div className="relative">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setTagEditorId(tagEditorId === member._id ? null : member._id); }}
                            className="p-1.5 text-[var(--text-muted)] hover:text-[var(--accent-color)] rounded"
                          >
                            <Tag className="w-4 h-4" />
                          </button>
                          {tagEditorId === member._id && (
                            <TagEditor
                              memberId={member._id}
                              currentTags={member.tags}
                              onUpdate={handleTagUpdate}
                              onClose={() => setTagEditorId(null)}
                            />
                          )}
                        </div>
                        <button className="p-1.5 text-[var(--text-muted)]"><MoreVertical className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
