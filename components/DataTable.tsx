import React from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  Search,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from 'framer-motion';
import { X } from "lucide-react";
import { useTimezone } from '@/components/TimezoneProvider';
import { resolveSeriesEpisode } from '@/lib/seriesMap';
export type RowData = {
  router_id:    string;
  hhid:         string | null;
  timestamp:    string | number;
  type_id:      number;
  event:        string | null;
  hostname:     string | null;
  platform:     string | null;
  category:     string | null;
  duration_sec: number | null;
  member:       string | null;
  device_type:  string | null;
};

interface PlatformMediaInfo {
  title?: string;
  channel?: string;
  platform?: string;
  current_state?: string;
  original_title?: string;
  service_category?: string;
}

function parsePlatform(platformStr: string | null): { 
  displayPlatform: string; 
  mediaInfo: PlatformMediaInfo | null; 
} {
  if (!platformStr) {
    return { displayPlatform: "—", mediaInfo: null };
  }
  
  const trimmed = platformStr.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed) as PlatformMediaInfo;
      return {
        displayPlatform: parsed.channel || parsed.platform || "—",
        mediaInfo: parsed,
      };
    } catch (e) {
      // Fallback below
    }
  }
  
  return { displayPlatform: platformStr, mediaInfo: null };
}

const columns: ColumnDef<RowData>[] = [
  {
    id: "srNo",
    header: "Sr No",
    cell: ({ row, table }) => {
      const { currentPage, pageSize } = (table.options.meta ?? {}) as { currentPage: number; pageSize: number };
      return (currentPage - 1) * pageSize + row.index + 1;
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: "event",
    header: "Status",
    accessorKey: "event",
    cell: ({ getValue }) => {
      const val = (getValue() as string) ?? "—";
      return (
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-2.5 h-2.5 rounded-full",
            val === 'connected' || val === 'active' ? "bg-emerald-500" : "bg-rose-500"
          )} />
          <span className="capitalize">{val}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "router_id",
    header: ({ column }) => (
      <button
        className="flex items-center gap-2 hover:text-brand-accent transition-colors"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Router ID <ArrowUpDown size={14} />
      </button>
    ),
    cell: ({ getValue }) => (
      <span className="font-mono text-brand-muted">{getValue() as string}</span>
    ),
  },
  {
    id: "hhid",
    header: "HHID",
    accessorKey: "hhid",
    cell: ({ getValue }) => (
      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
        {(getValue() as string) ?? "—"}
      </span>
    ),
  },
  {
    accessorKey: "timestamp",
    header: ({ column }) => (
      <button
        className="flex items-center gap-2 hover:text-brand-accent transition-colors"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Timestamp <ArrowUpDown size={14} />
      </button>
    ),
    cell: ({ getValue }) => {
      const ts = getValue() as string | number;
      const { formatTimestamp } = useTimezone();        // ← Add this
  
      return (
        <div className="text-brand-muted font-mono text-sm">
          {formatTimestamp(ts)}
        </div>
      );
    },
  },
  {
    id: "member",
    header: "Member",
    accessorKey: "member",
    cell: ({ getValue }) => (
      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
        {(getValue() as string) ?? "Unknown Device"}
      </span>
    ),
  },
  {
    id: "platform",
    header: "Platform",
    accessorFn: (row) => parsePlatform(row.platform).displayPlatform,
    cell: ({ getValue }) => (
      <span className="px-2 py-0.5 rounded-full bg-brand-accent/10 text-brand-accent text-[10px] font-bold uppercase tracking-wider">
        {(getValue() as string) ?? "—"}
      </span>
    ),
  },
  {
    id: "title",
    header: "Title",
    accessorFn: (row) => parsePlatform(row.platform).mediaInfo?.title ?? "—",
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="font-medium text-brand-text max-w-[180px] truncate block" title={val}>
          {val}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "brand",
    header: "Brand",
    accessorFn: (row) => {
      const title = parsePlatform(row.platform).mediaInfo?.title;
      const resolved = resolveSeriesEpisode(title);
      if (resolved && resolved.found) {
        return "Disney";
      }
      return "—";
    },
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="px-2 py-0.5 rounded bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
          {val}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "seriesSeason",
    header: "Series Season",
    accessorFn: (row) => {
      const title = parsePlatform(row.platform).mediaInfo?.title;
      const resolved = resolveSeriesEpisode(title);
      if (resolved) {
        return resolved.seriesName 
          ? `${resolved.seriesName} S${resolved.seasonNum}` 
          : `S${resolved.seasonNum}`;
      }
      return "—";
    },
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="font-semibold text-indigo-400 capitalize whitespace-nowrap">
          {val}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "episodeAndTitle",
    header: "Episode & Title",
    accessorFn: (row) => {
      const title = parsePlatform(row.platform).mediaInfo?.title;
      const resolved = resolveSeriesEpisode(title);
      if (resolved) {
        return `E${resolved.episodeNum} ${resolved.episodeTitle}`;
      }
      return "—";
    },
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="font-medium text-brand-text max-w-[200px] truncate block" title={val}>
          {val}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "mediaState",
    header: "Media State",
    accessorFn: (row) => parsePlatform(row.platform).mediaInfo?.current_state ?? "—",
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-semibold capitalize">
          {val.toLowerCase()}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "serviceCategory",
    header: "Service Cat",
    accessorFn: (row) => parsePlatform(row.platform).mediaInfo?.service_category ?? "—",
    cell: ({ getValue }) => {
      const val = getValue() as string;
      return val !== "—" ? (
        <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
          {val}
        </span>
      ) : (
        <span className="text-brand-muted">—</span>
      );
    },
  },
  {
    id: "category",
    header: "Category",
    accessorKey: "category",
  },
  {
    id: "deviceType",
    header: "Device Type",
    accessorKey: "device_type",
    cell: ({ getValue }) => (
      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-semibold capitalize">
        {(getValue() as string) ?? "—"}
      </span>
    ),
  },
  {
    id: "hostname",
    header: "Hostname",
    accessorKey: "hostname",
  },
  {
    id: "connected_duration",
    header: "Duration",
    accessorKey: "duration_sec",
    cell: ({ getValue }) => {
      const sec = getValue() as number | null;
      return sec != null ? `${Number(sec).toLocaleString()} s` : "—";
    },
  },
];

interface DataTableProps {
  data:               RowData[];
  loading:            boolean;
  currentPage:        number;
  totalPages:         number;
  totalRecords:       number;
  pageSize:           number;
  onPageChange:       (page: number) => void;
  routerIdSearch:     string;                        // ← new
  onRouterIdSearch:   (value: string) => void;       // ← new
}

export const DataTable = ({
  data,
  loading,
  currentPage,
  totalPages,
  totalRecords,
  pageSize,
  onPageChange,
  routerIdSearch,       // ← new
  onRouterIdSearch,     // ← new
}: DataTableProps) => {
  const [sorting, setSorting]                   = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters]       = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [isFilterOpen, setIsFilterOpen]         = React.useState(false);
  const [isColumnsOpen, setIsColumnsOpen]       = React.useState(false);

  const table = useReactTable<RowData>({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    // No getPaginationRowModel — pagination is fully server-side
    meta: { currentPage, pageSize },
    state: { sorting, columnFilters, columnVisibility },
  });

  const rangeStart = (currentPage - 1) * pageSize + 1;
  const rangeEnd   = Math.min(currentPage * pageSize, totalRecords);

  return (
    <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden shadow-sm">
      {/* ── Header ── */}
      <div className="p-6 border-b border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h3 className="font-semibold text-lg">Recent Events</h3>
        <div className="flex items-center gap-3 w-full sm:w-auto">

        <div className="relative flex-1 sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={14} />
          <input
            type="text"
            placeholder="Filter Router ID..."
            value={routerIdSearch}
            onChange={e => onRouterIdSearch(e.target.value)}
            className="w-full bg-brand-bg border border-brand-border rounded-xl pl-9 pr-9 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all"
          />
          {routerIdSearch && (
            <button
              onClick={() => onRouterIdSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text transition-colors"
            >
              <X size={12} />
            </button>
          )}
        </div>

          <div className="relative">
            <button
              onClick={() => { setIsColumnsOpen(!isColumnsOpen); setIsFilterOpen(false); }}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 border rounded-xl text-xs font-medium transition-colors",
                isColumnsOpen
                  ? "bg-brand-accent/10 border-brand-accent text-brand-accent"
                  : "bg-brand-bg border-brand-border text-brand-muted hover:bg-brand-accent/10 hover:text-brand-accent"
              )}
            >
              <ArrowUpDown size={14} className="rotate-90" />
              Columns
            </button>
            <AnimatePresence>
              {isColumnsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-brand-card border border-brand-border rounded-2xl shadow-2xl z-50 p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-sm">Toggle Columns</h4>
                    <button onClick={() => setIsColumnsOpen(false)} className="text-brand-muted hover:text-brand-text"><X size={14} /></button>
                  </div>
                  <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
                    {table.getAllColumns().filter(col => col.getCanHide()).map(col => (
                      <label key={col.id} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-brand-bg cursor-pointer transition-colors">
                        <input
                          type="checkbox"
                          checked={col.getIsVisible()}
                          onChange={e => col.toggleVisibility(!!e.target.checked)}
                          className="w-4 h-4 rounded border-brand-border text-brand-accent focus:ring-brand-accent bg-transparent"
                        />
                        <span className="text-xs capitalize text-brand-text">
                          {col.id.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={() => { setIsFilterOpen(!isFilterOpen); setIsColumnsOpen(false); }}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 border rounded-xl text-xs font-medium transition-colors",
                isFilterOpen || columnFilters.length > 0
                  ? "bg-brand-accent/10 border-brand-accent text-brand-accent"
                  : "bg-brand-bg border-brand-border text-brand-muted hover:bg-brand-accent/10 hover:text-brand-accent"
              )}
            >
              <Filter size={14} />
              Filters
              {columnFilters.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-brand-accent text-white rounded-full text-[10px]">
                  {columnFilters.length}
                </span>
              )}
            </button>
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-72 bg-brand-card border border-brand-border rounded-2xl shadow-2xl z-50 p-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-sm">Advanced Filters</h4>
                    <button onClick={() => setIsFilterOpen(false)} className="text-brand-muted hover:text-brand-text"><X size={16} /></button>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">Platform</label>
                      <input
                        type="text"
                        placeholder="e.g. Windows, Android"
                        value={(table.getColumn("platform")?.getFilterValue() as string) ?? ""}
                        onChange={e => table.getColumn("platform")?.setFilterValue(e.target.value)}
                        className="w-full bg-brand-bg border border-brand-border rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">Category</label>
                      <input
                        type="text"
                        placeholder="e.g. STREAMING"
                        value={(table.getColumn("category")?.getFilterValue() as string) ?? ""}
                        onChange={e => table.getColumn("category")?.setFilterValue(e.target.value)}
                        className="w-full bg-brand-bg border border-brand-border rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                      />
                    </div>
                    <button
                      onClick={() => { table.resetColumnFilters(); setIsFilterOpen(false); }}
                      className="w-full py-2 text-xs font-bold text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Table body ── */}
      <div className="overflow-x-auto relative">
        {loading && (
          <div className="absolute inset-0 bg-brand-card/60 backdrop-blur-sm flex items-center justify-center z-10">
            <Loader2 size={24} className="animate-spin text-brand-accent" />
          </div>
        )}
        <table className="w-full text-left border-collapse">
          <thead>
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id} className="bg-white/[0.02] border-b border-brand-border">
                {hg.headers.map(header => (
                  <th key={header.id} className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-brand-border">
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-6 py-4 text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-brand-muted">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination footer ── */}
      <div className="p-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-brand-muted">
          Showing{" "}
          <span className="text-brand-text font-medium">{rangeStart}–{rangeEnd}</span>
          {" "}of{" "}
          <span className="text-brand-text font-medium">{totalRecords.toLocaleString()}</span>
          {" "}entries
        </p>

        <div className="flex items-center gap-1">
          <button
            className="p-2 rounded-lg border border-brand-border text-brand-muted hover:text-brand-text hover:bg-brand-accent/10 transition-all disabled:opacity-30"
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1 || loading}
            title="First page"
          >
            <ChevronsLeft size={16} />
          </button>

          <button
            className="p-2 rounded-lg border border-brand-border text-brand-muted hover:text-brand-text hover:bg-brand-accent/10 transition-all disabled:opacity-30"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1 || loading}
            title="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Smart page pills: always show first, last, and ±1 around current */}
          <div className="flex items-center gap-1 mx-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
              .reduce<(number | "…")[]>((acc, p, idx, arr) => {
                if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("…");
                acc.push(p);
                return acc;
              }, [])
              .map((item, idx) =>
                item === "…" ? (
                  <span key={`ellipsis-${idx}`} className="px-1 text-xs text-brand-muted">…</span>
                ) : (
                  <button
                    key={item}
                    onClick={() => onPageChange(item as number)}
                    disabled={loading}
                    className={cn(
                      "w-8 h-8 rounded-lg text-xs font-medium transition-all",
                      item === currentPage
                        ? "bg-brand-accent text-white shadow-md shadow-brand-accent/30"
                        : "border border-brand-border text-brand-muted hover:bg-brand-accent/10 hover:text-brand-accent"
                    )}
                  >
                    {item}
                  </button>
                )
              )}
          </div>

          <button
            className="p-2 rounded-lg border border-brand-border text-brand-muted hover:text-brand-text hover:bg-brand-accent/10 transition-all disabled:opacity-30"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
            title="Next page"
          >
            <ChevronRight size={16} />
          </button>

          <button
            className="p-2 rounded-lg border border-brand-border text-brand-muted hover:text-brand-text hover:bg-brand-accent/10 transition-all disabled:opacity-30"
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages || loading}
            title="Last page"
          >
            <ChevronsRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
