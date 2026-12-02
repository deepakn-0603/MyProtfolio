"use client";

import { useState, type FormEvent } from "react";
import { askPortfolioRecruiter } from "@/ai/flows/portfolio-recruiter-qa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  Check,
  Copy,
  Loader2,  
  MessageSquare,
  Sparkles,
} from "lucide-react";
import {
  SAMPLE_JOB_DESCRIPTION,
  getGroundedFallbackAnswer,
  getGroundedJdMatchFallback,
  starterQuestions,
} from "@/constants";

type Message = { role: "user" | "assistant"; content: string };
type AssistantMode = "qa" | "jd_match";

export function AIAssistant() {
  const [mode, setMode] = useState<AssistantMode>("qa");
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jdResult, setJdResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const ask = async (rawQuestion: string) => {
    const trimmedQuestion = rawQuestion.trim();
    if (!trimmedQuestion || loading) return;

    const recentHistory = messages.slice(-8);
    setQuestion("");
    setMessages((current) => [...current, { role: "user", content: trimmedQuestion }]);
    setLoading(true);

    try {
      const output = await askPortfolioRecruiter({
        question: trimmedQuestion,
        mode: "qa",
        history: recentHistory,
      });
      setMessages((current) => [...current, { role: "assistant", content: output.answer }]);
    } catch {
      const answer = getGroundedFallbackAnswer(trimmedQuestion);
      setMessages((current) => [...current, { role: "assistant", content: answer }]);
    } finally {
      setLoading(false);
    }
  };

  const analyzeJd = async (rawJd: string) => {
    const trimmedJd = rawJd.trim();
    if (!trimmedJd || loading) return;

    setLoading(true);
    setJdResult(null);

    try {
      const output = await askPortfolioRecruiter({
        question: trimmedJd,
        mode: "jd_match",
      });
      setJdResult(output.answer);
    } catch {
      setJdResult(getGroundedJdMatchFallback(trimmedJd));
    } finally {
      setLoading(false);
    }
  };

  const handleQaSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void ask(question);
  };

  const handleJdSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void analyzeJd(jobDescription);
  };

  const copyResponse = async (content: string, key: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <p className="text-[var(--text-secondary)] transition-colors duration-200">
          Portfolio &amp; Resume Q&amp;A Agent — ask questions or paste a Job Description for a grounded 3-bullet fit breakdown.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] backdrop-blur-md transition-colors duration-200 sm:p-7">
        {/* Mode Tabs */}
        <div
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4"
          role="tablist"
          aria-label="AI Assistant Mode"
        >
          <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 transition-colors duration-200">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "qa"}
              onClick={() => setMode("qa")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                mode === "qa"
                  ? "bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Ask Questions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "jd_match"}
              onClick={() => setMode("jd_match")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                mode === "jd_match"
                  ? "bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Match a Job Description
            </button>
          </div>

          {mode === "qa" && messages.length > 0 && (
            <button
              type="button"
              onClick={() => setMessages([])}
              className="font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-emerald)]"
            >
              Clear chat
            </button>
          )}
          {mode === "jd_match" && (
            <button
              type="button"
              onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTION)}
              disabled={loading}
              className="font-mono text-[11px] text-[var(--accent-emerald)] transition-opacity duration-200 hover:opacity-80 disabled:opacity-50"
            >
              Load sample AI/Backend JD
            </button>
          )}
        </div>

        {mode === "qa" ? (
          <>
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <Sparkles className="h-4 w-4 text-[var(--accent-emerald)]" />
              <span>RECRUITER QUICK PROMPTS</span>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {starterQuestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void ask(prompt)}
                  disabled={loading}
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-left text-xs text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="ai-chat-scroll mb-5 max-h-96 space-y-4 overflow-y-auto" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`group relative max-w-[90%] rounded-xl border px-4 py-3 transition-colors duration-200 ${
                      message.role === "user"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-subtle)] pr-12 text-[var(--text-primary)]"
                    }`}
                  >
                    <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                      {message.role === "user" ? "Recruiter / Visitor" : "Deepak's AI"}
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                    {message.role === "assistant" && (
                      <button
                        type="button"
                        onClick={() => void copyResponse(message.content, `qa-${index}`)}
                        aria-label="Copy response"
                        className="absolute right-2 top-2 rounded p-1.5 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-emerald)]"
                      >
                        {copiedKey === `qa-${index}` ? (
                          <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-emerald)]" /> Analyzing portfolio context...
                </div>
              )}
            </div>

            <form onSubmit={handleQaSubmit} className="flex gap-2">
              <Input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about Deepak's FastAPI/LangGraph work, AWS pipelines, or availability..."
                aria-label="Ask Deepak's AI a question"
                className="h-12 border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors duration-200 focus-visible:ring-[var(--accent-emerald)]"
                disabled={loading}
              />
              <Button
                type="submit"
                disabled={loading || !question.trim()}
                className="h-12 shrink-0 bg-emerald-600 px-4 font-semibold text-white transition-colors duration-200 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Ask AI
                  </>
                )}
              </Button>
            </form>
          </>
        ) : (
          <div className="space-y-4">
            <form onSubmit={handleJdSubmit} className="space-y-3">
              <Textarea
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder="Paste a Job Description (role requirements, stack, cloud, AI/ML needs) to generate a concise 3-bullet fit breakdown grounded in Deepak's verified metrics..."
                aria-label="Paste a Job Description"
                className="min-h-[140px] border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors duration-200 focus-visible:ring-[var(--accent-emerald)]"
                disabled={loading}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  Grounded against Team Geek Solutions, VigilantOps, Heart-Wise &amp; certifications.
                </span>
                <Button
                  type="submit"
                  disabled={loading || !jobDescription.trim()}
                  className="h-11 bg-emerald-600 px-4 font-semibold text-white transition-colors duration-200 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Evaluating Fit...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Analyze 3-Bullet Fit
                    </>
                  )}
                </Button>
              </div>
            </form>

            {jdResult && (
              <div
                className="relative rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 pr-12 text-[var(--text-primary)] transition-colors duration-200"
                aria-live="polite"
              >
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                  3-Bullet Grounded Fit Breakdown
                </p>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{jdResult}</div>
                <button
                  type="button"
                  onClick={() => void copyResponse(jdResult, "jd-result")}
                  aria-label="Copy fit breakdown"
                  className="absolute right-2.5 top-2.5 rounded p-1.5 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-emerald)]"
                >
                  {copiedKey === "jd-result" ? (
                    <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
