import { motion, AnimatePresence } from 'framer-motion';
import { Brain, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { shapExplanations } from '../../data/mockData';
import type { SHAPFeature } from '../../types';

interface SHAPBarProps {
  feature: SHAPFeature;
  maxValue: number;
}

function SHAPBar({ feature, maxValue }: SHAPBarProps) {
  const isPositive = feature.contribution > 0;
  const percentage = Math.abs((feature.contribution / maxValue) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#A1A1AA] font-medium">{feature.name}</span>
        <span
          className={`font-mono font-semibold ${
            isPositive ? 'text-[#FF3B5C]' : 'text-[#30D158]'
          }`}
        >
          {isPositive ? '+' : ''}
          {feature.contribution.toFixed(2)}
        </span>
      </div>
      <div className="relative h-2 bg-[#0A0D12] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`h-full rounded-full ${
            isPositive
              ? 'bg-gradient-to-r from-[#FF3B5C] to-[#FF6B5A]'
              : 'bg-gradient-to-r from-[#30D158] to-[#64E888]'
          }`}
        />
      </div>
      <p className="text-[10px] text-[#6B7280]">{feature.description}</p>
    </motion.div>
  );
}

interface SHAPPanelProps {
  selectedAlertId?: string;
  className?: string;
}

export function SHAPPanel({ selectedAlertId = 'ALT-2024-0001', className = '' }: SHAPPanelProps) {
  const explanation = shapExplanations.find((e) => e.alertId === selectedAlertId) || shapExplanations[0];
  const maxContribution = Math.max(
    ...explanation.features.map((f) => Math.abs(f.contribution))
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`flex-1 min-w-[280px] h-full bg-[#0F1419] border-l border-[rgba(0,212,255,0.15)] flex flex-col ${className}`}
    >
      {/* Header */}
      <div className="p-4 border-b border-[rgba(0,212,255,0.15)] bg-[#141A21]">
        <div className="flex items-center gap-2 mb-2">
          <div className="relative">
            <Brain className="w-5 h-5 text-[#00D4FF]" />
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-[#00D4FF] blur-sm rounded-full"
            />
          </div>
          <h3 className="text-sm font-semibold text-[#F5F5F7]">AI Explainability</h3>
        </div>
        <p className="text-[10px] text-[#6B7280]">
          SHAP-based feature importance analysis
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Score Display */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-[#141A21] rounded-[6px] border border-[rgba(0,212,255,0.15)]"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#6B7280]">Base Value</span>
            <span className="font-mono text-sm text-[#A1A1AA]">
              {explanation.baseValue.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1">
              <div className="h-2 bg-[#0A0D12] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${explanation.finalScore * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#A0C631] via-[#00D4FF] to-[#FF3B5C] rounded-full"
                />
              </div>
            </div>
            <span
              className={`font-mono text-lg font-bold ${
                explanation.finalScore > 0.9
                  ? 'text-[#FF3B5C]'
                  : explanation.finalScore > 0.7
                  ? 'text-[#FF8C42]'
                  : 'text-[#A0C631]'
              }`}
            >
              {(explanation.finalScore * 100).toFixed(0)}%
            </span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-[#6B7280]">Final Score</span>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#00D4FF]" />
              <span className="text-[10px] text-[#00D4FF]">+{((explanation.finalScore - explanation.baseValue) * 100).toFixed(0)}%</span>
            </div>
          </div>
        </motion.div>

        {/* Top Contributors */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-[#A0C631]" />
            <span className="text-xs font-semibold text-[#F5F5F7]">Top Risk Contributors</span>
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {explanation.features
                .sort((a, b) => b.contribution - a.contribution)
                .map((feature) => (
                  <SHAPBar
                    key={feature.name}
                    feature={feature}
                    maxValue={maxContribution}
                  />
                ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Model Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="p-3 bg-[#141A21] rounded-[6px] border border-[rgba(255,255,255,0.08)]"
        >
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-[#6B7280] flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[10px] text-[#6B7280] leading-relaxed">
                This alert was classified by a Gradient Boosting model trained on
                2.4M historical security events. SHAP values show how each feature
                contributed to the final risk score.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div>
                  <span className="text-[10px] text-[#4B5563]">Model</span>
                  <p className="text-[10px] text-[#A1A1AA] font-mono">XGB-v2.4</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#4B5563]">Version</span>
                  <p className="text-[10px] text-[#A1A1AA] font-mono">2.4.1</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#4B5563]">Updated</span>
                  <p className="text-[10px] text-[#A1A1AA] font-mono">2h ago</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
