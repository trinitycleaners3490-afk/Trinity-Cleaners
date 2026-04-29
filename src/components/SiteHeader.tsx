import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container-tight flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Trinity Cleaners home">
          <Logo variant="horizontal" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="/#services" className="text-sm text-muted-foreground transition hover:text-foreground">
            Services
          </a>
          <a href="/#how" className="text-sm text-muted-foreground transition hover:text-foreground">
            How it works
          </a>
          <a href="/#pricing" className="text-sm text-muted-foreground transition hover:text-foreground">
            Pricing
          </a>
          <a href="/#faq" className="text-sm text-muted-foreground transition hover:text-foreground">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+16822600951"
            className="hidden items-center gap-2 text-sm font-medium text-foreground sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            (682) 260-0951
          </a>
          <a
            href="/#schedule"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
          >
            Schedule Pickup
          </a>
        </div>
      </div>
    </header>
  );
}
