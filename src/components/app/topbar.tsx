import { Search, Bell, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/landing/nav";

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <button onClick={onMenu} className="grid h-9 w-9 place-items-center rounded-lg border border-border lg:hidden">
        <Menu className="h-4 w-4" />
      </button>
      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Search grants, applications, documents…"
          className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-12 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <kbd className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">⌘K</kbd>
      </div>
      <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-border transition hover:bg-accent">
        <Bell className="h-4 w-4" />
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
      </button>
      <ThemeToggle />
      <div className="gradient-primary grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white shadow-glow">AL</div>
    </header>
  );
}
