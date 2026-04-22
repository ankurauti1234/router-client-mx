"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Search, Download, Filter, Calendar,
  ChevronLeft, ChevronRight, AlertCircle, RefreshCw
} from 'lucide-react';
import { useDashboard } from '@/components/DashboardProvider';
import { groupEventsIntoSessions } from '@/lib/sessionUtils';
import { cn } from '@/lib/utils';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { startOfDay, endOfDay, format } from 'date-fns';
import { BASE_URL } from '@/lib/config';


const API_BASE = `${BASE_URL}/api/router-events/sessions-data`;

export default function SessionsPage() {
  const { setTitle, setSubtitle, refreshTrigger } = useDashboard();

  const [data, setData]       = useState<any[]>([]);   // always an array
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  const [gapThreshold, setGapThreshold]     = useState(120);
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '48h' | 'custom'>('48h');
  const [startDate, setStartDate]           = useState<Date | null>(null);
  const [endDate, setEndDate]               = useState<Date | null>(null);
  const [searchTerm, setSearchTerm]         = useState('');
  const [currentPage, setCurrentPage]       = useState(1);
  const itemsPerPage = 20;

  const [selectedMember,     setSelectedMember]     = useState('all');
  const [selectedRouter,     setSelectedRouter]     = useState('all');
  const [selectedDeviceType, setSelectedDeviceType] = useState('all');
  const [selectedHHID,       setSelectedHHID]       = useState('all');
  const [selectedPlatform,   setSelectedPlatform]   = useState('all');
  const [selectedCategory,   setSelectedCategory]   = useState('all');
  const [minDuration,        setMinDuration]        = useState(0);

  const PRESET_HOURS: Record<string, number | null> = {
    '1h':  1,
    '6h':  6,
    '24h': 24,
    '48h': 48,   // "all" within our 48h window
  };

  useEffect(() => {
    setTitle("User Sessions");
    setSubtitle("Detailed logs of network activity sessions grouped by continuity.");
  }, [setTitle, setSubtitle]);

  // ── Fetch: pass date filters to backend to reduce payload ──────────────────
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
  
      const url = new URL(API_BASE);
  
      if (timeRange === 'custom' && startDate) {
        // Custom range — send exact boundaries
        url.searchParams.set("startDate", startOfDay(startDate).toISOString());
        if (endDate) url.searchParams.set("endDate", endOfDay(endDate).toISOString());
  
      } else {
        // Preset — compute startDate from hours
        const hours = PRESET_HOURS[timeRange];
        if (hours) {
          const since = new Date(Date.now() - hours * 3600 * 1000);
          url.searchParams.set("startDate", since.toISOString());
        }
        // 'all' sends nothing → backend defaults to 48h window
      }
  
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const json = await res.json();
  
      if (Array.isArray(json))             setData(json);
      else if (Array.isArray(json?.data))  setData(json.data);
      else { console.warn("Unexpected shape:", json); setData([]); }
  
    } catch (err: any) {
      console.error("Fetch failed:", err);
      setError(err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [timeRange, startDate, endDate, refreshTrigger]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // ── Sessions derived from fetched data ─────────────────────────────────────
  const allSessionsFiltered = useMemo(() => {
    if (!Array.isArray(data)) return [];
  
    const sessions = groupEventsIntoSessions(data, gapThreshold);
  
    return sessions.filter(s => {
      const matchesSearch = !searchTerm || [
        s.hostname, s.router_id, s.platform,
        s.category, s.hhid, s.member, s.device_type,
      ].some(val => val?.toLowerCase().includes(searchTerm.toLowerCase()));
  
      const matchesMember     = selectedMember     === 'all' || s.member      === selectedMember;
      const matchesRouter     = selectedRouter     === 'all' || s.router_id   === selectedRouter;
      const matchesDeviceType = selectedDeviceType === 'all' || s.device_type === selectedDeviceType;
      const matchesHHID       = selectedHHID       === 'all' || s.hhid        === selectedHHID;
      const matchesPlatform   = selectedPlatform   === 'all' || s.platform    === selectedPlatform;
      const matchesCategory   = selectedCategory   === 'all' || s.category    === selectedCategory;
      const matchesDuration   = s.duration >= minDuration && s.duration > 0;
  
      return matchesSearch && matchesMember && matchesRouter
          && matchesDeviceType && matchesHHID && matchesPlatform
          && matchesCategory && matchesDuration;
    }).sort((a, b) => b.startTime - a.startTime);
  
  }, [
    data, gapThreshold, searchTerm,
    selectedMember, selectedRouter, selectedDeviceType,
    selectedHHID, selectedPlatform, selectedCategory, minDuration,
  ]);

  // Reset to page 1 when filters change
  useEffect(() => { setCurrentPage(1); }, [allSessionsFiltered.length]);

  const totalPages = Math.ceil(allSessionsFiltered.length / itemsPerPage);

  const currentSessions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allSessionsFiltered.slice(start, start + itemsPerPage);
  }, [allSessionsFiltered, currentPage]);

  // ── Filter options derived from sessions ───────────────────────────────────
  const filterOptions = useMemo(() => {
    if (!Array.isArray(data)) return {
      members: ['all'], routers: ['all'], deviceTypes: ['all'],
      hhids: ['all'], platforms: ['all'], categories: ['all'],
    };

    const sessions = groupEventsIntoSessions(data, gapThreshold);
    const uniq = <T,>(arr: T[]) => ['all', ...Array.from(new Set(arr))].filter(Boolean);

    return {
      members:     uniq(sessions.map(s => s.member)),
      routers:     uniq(sessions.map(s => s.router_id)),
      deviceTypes: uniq(sessions.map(s => s.device_type)),
      hhids:       uniq(sessions.map(s => s.hhid)),
      platforms:   uniq(sessions.map(s => s.platform)),
      categories:  uniq(sessions.map(s => s.category)),
    };
  }, [data, gapThreshold]);

  // ── CSV export ─────────────────────────────────────────────────────────────
  const handleExport = () => {
    if (allSessionsFiltered.length === 0) return;
    const headers = ["Router ID","HHID","Member","Device Type","Hostname","Platform","Category","Start Time","End Time","Duration (s)"];
    const rows = allSessionsFiltered.map(s => [
      s.router_id, s.hhid, s.member, s.device_type, s.hostname,
      s.platform, s.category,
      new Date(s.startTime * 1000).toLocaleString(),
      new Date(s.endTime   * 1000).toLocaleString(),
      s.duration,
    ]);
    const csv  = [headers, ...rows].map(r => r.map(c => `"${c ?? ''}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = Object.assign(document.createElement("a"), {
      href:     URL.createObjectURL(blob),
      download: `sessions_${new Date().toISOString().split('T')[0]}.csv`,
      style:    "visibility:hidden",
    });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ── JSX ────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* Filters */}
      <div className="bg-brand-card/50 border border-brand-border rounded-[2rem] p-8 shadow-xl backdrop-blur-md space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-brand-accent/10 rounded-2xl border border-brand-accent/20">
              <Filter className="text-brand-accent h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-xl tracking-tight">Session Filters</h3>
              <p className="text-xs text-brand-muted mt-1">Refine logs by member, router, type, or time.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-brand-bg p-1 rounded-xl border border-brand-border">
            {(['1h', '6h', '24h', '48h'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => { setTimeRange(range); setStartDate(null); setEndDate(null); }}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-semibold transition-all uppercase tracking-wider",
                    timeRange === range && !startDate
                      ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20"
                      : "text-brand-muted hover:text-brand-text"
                  )}
                >
                  {range}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 bg-brand-bg/80 p-2 px-4 rounded-xl border border-brand-border">
              <Calendar size={14} className="text-brand-accent" />
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={([start, end]) => {
                  setStartDate(start);
                  setEndDate(end);
                  if (start) setTimeRange('custom');
                }}
                isClearable
                placeholderText="Custom Range"
                className="bg-transparent text-xs text-brand-text font-bold outline-none cursor-pointer w-40"
                dateFormat="MMM d, yyyy"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            { label: "Member",      value: selectedMember,     setter: setSelectedMember,     options: filterOptions.members,     allLabel: "All Members"    },
            { label: "Router",      value: selectedRouter,     setter: setSelectedRouter,     options: filterOptions.routers,     allLabel: "All Routers"    },
            { label: "Device Type", value: selectedDeviceType, setter: setSelectedDeviceType, options: filterOptions.deviceTypes, allLabel: "All Types"      },
            { label: "HHID",        value: selectedHHID,       setter: setSelectedHHID,       options: filterOptions.hhids,       allLabel: "All HHIDs"      },
            { label: "Platform",    value: selectedPlatform,   setter: setSelectedPlatform,   options: filterOptions.platforms,   allLabel: "All Platforms"  },
            { label: "Category",    value: selectedCategory,   setter: setSelectedCategory,   options: filterOptions.categories,  allLabel: "All Categories" },
          ].map(({ label, value, setter, options, allLabel }) => (
            <div key={label} className="space-y-2">
              <label className="text-[10px] font-black text-brand-muted uppercase tracking-widest px-1">{label}</label>
              <select
                value={value}
                onChange={e => setter(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-2.5 text-xs font-bold text-brand-text outline-none focus:ring-2 focus:ring-brand-accent transition-all"
              >
                {options.map(o => (
                  <option key={o ?? 'null'} value={o ?? ''}>
                    {o === 'all' ? allLabel : (o ?? '—')}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-brand-muted uppercase tracking-widest px-1">Min Duration (s)</label>
            <input
              type="number"
              value={minDuration}
              onChange={e => setMinDuration(Number(e.target.value) || 0)}
              placeholder="e.g. 60"
              className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-2.5 text-xs font-bold text-brand-text outline-none focus:ring-2 focus:ring-brand-accent transition-all"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-brand-card/40 border border-brand-border rounded-[2rem] overflow-hidden shadow-2xl backdrop-blur-md">
        <div className="px-10 py-8 border-b border-brand-border flex items-center justify-between bg-brand-bg/20">
          <div>
            <h3 className="font-bold text-xl tracking-tight">Session Activity Logs</h3>
            <p className="text-xs text-brand-muted mt-1 font-medium italic">
              {loading
                ? "Loading sessions..."
                : `${data.length} events → ${allSessionsFiltered.length} sessions`
              }
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted h-4 w-4" />
              <input
                type="text"
                placeholder="Search sessions..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="bg-brand-bg border border-brand-border rounded-xl pl-10 pr-4 py-2 text-xs focus:ring-2 focus:ring-brand-accent outline-none w-64"
              />
            </div>
            <button
              onClick={handleExport}
              disabled={allSessionsFiltered.length === 0}
              className="flex items-center gap-2 px-6 py-2 bg-brand-accent text-white rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-brand-accent/30 transition-all active:scale-95 disabled:opacity-50"
            >
              <Download size={14} />
              Export CSV
            </button>
            <div className="px-4 py-2 bg-brand-accent/10 border border-brand-accent/20 rounded-xl">
              <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">
                {allSessionsFiltered.length} Sessions
              </span>
            </div>
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mx-10 mt-6 flex items-center gap-3 px-6 py-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-sm">
            <AlertCircle size={16} />
            <span>API error: {error}</span>
            <button onClick={fetchData} className="ml-auto flex items-center gap-1 text-xs underline">
              <RefreshCw size={12} /> Retry
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-brand-bg/40 text-brand-muted border-b border-brand-border">
                {["Router ID","HHID","Member","Device Type","Hostname","Platform","Category","Start Time","End Time","Duration"].map(h => (
                  <th key={h} className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {loading && (
                <tr>
                  <td colSpan={10} className="px-10 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <RefreshCw className="text-brand-accent h-6 w-6 animate-spin" />
                      <p className="text-brand-muted text-xs">Loading sessions…</p>
                    </div>
                  </td>
                </tr>
              )}

              {!loading && currentSessions.map((session, idx) => (
                <tr key={session.id ?? idx} className="hover:bg-brand-accent/5 transition-all group cursor-default">
                  <td className="px-10 py-6">
                    <span className="font-mono text-xs text-brand-muted bg-brand-bg px-2 py-1 rounded border border-brand-border">
                      {session.router_id}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-xs font-mono text-brand-muted">{session.hhid || '—'}</span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                      {session.member || '—'}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                      {session.device_type || '—'}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-xs font-bold text-brand-text/80">{session.hostname || '—'}</span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-xs font-bold text-brand-text/80">{session.platform || '—'}</span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-tighter">
                      {session.category || '—'}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-brand-text/90">
                        {format(new Date(session.startTime * 1000), 'MMM d, yyyy')}
                      </span>
                      <span className="text-[10px] font-mono text-brand-muted">
                        {format(new Date(session.startTime * 1000), 'hh:mm:ss a')}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-brand-text/90">
                        {format(new Date(session.endTime * 1000), 'MMM d, yyyy')}
                      </span>
                      <span className="text-[10px] font-mono text-brand-muted">
                        {format(new Date(session.endTime * 1000), 'hh:mm:ss a')}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <span className="inline-block px-4 py-1.5 bg-brand-bg border border-brand-border rounded-xl font-mono text-xs font-bold text-brand-accent shadow-sm">
                      {session.duration}s
                    </span>
                  </td>
                </tr>
              ))}

              {!loading && currentSessions.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-10 py-16 text-center text-brand-muted">
                    No sessions found matching the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-10 py-6 border-t border-brand-border flex items-center justify-between bg-brand-bg/10">
          <p className="text-xs text-brand-muted font-medium">
            Showing{" "}
            <span className="text-brand-text font-bold">{(currentPage - 1) * itemsPerPage + 1}</span>
            {" "}–{" "}
            <span className="text-brand-text font-bold">{Math.min(currentPage * itemsPerPage, allSessionsFiltered.length)}</span>
            {" "}of{" "}
            <span className="text-brand-text font-bold">{allSessionsFiltered.length}</span>
            {" "}sessions
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-brand-border hover:bg-brand-bg disabled:opacity-50 transition-all"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let p = i + 1;
              if (totalPages > 5) {
                if (currentPage <= 3)               p = i + 1;
                else if (currentPage >= totalPages - 2) p = totalPages - 4 + i;
                else                                p = currentPage - 2 + i;
              }
              return (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={cn(
                    "w-8 h-8 rounded-lg text-xs font-bold transition-all",
                    currentPage === p
                      ? "bg-brand-accent text-white shadow-lg shadow-brand-accent/20"
                      : "text-brand-muted hover:text-brand-text hover:bg-brand-bg"
                  )}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-xl border border-brand-border hover:bg-brand-bg disabled:opacity-50 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}