import { CheckCircle2 } from "lucide-react";
import yourRules from "@/assets/your-rules.jpg";

const rules = [
  "Your detergent preferences? Written down and followed every time.",
  "Hot wash, cold rinse, gentle cycle — whatever you need, we remember it.",
  "Every order handled like it's the only one we have.",
];

const captions = ["Family", "Office days", "Date nights"];

export function YourRules() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Your closet, your rules
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            You set the rules.{" "}
            <span className="italic text-thursday-red">We execute them perfectly.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            From the school run to the corner office to candlelit dinners —
            Carrollton families trust Trinity to show up fresh, pressed and on time.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-thursday-red/10 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-elevated)]">
            <img
              src={yourRules}
              alt="Trinity Cleaners customers across Carrollton: a family at home, a professional on her way to the office, and a couple on a date night"
              width={1920}
              height={1664}
              loading="lazy"
              className="aspect-[1920/1664] w-full object-cover"
            />
          </div>

          <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-sm">
            {captions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <ul className="space-y-4">
            {rules.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-thursday-red" aria-hidden />
                <span className="text-base leading-relaxed text-foreground/85">{r}</span>
              </li>
            ))}
          </ul>

          <blockquote className="border-l-2 border-thursday-red pl-5">
            <p className="font-display text-xl leading-snug text-foreground sm:text-2xl">
              Most cleaners guess. We ask, we remember, and we repeat — exactly
              the way you like it.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
