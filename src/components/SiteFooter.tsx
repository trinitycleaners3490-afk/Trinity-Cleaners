import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="container-tight grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo variant="horizontal-light" />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            Carrollton's trusted dry cleaning &amp; laundry pickup service. Free
            pickup &amp; delivery across the DFW Metroplex.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base">Visit</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />3490 Rosemeade Pkwy<br />Carrollton, TX 75007</li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />Mon–Sat 7am–7pm</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
            <li><a href="tel:+16822600951" className="flex items-center gap-2 hover:text-primary-foreground"><Phone className="h-4 w-4" aria-hidden />(682) 260-0951</a></li>
            <li><a href="mailto:Trinitycleaners3490@gmail.com" className="flex items-center gap-2 hover:text-primary-foreground"><Mail className="h-4 w-4" aria-hidden />Trinitycleaners3490@gmail.com</a></li>
            <li><a href="https://wa.me/16822600951" className="hover:text-primary-foreground">WhatsApp us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-tight flex flex-col items-center justify-between gap-2 py-6 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Trinity Cleaners. Carrollton, TX.</p>
          <p>Serving Carrollton, Plano, Frisco, Addison, The Colony &amp; surrounding DFW.</p>
        </div>
      </div>
    </footer>
  );
}
