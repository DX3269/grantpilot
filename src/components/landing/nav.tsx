import { Link } from "@tanstack/react-router";
import { Rocket } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { Sun, Moon } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 font-display font-bold text-lg ${className}`}>
      <div className="gradient-primary grid h-8 w-8 place-items-center rounded-lg shadow-glow">
        <Rocket className="h-4 w-4 text-white" strokeWidth={2.5} />
      </div>
      <span className="tracking-tight">GrantPilot</span>
    </Link>
  );
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card transition hover:bg-accent"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition hover:text-foreground">Features</a>
          <a href="#how" className="transition hover:text-foreground">How it works</a>
          <a href="#pricing" className="transition hover:text-foreground">Pricing</a>
          <a href="#stats" className="transition hover:text-foreground">Impact</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/login" className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground sm:inline-flex">
            Sign in
          </Link>
          <Link to="/register" className="gradient-primary inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:opacity-90">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
