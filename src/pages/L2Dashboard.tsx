import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { AttackGraph3D } from '../components/graph/AttackGraph3D';
import { TimelinePanel } from '../components/panels/TimelinePanel';
import { SHAPPanel } from '../components/panels/SHAPPanel';

export const L2Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'campaign' | 'timeline' | 'shap' | 'ir'>('campaign');

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row h-full text-[var(--color-text-secondary)] font-sans overflow-hidden">
        {/* LEFT PANEL: CAMPAIGN LIST */}
        <div className="w-full lg:w-[280px] h-1/4 lg:h-full border-b lg:border-b-0 lg:border-r border-[var(--color-border-primary)] bg-[var(--color-bg-secondary)] flex flex-col shrink-0">
          <div className="p-4 border-b border-[var(--color-border-primary)]">
            <h2 className="text-white font-heading font-semibold flex items-center justify-between text-sm uppercase tracking-widest">
              Active Campaigns
              <span className="bg-[var(--color-status-critical)]/10 text-[var(--color-status-critical)] px-2 py-0.5 rounded text-[10px] font-mono">4</span>
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {[1, 2, 3, 4].map(idx => (
              <div key={idx} className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer ${idx === 1 ? 'border-[var(--color-status-critical)]/30 bg-[var(--color-status-critical)]/5 shadow-sm' : 'border-[var(--color-border-primary)] bg-[var(--color-bg-primary)] hover:border-[var(--color-text-muted)]'}`}>
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded tracking-widest uppercase ${idx === 1 ? 'bg-[var(--color-status-critical)]/20 text-[var(--color-status-critical)]' : 'bg-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]'}`}>
                    {idx === 1 ? 'Escalated' : 'Active'}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono">2h ago</span>
                </div>
                <h3 className="text-[13px] text-white font-bold mb-1 leading-tight tracking-tight">Lateral Movement {idx}</h3>
                <p className="text-[11px] text-[var(--color-text-muted)] line-clamp-1 mb-3 font-medium">T1078, T1021 — 12 assets hit</p>
                <div className="h-1 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-1000 ${idx === 1 ? 'bg-[var(--color-status-critical)]' : 'bg-[var(--color-status-warning)]'}`} style={{ width: idx === 1 ? '92%' : '65%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER: 3D ATTACK GRAPH */}
        <div className="flex-1 relative border-r border-[var(--color-border-primary)] flex flex-col min-w-0 bg-[var(--color-bg-primary)]">
          <div className="absolute top-6 left-6 z-10 flex gap-3">
             <div className="flex glass-panel rounded-lg overflow-hidden border-white/5">
                <button className="bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] text-[10px] px-4 py-2 hover:text-white font-mono uppercase tracking-widest transition-colors border-r border-white/5">Reset</button>
                <button className="bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] text-[10px] px-4 py-2 hover:text-white font-mono uppercase tracking-widest transition-colors">Focus</button>
             </div>
             <div className="bg-[var(--color-status-critical)]/10 border border-[var(--color-status-critical)]/20 text-[var(--color-status-critical)] px-4 py-2 rounded-lg text-[10px] font-mono uppercase tracking-widest flex items-center gap-3">
               <div className="w-1.5 h-1.5 bg-[var(--color-status-critical)] rounded-full animate-pulse shadow-[0_0_8px_rgba(248,81,73,0.5)]"></div>
               Blast Radius: 12 Nodes
             </div>
          </div>
          
          <AttackGraph3D />
        </div>

        {/* RIGHT PANEL: INVESTIGATION DETAIL */}
        <div className="w-full lg:w-[360px] h-1/2 lg:h-full flex flex-col bg-[var(--color-bg-secondary)] border-t lg:border-t-0 lg:border-l border-[var(--color-border-primary)] shrink-0">
          <div className="p-6 border-b border-[var(--color-border-primary)]">
            <h2 className="text-white font-heading font-extrabold text-lg tracking-tight">Campaign Investigator</h2>
            <div className="text-[9px] font-mono text-[var(--color-text-muted)] tracking-[0.3em] uppercase mt-2 opacity-60">ID: CAMP-2026-904A</div>
            
            <div className="flex gap-6 mt-8">
              {['campaign', 'timeline', 'shap', 'ir'].map(tab => (
                 <button
                   key={tab}
                   onClick={() => setActiveTab(tab as any)}
                   className={`pb-2 text-[10px] font-mono uppercase tracking-[0.2em] relative transition-all ${activeTab === tab ? 'text-[var(--color-brand-secondary)]' : 'text-[var(--color-text-muted)] hover:text-white'}`}
                 >
                   {tab}
                   {activeTab === tab && (
                     <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-brand-secondary)] shadow-[0_0_8px_rgba(88,166,255,0.4)]"></div>
                   )}
                 </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
             {activeTab === 'campaign' && (
               <div className="space-y-8">
                 <div>
                   <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4 pb-2 border-b border-white/5">Kill Chain Progression</h4>
                   <div className="flex items-center gap-0 mb-4 px-2">
                     <span className="w-3 h-3 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_8px_rgba(159,239,0,0.3)]"></span>
                     <div className="flex-1 h-0.5 bg-[var(--color-brand-primary)]/30"></div>
                     <span className="w-3 h-3 rounded-full bg-[var(--color-status-warning)] shadow-[0_0_8px_rgba(210,153,34,0.3)]"></span>
                     <div className="flex-1 h-0.5 bg-[var(--color-bg-tertiary)]"></div>
                     <span className="w-3 h-3 rounded-full border-2 border-[var(--color-status-critical)] animate-pulse"></span>
                   </div>
                   <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest text-[var(--color-text-muted)]">
                     <span className="text-[var(--color-brand-primary)]">Initial</span>
                     <span>Discovery</span>
                     <span className="text-[var(--color-status-critical)] font-bold">Execution</span>
                   </div>
                 </div>
                 
                 <div className="bg-[var(--color-bg-primary)] p-6 rounded-lg border border-[var(--color-border-primary)]">
                   <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4 flex items-center justify-between border-b border-white/5 pb-2">
                     Assets at Risk 
                     <span className="text-[var(--color-status-critical)] font-bold">12</span>
                   </h4>
                   <ul className="text-xs space-y-4">
                     <li className="flex justify-between items-center"><span className="text-white font-medium">DC-01</span> <span className="bg-[var(--color-status-critical)]/10 text-[var(--color-status-critical)] px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-widest border border-[var(--color-status-critical)]/20">Tier-0</span></li>
                     <li className="flex justify-between items-center"><span className="text-white font-medium">FS-02</span> <span className="bg-[var(--color-status-warning)]/10 text-[var(--color-status-warning)] px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-widest border border-[var(--color-status-warning)]/20">Tier-1</span></li>
                     <li className="flex justify-between items-center"><span className="text-white font-medium">WS-840</span> <span className="text-[var(--color-text-muted)] font-mono text-[10px]">Tier-2</span></li>
                   </ul>
                 </div>
               </div>
             )}
             
             {activeTab === 'timeline' && <TimelinePanel className="border-none bg-transparent" />}
             {activeTab === 'shap' && <SHAPPanel className="border-none bg-transparent" />}
             {activeTab === 'ir' && (
               <div className="space-y-4">
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-4 border-b border-white/5 pb-2">Incident Response</h4>
                  <button className="w-full bg-[var(--color-status-critical)] text-black font-extrabold py-3.5 rounded-lg text-xs font-mono uppercase tracking-[0.2em] hover:shadow-[0_4px_20px_rgba(248,81,73,0.3)] transition-all">
                    Escalate to IR
                  </button>
                  <button className="w-full bg-transparent border border-white/10 text-white/50 hover:text-white hover:border-white/20 py-2.5 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] transition-all mt-2">
                    Isolate Core Assets
                  </button>
                  
                  <div className="pt-8 mt-8 border-t border-white/5">
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] mb-4">RLHF Model Tuning</h4>
                    <button className="w-full bg-[var(--color-brand-primary)] text-black font-extrabold py-2.5 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] shadow-lg shadow-[var(--color-brand-primary)]/10 hover:shadow-[var(--color-brand-primary)]/25 transition-all mb-3">Validate Signal</button>
                    <button className="w-full bg-transparent border border-white/10 text-white/40 hover:text-white hover:border-white/20 py-2.5 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] transition-all">Tag False Positive</button>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
