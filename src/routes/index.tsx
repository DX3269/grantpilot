import { createFileRoute, Link } from "@tanstack/react-router";
import { LandingNav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { Footer } from "@/components/landing/footer";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GrantPilot — Find the right grants. Apply faster. Win more funding." },
      { name: "description", content: "AI-powered funding discovery platform with 100,000+ grants across 70+ countries. Smart matching, eligibility checks, and proposal drafting." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Pricing />
        <section className="px-6 py-24">
          <div className="hero-bg mx-auto max-w-5xl rounded-3xl border border-border p-12 text-center shadow-elegant md:p-16">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Ready to <span className="gradient-text">win more funding?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Join 15,000+ organizations using GrantPilot to discover and win grants faster.
            </p>
            <Link to="/register" className="gradient-primary mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">
              Start free trial <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
