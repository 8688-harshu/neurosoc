import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  Clock,
  User,
  ChevronDown,
} from 'lucide-react';

export function TopNav() {
  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="h-16 shrink-0 w-full bg-[#0F1419]/95 backdrop-blur-md border-b border-[rgba(160,198,49,0.08)] flex items-center justify-between px-6 sticky top-0 z-50"
    >
      {/* Left Section - Title & Breadcrumb */}
      <div className="flex items-center gap-6">
        <div>
          <h2 className="text-lg font-semibold text-[#F5F5F7]">L2 Analyst Dashboard</h2>
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span>Campaigns</span>
            <span className="text-[#4B5563]">/</span>
            <span>Midnight Blizzard</span>
            <span className="text-[#4B5563]">/</span>
            <span className="text-[#A0C631]">Investigation</span>
          </div>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="flex-1 max-w-xl mx-6 hidden md:flex">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] group-focus-within:text-[#A0C631] transition-colors" />
          <input
            type="text"
            placeholder="Search alerts, IOCs, or TTPs..."
            className="w-full h-10 pl-10 pr-4 bg-[#0A0D12] border border-[rgba(255,255,255,0.08)] rounded-[6px] text-sm text-[#F5F5F7] placeholder-[#4B5563] focus:outline-none focus:border-[rgba(160,198,49,0.4)] focus:shadow-[0_0_15px_rgba(160,198,49,0.2)] transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-[#4B5563] bg-[#141A21] rounded border border-[rgba(255,255,255,0.08)]">⌘K</kbd>
          </div>
        </div>
      </div>

      {/* Right Section - Actions & User */}
      <div className="flex items-center gap-3">
        {/* Time Range Selector */}
        <button className="flex items-center gap-2 px-3 py-2 bg-[#141A21] border border-[rgba(255,255,255,0.08)] rounded-[6px] text-sm text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[rgba(160,198,49,0.3)] transition-all">
          <Clock className="w-4 h-4" />
          <span className="font-mono text-xs">Last 24h</span>
          <ChevronDown className="w-3 h-3" />
        </button>

        {/* Filter Button */}
        <button className="p-2 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[rgba(160,198,49,0.05)] rounded-[6px] border border-transparent hover:border-[rgba(160,198,49,0.15)] transition-all">
          <Filter className="w-4 h-4" />
        </button>

        {/* Export Button */}
        <button className="p-2 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[rgba(160,198,49,0.05)] rounded-[6px] border border-transparent hover:border-[rgba(160,198,49,0.15)] transition-all">
          <Download className="w-4 h-4" />
        </button>

        {/* Refresh */}
        <button className="p-2 text-[#A1A1AA] hover:text-[#00D4FF] hover:bg-[rgba(0,212,255,0.05)] rounded-[6px] border border-transparent hover:border-[rgba(0,212,255,0.15)] transition-all">
          <RefreshCw className="w-4 h-4" />
        </button>

        <div className="w-px h-6 bg-[rgba(255,255,255,0.08)]" />

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right">
            <p className="text-sm font-medium text-[#F5F5F7]">Analyst Sarah J.</p>
            <p className="text-xs text-[#6B7280]">L2 Security Analyst</p>
          </div>
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#A0C631] to-[#00D4FF] p-[2px]">
              <div className="w-full h-full rounded-full bg-[#0A0D12] flex items-center justify-center">
                <User className="w-5 h-5 text-[#A1A1AA]" />
              </div>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#30D158] rounded-full border-2 border-[#0F1419]" />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
