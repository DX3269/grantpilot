import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard, Card, Badge } from "@/components/app/ui";
import { Users, Building2, Award, Wallet, Activity, ServerCog } from "lucide-react";

export const Route = createFileRoute("/app/admin")({
  head: () => ({ meta: [{ title: "Admin — GrantPilot" }] }),
  component: Admin,
});

const tickets = [
  { id: "T-128", user: "ada@atomic.com", topic: "Eligibility export failing", priority: "High", status: "Open" },
  { id: "T-127", user: "kai@helio.io", topic: "Stripe billing question", priority: "Medium", status: "Open" },
  { id: "T-126", user: "noor@nw.org", topic: "Cannot upload PDF > 50MB", priority: "Low", status: "Resolved" },
];

function Admin() {
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Admin panel" subtitle="Manage users, grants, subscriptions, and system health" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Users" value="15,284" sub="+312 this week" icon={<Users className="h-4 w-4" />} />
        <StatCard label="Organizations" value="4,012" sub="+58 this week" icon={<Building2 className="h-4 w-4" />} tone="primary" />
        <StatCard label="Grants in DB" value="103,540" sub="auto-updated" icon={<Award className="h-4 w-4" />} tone="success" />
        <StatCard label="MRR" value="$184K" sub="+8% MoM" icon={<Wallet className="h-4 w-4" />} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="font-display text-lg font-semibold">Support tickets</div>
          <table className="mt-4 w-full text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr><th className="py-2">ID</th><th>User</th><th>Topic</th><th>Priority</th><th>Status</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td className="py-3 font-mono text-xs">{t.id}</td>
                  <td>{t.user}</td>
                  <td>{t.topic}</td>
                  <td><Badge tone={t.priority === "High" ? "destructive" : t.priority === "Medium" ? "warning" : "default"}>{t.priority}</Badge></td>
                  <td><Badge tone={t.status === "Open" ? "primary" : "success"}>{t.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <div className="font-display text-lg font-semibold">System status</div>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { name: "API", status: "Operational", icon: ServerCog },
              { name: "Database", status: "Operational", icon: Activity },
              { name: "AI Gateway", status: "Operational", icon: Activity },
              { name: "Storage", status: "Degraded", icon: ServerCog },
            ].map((s) => (
              <li key={s.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                <span className="flex items-center gap-2"><s.icon className="h-4 w-4 text-muted-foreground" />{s.name}</span>
                <Badge tone={s.status === "Operational" ? "success" : "warning"}>{s.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
