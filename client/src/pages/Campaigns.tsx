import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Plus, Megaphone, Clock, PlayCircle, PauseCircle, CheckCircle2 } from 'lucide-react';

const MOCK_CAMPAIGNS = [
  { id: 1, name: 'Easter Service Invite', type: 'Invitation', status: 'Active', progress: 65, target: 500, answered: 210, date: 'Mar 25' },
  { id: 2, name: 'Inactive Members Return', type: 'Follow-up', status: 'Scheduled', progress: 0, target: 120, answered: 0, date: 'Mar 28' },
  { id: 3, name: 'March Birthdays', type: 'Birthday', status: 'Completed', progress: 100, target: 45, answered: 38, date: 'Mar 01' },
];

export const Campaigns = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 bg-[var(--surface-color)] p-1 rounded-xl border border-[var(--border-color)] overflow-x-auto">
          {['All', 'Draft', 'Active', 'Scheduled', 'Completed'].map((tab, i) => (
            <button 
              key={tab} 
              className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                i === 0 ? 'bg-[var(--surface-alt)] text-[var(--text-color)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="px-4 py-2 bg-[var(--accent-color)] text-white rounded-xl font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-[0_4px_14px_rgba(201,168,76,0.3)]">
          <Plus className="w-4 h-4" />
          New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CAMPAIGNS.map((camp) => (
          <Card key={camp.id} className="flex flex-col hover:-translate-y-1 transition-transform">
            <div className="p-5 border-b border-[var(--border-color)]">
              <div className="flex justify-between items-start mb-3">
                <Badge variant={
                  camp.status === 'Active' ? 'success' : 
                  camp.status === 'Completed' ? 'default' : 'warning'
                }>
                  {camp.status}
                </Badge>
                <div className="flex items-center text-xs text-[var(--text-muted)] font-medium bg-[var(--surface-alt)] px-2 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {camp.date}
                </div>
              </div>
              <h3 className="font-semibold text-lg text-[var(--text-color)] mb-1 leading-tight">{camp.name}</h3>
              <p className="text-sm text-[var(--text-muted)] flex items-center gap-1.5">
                <Megaphone className="w-4 h-4" />
                {camp.type}
              </p>
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between bg-[var(--surface-alt)]/20">
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-[var(--text-color)]">Progress</span>
                  <span className="text-[var(--text-muted)]">{camp.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[var(--surface-alt)] rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${camp.status === 'Completed' ? 'bg-[var(--color-success)]' : 'bg-[var(--accent-color)]'}`} 
                    style={{ width: `${camp.progress}%` }} 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border-color)]">
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-0.5 uppercase tracking-wider">Target</p>
                  <p className="font-semibold text-[var(--text-color)]">{camp.target}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-0.5 uppercase tracking-wider">Answered</p>
                  <p className="font-semibold text-[var(--color-success)]">{camp.answered}</p>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-[var(--border-color)] bg-[var(--surface-color)] flex justify-between items-center">
              <button className="text-sm font-medium text-[var(--accent-color)] hover:underline">View Details</button>
              <div className="flex gap-2 text-[var(--text-muted)]">
                {camp.status === 'Active' && <button className="hover:text-amber-500 transition-colors"><PauseCircle className="w-5 h-5" /></button>}
                {camp.status === 'Scheduled' && <button className="hover:text-[var(--accent-color)] transition-colors"><PlayCircle className="w-5 h-5" /></button>}
                {camp.status === 'Completed' && <CheckCircle2 className="w-5 h-5 text-[var(--color-success)]" />}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
