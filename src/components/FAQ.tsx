const faqs = [
  {
    q: "What areas do you serve?",
    a: "We offer free pickup and delivery throughout Carrollton, Plano, Frisco, Addison, The Colony, Coppell, Lewisville, and surrounding DFW Metroplex neighborhoods.",
  },
  {
    q: "How fast is the turnaround?",
    a: "Most wash & fold and dry cleaning orders are returned within 24–48 hours. Same-day service is available on request.",
  },
  {
    q: "Do I need to be home for pickup?",
    a: "Nope. Just leave your laundry bag at your door — our driver grabs it and texts you a confirmation. Same goes for delivery.",
  },
  {
    q: "Is there a minimum order?",
    a: "No minimums on dry cleaning. Wash & fold has a small 10 lb minimum (about one kitchen-trash-bag of laundry).",
  },
  {
    q: "What if a garment needs special care?",
    a: "We photograph every item on arrival. If anything needs special attention, we text you first — nothing is cleaned without your go-ahead.",
  },
  {
    q: "How do I pay?",
    a: "Securely on file — credit/debit card. You're only charged after your clean clothes are delivered.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-secondary/40 py-20 md:py-28">
      <div className="container-tight grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Questions, answered.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Still curious? Call us at{" "}
            <a href="tel:+16822600951" className="font-medium text-foreground underline">
              (682) 260-0951
            </a>
            . A real human picks up.
          </p>
        </div>

        <div className="lg:col-span-2">
          <dl className="divide-y divide-border rounded-2xl border border-border bg-card">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-4">
                  <dt className="font-display text-lg text-foreground">{f.q}</dt>
                  <span className="mt-1 text-2xl leading-none text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
