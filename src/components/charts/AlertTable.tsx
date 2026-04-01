import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type SortingState,
  type ColumnDef,
} from '@tanstack/react-table';
import { ArrowUpDown, Filter, Download, Eye } from 'lucide-react';
import { securityAlerts } from '../../data/mockData';
import type { SecurityAlert } from '../../types';

// Badge components
const SeverityBadge = ({ severity }: { severity: SecurityAlert['severity'] }) => {
  const colors = {
    critical: 'bg-[rgba(248,81,73,0.08)] text-[var(--color-status-critical)] border-[rgba(248,81,73,0.2)]',
    high: 'bg-[rgba(210,153,34,0.08)] text-[var(--color-status-warning)] border-[rgba(210,153,34,0.2)]',
    medium: 'bg-[rgba(139,233,253,0.08)] text-[var(--color-brand-secondary)] border-[rgba(139,233,253,0.2)]',
    low: 'bg-[rgba(139,233,253,0.05)] text-[var(--color-text-muted)] border-[rgba(255,255,255,0.1)]',
  };

  return (
    <span className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded border ${colors[severity]}`}>
      {severity}
    </span>
  );
};

const StatusBadge = ({ status }: { status: SecurityAlert['status'] }) => {
  const colors = {
    open: 'bg-[rgba(255,59,92,0.15)] text-[#FF3B5C] border-[rgba(255,59,92,0.3)]',
    acknowledged: 'bg-[rgba(160,198,49,0.15)] text-[#A0C631] border-[rgba(160,198,49,0.3)]',
    dismissed: 'bg-[rgba(107,114,128,0.15)] text-[#6B7280] border-[rgba(107,114,128,0.3)]',
    escalated: 'bg-[rgba(255,140,66,0.15)] text-[#FF8C42] border-[rgba(255,140,66,0.3)]',
  };

  return (
    <span className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded border ${colors[status]}`}>
      {status}
    </span>
  );
};

// MITRE Badge
const MitreBadge = ({ ttp }: { ttp: string }) => (
  <span className="px-1.5 py-0.5 text-[10px] font-mono bg-[rgba(160,198,49,0.1)] text-[#A0C631] border border-[rgba(160,198,49,0.3)] rounded">
    {ttp}
  </span>
);

export function AlertTable() {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'timestamp', desc: true },
  ]);
  const [globalFilter, setGlobalFilter] = useState('');

  const columns: ColumnDef<SecurityAlert>[] = [
    {
      accessorKey: 'id',
      header: 'Alert ID',
      cell: ({ getValue }) => (
        <span className="font-mono text-xs text-[#A0C631]">{getValue() as string}</span>
      ),
    },
    {
      accessorKey: 'timestamp',
      header: ({ column }) => (
        <button
          className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#6B7280] hover:text-[#A0C631] transition-colors"
          onClick={() => column.toggleSorting()}
        >
          Time
          <ArrowUpDown className="w-3 h-3" />
        </button>
      ),
      cell: ({ getValue }) => (
        <span className="text-xs text-[#A1A1AA] font-mono">
          {(getValue() as Date).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      ),
    },
    {
      accessorKey: 'severity',
      header: ({ column }) => (
        <button
          className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#6B7280] hover:text-[#A0C631] transition-colors"
          onClick={() => column.toggleSorting()}
        >
          Severity
          <ArrowUpDown className="w-3 h-3" />
        </button>
      ),
      cell: ({ getValue }) => <SeverityBadge severity={getValue() as SecurityAlert['severity']} />,
    },
    {
      accessorKey: 'title',
      header: 'Alert',
      cell: ({ getValue, row }) => (
        <div className="max-w-[200px]">
          <p className="text-xs text-[#F5F5F7] truncate">{getValue() as string}</p>
          <p className="text-[10px] text-[#6B7280] truncate">{row.original.description}</p>
        </div>
      ),
    },
    {
      accessorKey: 'source',
      header: 'Source',
      cell: ({ getValue }) => (
        <span className="text-xs text-[#A1A1AA] font-mono">{getValue() as string}</span>
      ),
    },
    {
      accessorKey: 'mitreTTPs',
      header: 'MITRE TTPs',
      cell: ({ getValue }) => (
        <div className="flex flex-wrap gap-1">
          {(getValue() as string[]).slice(0, 2).map((ttp) => (
            <MitreBadge key={ttp} ttp={ttp} />
          ))}
          {(getValue() as string[]).length > 2 && (
            <span className="text-[10px] text-[#6B7280]">+{(getValue() as string[]).length - 2}</span>
          )}
        </div>
      ),
    },
    {
      accessorKey: 'aiConfidence',
      header: 'AI Conf',
      cell: ({ getValue }) => {
        const confidence = getValue() as number;
        return (
          <div className="flex items-center gap-2">
            <div className="w-16 h-1 bg-[var(--color-bg-primary)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${confidence * 100}%`,
                  backgroundColor:
                    confidence > 0.9
                      ? 'var(--color-status-critical)'
                      : confidence > 0.7
                      ? 'var(--color-status-warning)'
                      : 'var(--color-brand-primary)',
                }}
              />
            </div>
            <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
              {(confidence * 100).toFixed(0)}%
            </span>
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
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-[#6B7280] hover:text-[#00D4FF] hover:bg-[rgba(0,212,255,0.1)] rounded transition-colors">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: securityAlerts,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-panel rounded-[8px] overflow-hidden flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[rgba(255,255,255,0.05)]">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-[#F5F5F7]">Security Alerts</h3>
          <span className="px-2 py-0.5 text-[10px] font-mono bg-[rgba(160,198,49,0.15)] text-[#A0C631] rounded">
            {table.getFilteredRowModel().rows.length} total
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Filter className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Filter alerts..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="h-8 pl-9 pr-3 bg-[#0A0D12] border border-[rgba(255,255,255,0.08)] rounded-[6px] text-xs text-[#F5F5F7] placeholder-[#4B5563] focus:outline-none focus:border-[rgba(160,198,49,0.4)] transition-colors"
            />
          </div>

          <button className="p-2 text-[#6B7280] hover:text-[#A0C631] hover:bg-[rgba(160,198,49,0.1)] rounded-[6px] transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto min-h-0 relative">
        <table className="w-full data-table">
          <thead className="sticky top-0 bg-[#141A21] z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} style={{ width: header.getSize() }}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="group cursor-pointer transition-colors"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-3 border-t border-[rgba(255,255,255,0.05)] bg-[#141A21]">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#6B7280]">
            Page {table.getState().pagination.pageIndex + 1} of{' '}
            {table.getPageCount() || 1}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[rgba(255,255,255,0.05)] rounded-[4px] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[rgba(255,255,255,0.05)] rounded-[4px] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
}
