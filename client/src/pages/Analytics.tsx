import { Card } from '../components/ui/Card';
import { Sparkles, Calendar as CalendarIcon, Download, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const TREND_DATA = [
  { date: 'Mar 1', answered: 45, voicemail: 20 },
  { date: 'Mar 2', answered: 52, voicemail: 15 },
  { date: 'Mar 3', answered: 38, voicemail: 25 },
  { date: 'Mar 4', answered: 65, voicemail: 10 },
  { date: 'Mar 5', answered: 48, voicemail: 22 },
  { date: 'Mar 6', answered: 70, voicemail: 8 },
  { date: 'Mar 7', answered: 62, voicemail: 12 },
];

export const Analytics = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 bg-[var(--surface-color)] border border-[var(--border-color)] px-3 py-1.5 rounded-lg text-sm text-[var(--text-color)] font-medium">
          <CalendarIcon className="w-4 h-4 text-[var(--text-muted)]" />
          Last 7 Days
        </div>
        <button className="px-4 py-2 bg-[var(--surface-color)] text-[var(--text-color)] border border-[var(--border-color)] rounded-xl font-medium text-sm flex items-center gap-2 hover:bg-[var(--surface-alt)] transition-colors">
          <Download className="w-4 h-4 text-[var(--text-muted)]" />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Calls Made', value: '450', trend: '+12%' },
          { label: 'Answer Rate', value: '68%', trend: '+5%' },
          { label: 'Positive Outcomes', value: '112', trend: '+8%' },
          { label: 'Callbacks Scheduled', value: '24', trend: '-2%' },
        ].map((stat, i) => (
          <Card key={i} className="p-4">
            <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-1">{stat.label}</p>
            <h3 className="text-2xl font-display font-bold text-[var(--text-color)]">{stat.value}</h3>
            <span className={`text-xs font-medium mt-2 inline-block ${stat.trend.startsWith('+') ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}`}>
              {stat.trend} vs previous
            </span>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[var(--accent-color)]" />
            Call Volume & Answer Trends
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-color)' }}
                />
                <Line type="monotone" dataKey="answered" name="Answered" stroke="#22C55E" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="voicemail" name="Voicemail" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-1 bg-gradient-to-br from-[var(--surface-color)] to-[var(--surface-alt)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-color)]/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[var(--accent-color)]">
            <Sparkles className="w-5 h-5" />
            AI Executive Summary
          </h3>
          <div className="space-y-4 text-sm text-[var(--text-color)] leading-relaxed">
            <p>
              Over the last 7 days, the <strong className="text-[var(--accent-color)]">Answer Rate</strong> has improved by 5%, largely driven by calls made during the <strong>4:00 PM - 6:00 PM</strong> window.
            </p>
            <div className="p-3 bg-[var(--surface-color)] border border-[var(--border-color)] rounded-lg">
              <span className="text-xs font-bold uppercase text-[var(--text-muted)] mb-1 block">Recommendation</span>
              Shift the upcoming "Inactive Members" campaign schedule from mornings to late afternoons to maximize connection rates.
            </div>
            <p>
              The "Easter Service Invite" script (Female Voice) is performing exceptionally well with an 85% positive outcome rate among young adults.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
