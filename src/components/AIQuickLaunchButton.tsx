"use client";

export function AIQuickLaunchButton() {
  return (
    <button
      type="button"
      suppressHydrationWarning
      className="ai-quick-launch"
      onClick={() => {
        const section = document.getElementById("ai-assistant");
        const input = section?.querySelector<HTMLElement>("input, textarea, [contenteditable='true']");
        section?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => input?.focus({ preventScroll: true }), 450);
      }}
      aria-label="Scroll to and focus the AI assistant"
    >
      <span className="ai-quick-launch-dot" aria-hidden="true" />
      Ask Deepak&apos;s AI ✦
    </button>
  );
}
