import { CalendarCheck, PackageOpen, Sparkles } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    title: "Schedule in 60 seconds",
    text: "Pick a pickup window that works for you — weekly, bi-weekly, or one-time. We'll text you a confirmation.",
  },
  {
    icon: PackageOpen,
    title: "Leave it at your door",
    text: "Drop your laundry bag outside. Our uniformed driver picks it up — no need to be home.",
  },
  {
    icon: Sparkles,
    title: "Delivered fresh",
    text: "Cleaned to your exact preferences, pressed, folded, and delivered back in 24–48 hours.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-secondary/40 py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            How it works
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Three steps. Zero stress.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="group relative rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
            >
              <span className="absolute right-6 top-6 font-display text-5xl text-muted-foreground/20">
                0{i + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-mint-soft text-foreground">
                <step.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-6 font-display text-xl text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
