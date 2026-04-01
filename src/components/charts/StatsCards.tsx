import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Server, Clock } from 'lucide-react';
import { dashboardStats } from '../../data/mockData';

interface StatCardProps {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  subtext?: string;
  color: string;
  delay: number;
}

function StatCard({ icon: Icon, label, value, subtext, color, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -4, borderColor: color }}
      className="bg-[var(--color-bg-secondary)] rounded-[8px] p-5 border border-[var(--color-border-primary)] transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div
          className="p-3 rounded-lg transition-transform group-hover:scale-110"
          style={{
            background: `${color}10`,
            border: `1px solid ${color}20`,
          }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div className="flex-1">
          <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--color-text-muted)] mb-0.5">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-white tracking-tight">
              {value}
            </p>
            {subtext && (
              <p className="text-[10px] font-medium text-[var(--color-status-success)]/80">
                {subtext}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function StatsCards() {
  const stats = [
    {
      icon: Shield,
      label: 'Active Campaigns',
      value: dashboardStats.activeCampaigns,
      subtext: '+2 since yesterday',
      color: '#A0C631',
    },
    {
      icon: AlertTriangle,
      label: 'Critical Alerts',
      value: dashboardStats.criticalAlerts,
      subtext: 'Requires immediate action',
      color: '#FF3B5C',
    },
    {
      icon: AlertTriangle,
      label: 'Open Alerts',
      value: dashboardStats.openAlerts,
      subtext: 'Total unacknowledged',
      color: '#FF8C42',
    },
    {
      icon: Server,
      label: 'Compromised Assets',
      value: dashboardStats.compromisedAssets,
      subtext: 'Across 6 campaigns',
      color: '#00D4FF',
    },
    {
      icon: Clock,
      label: 'Avg Response Time',
      value: `${dashboardStats.avgResponseTime}m`,
      subtext: '-1.2m from last week',
      color: '#A0C631',
    },
    {
      icon: Shield,
      label: 'AI Confidence',
      value: `${(dashboardStats.aiConfidence * 100).toFixed(0)}%`,
      subtext: 'Model accuracy',
      color: '#00D4FF',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={stat.label} {...stat} delay={index * 0.05} />
      ))}
    </div>
  );
}
