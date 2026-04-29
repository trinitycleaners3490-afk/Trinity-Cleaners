import familyImg from "@/assets/weekend-back.jpg";

export function WeekendBack() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="container-tight grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-mint-soft blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-elevated)]">
            <img
              src={familyImg}
              alt="A Carrollton family enjoying their weekend together while Trinity Cleaners handles their laundry"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)] sm:block">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Time saved per month</p>
            <p className="mt-1 font-display text-2xl text-foreground">~22 hours</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Why families choose Trinity
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-foreground sm:text-5xl">
            Spend the weekend with your family —{" "}
            <span className="italic text-thursday-red">not your washer.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Saturdays were made for the lake, brunch in Addison, soccer at the
            park, or just a slow morning at home. We handle the laundry — you
            handle living. Fresh, folded clothes delivered right back to your
            door.
          </p>

          <ul className="mt-8 space-y-4 text-foreground">
            {[
              { k: "Go enjoy the DFW", v: "Klyde Warren, Grapevine Lake, the Stockyards — wherever the day takes you." },
              { k: "We come to you", v: "Free pickup at your door. No detours, no parking, no waiting in line." },
              { k: "Delivered fresh", v: "Cleaned to your preferences and back in 24–48 hours, ready to wear." },
            ].map((b) => (
              <li key={b.k} className="flex gap-4">
                <span className="mt-2 h-1.5 w-6 shrink-0 rounded-full bg-accent" aria-hidden />
                <div>
                  <p className="font-display text-lg leading-tight text-foreground">{b.k}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{b.v}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href="#schedule"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
          >
            Get my weekend back →
          </a>
        </div>
      </div>
    </section>
  );
}
