import { Shield, AlertTriangle, Server, Clock, Zap, Target } from 'lucide-react';
import { dashboardStats } from '../../data/mockData';

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  subtext?: string;
  delayIndex: number;
}

function StatCard({ icon: Icon, label, value, subtext }: StatCardProps) {
  return (
    <div className="card p-6 flex items-start justify-between min-w-0">
      <div className="flex flex-col gap-1 min-w-0">
        <p className="text-[11px] text-[var(--color-text-muted)] uppercase tracking-widest font-bold font-mono">{label}</p>
        <div className="flex items-baseline gap-3 mt-1">
          <p className="text-2xl font-black text-[#f8fafc] tracking-tight tabular-nums">{value}</p>
          {subtext && <p className="text-[11px] font-bold tracking-wider text-[#10b981] truncate border border-[#10b981]/20 bg-[#10b981]/10 px-1.5 py-0.5 rounded-sm">{subtext}</p>}
        </div>
      </div>
      <div className="w-10 h-10 rounded-md bg-[rgba(255,255,255,0.03)] flex items-center justify-center shrink-0 border border-[rgba(255,255,255,0.05)] shadow-inner">
        <Icon className="w-5 h-5 text-[#10b981]" />
      </div>
    </div>
  );
}

export function StatsCards() {
  const stats = [
    { icon: Shield, label: 'Campaigns', value: dashboardStats.activeCampaigns, subtext: '+2 yday' },
    { icon: AlertTriangle, label: 'Critical', value: dashboardStats.criticalAlerts, subtext: 'ACTIONREQ' },
    { icon: Target, label: 'Open Alerts', value: dashboardStats.openAlerts },
    { icon: Server, label: 'Assets Hit', value: dashboardStats.compromisedAssets },
    { icon: Clock, label: 'Avg Response', value: `${dashboardStats.avgResponseTime}m`, subtext: '↓ 1.2m' },
    { icon: Zap, label: 'AI Accuracy', value: `${(dashboardStats.aiConfidence * 100).toFixed(0)}%` },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {stats.map((stat, i) => (
        <StatCard key={stat.label} {...stat} delayIndex={i} />
      ))}
    </div>
  );
}
