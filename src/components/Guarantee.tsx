import { ShieldCheck, RefreshCw, HandCoins, MessageSquare } from "lucide-react";

const promises = [
  {
    icon: ShieldCheck,
    title: "Inspected on arrival",
    body: "Every garment is photographed and tagged before cleaning. Anything questionable — special fabric, existing damage — and we text you first.",
  },
  {
    icon: RefreshCw,
    title: "Re-clean for free",
    body: "Not happy with how something turned out? Send it back within 48 hours and we'll re-clean it on us, no questions asked.",
  },
  {
    icon: HandCoins,
    title: "Damage or loss policy",
    body: "In the rare case we damage or lose an item, we reimburse up to 10× the cleaning charge per piece, up to fair replacement value.",
  },
  {
    icon: MessageSquare,
    title: "A real human, always",
    body: "Text or call (682) 260-0951 anytime — you'll reach our team, not a chatbot. Most replies in under 15 minutes during business hours.",
  },
];

export function Guarantee() {
  return (
    <section id="guarantee" className="bg-secondary/40 py-20 md:py-28">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Our promise
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Treated like it's our own closet.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Trust is the whole business. Here's exactly what happens when you
            hand us your clothes — and what we'll do if something ever goes wrong.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
