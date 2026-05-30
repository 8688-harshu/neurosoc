import { MainLayout } from '../components/layout/MainLayout';
import { StatsCards } from '../components/charts/StatsCards';
import { AlertVolumeChart } from '../components/charts/AlertVolumeChart';
import { AlertTable } from '../components/charts/AlertTable';
import { AttackGraph3D } from '../components/graph/AttackGraph3D';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  return (
    <MainLayout>
      {/* Scrollable centered content area */}
      <div className="h-full overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 py-6 space-y-6 pb-10">

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <StatsCards />
          </motion.div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="lg:col-span-2 h-[320px]"
            >
              <AlertVolumeChart />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="card h-[320px] p-6 flex flex-col"
            >
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[var(--color-text-primary)] mb-4">Severity Matrix</h3>
              <div className="flex-1 flex items-center justify-center relative">
                <svg className="w-40 h-40 -rotate-90 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="none" />
                  <circle cx="60" cy="60" r="50" stroke="#ef4444" strokeWidth="10" fill="none" strokeDasharray="314" strokeDashoffset="250" strokeLinecap="round" />
                  <circle cx="60" cy="60" r="50" stroke="#f59e0b" strokeWidth="10" fill="none" strokeDasharray="314" strokeDashoffset="280" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-[#f8fafc] tabular-nums">847</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-bold mt-1">Events</span>
                </div>
              </div>
              <div className="flex justify-between pt-4 border-t border-[rgba(255,255,255,0.1)] text-[12px] font-semibold tracking-wide">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#ef4444] shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"></span> Crit</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#f59e0b] shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span> High</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> Med</div>
              </div>
            </motion.div>
          </div>

          {/* Alert Table */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="h-[420px] card overflow-hidden"
          >
            <AlertTable />
          </motion.div>

          {/* Bottom Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.4 }}
              className="card h-[320px] overflow-hidden relative border-[#10b981]/30"
            >
              <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-[rgba(255,255,255,0.1)] text-[11px] text-[var(--color-text-primary)] font-bold flex items-center gap-2 font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
                ATTACK GRAPH — LIVE
              </div>
              <AttackGraph3D />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.45 }}
              className="card h-[320px] p-6 flex flex-col"
            >
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[var(--color-text-primary)] mb-4">MITRE ATT&CK Matrix</h3>
              <div className="grid grid-cols-8 gap-1.5 flex-1">
                {Array.from({ length: 64 }).map((_, i) => {
                  const isCrit = i % 11 === 0;
                  const isWarn = i % 7 === 0;
                  const isOk = i % 4 === 0;
                  let bg = 'rgba(255,255,255,0.04)';
                  let glowClass = '';
                  if (isCrit) { bg = '#ef4444'; glowClass = 'shadow-[0_0_10px_rgba(239,68,68,0.5)] animate-pulse'; }
                  else if (isWarn) { bg = '#f59e0b'; glowClass = 'shadow-[0_0_6px_rgba(245,158,11,0.4)]'; }
                  else if (isOk) { bg = '#10b981'; glowClass = 'shadow-[0_0_6px_rgba(16,185,129,0.4)]'; }
                  return (
                    <div
                      key={i}
                      className={`rounded-sm transition-all duration-300 hover:scale-110 cursor-crosshair border border-[rgba(255,255,255,0.05)] ${glowClass}`}
                      style={{ backgroundColor: bg }}
                    />
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};
