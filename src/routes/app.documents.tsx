import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { documents, folders } from "@/lib/mock-data";
import { Folder, FileText, Upload, MoreVertical, Eye, Download } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/documents")({
  head: () => ({ meta: [{ title: "Documents — GrantPilot" }] }),
  component: Documents,
});

function Documents() {
  const [active, setActive] = useState<string | null>(null);
  const list = active ? documents.filter((d) => d.folder === active) : documents;
  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      <PageHeader
        title="Document vault"
        subtitle="Securely organize every file you need for funding applications"
        action={
          <button className="gradient-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-glow">
            <Upload className="h-4 w-4" /> Upload
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <Card className="p-3">
          <div className="px-2 text-xs font-semibold text-muted-foreground">Folders</div>
          <button onClick={() => setActive(null)} className={`mt-2 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${active === null ? "bg-accent" : "hover:bg-accent/50"}`}>
            <Folder className="h-4 w-4 text-primary" /> All files <span className="ml-auto text-xs text-muted-foreground">{documents.length}</span>
          </button>
          {folders.map((f) => (
            <button key={f} onClick={() => setActive(f)} className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${active === f ? "bg-accent" : "hover:bg-accent/50"}`}>
              <Folder className="h-4 w-4 text-muted-foreground" /> <span className="truncate">{f}</span>
            </button>
          ))}
        </Card>

        <Card className="overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Folder</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((d) => (
                <tr key={d.id} className="text-sm transition hover:bg-accent/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" /></div>
                      <span className="font-medium">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{d.folder}</td>
                  <td className="px-4 py-3 text-muted-foreground">{d.size}</td>
                  <td className="px-4 py-3 text-muted-foreground">{d.updated}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button className="grid h-7 w-7 place-items-center rounded-md hover:bg-accent"><Eye className="h-3.5 w-3.5" /></button>
                      <button className="grid h-7 w-7 place-items-center rounded-md hover:bg-accent"><Download className="h-3.5 w-3.5" /></button>
                      <button className="grid h-7 w-7 place-items-center rounded-md hover:bg-accent"><MoreVertical className="h-3.5 w-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
