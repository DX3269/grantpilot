import { Link } from "@tanstack/react-router";
import { ArrowRight, PlayCircle, Sparkles, TrendingUp, Clock, Target, CheckCircle2, Globe2, Award, Trophy } from "lucide-react";

export function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="animate-fade-in-up">
          <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>AI-powered funding intelligence</span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground" />
            <span className="text-muted-foreground">Now in 70+ countries</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Stop searching.
            <br />
            <span className="gradient-text">Start getting funded.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            GrantPilot helps startups, nonprofits, researchers, and businesses discover funding with AI-powered matching, eligibility analysis, proposal assistance, and deadline tracking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="gradient-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <button className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:bg-accent">
              <PlayCircle className="h-4 w-4 text-primary" /> Watch demo
            </button>
          </div>
          <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> Free 14-day trial</div>
            <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> No credit card</div>
            <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> Cancel anytime</div>
          </div>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <div className="relative animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
      <div className="gradient-primary absolute -inset-4 rounded-3xl opacity-30 blur-3xl" />
      <div className="glass-strong relative rounded-3xl p-5 shadow-elegant">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>
          <div className="text-xs text-muted-foreground">app.grantpilot.io/dashboard</div>
          <div className="w-12" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <MetricCard icon={<Target className="h-4 w-4" />} label="AI Match Score" value="94%" sub="+12 this week" tone="primary" />
          <MetricCard icon={<TrendingUp className="h-4 w-4" />} label="Success Rate" value="38%" sub="industry avg 12%" tone="success" />
        </div>

        <div className="mt-3 rounded-xl border border-border bg-card/50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">Recommended grants</span>
            <span className="text-xs text-muted-foreground">9 new</span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {[
              { name: "NSF SBIR Phase I", org: "National Science Foundation", amt: "$275K", match: 94 },
              { name: "EIC Accelerator", org: "European Innovation Council", amt: "€2.5M", match: 88 },
              { name: "Gates Global Health", org: "Gates Foundation", amt: "$100K", match: 81 },
            ].map((g) => (
              <li key={g.name} className="flex items-center justify-between rounded-lg px-2 py-1.5 transition hover:bg-accent/50">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{g.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{g.org}</div>
                </div>
                <div className="ml-3 flex shrink-0 items-center gap-2">
                  <span className="text-sm font-semibold">{g.amt}</span>
                  <span className="gradient-primary rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white">{g.match}%</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-3">
          <MiniStat icon={<Clock className="h-3.5 w-3.5" />} label="Deadlines" value="6" />
          <MiniStat icon={<Award className="h-3.5 w-3.5" />} label="Pipeline" value="$4.2M" />
          <MiniStat icon={<Trophy className="h-3.5 w-3.5" />} label="Won" value="$680K" />
        </div>
      </div>

      <div className="glass absolute -left-6 -bottom-6 hidden animate-float rounded-2xl px-4 py-3 shadow-elegant md:flex md:items-center md:gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-success/15 text-success">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <div>
          <div className="text-xs font-semibold">Eligibility passed</div>
          <div className="text-[11px] text-muted-foreground">NSF SBIR — 94% match</div>
        </div>
      </div>
      <div className="glass absolute -right-4 top-12 hidden animate-float rounded-2xl px-4 py-3 shadow-elegant md:flex md:items-center md:gap-3" style={{ animationDelay: "1s" }}>
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
          <Globe2 className="h-4 w-4" />
        </div>
        <div>
          <div className="text-xs font-semibold">+1,284 new grants</div>
          <div className="text-[11px] text-muted-foreground">across 12 countries</div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, sub, tone }: { icon: React.ReactNode; label: string; value: string; sub: string; tone: "primary" | "success" }) {
  return (
    <div className="rounded-xl border border-border bg-card/50 p-3.5">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className={tone === "primary" ? "text-primary" : "text-success"}>{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-2xl font-bold">{value}</div>
      <div className="text-[11px] text-muted-foreground">{sub}</div>
    </div>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card/50 p-2.5">
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">{icon}{label}</div>
      <div className="mt-0.5 text-base font-bold">{value}</div>
    </div>
  );
}

