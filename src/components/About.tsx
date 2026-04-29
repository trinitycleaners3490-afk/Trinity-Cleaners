import { MapPin } from "lucide-react";
import storefrontImg from "@/assets/storefront.jpg";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-[var(--shadow-elevated)]">
            <img
              src={storefrontImg}
              alt="Trinity Cleaners storefront in Carrollton, TX"
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-elevated)] sm:block">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Family-run since</p>
            <p className="font-display text-2xl text-foreground">2019</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            About Trinity
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Built by a Carrollton family,<br className="hidden sm:block" /> for Carrollton families.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Trinity Cleaners started in 2019 with one simple idea: dry cleaning
              shouldn't feel like a chore. Our family lives, works, and raises kids
              right here in the DFW Metroplex — and we built the kind of service we
              wished existed for ourselves.
            </p>
            <p>
              Every garment is inspected by hand. Every pickup is on time. And every
              question gets answered by a real person — usually one of us. We've built
              this business one neighbor at a time, and we plan to keep it that way.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-primary">
              <MapPin className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="font-semibold">3490 Rosemeade Pkwy</span>
              <span className="text-muted-foreground"> · Carrollton, TX 75007</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#schedule"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
            >
              Schedule a pickup
            </a>
            <a
              href="tel:+16822600951"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-8 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              Call (682) 260-0951
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
