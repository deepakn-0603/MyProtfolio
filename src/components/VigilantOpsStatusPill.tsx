"use client";

import { useEffect, useState } from "react";

interface McpStatus {
  state: "checking" | "live" | "standby";
  label: string;
  latencyMs: number | null;
}

export function VigilantOpsStatusPill() {
  const [status, setStatus] = useState<McpStatus>({
    state: "checking",
    label: "Checking MCP...",
    latencyMs: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3000);

    async function probeMcp() {
      try {
        const res = await fetch("/api/vigilantops-status", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!res.ok) {
          setStatus({
            state: "standby",
            label: "STANDBY (Cold Start)",
            latencyMs: null,
          });
          return;
        }

        const data = (await res.json()) as {
          state?: "live" | "standby";
          label?: string;
          latencyMs?: number | null;
        };

        if (data.state === "live") {
          setStatus({
            state: "live",
            label: data.label ?? "3 MCP Tools Active",
            latencyMs: typeof data.latencyMs === "number" ? data.latencyMs : null,
          });
        } else {
          setStatus({
            state: "standby",
            label: "STANDBY (Cold Start)",
            latencyMs: null,
          });
        }
      } catch {
        setStatus({
          state: "standby",
          label: "STANDBY (Cold Start)",
          latencyMs: null,
        });
      } finally {
        window.clearTimeout(timer);
      }
    }

    void probeMcp();

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const isLive = status.state === "live";
  const isStandby = status.state === "standby";

  return (
    <div
      className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] transition-colors duration-200"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
        <span
          aria-hidden="true"
          className={`inline-block h-2 w-2 rounded-full ${
            isLive
              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]"
              : isStandby
                ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.55)]"
                : "animate-pulse bg-slate-400"
          }`}
        />
        <span className="font-medium text-[var(--text-primary)]">{status.label}</span>
      </span>
      {isLive && status.latencyMs !== null && (
        <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-400/35 dark:text-emerald-300">
          {status.latencyMs}ms
        </span>
      )}
    </div>
  );
}
