"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Globe,
  Layers,
  ListChecks,
  Download,
  Calendar,
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { startOfDay, endOfDay } from 'date-fns';

import { StatCard } from '@/components/StatCard';
import { DataTable, type RowData } from '@/components/DataTable';
import { useDashboard } from '@/components/DashboardProvider';
import { resolveSeriesEpisode } from '@/lib/seriesMap';
import { MiddlewareState, DetectOverflowOptions, Derivable, Platform, MiddlewareData, MiddlewareReturn } from '@floating-ui/core';
import { Elements } from '@floating-ui/dom';
import { SideObject, Placement, Strategy, ElementRects } from '@floating-ui/utils';

interface PaginatedResponse {
  data: RowData[];
  total: number;
  page: number;
  totalPages: number;
}

const PAGE_SIZE = 10;
const API_BASE  = "https://api-router-dev.indirex.io/api/router-events/router-events";

export default function DashboardPage() {
  const { autoRefresh, refreshTrigger, setTitle, setSubtitle } = useDashboard();

  // Pagination
  const [currentPage, setCurrentPage]   = useState(1);
  const [totalPages, setTotalPages]     = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  // Data
  const [data, setData]       = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);

  // Date range
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate]     = useState<Date | null>(null);

  const [routerIdInput, setRouterIdInput] = useState("");      // raw input
  const [routerIdSearch, setRouterIdSearch] = useState("");

  useEffect(() => {
    setTitle("Network Activity");
    setSubtitle("Real-time monitoring of connected devices and traffic.");
  }, [setTitle, setSubtitle]);

  // ─── Core fetch ───────────────────────────────────────────────────────────
  // showSpinner = false during background auto-refreshes so the table
  // never blurs. New rows appear in place without any visual interruption.
  const fetchData = useCallback(async (page: number, showSpinner: boolean) => {
    try {
      if (showSpinner) setLoading(true);
  
      const url = new URL(API_BASE);
      url.searchParams.set("page", String(page));
      url.searchParams.set("limit", String(PAGE_SIZE));
      if (startDate)      url.searchParams.set("startDate", startOfDay(startDate).toISOString());
      if (endDate)        url.searchParams.set("endDate",   endOfDay(endDate).toISOString());
      if (routerIdSearch) url.searchParams.set("routerId",  routerIdSearch);  // ← new
  
      const response = await fetch(url.toString());
      if (!response.ok) throw new Error(`Failed: ${response.status}`);
  
      const result: PaginatedResponse = await response.json();
      setData(result.data);
      setTotalPages(result.totalPages);
      setTotalRecords(result.total);
  
      if (result.page && result.page !== page && result.page <= result.totalPages) {
        setCurrentPage(result.page);
      }
    } catch (err: any) {
      console.warn("API fetch failed:", err.message);
    } finally {
      if (showSpinner) setLoading(false);
    }
  }, [startDate, endDate, routerIdSearch]);  // ← add routerIdSearch

  useEffect(() => {
    const timer = setTimeout(() => {
      setRouterIdSearch(routerIdInput);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [routerIdInput]);

  // Page change, date filter change, or manual refresh → show spinner
  useEffect(() => {
    fetchData(currentPage, true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, startDate, endDate, routerIdSearch, refreshTrigger]);

  // Auto-refresh → silent background update, no spinner, no blur
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      fetchData(currentPage, false); // <-- false means no loading overlay
    }, 5_000);
    return () => clearInterval(interval);
  }, [autoRefresh, currentPage, fetchData]);

  // When date range changes reset to page 1
  const handleDateChange = (update: [Date | null, Date | null]) => {
    const [start, end] = update;
    setStartDate(start);
    setEndDate(end);
    setCurrentPage(1);
  };

  const handleRouterIdSearch = (value: string) => setRouterIdInput(value);

  // const handleRouterIdSearch = (value: string) => {
  //   setRouterIdSearch(value);
  //   setCurrentPage(1);
  // };

  // ─── Stats ────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const parsePlatformName = (p: string | null) => {
      if (!p) return null;
      const trimmed = p.trim();
      if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        try {
          return JSON.parse(trimmed).platform || null;
        } catch (e) {}
      }
      return p;
    };

    return {
      totalEvents:     totalRecords,
      uniqueIPs:       new Set(data.map(i => i.router_id)).size,
      uniquePlatforms: new Set(data.map(i => parsePlatformName(i.platform)).filter(Boolean)).size,
    };
  }, [data, totalRecords]);

  // ─── CSV export (current page only) ───────────────────────────────────────
  const exportToCSV = () => {
    if (data.length === 0) return;
    const headers = [
      "Sr No",
      "Status",
      "Router ID",
      "HHID",
      "Timestamp",
      "Member",
      "Platform",
      "Title",
      "Brand",
      "Series Season",
      "Episode & Title",
      "Media State",
      "Service Cat",
      "Category",
      "Device Type",
      "Hostname",
      "Duration (s)"
    ];
    const rows = data.map((row, i) => {
      const ts = row.timestamp;
      const dateStr = typeof ts === "number"
        ? new Date(ts < 1e12 ? ts * 1000 : ts).toLocaleString()
        : new Date(ts).toLocaleString();
      
      let platform = row.platform || "—";
      let title = "—";
      let mediaState = "—";
      let serviceCategory = "—";

      if (platform.trim().startsWith("{")) {
        try {
          const parsed = JSON.parse(platform);
          platform = parsed.channel || parsed.platform || "—";
          title = parsed.title || "—";
          mediaState = parsed.current_state || "—";
          serviceCategory = parsed.service_category || "—";
        } catch (e) {}
      }

      let brand = "—";
      let seriesSeason = "—";
      let episodeAndTitle = "—";
      if (title !== "—") {
        const resolved = resolveSeriesEpisode(title);
        if (resolved) {
          if (resolved.found) {
            brand = "Disney";
          }
          seriesSeason = resolved.seriesName 
            ? `${resolved.seriesName} S${resolved.seasonNum}` 
            : `S${resolved.seasonNum}`;
          episodeAndTitle = `E${resolved.episodeNum} ${resolved.episodeTitle}`;
        }
      }

      return [
        (currentPage - 1) * PAGE_SIZE + i + 1,
        row.event       || "—",
        row.router_id   || "—",
        row.hhid        || "—",
        `"${dateStr.replace(/"/g, '""')}"`,
        row.member      || "—",
        platform,
        `"${title.replace(/"/g, '""')}"`,
        `"${brand.replace(/"/g, '""')}"`,
        `"${seriesSeason.replace(/"/g, '""')}"`,
        `"${episodeAndTitle.replace(/"/g, '""')}"`,
        mediaState,
        serviceCategory,
        row.category    || "—",
        row.device_type || "—",
        row.hostname    || "—",
        row.duration_sec ?? 0,
      ].join(",");
    });

    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const link  = Object.assign(document.createElement("a"), {
      href:     URL.createObjectURL(blob),
      download: `network_activity_${new Date().toISOString().split("T")[0]}.csv`,
      style:    "visibility:hidden",
    });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Event Logs"   value={stats.totalEvents.toLocaleString()} icon={ListChecks} trend={`+${stats.totalEvents.toLocaleString()}`} />
        <StatCard title="Unique Source IPs"  value={stats.uniqueIPs.toString()}         icon={Globe} />
        <StatCard title="Detected Platforms" value={stats.uniquePlatforms.toString()}   icon={Layers} />
      </div>

      {/* Filters & Actions */}
      {/* <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-brand-card/50 border border-brand-border p-6 rounded-[2rem] shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex items-center gap-3 bg-brand-bg/80 p-2 px-4 rounded-xl border border-brand-border shadow-inner">
            <Calendar size={14} className="text-brand-accent" />
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={handleDateChange}
              isClearable
              placeholderText="Filter by date range"
              dateFormat="MMM d, yyyy"
              popperPlacement="bottom-start"
              popperModifiers={[
                {
                  name: "preventOverflow",
                  options: { boundary: "viewport" },
                  fn: function (state: { x: number; y: number; platform: { detectOverflow: (state: MiddlewareState, options?: DetectOverflowOptions | Derivable<DetectOverflowOptions> | undefined) => Promise<SideObject>; } & Platform; placement: Placement; strategy: Strategy; initialPlacement: Placement; middlewareData: MiddlewareData; rects: ElementRects; elements: Elements; }): MiddlewareReturn | Promise<MiddlewareReturn> {
                    throw new Error('Function not implemented.');
                  }
                },
              ]}
              className="bg-transparent text-xs text-brand-text font-bold outline-none cursor-pointer w-44"
            />
          </div>

          {(startDate || endDate) && (
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
              Filtered
            </span>
          )}
        </div>

        <button
          onClick={exportToCSV}
          disabled={data.length === 0}
          className="flex items-center gap-2 px-6 py-2 bg-brand-accent text-white rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-brand-accent/30 transition-all active:scale-95 disabled:opacity-50 disabled:scale-100"
        >
          <Download size={14} />
          Export CSV
        </button>
      </div> */}

      {/* Table */}
      <DataTable
        data={data}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
        totalRecords={totalRecords}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        routerIdSearch={routerIdSearch}          // ← new
        onRouterIdSearch={handleRouterIdSearch}  // ← new
      />
    </div>
  );
}
