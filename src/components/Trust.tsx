import { ShieldCheck, Leaf, Car, Clock, Scissors, Camera } from "lucide-react";

const items = [
  { icon: Car, title: "Skip-the-line drive-thru", text: "Drop off and pick up from your car in under 60 seconds. No parking, no waiting." },
  { icon: Scissors, title: "In-house alterations", text: "Hems, take-ins and repairs by our master tailor — right alongside your cleaning." },
  { icon: ShieldCheck, title: "Commercial-grade cleaning", text: "Your clothes never see a home washer. Trained staff, professional equipment." },
  { icon: Camera, title: "Photographed on arrival", text: "Every garment documented and inspected before cleaning. Zero surprises." },
  { icon: Leaf, title: "Eco-friendly solvents", text: "Gentler on fabrics, kinder to your skin and the planet." },
  { icon: Clock, title: "24–48 hour turnaround", text: "Most orders cleaned, pressed and back to you the very next day." },
];

export function Trust() {
  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground/60">
            Why Trinity
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            The standard your closet deserves.
          </h2>
          <p className="mt-5 text-primary-foreground/70">
            We treat every order like it's the only one we have. Pickup at your
            door, our skip-the-line drive-thru, in-house alterations and
            commercial-grade cleaning — your clothes and your time, both
            cared for.
          </p>
        </div>

        <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title}>
              <dt className="flex items-center gap-2 font-display text-lg">
                <it.icon className="h-5 w-5 text-accent" aria-hidden />
                {it.title}
              </dt>
              <dd className="mt-2 text-sm text-primary-foreground/70">{it.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
