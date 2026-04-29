import { useState } from "react";
import { Check, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const TIME_WINDOWS = [
  "7:00 AM – 9:00 AM",
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "1:00 PM – 3:00 PM",
  "3:00 PM – 5:00 PM",
  "5:00 PM – 7:00 PM",
];

export function ScheduleForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pickupDate, setPickupDate] = useState<Date | undefined>();
  const [pickupWindow, setPickupWindow] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (id: string) =>
      (form.elements.namedItem(id) as HTMLInputElement | HTMLSelectElement | null)?.value ?? "";

    const data = new FormData();
    data.append("entry.564904362", get("name"));
    data.append("entry.1318645395", get("phone"));
    data.append("entry.1924534970", get("address"));
    if (pickupDate) {
      data.append("entry.1049071252_year", String(pickupDate.getFullYear()));
      data.append("entry.1049071252_month", String(pickupDate.getMonth() + 1));
      data.append("entry.1049071252_day", String(pickupDate.getDate()));
    }
    data.append("entry.451291902", pickupWindow);
    data.append("entry.484191427", get("packages"));
    data.append("entry.1841247648", get("frequency"));
    data.append("entry.1875310565", get("service"));
    data.append("entry.889087190", get("instructions"));

    // Fire-and-forget; Google Forms doesn't allow CORS reads but accepts the POST.
    fetch(
      "https://docs.google.com/forms/d/e/1FAIpQLSfUo3nljgi8DZXDQFtwcmI4zfrNSxGX55_l2Z5ruDAvc2hdkw/formResponse",
      { method: "POST", mode: "no-cors", body: data }
    ).catch(() => {});

    setSubmitted(true);
  }

  return (
    <section id="schedule" className="bg-secondary/50 py-20 md:py-28">
      <div className="container-tight grid items-start gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Schedule pickup
          </p>
          <h2 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
            Your laundry days are over.
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">
            Pick a date, choose a 2-hour window, and we'll text you a confirmation
            within minutes. Free pickup &amp; delivery anywhere in Carrollton
            and surrounding DFW.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-foreground">
            {["No subscription required", "First pickup is risk-free", "Cancel or reschedule anytime"].map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint text-primary">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-elevated)] sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-primary">
                  <Check className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-2xl text-foreground">You're all set.</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  We'll text you shortly to confirm your{" "}
                  {pickupDate ? format(pickupDate, "EEEE, MMM d") : "pickup"}{" "}
                  {pickupWindow && `(${pickupWindow})`} pickup. Need us sooner?
                  Call <a href="tel:+16822600951" className="font-medium text-foreground underline">(682) 260-0951</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" id="name" required placeholder="Jane Doe" />
                  <Field label="Phone" id="phone" type="tel" required placeholder="(214) 555-0123" />
                </div>
                <Field label="Pickup address" id="address" required placeholder="Street, City, ZIP" />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-foreground">
                      Pickup date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className={cn(
                            "mt-2 flex h-12 w-full items-center justify-between rounded-xl border border-input bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30",
                            !pickupDate && "text-muted-foreground"
                          )}
                        >
                          {pickupDate ? format(pickupDate, "EEE, MMM d") : "Choose a date"}
                          <CalendarIcon className="h-4 w-4 opacity-60" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={pickupDate}
                          onSelect={setPickupDate}
                          disabled={(date) => {
                            const today = new Date();
                            today.setHours(0, 0, 0, 0);
                            const max = new Date();
                            max.setDate(max.getDate() + 30);
                            return date < today || date > max || date.getDay() === 0;
                          }}
                          initialFocus
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                    <input type="hidden" name="pickupDate" value={pickupDate ? pickupDate.toISOString() : ""} required />
                  </div>

                  <div>
                    <label htmlFor="window" className="block text-sm font-medium text-foreground">
                      Time window
                    </label>
                    <select
                      id="window"
                      name="window"
                      required
                      value={pickupWindow}
                      onChange={(e) => setPickupWindow(e.target.value)}
                      className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="" disabled>Choose a window</option>
                      {TIME_WINDOWS.map((w) => (
                        <option key={w} value={w}>{w}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="frequency" className="block text-sm font-medium text-foreground">Frequency</label>
                    <select
                      id="frequency"
                      defaultValue="Weekly (best value)"
                      className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option>Weekly (best value)</option>
                      <option>Bi-weekly</option>
                      <option>Monthly</option>
                      <option>Just once</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground">Service</label>
                    <select
                      id="service"
                      className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option>Wash &amp; Fold</option>
                      <option>Dry Cleaning</option>
                      <option>Linens &amp; Bedding</option>
                      <option>Mixed / not sure</option>
                    </select>
                  </div>
                </div>
                <Field label="Number of packages" id="packages" type="number" placeholder="e.g. 2" />
                <div>
                  <label htmlFor="instructions" className="block text-sm font-medium text-foreground">
                    Special instructions (optional)
                  </label>
                  <textarea
                    id="instructions"
                    name="instructions"
                    rows={3}
                    placeholder="Gate code, floor number, etc."
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:opacity-90"
                >
                  Schedule My Pickup →
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Prefer to talk? <a className="font-medium text-foreground underline" href="tel:+16822600951">Call</a> or{" "}
                  <a className="font-medium text-foreground underline" href="https://wa.me/16822600951">WhatsApp</a> us.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, id, type = "text", required, placeholder,
}: { label: string; id: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
      />
    </div>
  );
}
