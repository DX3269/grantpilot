import { Link } from "@tanstack/react-router";
import { Logo } from "./nav";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            AI-powered funding discovery for startups, nonprofits, researchers, and innovators.
          </p>
        </div>
        <FooterCol title="Product" links={["Features", "Pricing", "Changelog", "Roadmap"]} />
        <FooterCol title="Company" links={["About", "Customers", "Careers", "Contact"]} />
        <FooterCol title="Resources" links={["Blog", "Help center", "API docs", "Security"]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} GrantPilot, Inc. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-foreground">Sign in</Link>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold">{title}</div>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}><a href="#" className="transition hover:text-foreground">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
