"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Timezone = "IST" | "MX";

interface TimezoneContextType {
  timezone: Timezone;
  setTimezone: (tz: Timezone) => void;
  formatTimestamp: (timestamp: string | number) => string;
}

const TimezoneContext = createContext<TimezoneContextType | undefined>(undefined);

export function TimezoneProvider({ children }: { children: ReactNode }) {
  const [timezone, setTimezone] = useState<Timezone>("IST");

  useEffect(() => {
    const saved = localStorage.getItem("indirex-timezone") as Timezone | null;
    if (saved) setTimezone(saved);
  }, []);

  const handleSetTimezone = (tz: Timezone) => {
    localStorage.setItem("indirex-timezone", tz);
    setTimezone(tz);
  };

  const formatTimestamp = (ts: string | number): string => {
    const date = typeof ts === "number"
      ? new Date(ts < 1e12 ? ts * 1000 : ts)
      : new Date(ts);

    if (isNaN(date.getTime())) return "—";

    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    };

    if (timezone === "IST") {
      return date.toLocaleString("en-IN", { ...options, timeZone: "Asia/Kolkata" });
    } else {
      return date.toLocaleString("en-US", { 
        ...options, 
        timeZone: "America/Mexico_City" 
      });
    }
  };

  return (
    <TimezoneContext.Provider value={{ 
      timezone, 
      setTimezone: handleSetTimezone,
      formatTimestamp 
    }}>
      {children}
    </TimezoneContext.Provider>
  );
}

export const useTimezone = () => {
  const context = useContext(TimezoneContext);
  if (context === undefined) {
    throw new Error("useTimezone must be used within a TimezoneProvider");
  }
  return context;
};