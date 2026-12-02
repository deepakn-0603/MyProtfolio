"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HEARTWISE_PROOF } from "@/constants";
import {
  Activity,
  CheckCircle2,
  Database,
  FileCode2,
  HeartPulse,
  Layers,
  Sparkles,
} from "lucide-react";

const STEP_ICONS = [HeartPulse, Database, Sparkles] as const;

export function HeartWiseProofModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="project-action-btn project-action-proof"
        >
          <Activity size={13} /> Inspect Architecture
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-6 text-[var(--text-primary)] shadow-2xl transition-colors duration-200 sm:rounded-2xl">
        <DialogHeader className="border-b border-[var(--border-hairline)] pb-4 text-left">
          <div className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            <HeartPulse className="h-4 w-4" />
            <span>Full-Stack ML &amp; GenAI Architecture</span>
          </div>
          <DialogTitle className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            {HEARTWISE_PROOF.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-[var(--text-secondary)]">
            {HEARTWISE_PROOF.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              01 / 3-Step System Flow
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {HEARTWISE_PROOF.pipelineSteps.map((stage, idx) => {
                const Icon = STEP_ICONS[idx] ?? Activity;
                return (
                  <div
                    key={stage.step}
                    className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-colors duration-200"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                        <Icon className="h-4 w-4" />
                        {stage.name}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                        STEP {stage.step}
                      </span>
                    </div>
                    <h4 className="mb-1.5 text-sm font-semibold text-[var(--text-primary)]">
                      {stage.title}
                    </h4>
                    <p className="mb-0 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {stage.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              02 / Sample Schema-Validated JSON Response
            </p>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-slate-900 p-4 text-slate-100 transition-colors duration-200 dark:bg-black/55">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5 text-blue-400">
                  <FileCode2 className="h-3.5 w-3.5" /> Genkit + scikit-learn Assessment Payload
                </span>
                <span className="text-emerald-400">Schema Validated</span>
              </div>
              <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-blue-100">
                {HEARTWISE_PROOF.sampleResponseJson}
              </pre>
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              03 / Key Engineering Highlights
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HEARTWISE_PROOF.engineeringHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-colors duration-200"
                >
                  <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="mb-0 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              Vercel (Frontend) • Render + Docker + PostgreSQL (Backend)
            </span>
            <span>LIVE</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
