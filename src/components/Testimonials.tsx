import { Star, Truck } from "lucide-react";
import vanImg from "@/assets/pickup-van.jpg";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-tight">
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-mint-soft blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elevated)]">
            <img
              src={vanImg}
              alt="Trinity Cleaners branded pickup van parked at a Carrollton, TX home for free dry cleaning and laundry pickup"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-primary/85 via-primary/60 to-transparent p-5 text-primary-foreground">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Truck className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg leading-tight">We pick up at your door</p>
                <p className="text-xs text-primary-foreground/80">Free pickup &amp; delivery across Carrollton + DFW</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-card p-10 text-center shadow-[var(--shadow-soft)] sm:p-14">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Reviews
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Real reviews from real neighbors.
          </h2>

          <div className="mt-6 flex items-center justify-center gap-1" aria-label="5 star rating">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-5 w-5 fill-[var(--gold)] text-[var(--gold)]" aria-hidden />
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
            We're publishing only verified Google reviews from real customers — no
            fake quotes, no stock photos. If we've cleaned for you, we'd love your
            honest feedback so the next neighbor can choose with confidence.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://www.google.com/maps/place/Trinity+Cleaners/@33.0113475,-96.8584905,17z/data=!3m1!4b1!4m6!3m5!1s0x864c2442582b67d5:0x146b5d828bae5810!8m2!3d33.0113475!4d-96.8584905!16s%2Fg%2F1v_0k4h3?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-8 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              Read reviews on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
