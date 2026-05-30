import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { securityAlerts } from '../data/mockData';
import { Zap, X, ShieldAlert, AlertOctagon, Clock } from 'lucide-react';
import type { SecurityAlert } from '../types';

export const L3Dashboard = () => {
  const critAlerts = securityAlerts.filter(a => a.severity === 'critical' || a.severity === 'high');
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null);
  const [showDialog, setShowDialog] = useState(true);

  return (
    <MainLayout>
      <div className="h-full flex flex-col overflow-hidden relative">

        {/* Modal Overlay */}
        {showDialog && critAlerts.length > 0 && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
            <div className="card p-8 max-w-xl w-full shadow-[0_0_60px_rgba(255,75,75,0.2)] border-[#FF4B4B]/50 border-t-4">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF4B4B]/10 flex items-center justify-center border border-[#FF4B4B]/30">
                    <AlertOctagon className="w-7 h-7 text-[#FF4B4B]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-[#FF4B4B] tracking-tight uppercase">⚠ IMMEDIATE ACTION REQUIRED</h2>
                    <p className="text-[12px] text-[var(--color-text-secondary)] mt-0.5">Critical & High-risk threats detected</p>
                  </div>
                </div>
                <button onClick={() => setShowDialog(false)} className="p-2 text-[var(--color-text-muted)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-xl transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[rgba(255,75,75,0.05)] border border-[#FF4B4B]/20 rounded-xl p-4 mb-5">
                <p className="text-[13px] text-[var(--color-text-primary)] font-bold mb-1.5">
                  {critAlerts.filter(a => a.severity === 'critical').length} Critical + {critAlerts.filter(a => a.severity === 'high').length} High-risk threats require immediate incident response
                </p>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-mono">
                  Active credential dumping, lateral movement, and suspicious RDP activity detected across multiple assets. These threats indicate a potential active breach and must be addressed NOW.
                </p>
              </div>

              <div className="space-y-2 mb-6">
                {critAlerts.map(a => (
                  <div key={a.id} className="flex items-center gap-3 text-[12px] p-2.5 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-lg">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${a.severity === 'critical' ? 'bg-[#FF4B4B]' : 'bg-[#FFB347]'}`}></span>
                    <span className={`text-[10px] font-black uppercase tracking-widest w-14 shrink-0 ${a.severity === 'critical' ? 'text-[#FF4B4B]' : 'text-[#FFB347]'}`}>{a.severity}</span>
                    <span className="text-[var(--color-text-primary)] font-semibold truncate flex-1">{a.title}</span>
                    <span className="text-[var(--color-text-muted)] font-mono font-bold shrink-0">{(a.aiConfidence * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowDialog(false)} className="flex-1 py-3.5 rounded-xl text-[13px] font-black uppercase tracking-wider bg-[#FF4B4B] text-[#050505] shadow-[0_0_20px_rgba(255,75,75,0.4)] hover:shadow-[0_0_30px_rgba(255,75,75,0.6)] flex items-center justify-center gap-2 transition-shadow">
                  <Zap className="w-4 h-4" /> Begin Incident Response
                </button>
                <button onClick={() => setShowDialog(false)} className="px-5 py-3.5 rounded-xl text-[12px] border border-[rgba(255,255,255,0.1)] text-[var(--color-text-secondary)] font-bold hover:bg-[rgba(255,255,255,0.04)] transition-colors">
                  Acknowledge
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="px-6 py-4 border-b border-[rgba(255,75,75,0.15)] flex items-center gap-4 shrink-0 bg-[rgba(255,75,75,0.02)]">
          <div className="w-11 h-11 rounded-xl bg-[#FF4B4B]/10 flex items-center justify-center border border-[#FF4B4B]/25 shadow-[0_0_15px_rgba(255,75,75,0.15)]">
            <Zap className="w-5 h-5 text-[#FF4B4B]" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight">L3 Agent — Critical & High Risk</h1>
            <p className="text-[11px] text-[#FF4B4B] font-semibold uppercase tracking-wider mt-0.5">Immediate response required • Active threat handling</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF4B4B] shadow-[0_0_10px_rgba(255,75,75,0.8)] animate-pulse"></span>
            <span className="text-[12px] text-[#FF4B4B] font-bold uppercase tracking-wider">{critAlerts.length} active threats</span>
          </div>
        </div>

        {/* Alert List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto space-y-4">
            {critAlerts.map((alert, i) => (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
                className={`card p-5 cursor-pointer transition-all duration-200 border-l-4 ${
                  alert.severity === 'critical' ? 'border-l-[#FF4B4B]' : 'border-l-[#FFB347]'
                } ${
                  selectedAlert?.id === alert.id
                    ? 'bg-[rgba(255,255,255,0.03)] shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
                    : 'hover:bg-[rgba(255,255,255,0.02)]'
                }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                    alert.severity === 'critical'
                      ? 'bg-[#FF4B4B]/10 border-[#FF4B4B]/30'
                      : 'bg-[#FFB347]/10 border-[#FFB347]/30'
                  }`}>
                    <ShieldAlert className={`w-5 h-5 ${alert.severity === 'critical' ? 'text-[#FF4B4B]' : 'text-[#FFB347]'}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded tracking-wider ${
                        alert.severity === 'critical' ? 'bg-[#FF4B4B] text-[#050505]' : 'bg-[#FFB347] text-[#050505]'
                      }`}>{alert.severity}</span>
                      <h3 className="text-[14px] font-bold text-[var(--color-text-primary)] tracking-tight truncate">{alert.title}</h3>
                    </div>
                    <p className="text-[13px] text-[var(--color-text-secondary)] mb-2 leading-relaxed">{alert.description}</p>
                    <div className="flex items-center gap-4 text-[11px] text-[var(--color-text-muted)] flex-wrap">
                      <span className="font-mono">{alert.id}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {alert.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>Source: <strong className="text-[var(--color-text-primary)] font-mono">{alert.source}</strong></span>
                      <span>→ Target: <strong className="text-[var(--color-text-primary)] font-mono">{alert.destination}</strong></span>
                      {alert.mitreTTPs.length > 0 && (
                        <div className="flex gap-1">
                          {alert.mitreTTPs.map(t => <span key={t} className="px-1.5 py-0.5 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] rounded text-[9px] font-mono">{t}</span>)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0 pl-4 border-l border-[rgba(255,255,255,0.08)]">
                    <span className={`text-2xl font-mono font-black ${alert.severity === 'critical' ? 'text-[#FF4B4B]' : 'text-[#FFB347]'}`}>
                      {(alert.aiConfidence * 100).toFixed(0)}%
                    </span>
                    <span className="text-[9px] uppercase tracking-widest font-bold text-[var(--color-text-muted)]">AI Conf</span>
                  </div>
                </div>

                {selectedAlert?.id === alert.id && (
                  <div className={`mt-4 pt-4 border-t ${alert.severity === 'critical' ? 'border-[#FF4B4B]/20' : 'border-[#FFB347]/20'}`}>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-[12px] mb-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Destination</span>
                        <span className="text-[13px] font-mono font-bold text-[var(--color-text-primary)] bg-[rgba(255,255,255,0.04)] px-2 py-1 rounded border border-[rgba(255,255,255,0.06)] w-fit">{alert.destination}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Incident Lead</span>
                        <span className="text-[13px] font-bold text-[var(--color-text-primary)] bg-[rgba(255,255,255,0.04)] px-2 py-1 rounded border border-[rgba(255,255,255,0.06)] w-fit flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-[#58A6FF] text-[#050505] flex items-center justify-center text-[8px] font-bold">MC</span>
                          {alert.assignedTo || 'Unassigned'}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Status</span>
                        <span className={`text-[12px] font-black uppercase tracking-wider flex items-center gap-1.5 bg-[rgba(255,255,255,0.04)] px-2 py-1 rounded border border-[rgba(255,255,255,0.06)] w-fit ${alert.severity === 'critical' ? 'text-[#FF4B4B]' : 'text-[#FFB347]'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${alert.severity === 'critical' ? 'bg-[#FF4B4B]' : 'bg-[#FFB347]'}`}></span>
                          {alert.status}
                        </span>
                      </div>
                      {alert.campaignId && (
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] tracking-wider font-semibold uppercase text-[var(--color-text-muted)]">Campaign</span>
                          <span className="text-[13px] font-mono font-bold text-[#58A6FF] bg-[rgba(255,255,255,0.04)] px-2 py-1 rounded border border-[#58A6FF]/20 w-fit">{alert.campaignId}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3 p-3 rounded-xl bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.04)]">
                      <button className={`px-5 py-2.5 rounded-lg text-[12px] font-black tracking-wide flex items-center gap-2 ${
                        alert.severity === 'critical' ? 'bg-[#FF4B4B] text-[#050505]' : 'bg-[#FFB347] text-[#050505]'
                      }`}>
                        <Zap className="w-4 h-4" /> Isolate & Respond
                      </button>
                      <button className="px-5 py-2.5 rounded-lg text-[12px] font-bold border border-[rgba(255,255,255,0.1)] text-[var(--color-text-primary)] hover:border-[#58A6FF]/50 transition-colors">
                        Investigate Asset
                      </button>
                      <button className="px-5 py-2.5 rounded-lg text-[12px] font-semibold text-[var(--color-text-muted)] hover:text-white transition-colors ml-auto">
                        False Positive
                      </button>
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
