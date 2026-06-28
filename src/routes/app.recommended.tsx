import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/app/ui";
import { grants } from "@/lib/mock-data";
import { Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/app/recommended")({
  head: () => ({ meta: [{ title: "Recommended — GrantPilot" }] }),
  component: Recommended,
});

function Recommended() {
  const sorted = [...grants].sort((a, b) => b.matchScore - a.matchScore);
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Recommended for you" subtitle="Personalized matches based on your organization profile" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((g) => (
          <Card key={g.id} className="flex flex-col transition hover:-translate-y-0.5 hover:shadow-elegant">
            <div className="flex items-start justify-between gap-3">
              <Badge tone="primary">{g.type}</Badge>
              <div className="gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-xs font-bold text-white shadow-glow">
                {g.matchScore}%
              </div>
            </div>
            <Link to="/app/grants/$id" params={{ id: g.id }} className="mt-3 font-display text-lg font-semibold hover:text-primary">{g.name}</Link>
            <div className="text-sm text-muted-foreground">{g.organization}</div>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{g.description}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <div>
                <div className="font-display text-base font-bold">{g.amount}</div>
                <div className="text-xs text-muted-foreground">in {g.daysLeft} days</div>
              </div>
              <Link to="/app/grants/$id" params={{ id: g.id }} className="gradient-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white shadow-glow">
                <Sparkles className="h-3.5 w-3.5" /> View <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
