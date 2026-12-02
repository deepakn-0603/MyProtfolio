"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { applyTheme } from "@/components/ThemeToggle";
import { HERO_DATA, SOCIAL_LINKS } from "@/constants";
import { toast } from "@/hooks/use-toast";
import {
  Activity,
  ArrowUpRight,
  Copy,
  ExternalLink,
  FileText,
  Search,
  SunMoon,
} from "lucide-react";

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  icon: "resume" | "vigilant" | "heart" | "evals" | "email" | "theme";
  run: () => void | Promise<void>;
}

function ActionIcon({ kind }: { kind: PaletteAction["icon"] }) {
  switch (kind) {
    case "resume":
      return <FileText className="h-4 w-4 text-[var(--accent-emerald)]" />;
    case "vigilant":
    case "heart":
      return <ExternalLink className="h-4 w-4 text-[var(--accent-blue)]" />;
    case "evals":
      return <Activity className="h-4 w-4 text-[var(--accent-emerald)]" />;
    case "email":
      return <Copy className="h-4 w-4 text-[var(--accent-emerald)]" />;
    case "theme":
      return <SunMoon className="h-4 w-4 text-[var(--accent-emerald)]" />;
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const actions = useMemo<PaletteAction[]>(
    () => [
      {
        id: "open-resume",
        label: "Open Resume PDF",
        hint: "New Tab",
        keywords: "resume cv pdf download",
        icon: "resume",
        run: () => {
          window.open(HERO_DATA.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-vigilantops",
        label: "Open VigilantOps Live",
        hint: "Render",
        keywords: "vigilantops sre langgraph mcp live demo",
        icon: "vigilant",
        run: () => {
          window.open("https://vigilant-ops.onrender.com/", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-heartwise",
        label: "Open Heart-Wise Live",
        hint: "Vercel",
        keywords: "heart-wise health ml django nextjs live demo",
        icon: "heart",
        run: () => {
          window.open("https://heart-wise-eight.vercel.app/", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "inspect-evals",
        label: "Inspect VigilantOps Evals",
        hint: "8/8 (5/5)",
        keywords: "evals architecture benchmark modal pii scrubber",
        icon: "evals",
        run: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent("open-vigilantops-evals"));
          }, 180);
        },
      },
      {
        id: "copy-email",
        label: "Copy Email",
        hint: SOCIAL_LINKS.emailLabel,
        keywords: "email contact copy deepak.n.0603@gmail.com",
        icon: "email",
        run: async () => {
          try {
            await navigator.clipboard.writeText(SOCIAL_LINKS.emailLabel);
            toast({
              title: "Email copied to clipboard",
              description: SOCIAL_LINKS.emailLabel,
            });
          } catch {
            toast({
              title: "Email address",
              description: SOCIAL_LINKS.emailLabel,
            });
          }
        },
      },
      {
        id: "toggle-theme",
        label: "Toggle Light/Dark Theme",
        hint: "Appearance",
        keywords: "theme dark light mode appearance sun moon",
        icon: "theme",
        run: () => {
          const current =
            document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
          applyTheme(current === "dark" ? "light" : "dark");
        },
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(q) ||
        action.hint.toLowerCase().includes(q) ||
        action.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (action: PaletteAction) => {
    setOpen(false);
    void action.run();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick actions command palette"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)]"
      >
        <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Quick Actions</span>
        <span className="sm:hidden">Search</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-0 text-[var(--text-primary)] shadow-2xl transition-colors duration-200 sm:rounded-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Command Palette</DialogTitle>
            <DialogDescription>
              Quick navigation and engineering actions for Deepak N&apos;s portfolio.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            <Input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" && filtered.length > 0) {
                  event.preventDefault();
                  setActiveIndex((prev) => (prev + 1) % filtered.length);
                } else if (event.key === "ArrowUp" && filtered.length > 0) {
                  event.preventDefault();
                  setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
                } else if (event.key === "Enter" && filtered[activeIndex]) {
                  event.preventDefault();
                  execute(filtered[activeIndex]);
                }
              }}
              placeholder="Type a command or search actions..."
              aria-label="Filter command palette actions"
              className="h-8 border-0 bg-transparent px-0 text-sm text-[var(--text-primary)] shadow-none placeholder:text-[var(--text-secondary)] focus-visible:ring-0"
            />
            <kbd className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline-block">
              ESC
            </kbd>
          </div>

          <ul
            className="m-0 max-h-80 list-none space-y-1 overflow-y-auto p-2"
            role="listbox"
            aria-label="Command actions"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-[var(--text-secondary)]">
                No matching actions found.
              </li>
            ) : (
              filtered.map((action, index) => {
                const selected = index === activeIndex;
                return (
                  <li key={action.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => execute(action)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                        selected
                          ? "bg-emerald-500/10 text-[var(--text-primary)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 font-medium">
                        <ActionIcon kind={action.icon} />
                        <span>{action.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        <span>{action.hint}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-70" />
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-[10px] text-[var(--text-secondary)]">
            <span>↑↓ Navigate • ↵ Execute</span>
            <span>Ctrl+K / ⌘K</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
