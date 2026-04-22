"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  RefreshCw,
  Wifi,
  WifiOff,
  ChevronDown,
  Check,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboard } from '@/components/DashboardProvider';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';

interface RouterStatus {
  router_id:  string;
  hhid:       string | null;
  last_seen:  string;
  last_event: string | null;
  status:     "Alive" | "Idle";
}

import { BASE_URL } from '@/lib/config';

// Available routers (you can fetch this dynamically later if needed)
const AVAILABLE_ROUTERS = ['RM0001', 'RM0002', 'RM0003', 'RM0004', 'RM0005', 'RM0010'];

export default function RouterStatusPage() {
  const { setTitle, setSubtitle } = useDashboard();

  const [statuses, setStatuses]         = useState<RouterStatus[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);
  const [searchQuery, setSearchQuery]   = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Alive' | 'Idle'>('All');

  // Router selector state - Start with empty selection
  const [selectedRouters, setSelectedRouters] = useState<Set<string>>(new Set());
  const [dropdownOpen, setDropdownOpen]       = useState(false);

  useEffect(() => {
    setTitle("Router Status");
    setSubtitle("Select routers to monitor their connectivity and health.");
  }, [setTitle, setSubtitle]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${BASE_URL}/api/router-events/status`);
      if (!res.ok) throw new Error(`Failed: ${res.status}`);
      const json: RouterStatus[] = await res.json();
      setStatuses(json);
    } catch (err: any) {
      console.error("Fetch failed:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60_000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#router-selector')) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [dropdownOpen]);

  const toggleRouter = (id: string) => {
    setSelectedRouters(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedRouters(
      selectedRouters.size === AVAILABLE_ROUTERS.length
        ? new Set()                    // Deselect all
        : new Set(AVAILABLE_ROUTERS)   // Select all
    );
  };

  const filteredStatuses = useMemo(() => {
    return statuses.filter(r => {
      const matchesSelected = selectedRouters.has(r.router_id);
      const matchesSearch   = r.router_id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus   = statusFilter === "All" || r.status === statusFilter;
      return matchesSelected && matchesSearch && matchesStatus;
    });
  }, [statuses, searchQuery, statusFilter, selectedRouters]);

  const stats = useMemo(() => {
    const visible = statuses.filter(r => selectedRouters.has(r.router_id));
    const alive   = visible.filter(r => r.status === "Alive").length;
    return { 
      total: visible.length, 
      alive, 
      idle: visible.length - alive 
    };
  }, [statuses, selectedRouters]);

  const allSelected = selectedRouters.size === AVAILABLE_ROUTERS.length;
  const noneSelected = selectedRouters.size === 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* ── Stats ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-brand-card/50 border border-brand-border p-6 rounded-[2rem] shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-accent/10 rounded-2xl">
              <Activity className="text-brand-accent h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-muted uppercase tracking-widest">Selected Routers</p>
              <h3 className="text-3xl font-black tracking-tighter text-brand-text">{stats.total}</h3>
            </div>
          </div>
        </div>

        <div className="bg-brand-card/50 border border-brand-border p-6 rounded-[2rem] shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl">
              <CheckCircle2 className="text-emerald-500 h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-muted uppercase tracking-widest">Alive</p>
              <h3 className="text-3xl font-black tracking-tighter text-emerald-500">{stats.alive}</h3>
            </div>
          </div>
        </div>

        <div className="bg-brand-card/50 border border-brand-border p-6 rounded-[2rem] shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-2xl">
              <Clock className="text-amber-500 h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-muted uppercase tracking-widest">Idle (&gt;1hr)</p>
              <h3 className="text-3xl font-black tracking-tighter text-amber-500">{stats.idle}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="bg-brand-card/50 border border-brand-border rounded-[2.5rem] shadow-2xl backdrop-blur-xl overflow-hidden">
        <div className="p-8 border-b border-brand-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-accent/10 rounded-2xl">
              <Wifi className="text-brand-accent h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Router Connectivity Status</h2>
              <p className="text-xs text-brand-muted mt-1">
                {noneSelected 
                  ? "Select routers from the filter to begin monitoring" 
                  : `Showing ${filteredStatuses.length} of ${selectedRouters.size} selected routers`
                }
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* ── Router multi-select dropdown ── */}
            <div id="router-selector" className="relative">
              <button
                onClick={() => setDropdownOpen(o => !o)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 border rounded-2xl text-xs font-bold transition-all",
                  dropdownOpen || !noneSelected
                    ? "bg-brand-accent/10 border-brand-accent text-brand-accent"
                    : "bg-brand-bg border-brand-border text-brand-muted hover:bg-brand-accent/10 hover:text-brand-accent"
                )}
              >
                <Wifi size={14} />
                {noneSelected 
                  ? "Select Routers..." 
                  : allSelected 
                    ? "All Routers" 
                    : `${selectedRouters.size} Router${selectedRouters.size > 1 ? 's' : ''}`
                }
                <ChevronDown
                  size={14}
                  className={cn("transition-transform", dropdownOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-brand-card border border-brand-border rounded-2xl shadow-2xl z-50 overflow-hidden"
                  >
                    {/* Select all / clear */}
                    <div className="p-2 border-b border-brand-border">
                      <button
                        onClick={toggleAll}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-brand-bg text-xs font-bold transition-colors"
                      >
                        <span className="text-brand-muted uppercase tracking-wider">
                          {allSelected ? "Deselect All" : "Select All"}
                        </span>
                        {allSelected && <Check size={13} className="text-brand-accent" />}
                      </button>
                    </div>

                    {/* Individual routers */}
                    <div className="p-2 space-y-0.5 max-h-80 overflow-y-auto">
                      {AVAILABLE_ROUTERS.map(id => {
                        const routerStatus = statuses.find(s => s.router_id === id);
                        const isSelected   = selectedRouters.has(id);
                        const isAlive      = routerStatus?.status === 'Alive';

                        return (
                          <button
                            key={id}
                            onClick={() => toggleRouter(id)}
                            className={cn(
                              "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all",
                              isSelected
                                ? "bg-brand-accent/10 text-brand-accent"
                                : "text-brand-muted hover:bg-brand-bg hover:text-brand-text"
                            )}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className={cn(
                                "w-1.5 h-1.5 rounded-full",
                                !routerStatus ? "bg-brand-muted" :
                                isAlive       ? "bg-emerald-500 animate-pulse" :
                                                "bg-amber-500"
                              )} />
                              <span className="font-mono font-bold">{id}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {routerStatus && (
                                <span className={cn(
                                  "text-[9px] font-bold uppercase tracking-wider",
                                  isAlive ? "text-emerald-500" : "text-amber-500"
                                )}>
                                  {routerStatus.status}
                                </span>
                              )}
                              {isSelected && <Check size={12} className="text-brand-accent" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Status filter pills */}
            <div className="flex items-center gap-1 bg-brand-bg p-1 rounded-xl border border-brand-border">
              {(['All', 'Alive', 'Idle'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  disabled={noneSelected}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                    statusFilter === s
                      ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20"
                      : "text-brand-muted hover:text-brand-text",
                    noneSelected && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
              <input
                type="text"
                placeholder="Search Router ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                disabled={noneSelected}
                className="bg-brand-bg border border-brand-border rounded-2xl pl-12 pr-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all w-full md:w-56 disabled:opacity-50"
              />
            </div>

            {/* Refresh */}
            <button
              onClick={fetchData}
              className="p-3 bg-brand-bg border border-brand-border rounded-2xl hover:bg-brand-accent/10 hover:text-brand-accent transition-all"
              title="Refresh"
            >
              <RefreshCw size={20} className={cn(loading && "animate-spin")} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-bg/30">
                <th className="px-10 py-6 text-[10px] font-bold text-brand-muted uppercase tracking-widest">Router ID</th>
                <th className="px-10 py-6 text-[10px] font-bold text-brand-muted uppercase tracking-widest">HHID</th>
                <th className="px-10 py-6 text-[10px] font-bold text-brand-muted uppercase tracking-widest">Last Seen</th>
                <th className="px-10 py-6 text-[10px] font-bold text-brand-muted uppercase tracking-widest">Status</th>
                <th className="px-10 py-6 text-right text-[10px] font-bold text-brand-muted uppercase tracking-widest">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              <AnimatePresence mode="popLayout">
                {filteredStatuses.map(router => (
                  <motion.tr
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    key={router.router_id}
                    className="hover:bg-brand-accent/5 transition-all group"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          router.status === 'Alive' ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                        )} />
                        <span className="font-mono text-sm font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                          {router.router_id}
                        </span>
                      </div>
                    </td>

                    <td className="px-10 py-6">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
                        {router.hhid ?? "—"}
                      </span>
                    </td>

                    <td className="px-10 py-6">
                      {!router.last_seen ? (
                        <span className="text-sm text-brand-muted">No data</span>
                      ) : (
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-brand-text/90">
                            {format(new Date(router.last_seen), 'MMM d, yyyy')}
                          </span>
                          <span className="text-[10px] font-mono text-brand-muted">
                            {format(new Date(router.last_seen), 'hh:mm:ss a')}
                          </span>
                        </div>
                      )}
                    </td>

                    <td className="px-10 py-6">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-widest",
                        router.status === 'Alive'
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                          : "bg-amber-500/10 border-amber-500/20 text-amber-500"
                      )}>
                        {router.status === 'Alive' ? <Wifi size={12} /> : <WifiOff size={12} />}
                        {router.status}
                      </div>
                    </td>

                    <td className="px-10 py-6 text-right">
                      <span className="text-xs font-mono text-brand-muted">
                        {!router.last_seen
                          ? "Never"
                          : formatDistanceToNow(new Date(router.last_seen), { addSuffix: true })
                        }
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {/* Empty State */}
              {filteredStatuses.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-10 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      {noneSelected ? (
                        <>
                          <div className="p-6 bg-brand-bg rounded-2xl">
                            <Plus className="text-brand-accent h-12 w-12" />
                          </div>
                          <div>
                            <p className="text-xl font-semibold text-brand-text">No Routers Selected</p>
                            <p className="text-brand-muted mt-2 max-w-sm">
                              Please select one or more routers from the dropdown above to start monitoring.
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="p-4 bg-brand-bg rounded-full">
                            <AlertCircle className="text-brand-muted h-8 w-8" />
                          </div>
                          <p className="text-brand-muted font-medium">No routers match your current filters.</p>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )}

              {loading && statuses.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-10 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <RefreshCw className="text-brand-accent h-8 w-8 animate-spin" />
                      <p className="text-brand-muted font-medium">Loading router status data...</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-6 py-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-sm">
          <AlertCircle size={16} />
          <span>Could not reach the API: {error}</span>
        </div>
      )}
    </div>
  );
}