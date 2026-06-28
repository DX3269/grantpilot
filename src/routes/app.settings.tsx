import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { useState } from "react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — GrantPilot" }] }),
  component: Settings,
});

const tabs = ["Profile", "Organization", "Theme", "Language", "Notifications", "Subscription", "Billing", "API Keys", "Security"] as const;

function Settings() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Profile");
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Settings" subtitle="Manage your account, workspace, and billing" />
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <Card className="p-2">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`flex w-full rounded-lg px-3 py-2 text-left text-sm transition ${tab === t ? "gradient-primary text-white shadow-glow" : "hover:bg-accent"}`}>
              {t}
            </button>
          ))}
        </Card>
        <Card>
          <div className="font-display text-lg font-semibold">{tab}</div>
          <p className="mt-1 text-sm text-muted-foreground">
            {tab === "Profile" && "Manage your name, email, and personal info."}
            {tab === "Organization" && "Edit your organization details and team."}
            {tab === "Theme" && "Choose between light and dark appearances."}
            {tab === "Language" && "Pick your preferred language and locale."}
            {tab === "Notifications" && "Decide what updates land in your inbox and in-app."}
            {tab === "Subscription" && "View and change your GrantPilot plan."}
            {tab === "Billing" && "Manage payment methods and invoices."}
            {tab === "API Keys" && "Create keys to integrate GrantPilot with your stack."}
            {tab === "Security" && "Two-factor auth, sessions, and audit log."}
          </p>
          <div className="mt-6 grid gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-border p-4">
                <div>
                  <div className="text-sm font-semibold">Setting {i}</div>
                  <div className="text-xs text-muted-foreground">A short helpful description of this preference.</div>
                </div>
                <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-accent">Configure</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
