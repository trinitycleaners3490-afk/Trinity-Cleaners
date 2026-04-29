import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";

const STORAGE_PREFIX = "trinity_thursday_seen_";

function isThursday() {
  // Local time — Thursday = 4
  return new Date().getDay() === 4;
}

function todayKey() {
  const d = new Date();
  return `${STORAGE_PREFIX}${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

interface Props {
  /** Force-show ignoring the day check (for dev / preview). */
  force?: boolean;
}

export function ThursdayPopup({ force = false }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!force && !isThursday()) return;
    if (!force && window.localStorage.getItem(todayKey())) return;

    const t = window.setTimeout(() => setOpen(true), 3500);
    return () => window.clearTimeout(t);
  }, [force]);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(todayKey(), "1");
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="thursday-title"
      className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className="absolute inset-0 bg-[oklch(0.2_0.05_25/0.55)] backdrop-blur-sm animate-in fade-in"
      />

      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl shadow-[var(--shadow-elevated)] animate-in fade-in zoom-in-95 slide-in-from-bottom-6 duration-300">
        {/* Red gradient panel */}
        <div className="relative bg-gradient-to-br from-[var(--thursday-red)] via-[var(--thursday-red)] to-[var(--thursday-red-deep)] text-thursday-cream">
          {/* Decorative texture */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 10%, white 1px, transparent 1.5px), radial-gradient(circle at 80% 60%, white 1px, transparent 1.5px)",
              backgroundSize: "28px 28px, 36px 36px",
            }}
          />
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-black/20 blur-3xl" aria-hidden />

          <button
            type="button"
            onClick={close}
            aria-label="Close popup"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-thursday-cream transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative px-8 py-10 text-center sm:px-12 sm:py-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-thursday-cream">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Every Thursday · All day
            </span>

            <h2
              id="thursday-title"
              className="mt-5 font-display text-5xl leading-[0.95] text-thursday-cream sm:text-6xl"
            >
              It's Trinity{" "}
              <span className="italic text-white">Thursday.</span>
            </h2>

            <div className="mx-auto mt-6 inline-flex items-baseline gap-2">
              <span className="font-display text-7xl leading-none text-white sm:text-8xl">$1</span>
              <span className="font-display text-2xl text-thursday-cream/90">/ garment</span>
            </div>

            <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-thursday-cream/90">
              Any garment, just <span className="font-semibold text-white">$1</span> — every Thursday.
              A weekly thank-you from our founders to the Carrollton community
              that built us. No minimum. No catch.
            </p>

            <div className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-3">
              <a
                href="#schedule"
                onClick={close}
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[var(--thursday-red-deep)] shadow-[var(--shadow-elevated)] transition hover:opacity-95 sm:w-auto"
              >
                Claim Thursday's Deal →
              </a>
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-thursday-cream/80 transition hover:text-white"
              >
                Maybe next Thursday
              </button>
            </div>

            <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-thursday-cream/70">
              Drop off Thursday · 7AM–7PM · 3490 Rosemeade Pkwy, Carrollton
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
