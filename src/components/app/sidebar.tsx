import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Compass, Sparkles, Bookmark, Kanban, FolderLock, Calendar, Bell, Bot, Building2, Settings, LogOut, Shield } from "lucide-react";
import { Logo } from "@/components/landing/nav";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean };
const items: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/discover", label: "Discover Grants", icon: Compass },
  { to: "/app/recommended", label: "Recommended", icon: Sparkles },
  { to: "/app/saved", label: "Saved Grants", icon: Bookmark },
  { to: "/app/applications", label: "Applications", icon: Kanban },
  { to: "/app/documents", label: "Documents", icon: FolderLock },
  { to: "/app/calendar", label: "Calendar", icon: Calendar },
  { to: "/app/notifications", label: "Notifications", icon: Bell },
  { to: "/app/copilot", label: "AI Copilot", icon: Bot },
  { to: "/app/organization", label: "Organization", icon: Building2 },
  { to: "/app/admin", label: "Admin", icon: Shield },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="px-5 py-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-0.5 px-3">
        {items.map((it) => {
          const active = it.exact ? pathname === it.to : pathname.startsWith(it.to);
          return (
            <Link
              key={it.to}
              to={it.to as "/app"}
              className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                active
                  ? "gradient-primary text-white shadow-glow"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <it.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{it.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <Link to="/" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground transition hover:bg-sidebar-accent">
          <LogOut className="h-4 w-4" /> Logout
        </Link>
      </div>
    </aside>
  );
}
