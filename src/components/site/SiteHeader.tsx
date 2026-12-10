import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const navItems = [
  { label: "Home", to: "/", hash: undefined },
  { label: "Explore Town", to: "/", hash: "town" },
  { label: "Digital Shop", to: "/shop", hash: undefined },
  { label: "Digital Tools", to: "/tools", hash: undefined },
  { label: "Affiliate Market", to: "/affiliate", hash: undefined },
  { label: "Parent Corner", to: "/parents", hash: undefined },
  { label: "Freebies", to: "/freebies", hash: undefined },
  { label: "About", to: "/about", hash: undefined },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const linkCls = "rounded-full px-3 py-2 text-sm font-bold text-foreground/80 transition-colors hover:bg-secondary/60 hover:text-foreground";
  const activeCls = "bg-secondary text-secondary-foreground";
  const items = navItems.map((n) => (
    <Link
      key={n.label}
      to={n.to}
      {...(n.hash ? { hash: n.hash } : {})}
      onClick={() => setOpen(false)}
      className={linkCls}
      activeOptions={{ exact: true, includeHash: Boolean(n.hash) }}
      activeProps={n.hash || n.to === "/" ? {} : { className: activeCls }}
    >
      {n.label}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-secondary font-display text-lg font-bold text-primary shadow-soft">A</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold text-primary">Adieska Digital Town</span>
            <span className="block truncate text-[11px] font-semibold text-muted-foreground">by Adieska17 Studio</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">{items}</nav>
        <button className="grid size-11 place-items-center rounded-full bg-secondary text-secondary-foreground xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="flex flex-col gap-1 border-t border-border bg-background px-4 py-3 xl:hidden" aria-label="Mobile">{items}</nav>}
    </header>
  );
}
