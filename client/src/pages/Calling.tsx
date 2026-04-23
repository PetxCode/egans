import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PhoneCall, Mic, MicOff, PhoneOff, UserSquare2, Clock, Check, X, Calendar, Edit3 } from 'lucide-react';

export const Calling = () => {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-in fade-in duration-500">
      
      {/* Left Panel: Queue */}
      <Card className="w-80 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <h3 className="font-semibold text-lg flex items-center justify-between">
            Call Queue
            <Badge variant="info">12</Badge>
          </h3>
          <div className="flex gap-2 mt-3 bg-[var(--surface-alt)] p-1 rounded-lg">
            <button className="flex-1 text-xs font-medium py-1 rounded bg-[var(--surface-color)] shadow-sm">Active</button>
            <button className="flex-1 text-xs font-medium py-1 text-[var(--text-muted)]">Completed</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {[1,2,3,4,5].map(i => (
            <div key={i} className={`p-3 rounded-lg border cursor-pointer transition-colors ${i === 1 ? 'border-[var(--accent-color)] bg-[var(--accent-color)]/5' : 'border-[var(--border-color)] hover:bg-[var(--surface-alt)]'}`}>
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-sm text-[var(--text-color)]">{i === 1 ? 'Ngozi Eze' : `Member Name ${i}`}</span>
                <span className="text-[10px] text-[var(--text-muted)]">Queue: {i}</span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mb-2">+234 800 000 000{i}</p>
              <Badge variant="default" className="text-[10px]">Follow-up Campaign</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Center Panel: Active Call */}
      <Card className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-[var(--surface-color)] to-[var(--surface-alt)]/50">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full border-[20px] border-[var(--accent-color)] animate-ping" style={{ animationDuration: '3s' }} />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[var(--brand-deep)] to-indigo-600 flex items-center justify-center text-3xl text-white font-bold mb-4 shadow-xl shadow-indigo-500/20">
            NE
          </div>
          <h2 className="text-2xl font-display font-bold text-[var(--text-color)] mb-1">Ngozi Eze</h2>
          <p className="text-[var(--text-muted)] mb-8">+234 701 122 3344</p>

          <div className="flex items-center gap-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
            <span className="text-sm font-medium text-[var(--color-success)]">Active Call · 01:24</span>
          </div>

          <div className="w-full max-w-md bg-[var(--surface-color)] border border-[var(--border-color)] rounded-xl p-4 mb-10 text-center shadow-sm">
            <p className="text-sm leading-relaxed text-[var(--text-color)]">
              <span className="text-[var(--text-muted)]">"Hello Sister Ngozi, this is Chiamaka from Antigravity Church. </span>
              <span className="font-semibold text-[var(--accent-color)] border-b-2 border-[var(--accent-color)]/30 pb-0.5">We missed you last Sunday...</span>
              <span className="text-[var(--text-muted)] opacity-50"> how are you doing today?"</span>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20' : 'bg-[var(--surface-alt)] text-[var(--text-color)] hover:bg-[var(--border-color)]'}`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            <button className="w-16 h-16 rounded-full bg-[var(--color-error)] flex items-center justify-center text-white shadow-lg shadow-red-500/30 hover:bg-red-600 transition-colors hover:scale-105 active:scale-95">
              <PhoneOff className="w-7 h-7" />
            </button>
            <button className="w-14 h-14 rounded-full bg-[var(--surface-alt)] flex items-center justify-center text-[var(--text-color)] hover:bg-[var(--border-color)] transition-colors">
              <PhoneCall className="w-6 h-6" />
            </button>
          </div>
        </div>
      </Card>

      {/* Right Panel: Context & Actions */}
      <Card className="w-80 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <h3 className="font-semibold text-lg">Member Context</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--text-muted)]">
              <UserSquare2 className="w-4 h-4" /> Profile Info
            </div>
            <div className="bg-[var(--surface-alt)]/50 p-3 rounded-lg text-sm space-y-2">
              <div className="flex justify-between"><span className="text-[var(--text-muted)]">Status</span><Badge variant="error">Backslider</Badge></div>
              <div className="flex justify-between"><span className="text-[var(--text-muted)]">Unit</span><span className="font-medium">Media</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-muted)]">Last Contact</span><span className="font-medium">150 days ago</span></div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--text-muted)]">
              <Clock className="w-4 h-4" /> Recent History
            </div>
            <div className="border-l-2 border-[var(--border-color)] ml-2 pl-4 space-y-4">
              <div className="relative">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--border-color)] border-2 border-[var(--surface-color)]" />
                <p className="text-xs text-[var(--text-muted)] mb-0.5">Oct 12, 2025</p>
                <p className="text-sm font-medium">Missed Sunday Service</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--border-color)] border-2 border-[var(--surface-color)]" />
                <p className="text-xs text-[var(--text-muted)] mb-0.5">Sep 01, 2025</p>
                <p className="text-sm font-medium">Joined Media Team</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[var(--border-color)] space-y-3 bg-[var(--surface-alt)]/30">
          <h4 className="text-sm font-medium text-[var(--text-muted)]">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[var(--color-success)]/10 text-[var(--color-success)] hover:bg-[var(--color-success)]/20 rounded-lg text-xs font-medium transition-colors">
              <Check className="w-3.5 h-3.5" /> Answered
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[var(--color-warning)]/10 text-[var(--color-warning)] hover:bg-[var(--color-warning)]/20 rounded-lg text-xs font-medium transition-colors">
              <X className="w-3.5 h-3.5" /> Voicemail
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[var(--surface-color)] border border-[var(--border-color)] hover:bg-[var(--surface-alt)] rounded-lg text-xs font-medium transition-colors">
              <Calendar className="w-3.5 h-3.5" /> Callback
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-[var(--surface-color)] border border-[var(--border-color)] hover:bg-[var(--surface-alt)] rounded-lg text-xs font-medium transition-colors">
              <Edit3 className="w-3.5 h-3.5" /> Notes
            </button>
          </div>
        </div>
      </Card>
      
    </div>
  );
};
