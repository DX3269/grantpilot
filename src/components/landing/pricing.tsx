import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    desc: "Explore grants and learn the workflow.",
    features: ["10 grant matches / month", "Basic eligibility checks", "1 organization profile", "Email support"],
    cta: "Start free",
  },
  {
    name: "Starter",
    price: "$29",
    cadence: "/month",
    desc: "For solo founders and small nonprofits.",
    features: ["Unlimited grant matches", "AI eligibility checker", "10 saved grants", "Basic proposal drafts", "Deadline tracker"],
    cta: "Start Starter",
  },
  {
    name: "Professional",
    price: "$99",
    cadence: "/month",
    desc: "For teams actively pursuing funding.",
    features: ["Everything in Starter", "Unlimited AI proposals", "Application kanban", "Document vault (50 GB)", "AI funding copilot", "Priority support"],
    cta: "Start Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    desc: "For universities, accelerators, and large orgs.",
    features: ["Everything in Professional", "Unlimited team seats", "SSO & SCIM", "Custom integrations", "Dedicated success manager", "SLA & SOC2"],
    cta: "Talk to sales",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Pricing</div>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Simple pricing, <span className="gradient-text">serious leverage</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade as you grow.</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border bg-card p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-elegant ${p.popular ? "border-primary/50 shadow-glow" : "border-border"}`}
            >
              {p.popular && (
                <div className="gradient-primary absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
                  Most popular
                </div>
              )}
              <div className="text-sm font-semibold text-muted-foreground">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <div className="font-display text-4xl font-bold">{p.price}</div>
                <div className="text-sm text-muted-foreground">{p.cadence}</div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <Link
                to="/register"
                className={`mt-5 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${p.popular ? "gradient-primary text-white shadow-glow hover:opacity-90" : "border border-border bg-background hover:bg-accent"}`}
              >
                {p.cta}
              </Link>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
