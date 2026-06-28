import { Sparkles, ShieldCheck, FileText, CalendarClock, CalendarDays, Kanban, Bookmark, FolderLock, Bot, Building2, BarChart3, BellRing } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI grant matching", desc: "Personalized matches ranked by fit, funding amount, and your win probability." },
  { icon: ShieldCheck, title: "Eligibility checker", desc: "Instantly verify if your organization qualifies before you invest hours writing." },
  { icon: FileText, title: "Proposal generator", desc: "Draft full proposals — exec summary to budget — tailored to each grant." },
  { icon: CalendarClock, title: "Deadline tracker", desc: "Never miss a submission with smart reminders across every timezone." },
  { icon: CalendarDays, title: "Funding calendar", desc: "Visualize all deadlines, meetings, and review cycles in one calendar." },
  { icon: Kanban, title: "Application tracker", desc: "Kanban board from interested through approved — your whole pipeline." },
  { icon: Bookmark, title: "Saved opportunities", desc: "Bookmark grants, add tags and notes, share with your team." },
  { icon: FolderLock, title: "Document vault", desc: "Versioned storage for pitch decks, financials, and certifications." },
  { icon: Bot, title: "AI funding copilot", desc: "Ask anything — eligibility, fit, drafts, or strategy — and get an answer." },
  { icon: Building2, title: "Organization profile", desc: "One profile powers every recommendation, eligibility check, and draft." },
  { icon: BarChart3, title: "Funding analytics", desc: "Track win rate, time-to-submit, and pipeline value over time." },
  { icon: BellRing, title: "Smart notifications", desc: "Real-time alerts for new matches, status changes, and expiring docs." },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Features</div>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Everything you need to <span className="gradient-text">win funding</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From discovery to award — an end-to-end workspace for funding teams.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-elegant"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="gradient-primary absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition group-hover:opacity-25" />
              <div className="gradient-primary grid h-11 w-11 place-items-center rounded-xl text-white shadow-glow">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
