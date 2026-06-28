import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { notifications } from "@/lib/mock-data";
import { Sparkles, Clock, RefreshCw, FileText, Bell } from "lucide-react";

export const Route = createFileRoute("/app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — GrantPilot" }] }),
  component: Notifications,
});

const iconFor: Record<string, React.ReactNode> = {
  match: <Sparkles className="h-4 w-4" />,
  deadline: <Clock className="h-4 w-4" />,
  status: <RefreshCw className="h-4 w-4" />,
  document: <FileText className="h-4 w-4" />,
};

function Notifications() {
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Notifications" subtitle="Stay on top of matches, deadlines, and status changes" action={
        <button className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium transition hover:bg-accent">Mark all read</button>
      } />
      <Card className="p-0">
        <ul className="divide-y divide-border">
          {notifications.map((n) => (
            <li key={n.id} className="flex items-start gap-3 px-5 py-4 transition hover:bg-accent/30">
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${n.unread ? "gradient-primary text-white" : "bg-muted text-muted-foreground"}`}>
                {iconFor[n.type] ?? <Bell className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-sm font-semibold">{n.title}</div>
                  {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </div>
                <div className="text-sm text-muted-foreground">{n.desc}</div>
              </div>
              <div className="shrink-0 text-xs text-muted-foreground">{n.time}</div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
