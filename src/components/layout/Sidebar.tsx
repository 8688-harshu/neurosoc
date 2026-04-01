import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import {
  Shield,
  Activity,
  AlertTriangle,
  Globe,
  Users,
  BarChart3,
  FileText,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  icon: LucideIcon;
  label: string;
  path?: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { icon: Activity, label: 'Overview', path: '/overview' },
  { icon: AlertTriangle, label: 'L1 Triage', path: '/l1-triage', badge: 23 },
  { icon: Globe, label: 'L2 Investigator', path: '/l2-investigation', badge: 12 },
  { icon: Shield, label: 'MITRE Coverage', path: '/mitre' },
  { icon: Users, label: 'Analyst Feedback' },
  { icon: FileText, label: 'Reports' },
  { icon: BarChart3, label: 'Analytics' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-[280px] h-full bg-[var(--color-bg-secondary)] border-r border-[var(--color-border-primary)] flex flex-col z-20 shrink-0 shadow-2xl"
    >
      {/* Logo Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-6 mb-2"
      >
        <Link to="/" className="flex items-center gap-4 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-tertiary)] flex items-center justify-center border border-white/5 shadow-inner transition-transform group-hover:scale-105">
              <Shield className="w-6 h-6 text-[var(--color-brand-primary)]" />
            </div>
            <div className="absolute -inset-1 bg-[var(--color-brand-primary)] opacity-0 group-hover:opacity-10 blur-md rounded-xl transition-opacity"></div>
          </div>
          <div>
            <h1 className="font-heading text-xl font-extrabold text-white tracking-tight">
              NEURO<span className="text-[var(--color-brand-primary)]">SOC</span>
            </h1>
            <p className="text-[9px] font-mono font-bold text-[var(--color-text-muted)] uppercase tracking-[0.2em] opacity-60">
              AI-Driven Core
            </p>
          </div>
        </Link>
      </motion.div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto pt-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.label}
              to={item.path || '#'}
              className={`
                flex items-center gap-3.5 px-4 py-3 rounded-xl text-[13px] font-semibold
                transition-all duration-300 group relative
                ${
                  isActive
                    ? 'bg-[var(--color-bg-tertiary)] text-white shadow-sm border border-white/5'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/5'
                }
              `}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute left-0 w-1 h-5 bg-[var(--color-brand-primary)] rounded-r-full shadow-[0_0_8px_rgba(159,239,0,0.4)]"
                />
              )}
              <item.icon
                className={`w-4.5 h-4.5 transition-colors duration-300 ${
                  isActive ? 'text-[var(--color-brand-primary)]' : 'group-hover:text-white'
                }`}
              />
              <span className="tracking-tight">{item.label}</span>
              {item.badge && (
                <span
                  className={`
                  ml-auto text-[9px] font-mono font-bold px-2 py-0.5 rounded-md tracking-widest
                  ${
                    item.label.includes('L1') || item.label.includes('Alerts')
                      ? 'bg-[var(--color-status-critical)]/10 text-[var(--color-status-critical)] border border-[var(--color-status-critical)]/20'
                      : 'bg-[var(--color-brand-secondary)]/10 text-[var(--color-brand-secondary)] border border-[var(--color-brand-secondary)]/20'
                  }
                `}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
         {/* User profile section */}
         <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-bg-tertiary)]/50 border border-white/5 hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer group shadow-sm">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-elevated)] flex items-center justify-center border border-white/10 font-bold text-xs text-white shadow-md">AZ</div>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[var(--color-status-success)] border-2 border-[var(--color-bg-secondary)] rounded-full shadow-sm animate-pulse"></div>
            </div>
            <div className="flex flex-col min-w-0">
               <span className="text-white text-xs font-bold truncate tracking-tight">Sarah Jenkins</span>
               <span className="text-[10px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider opacity-60">L2 Investigator</span>
            </div>
         </div>
      </div>
    </motion.aside>
  );
}
