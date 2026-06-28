import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { calendarEvents } from "@/lib/mock-data";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/app/calendar")({
  head: () => ({ meta: [{ title: "Calendar — GrantPilot" }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const days = Array.from({ length: 35 }, (_, i) => i - 2);
  const types: Record<string, string> = {
    deadline: "bg-destructive/15 text-destructive",
    meeting: "bg-primary/15 text-primary",
    submission: "bg-success/15 text-success",
  };
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Funding calendar" subtitle="Deadlines, meetings, and submissions in one view" />
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-border hover:bg-accent"><ChevronLeft className="h-4 w-4" /></button>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-border hover:bg-accent"><ChevronRight className="h-4 w-4" /></button>
            <div className="ml-2 font-display text-lg font-semibold">March 2026</div>
          </div>
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive" /> Deadlines</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Meetings</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /> Submissions</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-7 gap-1 text-xs text-muted-foreground">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => <div key={d} className="px-2 py-1 text-center font-semibold">{d}</div>)}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1">
          {days.map((d, i) => {
            const valid = d > 0 && d <= 31;
            const ev = calendarEvents.find((e) => e.date === d);
            return (
              <div key={i} className={`min-h-[88px] rounded-lg border border-border p-2 text-xs ${valid ? "bg-card" : "bg-card/30"}`}>
                <div className={`font-semibold ${valid ? "" : "text-muted-foreground/40"}`}>{valid ? d : ""}</div>
                {ev && <div className={`mt-1.5 rounded-md px-1.5 py-1 ${types[ev.type]} text-[10px] font-medium`}>{ev.title}</div>}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
