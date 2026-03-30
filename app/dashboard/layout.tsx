"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { RefreshCw, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DashboardProvider, useDashboard } from '@/components/DashboardProvider';
import { TimezoneProvider, useTimezone } from '@/components/TimezoneProvider';

function DashboardHeader() {
  const { autoRefresh, setAutoRefresh, refreshNow, title, subtitle } = useDashboard();
  const { timezone, setTimezone } = useTimezone();   // ← Correct way to use hook

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    refreshNow();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const toggleTimezone = () => {
    setTimezone(timezone === "IST" ? "MX" : "IST");
  };

  return (
    <header className="sticky top-0 z-10 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border px-8 py-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-brand-muted text-sm mt-1">{subtitle}</p>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Refresh Controls */}
        <div className="flex items-center gap-2 bg-brand-card border border-brand-border p-1 rounded-2xl shadow-sm">
          <button 
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-brand-text hover:bg-brand-bg transition-all disabled:opacity-50"
            title="Refresh Data Now"
          >
            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
            Refresh
          </button>
          
          <div className="w-px h-4 bg-brand-border mx-1" />

          <button 
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
              autoRefresh 
                ? "bg-brand-accent/10 text-brand-accent" 
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            <div className={cn(
              "w-2 h-2 rounded-full",
              autoRefresh ? "bg-brand-accent animate-pulse" : "bg-brand-muted"
            )} />
            Auto-Refresh: {autoRefresh ? "On" : "Off"}
          </button>
        </div>

        {/* Timezone Toggle */}
        <div className="flex items-center gap-2 bg-brand-card border border-brand-border px-4 py-2 rounded-2xl">
          <Clock size={16} className="text-brand-muted" />
          <span className="text-xs font-medium text-brand-muted">Timezone:</span>
          
          <button
            onClick={toggleTimezone}
            className="flex items-center gap-2 px-3 py-1 rounded-xl bg-brand-bg border border-brand-border hover:border-brand-accent transition-all active:scale-95"
          >
            <span className={cn(
              "text-xs font-bold transition-colors",
              timezone === "IST" ? "text-brand-accent" : "text-brand-muted"
            )}>
              IST
            </span>
            
            <div className="w-9 h-5 bg-brand-border rounded-full relative cursor-pointer">
              <div 
                className={cn(
                  "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200",
                  timezone === "IST" ? "left-0.5" : "left-5"
                )} 
              />
            </div>

            <span className={cn(
              "text-xs font-bold transition-colors",
              timezone === "MX" ? "text-brand-accent" : "text-brand-muted"
            )}>
              MX
            </span>
          </button>
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg text-brand-text">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      <main className="flex-1 overflow-y-auto relative">
        <DashboardHeader />
        <div className="px-8 pb-12 mt-8">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <TimezoneProvider>
        <DashboardLayoutContent>
          {children}
        </DashboardLayoutContent>
      </TimezoneProvider>
    </DashboardProvider>
  );
}