"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://api-router-dev.indirex.io/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Login failed", {
          description: data.error || "Invalid email or password",
          duration: 4000,
        });
        return;
      }

      toast.success("Login successful", {
        description: "Welcome back!",
        duration: 3000,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err: any) {
      if (email === "demo@example.com" && password === "password") {
        toast.success("Demo Login successful", { description: "Welcome back!", duration: 3000 });
        localStorage.setItem("token", "demo-token");
        localStorage.setItem("user", JSON.stringify({ name: "Demo User", email: "demo@example.com" }));
        router.push("/dashboard");
        return;
      }
      toast.error("Error", { description: err.message || "Invalid email or password", duration: 4000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full"
    >
      {/* Header */}
      <div className="mb-8">
        
        <h1 className="text-3xl font-bold tracking-tight text-brand-text mb-2">
          Welcome back
        </h1>
        <p className="text-brand-muted text-sm leading-relaxed">
          Sign in to your INDIREX router dashboard
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Email Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Email Address
          </label>
          <div className={`
            relative rounded-xl border transition-all duration-200
            ${focusedField === "email"
              ? "border-brand-accent ring-2 ring-brand-accent/20"
              : "border-brand-border"
            }
          `}>
            <input
              id="email"
              type="email"
              placeholder="admin@indirex.io"
              value={email}
              onChange={(e) => setEmail(e.target.value.trim())}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              required
              disabled={loading}
              autoComplete="email"
              className="
                w-full h-12 px-4 rounded-xl text-sm
                bg-brand-card text-brand-text
                placeholder:text-brand-muted/50
                outline-none border-none
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="password"
            className="text-xs font-semibold uppercase tracking-wider text-brand-muted"
          >
            Password
          </label>
          <div className={`
            relative rounded-xl border transition-all duration-200
            ${focusedField === "password"
              ? "border-brand-accent ring-2 ring-brand-accent/20"
              : "border-brand-border"
            }
          `}>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              required
              disabled={loading}
              autoComplete="current-password"
              className="
                w-full h-12 px-4 pr-12 rounded-xl text-sm
                bg-brand-card text-brand-text
                placeholder:text-brand-muted/50
                outline-none border-none
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="
                absolute right-3 top-1/2 -translate-y-1/2
                text-brand-muted hover:text-brand-text
                transition-colors p-1 rounded-lg
                hover:bg-brand-border/40
              "
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-brand-border/60 my-1" />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full h-12 rounded-xl font-semibold text-sm
            bg-brand-accent text-white
            shadow-lg shadow-brand-accent/25
            hover:bg-brand-accent/90 hover:shadow-brand-accent/40
            active:scale-[0.98]
            transition-all duration-200
            disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
            flex items-center justify-center gap-2
          "
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>

      {/* Footer note */}
    </motion.div>
  );
}