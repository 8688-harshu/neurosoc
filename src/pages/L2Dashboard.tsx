import { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { securityAlerts } from '../data/mockData';
import { AlertTriangle, Clock, X } from 'lucide-react';
import type { SecurityAlert } from '../types';

const CountdownTimer = ({ minutes }: { minutes: number }) => {
  const [secsLeft, setSecsLeft] = useState(minutes * 60);
  useEffect(() => {
    const t = setInterval(() => setSecsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const m = Math.floor(secsLeft / 60);
  const s = secsLeft % 60;
  const pct = (secsLeft / (minutes * 60)) * 100;
  const isUrgent = pct < 30;
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${isUrgent ? 'bg-[#FF4B4B]' : 'bg-[#FFB347]'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`text-[11px] font-mono tabular-nums font-bold tracking-wider ${isUrgent ? 'text-[#FF4B4B]' : 'text-[#FFB347]'}`}>
        {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
      </span>
    </div>
  );
};

export const L2Dashboard = () => {
  const medAlerts = securityAlerts.filter(a => a.severity === 'medium');
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null);
  const [showDialog, setShowDialog] = useState(true);

  return (
    <MainLayout>
      <div className="h-full flex flex-col overflow-hidden relative">

        {/* Modal Overlay */}
        {showDialog && medAlerts.length > 0 && (
          <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="card p-7 max-w-lg w-full shadow-[0_0_40px_rgba(255,179,71,0.2)] border-[#FFB347]/40 border-t-4">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFB347]/10 flex items-center justify-center border border-[#FFB347]/20">
                    <Clock className="w-5 h-5 text-[#FFB347]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)]">Medium Risk Alert</h2>
                    <p className="text-[11px] text-[#FFB347] font-semibold uppercase tracking-wider mt-0.5">Resolve within 1 hour</p>
                  </div>
                </div>
                <button onClick={() => setShowDialog(false)} className="p-1.5 text-[var(--color-text-muted)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[rgba(255,179,71,0.05)] rounded-xl p-4 mb-4 border border-[#FFB347]/10">
                <p className="text-[13px] text-[var(--color-text-primary)] font-semibold mb-1">{medAlerts.length} medium-risk threats detected</p>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">These alerts require investigation and resolution within the 1-hour SLA window. AI confidence suggests potential genuine threats that need analyst review.</p>
              </div>

              <div className="space-y-2 mb-5">
                {medAlerts.slice(0, 3).map(a => (
                  <div key={a.id} className="flex items-center gap-3 text-xs bg-[rgba(255,255,255,0.02)] p-2.5 rounded-lg border border-[rgba(255,255,255,0.05)]">
                    <span className="w-2 h-2 rounded-full bg-[#FFB347] shrink-0"></span>
                    <span className="text-[var(--color-text-primary)] font-medium truncate flex-1">{a.title}</span>
                    <span className="text-[#FFB347] font-mono font-bold shrink-0">{(a.aiConfidence * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowDialog(false)} className="flex-1 py-3 rounded-xl text-[13px] font-bold bg-[#FFB347] text-[#050505] shadow-[0_0_15px_rgba(255,179,71,0.3)] hover:shadow-[0_0_20px_rgba(255,179,71,0.5)] transition-shadow">
                  Start Investigation
                </button>
                <button onClick={() => setShowDialog(false)} className="px-5 py-3 rounded-xl text-[13px] font-semibold border border-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
                  Acknowledge
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.08)] flex items-center gap-4 shrink-0 bg-[rgba(255,179,71,0.02)]">
          <div className="w-11 h-11 rounded-xl bg-[#FFB347]/10 flex items-center justify-center border border-[#FFB347]/20">
            <AlertTriangle className="w-5 h-5 text-[#FFB347]" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight">L2 Agent — Medium Risk</h1>
            <p className="text-xs text-[#FFB347] font-semibold uppercase tracking-wider mt-0.5">Investigation queue • 1-hour SLA</p>
          </div>
          <div className="card px-4 py-2.5 flex items-center gap-3 border-[#FFB347]/20">
            <Clock className="w-4 h-4 text-[#FFB347] animate-pulse" />
            <CountdownTimer minutes={60} />
          </div>
        </div>

        {/* Alert List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto space-y-4">
            {medAlerts.map((alert, i) => (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
                className={`card p-5 cursor-pointer transition-all duration-200 border-l-4 border-l-[#FFB347]/50 ${
                  selectedAlert?.id === alert.id
                    ? 'border-[#FFB347]/40 bg-[rgba(255,179,71,0.03)] shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                    : 'hover:bg-[rgba(255,255,255,0.02)] hover:border-[#FFB347]/30'
                }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#FFB347]/10 flex items-center justify-center shrink-0 border border-[#FFB347]/20">
                    <span className="text-[9px] font-extrabold text-[#FFB347] tracking-wider uppercase">MED</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="text-[14px] font-bold text-[var(--color-text-primary)] tracking-tight truncate">{alert.title}</h3>
                      <div className="ml-auto shrink-0">
                        <CountdownTimer minutes={60} />
                      </div>
                    </div>
                    <p className="text-[13px] text-[var(--color-text-secondary)] mb-2 leading-relaxed">{alert.description}</p>
                    <div className="flex items-center gap-4 text-[11px] text-[var(--color-text-muted)] flex-wrap">
                      <span className="font-mono">{alert.id}</span>
                      <span>{alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>Source: <strong className="text-[var(--color-text-primary)] font-mono">{alert.source}</strong></span>
                      {alert.mitreTTPs.length > 0 && (
                        <div className="flex gap-1">
                          {alert.mitreTTPs.map(t => <span key={t} className="px-1.5 py-0.5 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] rounded text-[9px] font-mono">{t}</span>)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0 pl-4 border-l border-[rgba(255,255,255,0.08)]">
                    <span className="text-xl font-mono font-bold text-[#FFB347]">{(alert.aiConfidence * 100).toFixed(0)}%</span>
                    <span className="text-[9px] uppercase tracking-widest font-semibold text-[var(--color-text-muted)]">Confidence</span>
                  </div>
                </div>

                {selectedAlert?.id === alert.id && (
                  <div className="mt-4 pt-4 border-t border-[rgba(255,179,71,0.15)]">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-[12px] mb-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Destination</span>
                        <span className="text-[13px] font-mono text-[var(--color-text-primary)] bg-[rgba(255,255,255,0.04)] px-2 py-1 rounded border border-[rgba(255,255,255,0.05)] w-fit">{alert.destination}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Analyst</span>
                        <span className="text-[13px] text-[var(--color-text-primary)]">{alert.assignedTo || 'Unassigned'}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Status</span>
                        <span className="text-[12px] font-bold text-[#FFB347] uppercase tracking-wide flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFB347]"></span>
                          {alert.status}
                        </span>
                      </div>
                      {alert.campaignId && (
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Campaign</span>
                          <span className="text-[12px] font-mono text-[var(--color-brand-secondary)]">{alert.campaignId}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <button className="px-5 py-2.5 rounded-lg text-[12px] font-bold bg-[#FFB347] text-[#050505] shadow-[0_0_12px_rgba(255,179,71,0.3)]">Resolve Threat</button>
                      <button className="px-5 py-2.5 rounded-lg text-[12px] font-semibold border border-[rgba(255,255,255,0.1)] text-[var(--color-text-primary)] hover:border-[#FF4B4B]/50 hover:text-[#FF4B4B] transition-colors">Escalate to L3</button>
                      <button className="px-5 py-2.5 rounded-lg text-[12px] font-semibold text-[var(--color-text-muted)] hover:text-white transition-colors ml-auto">Dismiss as Benign</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
