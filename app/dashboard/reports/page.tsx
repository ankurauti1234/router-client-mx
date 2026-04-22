"use client";

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { startOfDay, endOfDay } from "date-fns";
import {
  FileDown,
  RouterIcon,
  CalendarRange,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileSpreadsheet,
} from "lucide-react";
import { BASE_URL } from "@/lib/config";

const API_BASE = `${BASE_URL}/api/router-events`;

type DownloadStatus = "idle" | "loading" | "success" | "error";

export default function ReportsPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [routerId, setRouterId] = useState("");
  const [status, setStatus] = useState<DownloadStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [rowsDownloaded, setRowsDownloaded] = useState<number | null>(null);
  const [progress, setProgress] = useState(0); // 0-100

  const handleDateChange = (update: [Date | null, Date | null]) => {
    setStartDate(update[0]);
    setEndDate(update[1]);
  };

  const handleDownload = async () => {
    setStatus("loading");
    setErrorMsg("");
    setRowsDownloaded(null);
    setProgress(0);

    try {
      const url = new URL(`${API_BASE}/report/stream`);
      if (startDate)
        url.searchParams.set("startDate", startOfDay(startDate).toISOString());
      if (endDate)
        url.searchParams.set("endDate", endOfDay(endDate).toISOString());
      if (routerId.trim())
        url.searchParams.set("routerId", routerId.trim().toUpperCase());

      const response = await fetch(url.toString());
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || `Server error ${response.status}`);
      }

      // ── Stream the response body into a blob ──────────────────────────────
      const contentLength = response.headers.get("Content-Length");
      const reader = response.body!.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        if (contentLength) {
          setProgress(Math.min(99, Math.round((received / Number(contentLength)) * 100)));
        } else {
          // pulse progress for unknown length
          setProgress((p) => Math.min(95, p + 2));
        }
      }

      setProgress(100);

      const blob = new Blob(chunks as BlobPart[], {
        type: "text/csv;charset=utf-8;",
      });

      // Count rows (subtract 1 for header)
      const text = await blob.text();
      const lineCount = text.split("\n").filter(Boolean).length - 1;
      setRowsDownloaded(lineCount);

      // Trigger browser download
      const filename = [
        "network_report",
        routerId.trim() ? routerId.trim().toUpperCase() : "ALL",
        startDate ? startDate.toISOString().split("T")[0] : "any",
        "to",
        endDate ? endDate.toISOString().split("T")[0] : "any",
      ].join("_") + ".csv";

      const link = Object.assign(document.createElement("a"), {
        href: URL.createObjectURL(blob),
        download: filename,
        style: "visibility:hidden",
      });
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Unknown error");
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setProgress(0);
    setRowsDownloaded(null);
    setErrorMsg("");
  };

  const isFiltered = !!(startDate || endDate || routerId.trim());

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      <div className="max-w-2xl mx-auto px-6 py-12 space-y-8">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-brand-accent/10 border border-brand-accent/20">
              <FileSpreadsheet size={22} className="text-brand-accent" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Export Reports</h1>
          </div>
          <p className="text-sm text-brand-muted pl-[52px]">
            Download router event logs as CSV. Supports up to 100 000+ rows via
            streaming — large exports are fast.
          </p>
        </div>

        {/* ── Filter Card ────────────────────────────────────────────────── */}
        <div className="bg-brand-card/50 border border-brand-border rounded-[2rem] p-8 shadow-xl backdrop-blur-md space-y-6">

          {/* Date Range */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-brand-muted uppercase tracking-widest">
              <CalendarRange size={13} className="text-brand-accent" />
              Date Range
            </label>
            <div className="flex items-center gap-3 bg-brand-bg/80 p-3 px-4 rounded-xl border border-brand-border shadow-inner">
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateChange}
                isClearable
                placeholderText="Select start & end date…"
                dateFormat="MMM d, yyyy"
                popperPlacement="bottom-start"
                className="bg-transparent text-sm text-brand-text font-medium outline-none cursor-pointer w-full"
              />
            </div>
            <p className="text-[11px] text-brand-muted">
              Leave blank to export <span className="text-brand-text font-semibold">all dates</span>.
            </p>
          </div>

          {/* Router ID */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-brand-muted uppercase tracking-widest">
              <RouterIcon size={13} className="text-brand-accent" />
              Router ID
            </label>
            <input
              type="text"
              value={routerId}
              onChange={(e) => setRouterId(e.target.value)}
              placeholder="e.g. RM0001"
              className="w-full bg-brand-bg/80 border border-brand-border rounded-xl px-4 py-3 text-sm font-mono text-brand-text placeholder:text-brand-muted/50 outline-none focus:border-brand-accent/60 focus:ring-1 focus:ring-brand-accent/30 transition-all"
              onKeyDown={(e) => e.key === "Enter" && status !== "loading" && handleDownload()}
            />
            <p className="text-[11px] text-brand-muted">
              Leave blank to include <span className="text-brand-text font-semibold">all routers</span>.
            </p>
          </div>

          {/* Active filter pills */}
          {isFiltered && (
            <div className="flex flex-wrap gap-2">
              {startDate && (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
                  From: {startDate.toLocaleDateString()}
                </span>
              )}
              {endDate && (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
                  To: {endDate.toLocaleDateString()}
                </span>
              )}
              {routerId.trim() && (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
                  Router: {routerId.trim().toUpperCase()}
                </span>
              )}
            </div>
          )}

          {/* Progress bar (visible while loading) */}
          {status === "loading" && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-brand-muted">
                <span>Streaming data…</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-brand-border overflow-hidden">
                <div
                  className="h-full bg-brand-accent rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* CTA Button */}
          <button
            onClick={status === "loading" ? undefined : handleDownload}
            disabled={status === "loading"}
            className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-brand-accent text-white rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-brand-accent/30 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Preparing Download…
              </>
            ) : (
              <>
                <FileDown size={16} />
                {isFiltered ? "Download Filtered Report" : "Download Full Report"}
              </>
            )}
          </button>
        </div>

        {/* ── Success Banner ─────────────────────────────────────────────── */}
        {status === "success" && (
          <div className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl px-5 py-4">
            <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-emerald-300">Download Complete</p>
              {rowsDownloaded !== null && (
                <p className="text-xs text-emerald-400/70 mt-0.5">
                  {rowsDownloaded.toLocaleString()} event rows exported successfully.
                </p>
              )}
              <button
                onClick={reset}
                className="mt-2 text-[11px] font-bold text-emerald-400 underline underline-offset-2"
              >
                Start another export
              </button>
            </div>
          </div>
        )}

        {/* ── Error Banner ───────────────────────────────────────────────── */}
        {status === "error" && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/25 rounded-2xl px-5 py-4">
            <AlertCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-red-300">Export Failed</p>
              <p className="text-xs text-red-400/70 mt-0.5">{errorMsg}</p>
              <button
                onClick={reset}
                className="mt-2 text-[11px] font-bold text-red-400 underline underline-offset-2"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* ── Info box ───────────────────────────────────────────────────── */}
        <div className="bg-brand-card/30 border border-brand-border rounded-2xl px-5 py-4 space-y-2">
          <p className="text-xs font-bold text-brand-muted uppercase tracking-widest">
            Exported columns
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
               "event_id","router_id","hhid","timestamp","type","event",
               "hostname","platform","category","domain","ip","mac",
               "service_category","duration_sec","member","device_type",
               "user_device_id","timestamp_converted","date","time",
            ].map((col) => (
              <span
                key={col}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-brand-bg/60 border border-brand-border text-brand-muted"
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
