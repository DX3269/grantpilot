import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Badge } from "@/components/app/ui";
import { applications, kanbanColumns } from "@/lib/mock-data";
import { Calendar, Flag } from "lucide-react";

export const Route = createFileRoute("/app/applications")({
  head: () => ({ meta: [{ title: "Applications — GrantPilot" }] }),
  component: Applications,
});

const tones: Record<string, "default" | "primary" | "success" | "warning" | "destructive"> = {
  Interested: "default", Preparing: "warning", Submitted: "primary",
  "Under Review": "primary", Interview: "warning", Approved: "success", Rejected: "destructive",
};

function Applications() {
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Applications" subtitle="Drag-and-drop pipeline view of every grant application" />
      <div className="overflow-x-auto pb-4">
        <div className="grid min-w-max grid-flow-col auto-cols-[280px] gap-4">
          {kanbanColumns.map((col) => {
            const items = applications.filter((a) => a.status === col);
            return (
              <div key={col} className="rounded-2xl border border-border bg-card/50 p-3">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <Badge tone={tones[col]}>{col}</Badge>
                    <span className="text-xs text-muted-foreground">{items.length}</span>
                  </div>
                  <button className="text-xs text-muted-foreground hover:text-foreground">+ Add</button>
                </div>
                <div className="mt-3 space-y-2">
                  {items.map((a) => (
                    <div key={a.id} className="rounded-xl border border-border bg-card p-3 shadow-card transition hover:shadow-elegant">
                      <div className="text-sm font-semibold">{a.grantName}</div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" /> {a.deadline}
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div className="gradient-primary h-full" style={{ width: `${a.progress}%` }} />
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className={`flex items-center gap-1 ${a.priority === "High" ? "text-destructive" : a.priority === "Medium" ? "text-warning-foreground" : "text-muted-foreground"}`}>
                          <Flag className="h-3 w-3" /> {a.priority}
                        </span>
                        <span className="text-muted-foreground">{a.progress}%</span>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">No applications</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
