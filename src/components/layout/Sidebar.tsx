import { useLocation, Link } from 'react-router-dom';
import { Shield, Activity, AlertTriangle, Globe, BarChart3, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem { icon: LucideIcon; label: string; path?: string; badge?: number; badgeColor?: string; section?: string; }

const navItems: NavItem[] = [
  { icon: Activity, label: 'Overview', path: '/overview', section: 'main' },
  { icon: Shield, label: 'L1 — Low Risk', path: '/l1-agent', badge: 4, badgeColor: 'green', section: 'agents' },
  { icon: AlertTriangle, label: 'L2 — Medium', path: '/l2-agent', badge: 3, badgeColor: 'warning', section: 'agents' },
  { icon: Zap, label: 'L3 — Critical', path: '/l3-agent', badge: 4, badgeColor: 'critical', section: 'agents' },
  { icon: Globe, label: 'MITRE Coverage', path: '/mitre', section: 'tools' },
  { icon: BarChart3, label: 'Analytics', section: 'tools' },
];

export function Sidebar() {
  const location = useLocation();
  const getBadge = (c?: string) => {
    switch(c) {
      case 'critical': return 'bg-[#ef4444] text-[#f8fafc] shadow-[0_0_12px_rgba(239,68,68,0.5)] animate-pulse';
      case 'warning': return 'bg-[#f59e0b] text-[#0a0a0a]';
      case 'green': return 'bg-[#10b981] text-[#0a0a0a]';
      default: return 'bg-[rgba(255,255,255,0.05)] text-[var(--color-text-secondary)]';
    }
  };

  const NavLink = ({ item }: { item: NavItem }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link to={item.path || '#'} className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] transition-all duration-200 mb-1 ${
        isActive
          ? 'bg-[rgba(255,255,255,0.08)] text-[var(--color-text-primary)] font-medium shadow-[inset_2px_0_0_0_#10b981]'
          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.03)]'
      }`}>
        <item.icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-[#10b981]' : ''}`} />
        <span className="truncate flex-1 font-sans">{item.label}</span>
        {item.badge != null && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getBadge(item.badgeColor)}`}>{item.badge}</span>
        )}
      </Link>
    );
  };

  return (
    <aside className="w-64 h-full bg-black/40 backdrop-blur-xl border-r border-[rgba(255,255,255,0.1)] flex flex-col shrink-0 relative z-20">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[rgba(255,255,255,0.1)]">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-[rgba(16,185,129,0.1)] flex items-center justify-center border border-[#10b981]/30 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-shadow">
            <Shield className="w-5 h-5 text-[#10b981]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--color-text-primary)] tracking-tight font-sans leading-none">
              Neuro<span className="text-[#10b981]">SOC</span>
            </h1>
            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-semibold mt-1 font-mono">Operations</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <div className="mb-2 px-3"><p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-bold">Main</p></div>
        {navItems.filter(n => n.section === 'main').map(i => <NavLink key={i.label} item={i} />)}
        
        <div className="mt-6 mb-2 px-3"><p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-bold">Threat Triage</p></div>
        {navItems.filter(n => n.section === 'agents').map(i => <NavLink key={i.label} item={i} />)}
        
        <div className="mt-6 mb-2 px-3"><p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-bold">Intelligence</p></div>
        {navItems.filter(n => n.section === 'tools').map(i => <NavLink key={i.label} item={i} />)}
      </nav>

      <div className="px-4 py-4 border-t border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[rgba(255,255,255,0.03)] transition-colors cursor-pointer border border-transparent hover:border-[rgba(255,255,255,0.05)]">
          <div className="w-8 h-8 rounded-md bg-[rgba(16,185,129,0.1)] flex items-center justify-center text-[11px] font-bold text-[#10b981] border border-[#10b981]/20">SJ</div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] text-[var(--color-text-primary)] font-semibold truncate">S. Jenkins</p>
            <p className="text-[11px] text-[var(--color-text-muted)] font-mono">Lead Analyst</p>
          </div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.5)] border border-[#0a0a0a]"></div>
        </div>
      </div>
    </aside>
  );
}
