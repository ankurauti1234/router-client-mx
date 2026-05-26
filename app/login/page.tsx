"use client";

import { Activity } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import Link from "next/link";
import { motion } from "framer-motion";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex">

      {/* ── Left panel: Form ───────────────────────────────────── */}
      <div className="flex flex-col w-full lg:w-1/2 p-8 md:p-12 relative">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="bg-brand-accent text-white flex size-9 items-center justify-center rounded-xl shadow-lg shadow-brand-accent/30">
            <Activity size={18} />
          </div>
          <span className="text-base tracking-tight font-bold">
            INDIREX <span className="text-brand-accent font-normal">[router]</span>
          </span>
        </div>

        {/* Form — vertically centered */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <Suspense fallback={<div className="text-brand-muted text-sm">Loading...</div>}>
              <LoginForm />
            </Suspense>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-brand-muted/50 text-center">
          © {new Date().getFullYear()} Indirex. All rights reserved.
        </p>
      </div>

      {/* ── Right panel: Visual ────────────────────────────────── */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-brand-card border-l border-brand-border">

        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(var(--color-brand-border, #1e293b) 1px, transparent 1px),
              linear-gradient(90deg, var(--color-brand-border, #1e293b) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-brand-accent/10 blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-indigo-500/10 blur-[60px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 max-w-sm"
          >
            {/* Icon */}
            <div className="inline-flex p-4 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 text-brand-accent mx-auto">
              <Activity size={36} />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-brand-text">
                Real-time Router Monitoring
              </h2>
              <p className="text-brand-muted text-sm leading-relaxed">
                Track device connections, monitor network activity, and analyse router events — all in one dashboard.
              </p>
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-border"
            >
              {[
                { label: "Live Events", value: "494k+" },
                { label: "Routers", value: "Active" },
                { label: "Uptime", value: "99.9%" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-lg font-bold text-brand-accent">{stat.value}</span>
                  <span className="text-xs text-brand-muted">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}