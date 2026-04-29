import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Services } from "@/components/Services";
import { WeekendBack } from "@/components/WeekendBack";
import { Trust } from "@/components/Trust";
import { Occasions } from "@/components/Occasions";
import { YourRules } from "@/components/YourRules";
import { Testimonials } from "@/components/Testimonials";
import { Guarantee } from "@/components/Guarantee";
import { About } from "@/components/About";
import { Pricing } from "@/components/Pricing";
import { ScheduleForm } from "@/components/ScheduleForm";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { WelcomePopup } from "@/components/WelcomePopup";
import { ThursdayPopup } from "@/components/ThursdayPopup";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <WeekendBack />
        <Occasions />
        <Trust />
        <YourRules />
        <Guarantee />
        <Testimonials />
        <About />
        <Pricing />
        <ScheduleForm />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
      <WelcomePopup />
      <ThursdayPopup force />
    </div>
  );
}
