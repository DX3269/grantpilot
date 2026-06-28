import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/app/ui";
import { grants } from "@/lib/mock-data";
import { ExternalLink, FileText, Sparkles, CheckCircle2, ArrowLeft, Bookmark, Send, Building2, MapPin, Calendar, Award } from "lucide-react";

export const Route = createFileRoute("/app/grants/$id")({
  head: () => ({ meta: [{ title: "Grant details — GrantPilot" }] }),
  component: GrantDetails,
});

function GrantDetails() {
  const { id } = useParams({ from: "/app/grants/$id" });
  const g = grants.find((x) => x.id === id) ?? grants[0];

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <Link to="/app/discover" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to discover
      </Link>

      <PageHeader
        title={g.name}
        subtitle={`${g.organization} · ${g.country}`}
        action={
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium transition hover:bg-accent">
              <Bookmark className="h-4 w-4" /> Save
            </button>
            <button className="gradient-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-glow">
              <Send className="h-4 w-4" /> Start application
            </button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="primary">{g.type}</Badge>
              {g.tags.map((t) => <Badge key={t}>{t}</Badge>)}
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold">Description</h2>
            <p className="mt-2 text-sm text-muted-foreground">{g.description} This program is open to qualified applicants with a clear plan for technical execution and a credible go-to-market or impact strategy. Awards are made on a competitive, peer-reviewed basis, with rolling submissions accepted through the closing date.</p>
          </Card>

          <Card>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4" /> AI summary
            </div>
            <p className="mt-3 text-sm">
              Based on your organization profile, this grant is an <strong>excellent fit</strong>. Your team has the technical depth required, the project scope aligns with the funder's mission, and your past traction strengthens the narrative.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-xs text-muted-foreground">Match score</div>
                <div className="gradient-text mt-1 font-display text-2xl font-bold">{g.matchScore}%</div>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-xs text-muted-foreground">Win probability</div>
                <div className="mt-1 font-display text-2xl font-bold">42%</div>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-xs text-muted-foreground">Effort</div>
                <div className="mt-1 font-display text-2xl font-bold">{g.estimatedTime}</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="text-sm font-semibold">Why you qualify</div>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                {["Headquartered in an eligible country", "Organization size within funder's target range", "Technical area matches funder priorities", "Has required financial documentation"].map((r) => (
                  <li key={r} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{r}</li>
                ))}
              </ul>
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">Eligibility & who can apply</h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {["For-profit small businesses", "Less than 500 employees", "Majority owned by citizens / permanent residents", "R&D performed primarily in-country", "Principal investigator employed by applicant"].map((e) => (
                <li key={e} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{e}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">Application timeline</h2>
            <ol className="mt-4 space-y-3">
              {[
                { d: "Now", t: "Submit Letter of Intent" },
                { d: g.deadline, t: "Full proposal due" },
                { d: "+6 weeks", t: "Peer review" },
                { d: "+10 weeks", t: "Funding decision" },
                { d: "+12 weeks", t: "Award begins" },
              ].map((s, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="gradient-primary grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-white">{i + 1}</div>
                  <div className="flex-1 text-sm"><span className="font-semibold">{s.t}</span> <span className="text-muted-foreground">· {s.d}</span></div>
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">Required documents</h2>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {["Project narrative (15 pages)", "Detailed budget", "Biographical sketches", "Letters of support", "Commercialization plan", "Facilities & equipment"].map((d) => (
                <li key={d} className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" />{d}</li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">FAQs</h2>
            <div className="mt-3 space-y-3">
              {[
                ["Can I apply more than once per year?", "Yes — up to two submissions per cycle for distinct projects."],
                ["Is matching funding required?", "No matching funds are required for Phase I awards."],
                ["When are decisions announced?", "Roughly 10 weeks after the submission deadline."],
              ].map(([q, a]) => (
                <details key={q} className="rounded-xl border border-border p-3 [&_summary]:cursor-pointer">
                  <summary className="text-sm font-semibold">{q}</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card>
            <div className="flex items-center gap-3">
              <div className="gradient-primary grid h-14 w-14 place-items-center rounded-2xl text-white shadow-glow">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Funding amount</div>
                <div className="font-display text-2xl font-bold">{g.amount}</div>
              </div>
            </div>
            <div className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
              <Row icon={<Calendar className="h-4 w-4" />} k="Deadline" v={`${g.deadline} (in ${g.daysLeft} days)`} />
              <Row icon={<Building2 className="h-4 w-4" />} k="Type" v={g.type} />
              <Row icon={<MapPin className="h-4 w-4" />} k="Region" v={g.country} />
              <Row icon={<Award className="h-4 w-4" />} k="Competition" v={g.competition} />
            </div>
            <div className="mt-4 grid gap-2">
              <a href="#" className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition hover:bg-accent">
                Official website <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition hover:bg-accent">
                Application portal <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Card>

          <Card>
            <div className="text-sm font-semibold">Previous winners</div>
            <ul className="mt-3 space-y-2.5 text-sm">
              {["Atomic Robotics", "Helio Energy", "Northwind Labs", "Verdant Health"].map((w) => (
                <li key={w} className="flex items-center gap-2 text-muted-foreground">
                  <div className="grid h-7 w-7 place-items-center rounded-md bg-muted text-xs font-bold">{w[0]}</div>
                  {w}
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-muted-foreground">{icon}{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}
