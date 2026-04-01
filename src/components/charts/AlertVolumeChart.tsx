import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { dashboardStats } from '../../data/mockData';

export function AlertVolumeChart() {
  const chartData = dashboardStats.alertVolume.map((point) => ({
    time: point.timestamp.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    value: point.value,
  }));

  const currentValue = chartData[chartData.length - 1]?.value || 0;
  const previousValue = chartData[chartData.length - 2]?.value || 0;
  const trend = currentValue - previousValue;
  const trendPercent = previousValue ? ((trend / previousValue) * 100).toFixed(1) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-panel rounded-[8px] p-4 h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#00D4FF]" />
          <div>
            <h3 className="text-sm font-semibold text-[#F5F5F7]">Alert Volume</h3>
            <p className="text-[10px] text-[#6B7280]">Last 24 hours</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-2xl font-bold text-[#F5F5F7] font-mono">
              {currentValue}
            </p>
            <div className="flex items-center gap-1 justify-end">
              {trend >= 0 ? (
                <>
                  <TrendingUp className="w-3 h-3 text-[#FF3B5C]" />
                  <span className="text-[10px] text-[#FF3B5C]">+{trendPercent}% vs last hour</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-3 h-3 text-[#30D158]" />
                  <span className="text-[10px] text-[#30D158]">{trendPercent}% vs last hour</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#A0C631" />
                <stop offset="100%" stopColor="#00D4FF" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              interval={4}
            />
            <YAxis
              tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#141A21] border border-[rgba(0,212,255,0.3)] rounded-[6px] p-3 shadow-lg">
                      <p className="text-[10px] text-[#6B7280] font-mono">{label}</p>
                      <p className="text-sm font-bold text-[#F5F5F7] font-mono">
                        {payload[0].value} alerts
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="url(#colorStroke)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00D4FF]" />
            <span className="text-[10px] text-[#A1A1AA]">Alert Count</span>
          </div>
        </div>

        <button className="text-[10px] text-[#00D4FF] hover:text-[#A0C631] transition-colors">
          View Details →
        </button>
      </div>
    </motion.div>
  );
}
