import { Briefcase, Heart, Sparkles, Crown } from "lucide-react";

const occasions = [
  {
    icon: Briefcase,
    title: "Office, sorted for a month",
    text: "Drop off your work wardrobe and reclaim your mornings. Shirts pressed, suits crisp — ready to grab and go for the next 30 days.",
  },
  {
    icon: Heart,
    title: "Date night, effortless",
    text: "That favorite dress or jacket, cleaned and steamed to perfection. Show up looking like you tried — without actually trying.",
  },
  {
    icon: Crown,
    title: "Leather, suede & specialty",
    text: "From leather jackets to silk gowns and wedding dresses — handled by specialists who know exactly how each fabric breathes.",
  },
  {
    icon: Sparkles,
    title: "Every occasion, every fabric",
    text: "Interviews, weddings, holidays, weekends — whatever your week looks like, you'll show up in fresh, pressed, picture-ready clothes.",
  },
];

export function Occasions() {
  return (
    <section className="bg-mint-soft/40 py-20 md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            For every occasion
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Always look like you have it together.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Whatever's on your calendar — the boardroom, a first date, a
            wedding, or a quiet Sunday — Trinity makes sure you walk in fresh,
            pressed and ready. Every garment, every fabric, treated with the
            care it deserves.
          </p>
        </div>

        <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o) => (
            <div
              key={o.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-thursday-red/10 text-thursday-red">
                <o.icon className="h-5 w-5" aria-hidden />
              </span>
              <dt className="mt-4 font-display text-xl text-foreground">
                {o.title}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {o.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
