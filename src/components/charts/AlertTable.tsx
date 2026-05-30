import { useState } from 'react';
import {
  useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel,
  flexRender, type SortingState, type ColumnDef,
} from '@tanstack/react-table';
import { ArrowUpDown, Filter, Eye } from 'lucide-react';
import { securityAlerts } from '../../data/mockData';
import type { SecurityAlert } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

const SeverityBadge = ({ severity }: { severity: SecurityAlert['severity'] }) => {
  const map: Record<string, string> = {
    critical: 'text-critical-gradient',
    high: 'text-[#f59e0b]',
    medium: 'text-[#0ea5e9]',
    low: 'text-[var(--color-text-muted)]',
  };
  return (
    <span className={`text-[11px] font-black uppercase tracking-wider ${map[severity]}`}>{severity}</span>
  );
};

const StatusBadge = ({ status }: { status: SecurityAlert['status'] }) => {
  const map: Record<string, string> = {
    open: 'bg-[#ef4444] text-[#0a0a0a] shadow-[0_0_12px_rgba(239,68,68,0.5)] animate-pulse',
    acknowledged: 'bg-[rgba(14,165,233,0.1)] text-[#0ea5e9] border border-[#0ea5e9]/30',
    dismissed: 'bg-[rgba(255,255,255,0.05)] text-[var(--color-text-muted)]',
    escalated: 'bg-[#f59e0b] text-[#0a0a0a] shadow-[0_0_12px_rgba(245,158,11,0.5)] animate-pulse',
  };
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm ${map[status]}`}>{status}</span>
  );
};

export function AlertTable() {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'timestamp', desc: true }]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [loading] = useState(false); // Simulated loading state for skeleton

  const columns: ColumnDef<SecurityAlert>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
      cell: ({ getValue }) => <span className="font-mono text-[12px] font-semibold text-[var(--color-text-secondary)] tracking-wider">{getValue() as string}</span>,
    },
    {
      accessorKey: 'timestamp',
      header: ({ column }) => (
        <button className="flex items-center gap-2 hover:text-[#f8fafc] transition-colors uppercase tracking-widest font-bold" onClick={() => column.toggleSorting()}>
          Time <ArrowUpDown className="w-3.5 h-3.5" />
        </button>
      ),
      cell: ({ getValue }) => <span className="text-[12px] font-mono font-medium text-[var(--color-text-secondary)]">{(getValue() as Date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>,
    },
    {
      accessorKey: 'severity',
      header: ({ column }) => (
        <button className="flex items-center gap-2 hover:text-[#f8fafc] transition-colors uppercase tracking-widest font-bold" onClick={() => column.toggleSorting()}>
          Severity <ArrowUpDown className="w-3.5 h-3.5" />
        </button>
      ),
      cell: ({ getValue }) => <SeverityBadge severity={getValue() as SecurityAlert['severity']} />,
    },
    {
      accessorKey: 'title',
      header: 'Alert Detail',
      cell: ({ getValue, row }) => (
        <div className="max-w-[280px]">
          <p className="text-[14px] font-semibold text-[#f8fafc] tracking-tight truncate mb-1">{getValue() as string}</p>
          <p className="text-[12px] text-[var(--color-text-secondary)] truncate font-mono">{row.original.description}</p>
        </div>
      ),
    },
    {
      accessorKey: 'source',
      header: 'Source Origin',
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#f8fafc] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 rounded border border-[rgba(255,255,255,0.05)]">{getValue() as string}</span>,
    },
    {
      accessorKey: 'mitreTTPs',
      header: 'MITRE TTPs',
      cell: ({ getValue }) => (
        <div className="flex flex-wrap gap-2">
          {(getValue() as string[]).slice(0, 2).map((ttp) => (
            <span key={ttp} className="text-[10px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)] text-[var(--color-text-primary)]">{ttp}</span>
          ))}
          {(getValue() as string[]).length > 2 && <span className="text-[10px] font-mono text-[var(--color-text-muted)] font-bold">+{(getValue() as string[]).length - 2}</span>}
        </div>
      ),
    },
    {
      accessorKey: 'aiConfidence',
      header: 'AI Conf',
      cell: ({ getValue }) => {
        const v = getValue() as number;
        return (
          <div className="flex items-center gap-3">
            <div className="w-14 h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <div className="h-full rounded-full bg-[#10b981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" style={{ width: `${v * 100}%` }} />
            </div>
            <span className="text-[12px] font-mono font-bold text-[#10b981]">{(v * 100).toFixed(0)}%</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ getValue }) => <StatusBadge status={getValue() as SecurityAlert['status']} />,
    },
    {
      id: 'actions',
      header: '',
      cell: () => (
        <button className="p-2 text-[var(--color-text-muted)] hover:text-[#10b981] hover:bg-[rgba(16,185,129,0.1)] rounded-md transition-all">
          <Eye className="w-4 h-4" />
        </button>
      ),
    },
  ];

  const table = useReactTable({
    data: securityAlerts,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="flex flex-col h-full overflow-hidden bg-transparent">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border-primary)] shrink-0">
        <div className="flex items-center gap-4">
          <h3 className="text-[14px] font-bold uppercase tracking-widest text-[var(--color-text-primary)]">Security Analysis Log</h3>
          <span className="text-[11px] font-mono font-bold text-[var(--color-text-muted)] px-2.5 py-1 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)]">{table.getFilteredRowModel().rows.length} records</span>
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)] border-r border-[rgba(255,255,255,0.1)] pr-1.5" />
          <input
            type="text"
            placeholder="Filter analysis..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="h-9 pl-10 pr-4 bg-[rgba(255,255,255,0.02)] border border-[var(--color-border-primary)] rounded-md text-[12px] flex-1 min-w-[240px] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[#10b981]/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all font-mono"
          />
        </div>
      </div>

      {/* Table Content */}
      <div className="flex-1 overflow-auto min-h-0 bg-transparent relative">
        <table className="w-full data-table">
          <thead className="sticky top-0 z-10 backdrop-blur-xl bg-black/60 border-b border-[var(--color-border-primary)]">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th key={h.id}>{h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}</th>
                ))}
              </tr>
            ))}
          </thead>
          <AnimatePresence>
            {!loading && (
              <tbody>
                {table.getRowModel().rows.map((row, index) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className="cursor-pointer group hover:bg-[rgba(255,255,255,0.02)] transition-colors duration-200"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            )}
          </AnimatePresence>
        </table>

        {/* Loading / Empty State Shimmer */}
        {loading && (
          <div className="absolute inset-0 p-6 flex flex-col gap-3 pointer-events-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-16 w-full skeleton-shimmer border border-[rgba(255,255,255,0.05)] rounded-md"></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
