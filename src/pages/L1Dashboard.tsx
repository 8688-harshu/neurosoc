import { MainLayout } from '../components/layout/MainLayout';
import { securityAlerts } from '../data/mockData';
import { Shield, CheckCircle } from 'lucide-react';

export const L1Dashboard = () => {
  const lowAlerts = securityAlerts.filter(a => a.severity === 'low');

  return (
    <MainLayout>
      <div className="h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex items-center gap-4 shrink-0 bg-[rgba(74,242,161,0.02)]">
          <div className="w-11 h-11 rounded-xl bg-[#4AF2A1]/10 flex items-center justify-center border border-[#4AF2A1]/25 shadow-[0_0_15px_rgba(74,242,161,0.1)]">
            <Shield className="w-5 h-5 text-[#4AF2A1]" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight">L1 Agent — Low Risk Filter</h1>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Automatically filters and dismisses low-risk routine events</p>
          </div>
          <div className="flex items-center gap-2 card px-4 py-2 border-[#4AF2A1]/20">
            <CheckCircle className="w-4 h-4 text-[#4AF2A1]" />
            <span className="text-xs text-[#4AF2A1] font-bold tracking-wide">{lowAlerts.filter(a => a.status === 'dismissed').length}/{lowAlerts.length} Auto-dismissed</span>
          </div>
        </div>

        {/* Alert List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto space-y-3">
            {lowAlerts.map((alert, i) => (
              <div
                key={alert.id}
                className="card p-5 flex items-start gap-4"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="w-9 h-9 rounded-lg bg-[#4AF2A1]/10 flex items-center justify-center shrink-0 border border-[#4AF2A1]/20">
                  <span className="text-[10px] font-bold text-[#4AF2A1] tracking-wider">LOW</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <h3 className="text-[14px] font-semibold text-[var(--color-text-primary)] truncate">{alert.title}</h3>
                    <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider shrink-0 ${
                      alert.status === 'dismissed'
                        ? 'bg-[rgba(255,255,255,0.05)] text-[var(--color-text-muted)]'
                        : 'bg-[#4AF2A1]/10 text-[#4AF2A1]'
                    }`}>{alert.status === 'dismissed' ? '✓ Dismissed' : 'Open'}</span>
                  </div>
                  <p className="text-[13px] text-[var(--color-text-secondary)] mb-2 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-4 text-[11px] text-[var(--color-text-muted)] flex-wrap">
                    <span className="font-mono">{alert.id}</span>
                    <span>{alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span>Source: <strong className="text-[var(--color-text-primary)] font-mono">{alert.source}</strong></span>
                    <span>AI: <strong className="text-[#4AF2A1] font-mono">{(alert.aiConfidence * 100).toFixed(0)}%</strong></span>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  {alert.status !== 'dismissed' && (
                    <button className="px-4 py-2 text-[11px] rounded-lg bg-[#4AF2A1] text-[#050505] font-bold tracking-wide shadow-[0_0_10px_rgba(74,242,161,0.3)]">Dismiss</button>
                  )}
                  <button className="px-4 py-2 text-[11px] rounded-lg border border-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)] font-semibold hover:border-[#4AF2A1]/30 hover:text-[#4AF2A1] transition-colors">Details</button>
                </div>
              </div>
            ))}

            {lowAlerts.length === 0 && (
              <div className="card p-12 text-center mt-8">
                <CheckCircle className="w-14 h-14 text-[#4AF2A1] mx-auto mb-4 drop-shadow-[0_0_15px_rgba(74,242,161,0.4)]" />
                <p className="text-xl text-[var(--color-text-primary)] font-bold mb-1">Queue Clear</p>
                <p className="text-sm text-[var(--color-text-secondary)]">No low-risk noise pending analysis</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
