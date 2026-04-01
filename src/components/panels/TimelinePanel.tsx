import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Clock,
  ChevronDown,
  AlertCircle,
  Target,
  Shield,
  Zap,
  Crosshair,
  Flag,
} from 'lucide-react';
import { timelineEvents } from '../../data/mockData';
import type { TimelineEvent } from '../../types';

interface TimelineEventCardProps {
  event: TimelineEvent;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const typeIcons: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  detection: Crosshair,
  alert: AlertCircle,
  ttp: Target,
  action: Zap,
  milestone: Flag,
};

const severityColors: Record<string, string> = {
  critical: '#FF3B5C',
  high: '#FF8C42',
  medium: '#FFCC00',
  low: '#00D4FF',
};

function TimelineEventCard({
  event,
  index,
  isExpanded,
  onToggle,
}: TimelineEventCardProps) {
  const Icon = typeIcons[event.type] || AlertCircle;
  const isFirst = index === 0;
  // Use index for animation delay

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative"
    >
      {/* Timeline connector */}
      {!isFirst && (
        <div className="absolute top-0 left-[19px] w-px h-full -translate-y-1/2 bg-gradient-to-b from-[rgba(160,198,49,0.3)] to-[rgba(160,198,49,0.1)]" />
      )}

      <div className="flex gap-3">
        {/* Timeline dot */}
        <div className="relative flex-shrink-0">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-10 h-10 rounded-full flex items-center justify-center border-2"
            style={{
              borderColor: event.severity
                ? severityColors[event.severity]
                : '#A0C631',
              backgroundColor: 'rgba(10, 13, 18, 0.9)',
            }}
          >
            <Icon
              className="w-4 h-4"
              style={{
                color: event.severity
                  ? severityColors[event.severity]
                  : '#A0C631',
              }}
            />
          </motion.div>
        </div>

        {/* Event content */}
        <div className="flex-1 pb-4">
          <motion.div
            onClick={onToggle}
            className={`
              p-3 rounded-[6px] cursor-pointer transition-all duration-200
              ${
                isExpanded
                  ? 'bg-[#141A21] border border-[rgba(160,198,49,0.3)]'
                  : 'bg-[#141A21]/50 border border-[rgba(255,255,255,0.05)] hover:border-[rgba(160,198,49,0.2)]'
              }
            `}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
                    style={{
                      color: event.severity
                        ? severityColors[event.severity]
                        : '#A0C631',
                      borderColor: event.severity
                        ? `${severityColors[event.severity]}40`
                        : '#A0C63140',
                      backgroundColor: event.severity
                        ? `${severityColors[event.severity]}10`
                        : '#A0C63110',
                    }}
                  >
                    {event.type.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-[#6B7280] font-mono">
                    {event.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <h4 className="text-sm font-medium text-[#F5F5F7] mt-1">
                  {event.title}
                </h4>

                <p className="text-xs text-[#A1A1AA] mt-0.5">
                  {event.description}
                </p>
              </div>

              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4 text-[#6B7280]" />
              </motion.div>
            </div>

            {/* Expanded details */}
            <AnimatePresence>
              {isExpanded && event.mitreTTP && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.05)]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-3 h-3 text-[#A0C631]" />
                    <span className="text-[10px] font-mono text-[#A0C631]">
                      MITRE ATT&CK
                    </span>
                  </div>

                  <div className="p-2 bg-[#0A0D12] rounded border border-[rgba(160,198,49,0.2)]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-[#A0C631]">
                        {event.mitreTTP.id}
                      </span>
                      <span className="text-xs text-[#F5F5F7]">
                        {event.mitreTTP.name}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#6B7280] mt-1">
                      {event.mitreTTP.description}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] text-[#4B5563]">Tactic:</span>
                      <span className="text-[10px] text-[#00D4FF]">
                        {event.mitreTTP.tactic}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function TimelinePanel({ className = '' }: { className?: string }) {
  const [expandedEvent, setExpandedEvent] = useState<string | null>('evt-001');

  const toggleEvent = (id: string) => {
    setExpandedEvent(expandedEvent === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex-1 min-w-[300px] h-full bg-[#0F1419] border-l border-[rgba(160,198,49,0.08)] flex flex-col ${className}`}
    >
      {/* Header */}
      <div className="p-4 border-b border-[rgba(160,198,49,0.08)] bg-[#141A21]">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#A0C631]" />
          <h3 className="text-sm font-semibold text-[#F5F5F7]">Campaign Timeline</h3>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-[#6B7280]">Campaign:</span>
          <span className="text-[10px] font-mono text-[#00D4FF]">
            Midnight Blizzard (APT29)
          </span>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="px-4 py-2 border-b border-[rgba(255,255,255,0.05)]">
        <div className="flex gap-2">
          {['All', 'Alerts', 'TTPs', 'Actions'].map((tab) => (
            <button
              key={tab}
              className={`
                px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded
                transition-all duration-200
                ${
                  tab === 'All'
                    ? 'bg-[rgba(160,198,49,0.15)] text-[#A0C631] border border-[rgba(160,198,49,0.3)]'
                    : 'text-[#6B7280] hover:text-[#A1A1AA] hover:bg-[rgba(255,255,255,0.03)]'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-0">
          {timelineEvents.map((event, index) => (
            <TimelineEventCard
              key={event.id}
              event={event}
              index={index}
              isExpanded={expandedEvent === event.id}
              onToggle={() => toggleEvent(event.id)}
            />
          ))}
        </div>
      </div>

      {/* Footer stats */}
      <div className="p-3 border-t border-[rgba(255,255,255,0.05)] bg-[#141A21]">
        <div className="flex items-center justify-between text-[10px] text-[#6B7280]">
          <span>10 events tracked</span>
          <span className="font-mono">TTPs: 7/14</span>
        </div>
      </div>
    </motion.div>
  );
}
