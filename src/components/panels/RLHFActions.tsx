import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import {
  CheckCircle,
  XCircle,
  RefreshCw,
  Brain,
  GitBranch,
  TrendingUp,
} from 'lucide-react';

type ActionType = 'acknowledge' | 'dismiss' | null;
type RetrainingStatus = 'idle' | 'running' | 'completed' | 'error';

interface RLHFActionsProps {
  alertId?: string;
}

export function RLHFActions({ alertId = 'ALT-2024-0001' }: RLHFActionsProps) {
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [retrainingStatus, setRetrainingStatus] = useState<RetrainingStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const handleAction = async (action: ActionType) => {
    setSelectedAction(action);
    setShowFeedback(true);

    // Start retraining animation
    setTimeout(() => {
      setRetrainingStatus('running');

      // GSAP animation for progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { width: '0%' },
          {
            width: '100%',
            duration: 2,
            ease: 'power2.inOut',
            onUpdate: function () {
              const prog = Math.round(this.progress() * 100);
              setProgress(prog);
            },
            onComplete: () => {
              setRetrainingStatus('completed');
              setTimeout(() => {
                setShowFeedback(false);
                setRetrainingStatus('idle');
                setProgress(0);
                setSelectedAction(null);
              }, 2000);
            },
          }
        );
      }
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-panel rounded-[8px] p-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-[#A0C631]" />
          <div>
            <h3 className="text-sm font-semibold text-[#F5F5F7]">Analyst Actions</h3>
            <p className="text-[10px] text-[#6B7280]">Provide feedback to improve AI models</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#30D158] animate-pulse" />
          <span className="text-[10px] text-[#6B7280]">RLHF Active</span>
        </div>
      </div>

      {/* Action Buttons */}
      {!showFeedback && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleAction('acknowledge')}
            className="flex-1 p-3 bg-[rgba(160,198,49,0.1)] border border-[rgba(160,198,49,0.3)] rounded-[6px] hover:bg-[rgba(160,198,49,0.2)] hover:border-[rgba(160,198,49,0.5)] transition-all group"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <CheckCircle className="w-5 h-5 text-[#A0C631] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-[#A0C631]">Acknowledge</span>
            </div>
            <p className="text-[10px] text-center text-[#6B7280]">Confirm alert is valid and actionable</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleAction('dismiss')}
            className="flex-1 p-3 bg-[rgba(107,114,128,0.1)] border border-[rgba(107,114,128,0.3)] rounded-[6px] hover:bg-[rgba(107,114,128,0.2)] hover:border-[rgba(107,114,128,0.5)] transition-all group"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <XCircle className="w-5 h-5 text-[#6B7280] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-[#A1A1AA]">Dismiss</span>
            </div>
            <p className="text-[10px] text-center text-[#6B7280]">Mark as false positive</p>
          </motion.button>
        </motion.div>
      )}

      {/* Retraining Feedback */}
      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="space-y-3"
        >
          {/* Action Confirmation */}
          <div className="flex items-center gap-3 p-3 bg-[#141A21] rounded-[6px] border border-[rgba(160,198,49,0.2)]">
            {selectedAction === 'acknowledge' ? (
              <>
                <CheckCircle className="w-5 h-5 text-[#A0C631]" />
                <div className="flex-1">
                  <p className="text-sm text-[#F5F5F7]">Alert {alertId} acknowledged</p>
                  <p className="text-[10px] text-[#6B7280]">
                    Positive feedback will reinforce similar detections
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-[#6B7280]" />
                <div className="flex-1">
                  <p className="text-sm text-[#F5F5F7]">Alert {alertId} dismissed</p>
                  <p className="text-[10px] text-[#6B7280]">
                    Negative feedback will reduce false positives
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Retraining Status */}
          <div className="p-4 bg-[#141A21] rounded-[6px] border border-[rgba(0,212,255,0.2)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <RefreshCw
                    className={`w-4 h-4 text-[#00D4FF] ${
                      retrainingStatus === 'running' ? 'animate-spin' : ''
                    }`}
                  />
                </div>
                <span className="text-xs font-medium text-[#00D4FF]">
                  {retrainingStatus === 'idle' && 'Preparing Model Update...'}
                  {retrainingStatus === 'running' && 'Model Retraining...'}
                  {retrainingStatus === 'completed' && 'Update Complete!'}
                </span>
              </div>
              <span className="text-xs font-mono text-[#00D4FF]">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-[#0A0D12] rounded-full overflow-hidden">
              <div
                ref={progressRef}
                className="h-full rounded-full bg-gradient-to-r from-[#A0C631] to-[#00D4FF]"
                style={{ width: '0%' }}
              />
            </div>

            {/* Metrics during retraining */}
            <AnimatePresence>
              {retrainingStatus === 'completed' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.05)]"
                >
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp className="w-3 h-3 text-[#30D158]" />
                        <span className="text-xs font-mono text-[#30D158]">+2.4%</span>
                      </div>
                      <p className="text-[10px] text-[#6B7280]">Precision</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp className="w-3 h-3 text-[#30D158]" />
                        <span className="text-xs font-mono text-[#30D158]">+1.8%</span>
                      </div>
                      <p className="text-[10px] text-[#6B7280]">Recall</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <GitBranch className="w-3 h-3 text-[#00D4FF]" />
                        <span className="text-xs font-mono text-[#00D4FF]">2.4.2</span>
                      </div>
                      <p className="text-[10px] text-[#6B7280]">Version</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
