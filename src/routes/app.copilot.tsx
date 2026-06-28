import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card } from "@/components/app/ui";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/copilot")({
  head: () => ({ meta: [{ title: "AI Copilot — GrantPilot" }] }),
  component: Copilot,
});

type Msg = { role: "user" | "assistant"; text: string };

const seed: Msg[] = [
  { role: "assistant", text: "Hi Ada — I'm your funding copilot. Ask me anything about grants, eligibility, drafts, or strategy." },
  { role: "user", text: "What grants match my organization closing this month?" },
  { role: "assistant", text: "You have 4 high-match grants closing in the next 30 days:\n\n1. Gates Global Health Challenge — $100K, 6 days left, 81% match\n2. Knight Foundation Civic Innovation — $250K, 14 days left, 65% match\n3. NSF SBIR Phase I — $275K, 18 days left, 94% match\n4. Y Combinator W26 — $500K, 31 days left, 76% match\n\nWant me to draft an executive summary for any of these?" },
];

const suggestions = [
  "What grants match my organization?",
  "Why am I not eligible for X?",
  "Summarize this funding opportunity",
  "What documents am I missing?",
  "Create a proposal draft",
  "Which grants close this month?",
];

function Copilot() {
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [
      ...m,
      { role: "user", text },
      { role: "assistant", text: "Let me look into that. Based on your profile and recent activity, here's what I found…\n\n• Top match: NSF SBIR Phase I (94%)\n• Recommended next step: review eligibility and start the executive summary\n• Estimated effort: 40-60 hours\n\nWould you like me to draft the executive summary now?" },
    ]);
    setInput("");
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col p-4 md:p-6 lg:p-8">
      <PageHeader title="AI funding copilot" subtitle="Your private grant strategist, on demand" />

      <Card className="mt-6 flex flex-1 flex-col overflow-hidden p-0">
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${m.role === "assistant" ? "gradient-primary text-white shadow-glow" : "bg-muted"}`}>
                {m.role === "assistant" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div className={`max-w-[75%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm ${m.role === "assistant" ? "bg-muted" : "gradient-primary text-white"}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button key={s} onClick={() => send(s)} className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs transition hover:bg-accent">
                <Sparkles className="h-3 w-3 text-primary" /> {s}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your copilot anything…"
              className="h-11 flex-1 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <button type="submit" className="gradient-primary grid h-11 w-11 place-items-center rounded-xl text-white shadow-glow">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </Card>
    </div>
  );
}
