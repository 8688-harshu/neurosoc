import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { AlertTable } from '../components/charts/AlertTable';
import { TimelinePanel } from '../components/panels/TimelinePanel';
import { SHAPPanel } from '../components/panels/SHAPPanel';

export const L1Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'shap' | 'timeline' | 'raw'>('overview');

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row h-full text-[var(--color-text-secondary)] font-sans overflow-hidden">
        {/* LEFT: PRIORITIZED ALERT QUEUE (55%) */}
        <div className="w-full lg:w-[55%] flex flex-col h-1/2 lg:h-full border-b lg:border-b-0 lg:border-r border-[var(--color-border-primary)]">
          <div className="p-4 border-b border-[var(--color-border-primary)] flex justify-between items-center bg-[var(--color-bg-secondary)] shrink-0">
            <h2 className="text-white font-heading font-semibold">Alert Queue</h2>
            <div className="flex gap-2">
              <span className="bg-[rgba(240,246,252,0.05)] text-[var(--color-text-muted)] border border-white/10 px-2 py-1 rounded text-[10px] uppercase font-mono tracking-wider">Assigned to Me: 23</span>
              <span className="bg-[rgba(159,239,0,0.05)] text-[var(--color-brand-primary)] border border-[var(--color-brand-primary)]/20 px-2 py-1 rounded text-[10px] flex items-center gap-2 uppercase font-mono tracking-wider">
                <div className="w-1.5 h-1.5 bg-[var(--color-brand-primary)] rounded-full animate-pulse"></div>
                ↑ 3 new
              </span>
            </div>
          </div>
          
          <div className="p-2 border-b border-[var(--color-border-primary)] flex gap-2">
             <button className="text-[10px] font-mono uppercase tracking-widest bg-[var(--color-bg-elevated)] border border-white/5 px-3 py-1 rounded hover:border-[var(--color-brand-primary)] transition-colors">All</button>
             <button className="text-[10px] font-mono uppercase tracking-widest bg-[rgba(248,81,73,0.05)] text-[var(--color-status-critical)] border border-[var(--color-status-critical)]/10 px-3 py-1 rounded">Critical</button>
             <button className="text-[10px] font-mono uppercase tracking-widest bg-[rgba(210,153,34,0.05)] text-[var(--color-status-warning)] border border-[var(--color-status-warning)]/10 px-3 py-1 rounded">High</button>
          </div>

          <div className="flex-1 flex flex-col min-h-0 w-full p-2 overflow-hidden">
            <AlertTable />
          </div>
          
          <div className="p-2 border-t border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] flex gap-4 text-[10px] font-mono uppercase tracking-widest text-[var(--color-text-muted)] justify-center shrink-0">
            <span>[A] Acknowledge</span>
            <span>[D] Dismiss</span>
            <span>[E] Escalate</span>
            <span>[↑↓] Navigate</span>
          </div>
        </div>

        {/* RIGHT: ALERT DETAIL PANEL (45%) */}
        <div className="w-full lg:w-[45%] h-1/2 lg:h-full flex flex-col bg-[var(--color-bg-primary)] min-h-0 relative">
          <div className="p-6 border-b border-[var(--color-border-primary)] shrink-0">
            <div className="flex justify-between items-start mb-6 gap-4">
              <div className="flex-1 min-w-0">
                <span className="bg-[var(--color-status-critical)]/10 text-[var(--color-status-critical)] border border-[var(--color-status-critical)]/20 px-2 py-0.5 rounded-[4px] text-[10px] uppercase font-bold mb-3 inline-block tracking-[0.2em]">CRITICAL</span>
                <h2 className="text-xl lg:text-2xl text-white font-heading font-extrabold tracking-tight leading-tight">Brute-force login — Domain Controller</h2>
                <div className="text-[var(--color-text-muted)] text-[11px] font-mono mt-2 tracking-wider flex items-center gap-2">
                   <div className="w-1 h-1 rounded-full bg-[var(--color-text-muted)]"></div>
                   Today 08:14:22 UTC
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[var(--color-status-critical)] text-3xl font-mono font-bold leading-none tracking-tight">0.91</div>
                <div className="text-[9px] text-[var(--color-text-muted)] uppercase tracking-[0.2em] mt-2 font-bold opacity-60">Risk Score</div>
              </div>
            </div>
            
            <div className="flex gap-6">
              {['overview', 'timeline', 'shap', 'raw'].map(tab => (
                 <button
                   key={tab}
                   onClick={() => setActiveTab(tab as any)}
                   className={`pb-2 text-[10px] font-mono uppercase tracking-[0.3em] transition-all relative ${activeTab === tab ? 'text-[var(--color-brand-primary)]' : 'text-[var(--color-text-muted)] hover:text-white'}`}
                 >
                   {tab}
                   {activeTab === tab && (
                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-brand-primary)] shadow-[0_0_8px_rgba(159,239,0,0.4)]"></div>
                   )}
                 </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 relative">
             {activeTab === 'overview' && (
               <div className="space-y-8">
                 <div className="bg-[var(--color-bg-secondary)] p-6 rounded-lg border border-[var(--color-border-primary)]">
                   <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4 border-b border-white/5 pb-2">Asset Intelligence</h4>
                   <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-xs mt-3">
                     <div>
                       <p className="text-[var(--color-text-muted)] mb-1">Hostname</p>
                       <p className="text-white font-semibold">DC-01</p>
                     </div>
                     <div>
                       <p className="text-[var(--color-text-muted)] mb-1">Network IP</p>
                       <p className="font-mono text-[var(--color-brand-secondary)]">192.168.10.45</p>
                     </div>
                     <div>
                       <p className="text-[var(--color-text-muted)] mb-1">Asset Tier</p>
                       <p className="text-[var(--color-status-critical)] inline-flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-status-critical)]"></span>
                         Tier-0 (Active Directory)
                       </p>
                     </div>
                   </div>
                 </div>

                 <div className="bg-[var(--color-bg-secondary)] p-6 rounded-lg border border-[var(--color-border-primary)] shadow-sm">
                   <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] mb-4 flex items-center gap-2">
                      <div className="w-1 h-3 bg-[var(--color-brand-primary)] rounded-full"></div>
                      AI Attack Narrative
                   </h4>
                   <p className="text-[var(--color-text-secondary)] text-[13px] leading-[1.7] font-medium opacity-90">
                     High-volume (47 attempts) authentication failure against primary domain controller originating from external entity, immediately followed by successful logon using T1078 Valid Accounts via T1021 Remote Services.
                   </p>
                 </div>
               </div>
             )}
             
             {activeTab === 'timeline' && <TimelinePanel className="border-none bg-transparent" />}
             {activeTab === 'shap' && <SHAPPanel className="border-none bg-transparent" />}
             {activeTab === 'raw' && (
               <div className="bg-[#0D1117] rounded-lg p-5 border border-[var(--color-border-primary)] h-full overflow-auto">
                 <pre className="text-xs font-mono text-[var(--color-text-muted)] leading-relaxed">
 {`{
  "event_id": "EVT-84729",
  "timestamp": "2026-04-01T08:14:22Z",
  "source_ip": "185.220.101.42",
  "target_asset": "DC-01",
  "action": "logon_attempt",
  "status": "success",
  "heuristics": {
    "velocity": "high",
    "prior_failures": 47
  },
  "mitre_ttps": ["T1078", "T1021"]
}`}
                 </pre>
               </div>
             )}
          </div>
          
          <div className="p-4 border-t border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] shrink-0 flex gap-4">
             <button className="flex-1 bg-transparent border border-white/10 text-white/50 py-2.5 rounded-[6px] text-[10px] font-mono uppercase tracking-[0.2em] hover:text-white hover:border-white/20 transition-all">Acknowledge</button>
             <button className="flex-1 bg-transparent border border-white/10 text-white/50 py-2.5 rounded-[6px] text-[10px] font-mono uppercase tracking-[0.2em] hover:text-[var(--color-status-critical)] hover:border-[var(--color-status-critical)]/30 transition-all">Dismiss (FP)</button>
             <button className="flex-1 bg-[var(--color-brand-primary)] text-black font-extrabold py-2.5 rounded-[6px] text-[11px] font-mono uppercase tracking-[0.1em] hover:shadow-[0_4px_12px_rgba(159,239,0,0.3)] transition-all">Escalate L2</button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
