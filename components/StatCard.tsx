import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  trend?: string;
  loading?: boolean;   // ← new
}

export const StatCard = ({ title, value, icon: Icon, trend, loading }: StatCardProps) => (
  <div className="bg-brand-card border border-brand-border p-5 rounded-2xl flex items-start justify-between shadow-sm hover:shadow-md transition-shadow">
    <div className="flex-1">
      <p className="text-brand-muted text-xs font-medium uppercase tracking-wider mb-1">{title}</p>

      {loading ? (
        // ── Skeleton shimmer while loading ──
        <div className="space-y-2 mt-1">
          <div className="h-8 w-24 bg-brand-border rounded-lg animate-pulse" />
          <div className="h-3 w-16 bg-brand-border rounded animate-pulse" />
        </div>
      ) : (
        <>
          <h3 className="text-2xl font-bold text-brand-text">{value}</h3>
          {trend && (
            <p className={cn(
              "text-xs mt-2 font-medium",
              trend.startsWith('+') ? "text-emerald-500" : "text-rose-500"
            )}>
              {trend} <span className="text-brand-muted font-normal ml-1">total</span>
            </p>
          )}
        </>
      )}
    </div>

    <div className={cn(
      "p-3 bg-brand-accent/10 rounded-xl text-brand-accent transition-opacity",
      loading && "opacity-40"   // dim icon while loading
    )}>
      <Icon size={20} />
    </div>
  </div>
);