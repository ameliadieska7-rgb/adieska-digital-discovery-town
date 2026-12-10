import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { resources } from "@/components/admin/resources";
import { ResourceManager } from "@/components/admin/ResourceManager";
import { CategoryManager, MediaManager, Overview, SettingsForm } from "@/components/admin/OtherPanels";

export const Route = createFileRoute("/admin")({
  ssr: false,
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Adieska Digital Town" },
      { name: "description", content: "Kelola produk, tools, affiliate, ebook, dan artikel." },
      { property: "og:title", content: "Admin Dashboard" },
      { property: "og:description", content: "Adieska Digital Town" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

const menu = [
  { id: "overview", l: "Overview" },
  ...resources.map((r) => ({ id: r.id, l: r.label })),
  { id: "categories", l: "Kategori" },
  { id: "media", l: "Media" },
  { id: "settings", l: "Website Settings" },
];

function Admin() {
  const { tab = "overview" } = Route.useSearch();
  const navigate = useNavigate();
  const [state, setState] = useState<"loading" | "out" | "denied" | "ok">("loading");
  useEffect(() => {
    const check = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) { setState("out"); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin");
      setState(roles && roles.length > 0 ? "ok" : "denied");
    };
    void check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => { void check(); });
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (state === "out") void navigate({ to: "/login" }); }, [state, navigate]);

  if (state === "loading" || state === "out") return <p className="px-4 py-24 text-center">Memeriksa akses…</p>;
  if (state === "denied") return (
    <div className="px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-primary">Akses khusus admin</h1>
      <p className="mt-2 text-muted-foreground">Akun ini bukan administrator.</p>
      <button onClick={() => void supabase.auth.signOut()} className="mt-6 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Keluar</button>
    </div>
  );
  const res = resources.find((r) => r.id === tab);
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside>
        <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" aria-label="Admin">
          {menu.map((m) => (
            <Link key={m.id} to="/admin" search={{ tab: m.id }} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${tab === m.id ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-accent"}`}>{m.l}</Link>
          ))}
          <button onClick={() => void supabase.auth.signOut()} className="shrink-0 rounded-full px-4 py-2 text-left text-sm font-bold text-destructive">Keluar</button>
        </nav>
      </aside>
      <section>
        {res ? <ResourceManager key={res.id} r={res} /> : tab === "categories" ? <CategoryManager /> : tab === "media" ? <MediaManager /> : tab === "settings" ? <SettingsForm /> : <Overview />}
      </section>
    </div>
  );
}
