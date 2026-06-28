import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Card, Badge } from "@/components/app/ui";
import { grants } from "@/lib/mock-data";
import { Star, Archive, StickyNote } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/saved")({
  head: () => ({ meta: [{ title: "Saved grants — GrantPilot" }] }),
  component: Saved,
});

function Saved() {
  const [q, setQ] = useState("");
  const saved = grants.slice(0, 6).filter((g) => g.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Saved grants" subtitle="Your shortlist of opportunities" />
      <div className="flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search saved…" className="h-9 flex-1 min-w-[200px] rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        <select className="h-9 rounded-lg border border-border bg-card px-3 text-sm">
          <option>All tags</option><option>High priority</option><option>This quarter</option>
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {saved.map((g) => (
          <Card key={g.id} className="transition hover:shadow-elegant">
            <div className="flex items-start justify-between">
              <Badge tone="primary">{g.type}</Badge>
              <button className="text-warning-foreground"><Star className="h-4 w-4 fill-current" /></button>
            </div>
            <Link to="/app/grants/$id" params={{ id: g.id }} className="mt-3 block font-display text-base font-semibold hover:text-primary">{g.name}</Link>
            <div className="text-xs text-muted-foreground">{g.organization}</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {g.tags.slice(0, 3).map((t) => <Badge key={t}>{t}</Badge>)}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
              <div>
                <div className="font-display text-sm font-bold">{g.amount}</div>
                <div className="text-muted-foreground">in {g.daysLeft}d</div>
              </div>
              <div className="flex gap-1.5">
                <button className="grid h-7 w-7 place-items-center rounded-md border border-border hover:bg-accent"><StickyNote className="h-3.5 w-3.5" /></button>
                <button className="grid h-7 w-7 place-items-center rounded-md border border-border hover:bg-accent"><Archive className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
