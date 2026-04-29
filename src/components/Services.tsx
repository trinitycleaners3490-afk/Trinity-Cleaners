import dryCleaning from "@/assets/dry-cleaning.jpg";
import washFold from "@/assets/wash-fold.jpg";
import linens from "@/assets/linens.jpg";
import alterations from "@/assets/alterations.jpg";

const services = [
  {
    img: washFold,
    title: "Wash & Fold",
    text: "Everyday laundry sorted by color and fabric, washed to your preferences, neatly folded.",
    price: "From $1.95 / lb",
  },
  {
    img: dryCleaning,
    title: "Dry Cleaning",
    text: "Suits, dresses, and delicates cleaned with eco-conscious solvents and expert pressing.",
    price: "From $0.95 / shirt",
  },
  {
    img: alterations,
    title: "Alterations & Tailoring",
    text: "Hems, take-ins, zipper repairs and bespoke adjustments by our in-house master tailor.",
    price: "From $12 / hem",
  },
  {
    img: linens,
    title: "Linens & Bedding",
    text: "Comforters, duvets, and fine linens — properly washed, dried, and crisply folded.",
    price: "From $25 / comforter",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-tight">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Services
            </p>
            <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
              If it's fabric, we handle it.
            </h2>
          </div>
          <a
            href="#schedule"
            className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            See full price list →
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={`${s.title} service in Carrollton, TX`}
                  width={900}
                  height={1100}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl text-foreground">{s.title}</h3>
                  <span className="text-xs font-medium text-muted-foreground">{s.price}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
