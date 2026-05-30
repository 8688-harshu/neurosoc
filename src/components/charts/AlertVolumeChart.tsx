import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { dashboardStats } from '../../data/mockData';

export function AlertVolumeChart() {
  const chartData = dashboardStats.alertVolume.map((point) => ({
    time: point.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    value: point.value,
  }));

  const currentValue = chartData[chartData.length - 1]?.value || 0;
  const previousValue = chartData[chartData.length - 2]?.value || 0;
  const trend = currentValue - previousValue;
  const trendPercent = previousValue ? ((trend / previousValue) * 100).toFixed(1) : '0';

  return (
    <div className="card h-full flex flex-col relative border-[#10b981]/20 hover:border-[#10b981]/40 shadow-[0_0_20px_rgba(16,185,129,0.03)] hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]">
      <div className="flex items-center justify-between p-6 pb-2">
        <div className="flex items-center gap-3">
          <h3 className="text-[14px] uppercase tracking-widest font-bold text-[var(--color-text-primary)]">Telemetry Volume</h3>
          <span className="bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-[10px] font-mono px-2 py-0.5 rounded-sm flex items-center gap-1.5 font-bold tracking-widest"><TrendingUp className="w-3 h-3" /> LIVE FEED</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
             <span className="text-2xl font-black text-[#f8fafc] font-mono tabular-nums tracking-tight leading-none mb-1">{currentValue}</span>
             <span className="text-[10px] text-[var(--color-text-muted)] font-bold uppercase tracking-widest font-mono">EPS / MIN</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[rgba(255,255,255,0.03)] px-3 py-1.5 rounded-md border border-[rgba(255,255,255,0.05)]">
            {trend >= 0 ? (
              <>
                <TrendingUp className="w-4 h-4 text-[#ef4444]" />
                <span className="text-[12px] font-bold font-mono tracking-wider text-[#ef4444]">+{trendPercent}%</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-4 h-4 text-[#10b981]" />
                <span className="text-[12px] font-bold font-mono tracking-wider text-[#10b981]">{trendPercent}%</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 px-4 pb-4 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 12, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="alertFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontWeight: 600, fontFamily: 'monospace' }} tickLine={false} axisLine={false} interval={4} />
            <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontWeight: 600, fontFamily: 'monospace' }} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4 4' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#0a0a0a]/90 backdrop-blur-md px-4 py-3 rounded-md border border-[#10b981]/40 shadow-[0_4px_25px_rgba(16,185,129,0.2)]">
                      <p className="text-[11px] uppercase tracking-widest font-bold text-[var(--color-text-muted)] mb-1 font-mono">{label}</p>
                      <p className="text-[15px] font-black text-[#f8fafc] font-mono"><span className="text-[#10b981]">{payload[0].value}</span> event/s</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area type="step" dataKey="value" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#alertFill)" animationDuration={1000} activeDot={{ r: 6, fill: '#10b981', stroke: '#0a0a0a', strokeWidth: 2, className: 'drop-shadow-[0_0_12px_rgba(16,185,129,0.8)]' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
