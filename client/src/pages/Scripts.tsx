import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Plus, Search, FileText, Sparkles, MoreVertical, PlayCircle } from 'lucide-react';

const MOCK_SCRIPTS = [
  { id: 1, name: 'Easter Sunday Invite', type: 'Invitation', language: 'English-NG', voice: 'Female (Chiamaka)', lastUsed: '2 days ago', score: '85%' },
  { id: 2, name: 'First Timer Welcome', type: 'Follow-up', language: 'Pidgin', voice: 'Male (Emmanuel)', lastUsed: '5 hours ago', score: '92%' },
  { id: 3, name: 'Monthly Birthday Wishes', type: 'Birthday', language: 'English-NG', voice: 'Female (Chiamaka)', lastUsed: '1 week ago', score: '78%' },
  { id: 4, name: 'Backslider Check-in', type: 'Outreach', language: 'Yoruba', voice: 'Male (Emmanuel)', lastUsed: '1 month ago', score: '64%' },
];

export const Scripts = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="flex justify-between items-center">
        <div className="relative w-64 hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search scripts..."
            className="w-full pl-9 pr-4 py-2 bg-[var(--surface-color)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)] placeholder:text-[var(--text-muted)]"
          />
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[var(--surface-color)] text-[var(--text-color)] border border-[var(--border-color)] rounded-xl font-medium text-sm flex items-center gap-2 hover:bg-[var(--surface-alt)] transition-colors">
            <Sparkles className="w-4 h-4 text-[var(--accent-color)]" />
            Generate with Gemini
          </button>
          <button className="px-4 py-2 bg-[var(--brand-deep)] text-white rounded-xl font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            New Script
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_SCRIPTS.map((script) => (
          <Card key={script.id} className="flex flex-col hover:-translate-y-1 transition-transform group">
            <div className="p-5 border-b border-[var(--border-color)]">
              <div className="flex justify-between items-start mb-3">
                <Badge variant="default" className="bg-[var(--surface-alt)]">
                  {script.type}
                </Badge>
                <button className="text-[var(--text-muted)] hover:text-[var(--text-color)] opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-semibold text-lg text-[var(--text-color)] mb-1">{script.name}</h3>
              <p className="text-sm text-[var(--text-muted)] flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Last used {script.lastUsed}
              </p>
            </div>
            
            <div className="p-5 flex-1 bg-[var(--surface-alt)]/20">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[var(--text-muted)]">Language</span>
                  <span className="font-medium text-[var(--text-color)]">{script.language}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[var(--text-muted)]">Voice</span>
                  <span className="font-medium text-[var(--text-color)] flex items-center gap-1.5">
                    {script.voice}
                    <button className="text-[var(--accent-color)] hover:text-[var(--brand-gold)] transition-colors"><PlayCircle className="w-3.5 h-3.5" /></button>
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[var(--text-muted)]">Perf. Score</span>
                  <span className="font-medium text-[var(--color-success)]">{script.score} Positive</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
