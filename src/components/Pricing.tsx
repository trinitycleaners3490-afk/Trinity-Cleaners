const rows = [
  ["Shirt (laundered)", "$1.95", "$0.95"],
  ["Shirt – heavy starch", "$2.00", "$1.45"],
  ["Pants / Slacks", "$5.95", "$4.50"],
  ["Two-piece suit", "$11.95", "$9.95"],
  ["Dress", "$10.95", "$8.50"],
  ["Blouse", "$8.95", "$6.67"],
  ["Sweater", "$10.99", "$6.99"],
  ["Comforter (queen)", "$25.00", "$19.95"],
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container-tight">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Honest pricing
            </p>
            <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
              No surprises. Ever.
            </h2>
          </div>
          <p className="text-muted-foreground md:text-right">
            We just dropped prices by <span className="font-semibold text-foreground">$3.00</span> across the entire menu — permanently.
            Join CarryClub for the lowest rates.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-foreground">
              <tr>
                <th className="px-6 py-4 font-display text-base font-medium">Garment</th>
                <th className="px-6 py-4 font-display text-base font-medium">Standard</th>
                <th className="px-6 py-4 font-display text-base font-medium">CarryClub</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row[0]} className={i % 2 ? "bg-background" : "bg-card"}>
                  <td className="px-6 py-4 text-foreground">{row[0]}</td>
                  <td className="px-6 py-4 text-muted-foreground">{row[1]}</td>
                  <td className="px-6 py-4 font-semibold text-foreground">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Need a quote on something not listed? <a href="#schedule" className="font-medium text-foreground underline">Just ask</a> — we clean almost anything.
        </p>
      </div>
    </section>
  );
}
