import { Phone } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <h2 className="relative font-display text-4xl sm:text-5xl">
            Trinity gives your weekend back.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-foreground/70">
            Go enjoy the DFW — we'll handle the laundry and deliver fresh,
            folded clothes right to your door. Join 500+ Carrollton families
            who never think about laundry day.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#schedule"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
            >
              Schedule My Free Pickup
            </a>
            <a
              href="tel:+16822600951"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
            >
              <Phone className="h-4 w-4" aria-hidden />
              (682) 260-0951
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
