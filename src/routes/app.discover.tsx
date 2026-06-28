import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader, Card, Badge } from "@/components/app/ui";
import { grants } from "@/lib/mock-data";
import { Search, SlidersHorizontal, MapPin, Calendar, Award, Bookmark, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/app/discover")({
  head: () => ({ meta: [{ title: "Discover grants — GrantPilot" }] }),
  component: Discover,
});

const filterGroups = [
  { name: "Type", opts: ["Government", "Private", "Foundation", "Accelerator", "Competition", "University"] },
  { name: "Focus", opts: ["Startup", "Research", "Climate", "Healthcare", "Education", "Agriculture", "Energy", "AI", "Cybersecurity", "Manufacturing", "Nonprofit"] },
  { name: "Identity", opts: ["Women Founded", "Minority Founded"] },
];
const sortOptions = ["Highest Match", "Newest", "Highest Funding", "Closest Deadline"];

function Discover() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string[]>([]);
  const [sort, setSort] = useState("Highest Match");

  const toggle = (f: string) => setActive((a) => (a.includes(f) ? a.filter((x) => x !== f) : [...a, f]));

  const results = useMemo(() => {
    let list = grants.filter((g) =>
      (!query || g.name.toLowerCase().includes(query.toLowerCase()) || g.organization.toLowerCase().includes(query.toLowerCase())) &&
      (active.length === 0 || active.some((f) => g.type === f || g.category === f || g.tags.includes(f)))
    );
    if (sort === "Highest Match") list = [...list].sort((a, b) => b.matchScore - a.matchScore);
    if (sort === "Highest Funding") list = [...list].sort((a, b) => b.amountValue - a.amountValue);
    if (sort === "Closest Deadline") list = [...list].sort((a, b) => a.daysLeft - b.daysLeft);
    return list;
  }, [query, active, sort]);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader
        title="Discover grants"
        subtitle={`${results.length} opportunities matched to your organization`}
        action={
          <div className="flex items-center gap-2">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-lg border border-border bg-card px-3 text-sm">
              {sortOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        }
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-5">
          <Card className="p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </div>
            <div className="mt-4 space-y-5">
              {filterGroups.map((g) => (
                <div key={g.name}>
                  <div className="text-xs font-semibold text-muted-foreground">{g.name}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {g.opts.map((o) => (
                      <button
                        key={o}
                        onClick={() => toggle(o)}
                        className={`rounded-md px-2 py-1 text-xs transition ${active.includes(o) ? "gradient-primary text-white shadow-glow" : "border border-border bg-background hover:bg-accent"}`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <div className="text-xs font-semibold text-muted-foreground">Funding amount</div>
                <input type="range" min={0} max={3000000} step={50000} className="mt-2 w-full accent-[color:var(--primary)]" />
                <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>$0</span><span>$3M+</span></div>
              </div>
            </div>
          </Card>
        </aside>

        <div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by grant name, organization, or keyword…"
              className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="mt-4 space-y-3">
            {results.map((g) => (
              <Card key={g.id} className="transition hover:-translate-y-0.5 hover:shadow-elegant">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge tone="primary">{g.type}</Badge>
                      <span>·</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {g.country}</span>
                    </div>
                    <Link to="/app/grants/$id" params={{ id: g.id }} className="mt-2 block font-display text-lg font-semibold hover:text-primary">
                      {g.name}
                    </Link>
                    <div className="text-sm text-muted-foreground">{g.organization}</div>
                    <p className="mt-2 text-sm text-muted-foreground">{g.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {g.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                    </div>
                  </div>
                  <div className="flex w-full shrink-0 flex-col items-end gap-2 sm:w-48">
                    <div className="gradient-primary grid h-14 w-14 place-items-center rounded-2xl text-sm font-bold text-white shadow-glow">
                      {g.matchScore}%
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl font-bold">{g.amount}</div>
                      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" /> {g.deadline} · in {g.daysLeft}d
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {g.competition} competition</span>
                    <span>·</span>
                    <span>{g.difficulty} difficulty</span>
                    <span>·</span>
                    <span>~{g.estimatedTime}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium transition hover:bg-accent">
                      <Bookmark className="h-3.5 w-3.5" /> Save
                    </button>
                    <Link to="/app/grants/$id" params={{ id: g.id }} className="gradient-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white shadow-glow">
                      View details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
