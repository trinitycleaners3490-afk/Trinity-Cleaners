import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";

const STORAGE_KEY = "trinity_welcome_seen_v1";

export function WelcomePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(STORAGE_KEY)) return;

    const t = window.setTimeout(() => setOpen(true), 6000);
    return () => window.clearTimeout(t);
  }, []);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-in fade-in"
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)] animate-in fade-in zoom-in-95 slide-in-from-bottom-6 duration-300">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mint-soft blur-3xl" aria-hidden />
        <button
          type="button"
          onClick={close}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative px-8 py-10 sm:px-10 sm:py-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3 py-1 text-xs font-medium text-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            A note from Trinity
          </span>

          <h2
            id="welcome-title"
            className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl"
          >
            Go enjoy the DFW.{" "}
            <span className="italic text-foreground/80">We've got the laundry.</span>
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Spend Saturday at Klyde Warren, the lake, or just home with the kids —
            not buried in a hamper. We pick up, clean, and deliver fresh, folded
            clothes right back to your door.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#schedule"
              onClick={close}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
            >
              Give me my weekend back →
            </a>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center justify-center rounded-full px-4 py-3.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Maybe later
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Free pickup &amp; delivery in Carrollton + DFW · No subscription required
          </p>
        </div>
      </div>
    </div>
  );
}
