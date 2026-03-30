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
  WifiOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboard } from '@/components/DashboardProvider';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';

interface RouterEvent {
  router_id: string;
  timestamp: string | number;
  event?: string;
  [key: string]: any;
}

interface RouterStatus {
  routerId: string;
  lastSeen: number;  // always stored as SECONDS since epoch
  status: 'Alive' | 'Idle';
  lastEvent?: string;
}

// ─── Normalize any timestamp to SECONDS since epoch ──────────────────────────
// Handles three formats the API might return:
//   - ISO string  → "2025-03-01T10:00:00.000Z"
//   - ms number   → 1740933701000  (13 digits)
//   - sec number  → 1740933701     (10 digits)
function toEpochSeconds(ts: string | number): number {
  if (typeof ts === 'string') {
    return Math.floor(new Date(ts).getTime() / 1000);
  }
  // If the number is larger than 1e10 it's in milliseconds, convert to seconds
  return ts > 1e10 ? Math.floor(ts / 1000) : ts;
}

export default function RouterStatusPage() {
  const { setTitle, setSubtitle } = useDashboard();
  const [data, setData] = useState<RouterEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Alive' | 'Idle'>('All');

  useEffect(() => {
    setTitle("Router Status");
    setSubtitle("Real-time monitoring of router connectivity and health.");
  }, [setTitle, setSubtitle]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("https://api-router-dev.indirex.io/api/router-events/router-events");
      if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
      const fetchedData = await response.json();

      if (Array.isArray(fetchedData)) {
        setData(fetchedData);
      } else if (fetchedData && Array.isArray(fetchedData.data)) {
        setData(fetchedData.data);
      }
    } catch (err: any) {
      console.error("API fetch failed:", err);
      setError(err.message);

      // Fallback dummy data for development
      const dummy: RouterEvent[] = [];
      const nowMs = Date.now();
      const routers = ['RM0001', 'RM0002', 'RM0003', 'RM0004', 'RM0005', 'RM0010'];
      for (let i = 0; i < 50; i++) {
        const router = routers[Math.floor(Math.random() * routers.length)];
        const offsetMs = Math.random() > 0.7
          ? Math.floor(Math.random() * 7_200_000)   // up to 2 hrs ago
          : Math.floor(Math.random() * 1_800_000);  // up to 30 min ago
        dummy.push({
          router_id: router,
          timestamp: nowMs - offsetMs,   // milliseconds — handled by toEpochSeconds()
          event: 'active'
        });
      }
      setData(dummy);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60_000);
    return () => clearInterval(interval);
  }, []);

  const routerStatuses = useMemo(() => {
    const routerMap = new Map<string, RouterStatus>();
    const nowSec = Math.floor(Date.now() / 1000);
    const allowedRouters = ['RM0001', 'RM0002', 'RM0003', 'RM0004', 'RM0005', 'RM0010'];

    data.forEach(event => {
      const routerId = event.router_id;
      if (!allowedRouters.includes(routerId)) return;

      // ✅ Always normalize through toEpochSeconds — fixes the "56 years ago" bug
      const tsSec = toEpochSeconds(event.timestamp);

      const existing = routerMap.get(routerId);
      if (!existing || tsSec > existing.lastSeen) {
        routerMap.set(routerId, {
          routerId,
          lastSeen: tsSec,
          status: (nowSec - tsSec) < 3600 ? 'Alive' : 'Idle',  // 1-hour threshold
          lastEvent: event.event,
        });
      }
    });

    // Ensure every allowed router appears even with no events
    allowedRouters.forEach(id => {
      if (!routerMap.has(id)) {
        routerMap.set(id, {
          routerId: id,
          lastSeen: 0,
          status: 'Idle',
          lastEvent: 'No data',
        });
      }
    });

    return Array.from(routerMap.values()).sort((a, b) => b.lastSeen - a.lastSeen);
  }, [data]);

  const filteredStatuses = useMemo(() => {
    return routerStatuses.filter(r => {
      const matchesSearch = r.routerId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [routerStatuses, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = routerStatuses.length;
    const alive = routerStatuses.filter(r => r.status === 'Alive').length;
    return { total, alive, idle: total - alive };
  }, [routerStatuses]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-brand-card/50 border border-brand-border p-6 rounded-[2rem] shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-accent/10 rounded-2xl">
              <Activity className="text-brand-accent h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-muted uppercase tracking-widest">Total Routers</p>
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

      {/* Main Table Section */}
      <div className="bg-brand-card/50 border border-brand-border rounded-[2.5rem] shadow-2xl backdrop-blur-xl overflow-hidden">
        <div className="p-8 border-b border-brand-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-accent/10 rounded-2xl">
              <Wifi className="text-brand-accent h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Router Connectivity Status</h2>
              <p className="text-xs text-brand-muted mt-1">Showing current status based on last event received.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 bg-brand-bg p-1 rounded-xl border border-brand-border">
              {(['All', 'Alive', 'Idle'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                    statusFilter === status
                      ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20"
                      : "text-brand-muted hover:text-brand-text"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
              <input
                type="text"
                placeholder="Search Router ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-brand-bg border border-brand-border rounded-2xl pl-12 pr-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all w-full md:w-64"
              />
            </div>

            <button
              onClick={fetchData}
              className="p-3 bg-brand-bg border border-brand-border rounded-2xl hover:bg-brand-accent/10 hover:text-brand-accent transition-all"
              title="Refresh Data"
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={router.routerId}
                    className="hover:bg-brand-accent/5 transition-all group"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          router.status === 'Alive' ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                        )} />
                        <span className="font-mono text-sm font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                          {router.routerId}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      {router.lastSeen === 0 ? (
                        <span className="text-sm text-brand-muted">No data</span>
                      ) : (
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-brand-text/90">
                            {format(new Date(router.lastSeen * 1000), 'MMM d, yyyy')}
                          </span>
                          <span className="text-[10px] font-mono text-brand-muted">
                            {format(new Date(router.lastSeen * 1000), 'hh:mm:ss a')}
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
                        {router.lastSeen === 0
                          ? "Never"
                          : formatDistanceToNow(new Date(router.lastSeen * 1000), { addSuffix: true })
                        }
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {!loading && filteredStatuses.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-10 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="p-4 bg-brand-bg rounded-full">
                        <AlertCircle className="text-brand-muted h-8 w-8" />
                      </div>
                      <p className="text-brand-muted font-medium">No routers found matching your search.</p>
                    </div>
                  </td>
                </tr>
              )}

              {loading && data.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-10 py-20 text-center">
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
    </div>
  );
}
