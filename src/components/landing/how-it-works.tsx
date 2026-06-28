import { Building2, Search, ShieldCheck, FileEdit, LineChart } from "lucide-react";

const steps = [
  { icon: Building2, title: "Create your profile", desc: "Tell GrantPilot about your organization, mission, and goals." },
  { icon: Search, title: "Discover matching funding", desc: "Our AI surfaces grants ranked by fit and win probability." },
  { icon: ShieldCheck, title: "Check eligibility", desc: "Instant analysis of requirements vs. your organization profile." },
  { icon: FileEdit, title: "Draft proposals", desc: "Generate tailored sections — exec summary to budget — in minutes." },
  { icon: LineChart, title: "Track applications", desc: "Pipeline view from interested through awarded with reminders." },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-card/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">How it works</div>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
            From profile to <span className="gradient-text">funded</span> in five steps
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent md:block" />
          <ol className="grid gap-6 md:grid-cols-1">
            {steps.map((s, i) => (
              <li key={s.title} className={`flex items-start gap-5 md:w-1/2 ${i % 2 === 1 ? "md:ml-auto md:flex-row-reverse md:text-right" : ""}`}>
                <div className="gradient-primary grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-glow">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="glass flex-1 rounded-2xl p-5 shadow-card">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">Step {i + 1}</div>
                  <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
