import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { FieldLabel, Input } from "@/components/auth/auth-layout";
import { Save } from "lucide-react";

export const Route = createFileRoute("/app/organization")({
  head: () => ({ meta: [{ title: "Organization profile — GrantPilot" }] }),
  component: Organization,
});

function Organization() {
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader title="Organization profile" subtitle="The richer the profile, the better the AI matching" action={
        <button className="gradient-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-glow"><Save className="h-4 w-4" /> Save changes</button>
      } />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <div className="font-display text-lg font-semibold">About</div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Organization name" defaultValue="Atomic Robotics, Inc." />
              <Field label="Website" defaultValue="atomicrobotics.com" />
              <Field label="Country" defaultValue="United States" />
              <Field label="State / region" defaultValue="California" />
              <Field label="Industry" defaultValue="Robotics & AI" />
              <Field label="Company size" defaultValue="11-50 employees" />
              <Field label="Annual revenue" defaultValue="$1M - $5M" />
              <Field label="Funding stage" defaultValue="Series A" />
            </div>
          </Card>

          <Card>
            <div className="font-display text-lg font-semibold">Mission</div>
            <div className="mt-3">
              <FieldLabel>Mission statement</FieldLabel>
              <textarea rows={4} defaultValue="We build autonomous robotics for industrial inspection in hazardous environments, reducing risk to human workers while improving uptime." className="w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="mt-4">
              <FieldLabel>Research areas / technology focus</FieldLabel>
              <Input defaultValue="Computer vision, SLAM, multi-agent systems, edge AI" />
            </div>
            <div className="mt-4">
              <FieldLabel>Previous grants won</FieldLabel>
              <Input defaultValue="NSF SBIR Phase I (2024), DOE Hardware Challenge (2023)" />
            </div>
          </Card>
        </div>

        <Card>
          <div className="font-display text-lg font-semibold">Identity & affiliations</div>
          <div className="mt-4 space-y-3 text-sm">
            <Toggle label="University affiliation" checked={false} />
            <Toggle label="Women founded" checked={false} />
            <Toggle label="Minority founded" checked={true} />
            <Toggle label="Nonprofit" checked={false} />
          </div>
          <div className="mt-6 border-t border-border pt-5">
            <FieldLabel>Organization type</FieldLabel>
            <select className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm">
              <option>For-profit corporation</option><option>Nonprofit</option><option>University</option><option>Research institute</option>
            </select>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <Input defaultValue={defaultValue} />
    </div>
  );
}

function Toggle({ label, checked }: { label: string; checked: boolean }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border p-3">
      <span>{label}</span>
      <span className={`relative h-5 w-9 rounded-full transition ${checked ? "gradient-primary" : "bg-muted"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${checked ? "left-[18px]" : "left-0.5"}`} />
      </span>
    </label>
  );
}
