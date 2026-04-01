import { MainLayout } from '../components/layout/MainLayout';
import { StatsCards } from '../components/charts/StatsCards';
import { AlertVolumeChart } from '../components/charts/AlertVolumeChart';
import { AlertTable } from '../components/charts/AlertTable';
import { AttackGraph3D } from '../components/graph/AttackGraph3D';

export const Dashboard = () => {
  return (
    <MainLayout>
      <div className="flex h-full text-[var(--color-text-secondary)] font-sans">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto bg-[var(--color-bg-primary)]">
          {/* Top Stats Row */}
          <div className="p-6 border-b border-[var(--color-border-primary)] shrink-0 bg-[var(--color-bg-secondary)]">
            <StatsCards />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 shrink-0">
            {/* Alert Volume Timeline */}
            <div className="lg:col-span-8 h-[350px]">
              <AlertVolumeChart />
            </div>
            {/* Severity Distribution */}
            <div className="lg:col-span-4 h-[350px] bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border-primary)] p-6 flex flex-col items-center justify-center relative overflow-hidden">
               <div className="absolute top-4 left-6">
                 <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] border-b border-white/5 pb-2">Severity Distribution</h3>
               </div>
              <div className="relative flex items-center justify-center w-full h-full pt-4">
                <svg className="w-48 h-48 -rotate-90">
                  <circle cx="96" cy="96" r="80" stroke="var(--color-bg-tertiary)" strokeWidth="12" fill="none" />
                  <circle cx="96" cy="96" r="80" stroke="var(--color-status-critical)" strokeWidth="12" fill="none" strokeDasharray="502" strokeDashoffset="400" strokeLinecap="round" />
                  <circle cx="96" cy="96" r="80" stroke="var(--color-status-warning)" strokeWidth="12" fill="none" strokeDasharray="502" strokeDashoffset="460" strokeLinecap="round" className="opacity-80" />
                </svg>
                <div className="absolute text-center bg-[var(--color-bg-primary)] p-6 rounded-full border border-[var(--color-border-primary)] w-32 h-32 flex flex-col items-center justify-center shadow-xl">
                  <div className="text-white text-3xl font-mono font-bold tracking-tight">847</div>
                  <div className="text-[9px] text-[var(--color-text-muted)] uppercase tracking-[0.2em] font-bold mt-1">Total Alerts</div>
                </div>
              </div>
              <div className="w-full flex justify-between mt-2 pt-6 border-t border-white/5">
                 <div className="flex flex-col items-center flex-1 border-r border-white/5">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-status-critical)] mb-2 shadow-[0_0_8px_rgba(248,81,73,0.4)]"></span>
                    <span className="text-[10px] font-mono text-white opacity-90 font-bold uppercase tracking-widest">Critical</span>
                 </div>
                 <div className="flex flex-col items-center flex-1 border-r border-white/5">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-status-warning)] mb-2  shadow-[0_0_8px_rgba(210,153,34,0.4)]"></span>
                    <span className="text-[10px] font-mono text-white opacity-90 font-bold uppercase tracking-widest">High</span>
                 </div>
                 <div className="flex flex-col items-center flex-1">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-brand-primary)] mb-2  shadow-[0_0_8px_rgba(159,239,0,0.4)]"></span>
                    <span className="text-[10px] font-mono text-white opacity-90 font-bold uppercase tracking-widest">Medium</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="px-6 pb-6 shrink-0 h-[500px]">
             <div className="h-full bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border-primary)] overflow-hidden flex flex-col">
                <div className="p-4 border-b border-[var(--color-border-primary)] flex justify-between items-center bg-[var(--color-bg-tertiary)]/30">
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Live Security Telemetry</h3>
                  <div className="flex gap-2">
                     <span className="w-2 h-2 rounded-full bg-[var(--color-status-success)] animate-pulse"></span>
                     <span className="text-[9px] font-mono text-[var(--color-status-success)] uppercase tracking-widest">Connected</span>
                  </div>
                </div>
                <div className="flex-1 relative overflow-hidden">
                   <AlertTable />
                </div>
             </div>
          </div>

          {/* Bottom Graph Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 pb-24 h-auto lg:h-[450px] shrink-0">
            <div className="h-full bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border-primary)] overflow-hidden relative shadow-sm hover:border-[var(--color-brand-secondary)]/30 transition-all duration-500">
              <div className="absolute top-4 left-6 z-10">
                <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--color-text-muted)] bg-[var(--color-bg-primary)] px-3 py-1.5 rounded-full border border-white/5 font-bold">Attack Graph Context</h3>
              </div>
              <AttackGraph3D />
            </div>
            <div className="h-full bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border-primary)] p-6 shadow-sm">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-6 border-b border-white/5 pb-2 font-bold">MITRE ATT&CK Heatmap</h3>
              <div className="grid grid-cols-8 gap-1.5 h-[calc(100%-4rem)]">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className="rounded-[3px] border border-black/20 hover:scale-110 transition-transform cursor-crosshair group relative" style={{ backgroundColor: i % 11 === 0 ? 'var(--color-status-critical)' : i % 7 === 0 ? 'var(--color-status-warning)' : i % 4 === 0 ? 'var(--color-brand-primary)' : 'var(--color-bg-tertiary)' }} >
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
