"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { VIGILANTOPS_PROOF } from "@/constants";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FileCode2,
  Lock,
  ShieldCheck,
  Terminal,
  Webhook,
} from "lucide-react";

const STEP_ICONS = [Webhook, ShieldCheck, Terminal] as const;

export function VigilantOpsProofModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-vigilantops-evals", handleOpen);
    return () => window.removeEventListener("open-vigilantops-evals", handleOpen);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="project-action-btn project-action-proof"
        >
          <Activity size={13} /> Inspect Architecture &amp; Evals
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-6 text-[var(--text-primary)] shadow-2xl transition-colors duration-200 sm:rounded-2xl">
        <DialogHeader className="border-b border-[var(--border-hairline)] pb-4 text-left">
          <div className="mb-1 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            <ShieldCheck className="h-4 w-4" />
            <span>Production Verification &amp; Evals</span>
          </div>
          <DialogTitle className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            {VIGILANTOPS_PROOF.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-[var(--text-secondary)]">
            {VIGILANTOPS_PROOF.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              01 / 3-Step Autonomous Pipeline
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {VIGILANTOPS_PROOF.pipelineSteps.map((stage, idx) => {
                const Icon = STEP_ICONS[idx] ?? Terminal;
                return (
                  <div
                    key={stage.step}
                    className="relative flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-colors duration-200"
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
                    {idx < VIGILANTOPS_PROOF.pipelineSteps.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-3 hidden h-4 w-4 self-end text-[var(--accent-emerald)] opacity-60 md:hidden"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              02 / Deterministic Scrubbing &amp; Pydantic RCA Output
            </p>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-slate-900 p-4 text-slate-100 transition-colors duration-200 dark:bg-black/55">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <Lock className="h-3.5 w-3.5" /> Redacted Log Snippet (Pre-LLM)
                  </span>
                  <span>0 secrets leaked</span>
                </div>
                <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-emerald-100">
                  {VIGILANTOPS_PROOF.redactedLogSnippet}
                </pre>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-slate-900 p-4 text-slate-100 transition-colors duration-200 dark:bg-black/55">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 text-blue-400">
                    <FileCode2 className="h-3.5 w-3.5" /> Sanitized Pydantic RCA JSON
                  </span>
                  <span>Schema Validated</span>
                </div>
                <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-blue-100">
                  {VIGILANTOPS_PROOF.sampleRcaJson}
                </pre>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="mb-0 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
                03 / 8-Scenario LLM-as-a-Judge Benchmark
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-700 dark:border-emerald-400/35 dark:text-emerald-400">
                  {VIGILANTOPS_PROOF.evalSummary.scenariosPassed} Scenarios
                </span>
                <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-700 dark:border-emerald-400/35 dark:text-emerald-400">
                  {VIGILANTOPS_PROOF.evalSummary.avgJudgeScore} Avg Score
                </span>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-primary)]">
                  {VIGILANTOPS_PROOF.evalSummary.leakedSecrets} Leaked Secrets
                </span>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-primary)]">
                  {VIGILANTOPS_PROOF.evalSummary.avgLatency} Avg Latency
                </span>
              </div>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] transition-colors duration-200">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <th className="px-3.5 py-2.5">ID</th>
                    <th className="px-3.5 py-2.5">Evaluated Incident Scenario</th>
                    <th className="px-3.5 py-2.5">Tool Check</th>
                    <th className="px-3.5 py-2.5">Leaks</th>
                    <th className="px-3.5 py-2.5 text-right">Judge Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {VIGILANTOPS_PROOF.evalScenarios.map((row) => (
                    <tr key={row.id} className="transition-colors duration-150 hover:bg-[var(--bg-surface)]">
                      <td className="px-3.5 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
                        {row.id}
                      </td>
                      <td className="px-3.5 py-2 text-[var(--text-primary)]">{row.scenario}</td>
                      <td className="px-3.5 py-2 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> {row.toolCheck}
                        </span>
                      </td>
                      <td className="px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)]">
                        {row.leaks}
                      </td>
                      <td className="px-3.5 py-2 text-right font-mono text-[11px] font-semibold text-[var(--accent-emerald)]">
                        {row.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
