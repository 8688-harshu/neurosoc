import { Search, Clock, ChevronDown, Bell, Wifi } from 'lucide-react';

export function TopNav() {
  return (
    <header className="h-14 shrink-0 bg-black/60 backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)] relative z-20 flex items-center px-5">

      {/* LEFT: Live badge + breadcrumbs */}
      <div className="flex items-center gap-2 shrink-0 w-[280px]">
        <span className="flex items-center gap-1.5 text-[#10b981] font-bold text-[10px] tracking-widest bg-[rgba(16,185,129,0.12)] px-2 py-1 rounded border border-[#10b981]/25 font-mono shrink-0">
          <Wifi className="w-3 h-3 animate-pulse" />LIVE
        </span>
        <span className="text-[rgba(255,255,255,0.2)] font-mono text-[11px]">/</span>
        <span className="text-[rgba(255,255,255,0.4)] font-mono text-[11px] font-semibold tracking-wider uppercase truncate">Dashboard</span>
        <span className="text-[rgba(255,255,255,0.2)] font-mono text-[11px]">/</span>
        <span className="text-[rgba(255,255,255,0.7)] font-mono text-[11px] font-semibold tracking-wider uppercase truncate">Investigation</span>
      </div>

      {/* CENTER: Search — absolute center of the header */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[400px] max-w-[40%]">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[rgba(255,255,255,0.3)] group-focus-within:text-[#10b981] transition-colors pointer-events-none" />
          <input
            type="text"
            placeholder="Search alerts, IOCs, TTPs..."
            className="w-full h-8 pl-9 pr-10 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.09)] rounded-lg text-[12px] font-mono text-[rgba(255,255,255,0.75)] placeholder-[rgba(255,255,255,0.2)] focus:outline-none focus:border-[#10b981]/50 focus:bg-[rgba(16,185,129,0.05)] transition-all"
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.1)] px-1.5 py-0.5 rounded text-[rgba(255,255,255,0.3)] font-mono select-none leading-none">
            ⌘K
          </div>
        </div>
      </div>

      {/* RIGHT: Actions */}
      <div className="ml-auto flex items-center gap-2 shrink-0">
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-lg text-[11px] text-[rgba(255,255,255,0.5)] hover:text-white hover:border-[#10b981]/30 transition-all font-mono tracking-wider">
          <Clock className="w-3.5 h-3.5 text-[#10b981]" />
          <span>24h</span>
          <ChevronDown className="w-3 h-3 opacity-50" />
        </button>
        <button className="relative p-2 text-[rgba(255,255,255,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#ef4444] rounded-full shadow-[0_0_6px_rgba(239,68,68,0.8)] animate-pulse" />
        </button>
      </div>

    </header>
  );
}
