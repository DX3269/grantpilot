import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatCard, Card, Badge } from "@/components/app/ui";
import { grants, applications, notifications } from "@/lib/mock-data";
import { Target, Bookmark, Send, Trophy, DollarSign, Clock, TrendingUp, ArrowUpRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — GrantPilot" }] }),
  component: Dashboard,
});

function Dashboard() {
  const todays = grants.slice(0, 3);
  const upcoming = [...grants].sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4);
  const inProgress = applications.filter((a) => ["Preparing", "Submitted", "Under Review"].includes(a.status)).slice(0, 4);

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <div className="hero-bg rounded-3xl border border-border p-6 shadow-card md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-muted-foreground">Good afternoon, Ada 👋</div>
            <h1 className="mt-1 font-display text-2xl font-bold md:text-3xl">
              You have <span className="gradient-text">9 new high-match grants</span> today
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">Your pipeline value just crossed $4.2M.</p>
          </div>
          <Link to="/app/discover" className="gradient-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-glow">
            <Sparkles className="h-4 w-4" /> See recommendations
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total matches" value="284" sub="+12 this week" icon={<Target className="h-4 w-4" />} />
        <StatCard label="Saved grants" value="32" sub="3 new" icon={<Bookmark className="h-4 w-4" />} tone="primary" />
        <StatCard label="Applications submitted" value="14" sub="2 under review" icon={<Send className="h-4 w-4" />} tone="success" />
        <StatCard label="Funding won" value="$680K" sub="3 awards" icon={<Trophy className="h-4 w-4" />} tone="success" />
        <StatCard label="Pipeline value" value="$4.2M" sub="across 8 apps" icon={<DollarSign className="h-4 w-4" />} />
        <StatCard label="Upcoming deadlines" value="6" sub="next 30 days" icon={<Clock className="h-4 w-4" />} tone="warning" />
        <StatCard label="Success rate" value="38%" sub="industry avg 12%" icon={<TrendingUp className="h-4 w-4" />} tone="success" />
        <StatCard label="Avg. match score" value="79%" sub="last 30 days" icon={<Target className="h-4 w-4" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">Today's recommendations</div>
              <div className="mt-1 font-display text-lg font-semibold">High-match grants for you</div>
            </div>
            <Link to="/app/recommended" className="text-xs font-medium text-primary hover:underline">View all →</Link>
          </div>
          <div className="mt-4 divide-y divide-border">
            {todays.map((g) => (
              <div key={g.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="gradient-primary grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold text-white shadow-glow">
                  {g.matchScore}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{g.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{g.organization} · {g.country}</div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="text-sm font-semibold">{g.amount}</div>
                  <div className="text-xs text-muted-foreground">in {g.daysLeft}d</div>
                </div>
                <Link to="/app/discover" className="grid h-8 w-8 place-items-center rounded-lg border border-border transition hover:bg-accent">
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">Upcoming deadlines</div>
          <div className="mt-1 font-display text-lg font-semibold">Don't miss these</div>
          <ul className="mt-4 space-y-3">
            {upcoming.map((g) => (
              <li key={g.id} className="flex items-center gap-3">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${g.daysLeft < 10 ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning-foreground"}`}>
                  {g.daysLeft}d
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{g.name}</div>
                  <div className="text-xs text-muted-foreground">{g.deadline}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">In progress</div>
              <div className="mt-1 font-display text-lg font-semibold">Applications</div>
            </div>
            <Link to="/app/applications" className="text-xs font-medium text-primary hover:underline">Open kanban →</Link>
          </div>
          <div className="mt-4 space-y-3">
            {inProgress.map((a) => (
              <div key={a.id} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{a.grantName}</div>
                    <div className="text-xs text-muted-foreground">Deadline {a.deadline} · {a.priority} priority</div>
                  </div>
                  <Badge tone={a.status === "Submitted" ? "success" : a.status === "Under Review" ? "primary" : "warning"}>{a.status}</Badge>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="gradient-primary h-full rounded-full" style={{ width: `${a.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">Activity</div>
          <div className="mt-1 font-display text-lg font-semibold">Latest updates</div>
          <ul className="mt-4 space-y-3">
            {notifications.slice(0, 5).map((n) => (
              <li key={n.id} className="flex items-start gap-3">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-muted-foreground/30"}`} />
                <div className="min-w-0">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="truncate text-xs text-muted-foreground">{n.desc} · {n.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">Funding timeline</div>
            <div className="mt-1 font-display text-lg font-semibold">Next 6 months</div>
          </div>
          <div className="flex gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-primary" /> Deadlines</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" /> Submissions</span>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-6 gap-2">
          {["Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((m, i) => {
            const heights = [40, 75, 60, 90, 50, 35];
            return (
              <div key={m} className="flex flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end gap-1">
                  <div className="gradient-primary flex-1 rounded-md transition hover:opacity-80" style={{ height: `${heights[i]}%` }} />
                  <div className="flex-1 rounded-md bg-success/60" style={{ height: `${heights[i] * 0.6}%` }} />
                </div>
                <div className="text-xs text-muted-foreground">{m}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
