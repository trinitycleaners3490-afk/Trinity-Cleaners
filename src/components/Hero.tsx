import { Phone, Star, Truck } from "lucide-react";
import vanImg from "@/assets/hero-trinity.jpg";
import heroImg from "@/assets/hero-laundry.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-tight grid items-center gap-12 py-16 md:grid-cols-2 md:py-24 lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Carrollton, TX · Free pickup &amp; delivery · Skip-the-line drive-thru
          </span>

          <h1 className="mt-5 font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Go enjoy the DFW.{" "}
            <span className="italic text-thursday-red">We've got the laundry.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Trinity Cleaners gives Carrollton families their weekends back.
            Free pickup &amp; delivery, a skip-the-line drive-thru, expert dry
            cleaning, wash &amp; fold and in-house alterations — your clothes
            and your time, both handled with care.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#schedule"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
            >
              Schedule a Free Pickup
            </a>
            <a
              href="tel:+16822600951"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              <Phone className="h-4 w-4" aria-hidden />
              (682) 260-0951
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" aria-hidden />
                ))}
              </div>
              <span className="font-medium text-foreground">4.9</span>
              <span>· 500+ Carrollton families</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-accent" aria-hidden />
              Free pickup &amp; delivery, 7 days
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-mint-soft blur-3xl" aria-hidden />

          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)]">
            <img
              src={vanImg}
              alt="Trinity Cleaners — expert dry cleaning, wash & fold, and free pickup & delivery in Carrollton, TX"
              width={1280}
              height={960}
              className="aspect-[4/3] w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-thursday-red p-5 text-white">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-thursday-red">
                <Truck className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg leading-tight">We pick up at your door</p>
                <p className="text-xs text-white/85">Free pickup &amp; delivery across<br />Carrollton + DFW</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-4 hidden items-center gap-3 rounded-2xl border border-border bg-card p-3 pr-5 shadow-[var(--shadow-soft)] sm:flex">
            <img
              src={heroImg}
              alt="Freshly folded laundry"
              width={64}
              height={64}
              loading="lazy"
              className="h-14 w-14 rounded-xl object-cover"
            />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Next available</p>
              <p className="mt-0.5 font-display text-base text-foreground">Tomorrow · 8–10 AM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
