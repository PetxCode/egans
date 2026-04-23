import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Phone, Users, Megaphone, Activity, Sparkles, RefreshCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

console.log('Dashboard component rendering...');

const CAMPAIGN_HEALTH_DATA = [
  { name: 'Follow-up', value: 45 },
  { name: 'Invitation', value: 30 },
  { name: 'Birthday', value: 25 },
];
const COLORS = ['#C9A84C', '#3B82F6', '#22C55E'];

interface KpiData {
  totalMembers: number;
  callsToday: number;
  activeCampaigns: number;
  responseRate: string;
}

interface CallActivity {
  time: string;
  answered: number;
  noAnswer: number;
  voicemail: number;
}

interface RecentCall {
  _id: string;
  status: string;
  duration: number;
  createdAt: string;
  memberId?: { name: string; phone: string };
  campaignId?: { name: string };
}

const Counter: React.FC<{ value: number | string }> = ({ value }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (typeof value === 'string') { setCount(parseInt(value)); return; }
    let start = 0;
    const end = value;
    if (start === end) return;
    const duration = 1000;
    const incrementTime = Math.max(1, Math.abs(Math.floor(duration / end)));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{typeof value === 'string' ? value : count}</span>;
};

export const Dashboard = () => {
  const [kpi, setKpi] = useState<KpiData>({ totalMembers: 0, callsToday: 0, activeCampaigns: 0, responseRate: '0%' });
  const [callActivity, setCallActivity] = useState<CallActivity[]>([]);
  const [recentCalls, setRecentCalls] = useState<RecentCall[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, activityRes, callsRes] = await Promise.all([
          fetch('http://localhost:5000/api/analytics/summary'),
          fetch('http://localhost:5000/api/analytics/call-activity'),
          fetch('http://localhost:5000/api/analytics/recent-calls'),
        ]);
        const [summary, activity, calls] = await Promise.all([
          summaryRes.json(), activityRes.json(), callsRes.json(),
        ]);
        setKpi(summary);
        setCallActivity(activity);
        setRecentCalls(calls);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const kpiCards = [
    { label: 'Total Members', value: kpi.totalMembers, icon: Users, trend: '+12%' },
    { label: 'Calls Today', value: kpi.callsToday, icon: Phone, trend: '+5%' },
    { label: 'Campaigns Active', value: kpi.activeCampaigns, icon: Megaphone, trend: '0%' },
    { label: 'Response Rate', value: kpi.responseRate, icon: Activity, trend: '+2%' },
  ];
  const formatDuration = (seconds: number) => {
    if (!seconds) return '0s';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min${mins > 1 ? 's' : ''} ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hour${hrs > 1 ? 's' : ''} ago`;
    return `${Math.floor(hrs / 24)} days ago`;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      
      {/* Top Row - KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => (
          <Card key={idx} className="relative p-5 border-l-4 border-l-[var(--accent-color)] hover:-translate-y-1 transition-transform group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--text-muted)]">{card.label}</p>
                <h3 className="text-3xl font-display font-bold mt-1 text-[var(--text-color)]">
                  {loading ? '...' : <Counter value={card.value} />}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[var(--accent-color)]/10 flex items-center justify-center text-[var(--accent-color)] group-hover:scale-110 transition-transform">
                <card.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs">
              <span className="text-[var(--color-success)] font-medium bg-[var(--color-success)]/10 px-1.5 py-0.5 rounded mr-2">
                {card.trend}
              </span>
              <span className="text-[var(--text-muted)]">vs last week</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Middle Row - Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="p-6 lg:col-span-3">
          <h3 className="text-lg font-semibold mb-6">Today's Call Activity</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={callActivity} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-color)' }}
                />
                <Bar dataKey="answered" name="Answered" stackId="a" fill="#22C55E" radius={[0, 0, 4, 4]} />
                <Bar dataKey="voicemail" name="Voicemail" stackId="a" fill="#F59E0B" />
                <Bar dataKey="noAnswer" name="No Answer" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2 flex flex-col">
          <h3 className="text-lg font-semibold mb-2">Campaign Health</h3>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={CAMPAIGN_HEALTH_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {CAMPAIGN_HEALTH_DATA.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }} itemStyle={{ color: 'var(--text-color)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {CAMPAIGN_HEALTH_DATA.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                {item.name}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row - Table & AI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="p-6 lg:col-span-8 overflow-hidden">
          <h3 className="text-lg font-semibold mb-4">Recent Call Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[var(--text-muted)] uppercase bg-[var(--surface-alt)]">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg font-medium">Member</th>
                  <th className="px-4 py-3 font-medium">Campaign</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 rounded-r-lg font-medium text-center">Duration</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-[var(--text-muted)]">Loading calls...</td></tr>
                ) : recentCalls.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-[var(--text-muted)]">No calls yet today.</td></tr>
                ) : recentCalls.map((call) => (
                  <tr key={call._id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--surface-alt)]/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-[var(--text-color)]">{call.memberId?.name ?? 'Unknown'}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)]">{call.campaignId?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      <Badge variant={call.status === 'Completed' ? 'success' : call.status === 'Voicemail' ? 'warning' : 'error'}>
                        {call.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[var(--text-muted)]">{timeAgo(call.createdAt)}</td>
                    <td className="px-4 py-3 text-[var(--text-muted)] text-center">{formatDuration(call.duration)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-4 bg-gradient-to-br from-[var(--surface-color)] to-[var(--surface-alt)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-color)]/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-1.5 text-[var(--accent-color)]">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider font-display">Gemini Insight</span>
            </div>
            <button className="text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors">
              <RefreshCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-sm text-[var(--text-color)] leading-relaxed">
            17 members haven't been contacted in 60+ days. Consider running a quick <strong>Follow-up</strong> campaign this week to re-engage them.
          </p>
        </Card>
      </div>

    </div>
  );
};

