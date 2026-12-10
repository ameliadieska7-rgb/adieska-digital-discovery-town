import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { db, uploadImage } from "@/lib/admin-db";
import { settingsQuery } from "@/lib/queries";

const tables = [
  { t: "products", l: "Produk Shop" }, { t: "digital_tools", l: "Digital Tools" }, { t: "affiliate_products", l: "Affiliate" },
  { t: "ebooks", l: "Ebook" }, { t: "blog_posts", l: "Artikel" },
];

export function Overview() {
  const { data } = useQuery({
    queryKey: ["admin", "counts"],
    queryFn: () => Promise.all(tables.map(async (x) => { const { count } = await db.from(x.t).select("id", { count: "exact", head: true }); return { ...x, count: count ?? 0 }; })),
  });
  return (
    <div>
      <h2 className="text-2xl font-bold text-primary">Dashboard Overview</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {(data ?? tables.map((x) => ({ ...x, count: 0 }))).map((x) => (
          <div key={x.t} className="rounded-3xl bg-cream p-5 shadow-soft"><p className="text-sm font-bold text-muted-foreground">{x.l}</p><p className="font-display text-4xl font-bold text-primary">{x.count}</p></div>
        ))}
      </div>
    </div>
  );
}

const scopes = [{ s: "shop", l: "Digital Shop" }, { s: "tools", l: "Digital Tools" }, { s: "affiliate", l: "Affiliate" }, { s: "ebook", l: "Ebook" }, { s: "blog", l: "Blog" }];

export function CategoryManager() {
  const qc = useQueryClient();
  const [scope, setScope] = useState("shop");
  const [name, setName] = useState("");
  const { data: cats = [] } = useQuery({ queryKey: ["categories", scope], queryFn: async () => (await supabase.from("categories").select("*").eq("scope", scope).order("name")).data ?? [] });
  const refresh = () => qc.invalidateQueries({ queryKey: ["categories", scope] });
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!n || n.length > 60) { toast.error("Nama kategori 1–60 karakter"); return; }
    const { error } = await supabase.from("categories").insert({ name: n, scope });
    if (error) { toast.error(error.code === "23505" ? "Kategori sudah ada" : error.message); return; }
    setName(""); await refresh();
  };
  const del = async (id: string) => {
    if (!window.confirm("Hapus kategori ini? Item di dalamnya menjadi tanpa kategori.")) return;
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) toast.error(error.message); else await refresh();
  };
  return (
    <div>
      <h2 className="text-2xl font-bold text-primary">Category Management</h2>
      <div className="mt-4 flex flex-wrap gap-2">{scopes.map((x) => <button key={x.s} onClick={() => setScope(x.s)} className={`rounded-full px-4 py-2 text-sm font-bold ${scope === x.s ? "bg-primary text-primary-foreground" : "border border-border"}`}>{x.l}</button>)}</div>
      <form onSubmit={(e) => void add(e)} className="mt-4 flex gap-2"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kategori baru" className="h-11 flex-1 rounded-xl border border-input bg-background px-3" /><button className="rounded-full bg-primary px-5 font-bold text-primary-foreground">Tambah</button></form>
      <ul className="mt-4 flex flex-wrap gap-2">{cats.map((c) => <li key={c.id} className="flex items-center gap-2 rounded-full bg-accent py-1 pl-4 pr-1 text-sm font-semibold">{c.name}<button onClick={() => void del(c.id)} aria-label={`Hapus ${c.name}`} className="grid size-7 place-items-center rounded-full bg-card"><Trash2 className="size-3.5" /></button></li>)}</ul>
    </div>
  );
}

export function MediaManager() {
  const qc = useQueryClient();
  const { data: files = [] } = useQuery({
    queryKey: ["admin", "media"],
    queryFn: async () => {
      const { data } = await supabase.storage.from("media").list("", { limit: 200, sortBy: { column: "created_at", order: "desc" } });
      const items = (data ?? []).filter((f) => f.id);
      if (items.length === 0) return [];
      const { data: urls } = await supabase.storage.from("media").createSignedUrls(items.map((f) => f.name), 3600);
      return items.map((f, i) => ({ name: f.name, url: urls?.[i]?.signedUrl ?? "" }));
    },
  });
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin", "media"] });
  const upload = async (file: File | undefined) => {
    if (!file) return;
    try { await uploadImage(file); toast.success("Terunggah"); await refresh(); } catch (e) { toast.error(e instanceof Error ? e.message : "Gagal"); }
  };
  const del = async (name: string) => {
    if (!window.confirm("Hapus gambar ini? Produk yang memakainya akan kehilangan gambarnya.")) return;
    const { error } = await supabase.storage.from("media").remove([name]);
    if (error) toast.error(error.message); else await refresh();
  };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-primary">Media / Images</h2>
        <label className="cursor-pointer rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground">Upload gambar<input type="file" accept="image/*" className="sr-only" onChange={(e) => void upload(e.target.files?.[0])} /></label>
      </div>
      {files.length === 0 ? <p className="mt-6 text-muted-foreground">Belum ada gambar.</p> : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {files.map((f) => (
            <div key={f.name} className="relative overflow-hidden rounded-2xl bg-muted">
              <img src={f.url} alt={f.name} loading="lazy" className="aspect-square w-full object-cover" />
              <button onClick={() => void del(f.name)} aria-label="Hapus gambar" className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-destructive text-destructive-foreground"><Trash2 className="size-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const settingFields = [
  { k: "site_title", l: "Judul website" }, { k: "tagline", l: "Tagline" }, { k: "hero_description", l: "Deskripsi halaman utama" },
  { k: "contact_email", l: "Email kontak" }, { k: "instagram_url", l: "Link Instagram" }, { k: "tiktok_url", l: "Link TikTok" }, { k: "threads_url", l: "Link Threads" },
] as const;

export function SettingsForm() {
  const qc = useQueryClient();
  const { data } = useQuery(settingsQuery());
  if (!data) return <p>Memuat…</p>;
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const patch: Record<string, string | null> = {};
    for (const f of settingFields) {
      const got = fd.get(f.k);
      const val = (typeof got === "string" ? got : "").trim().slice(0, 500);
      if (f.k.endsWith("_url") && val && !/^https?:\/\//i.test(val)) { toast.error(`${f.l} harus diawali https://`); return; }
      patch[f.k] = val || (f.k === "site_title" || f.k === "tagline" ? data[f.k] : null);
    }
    const { error } = await db.from("site_settings").update(patch).eq("id", 1);
    if (error) { toast.error(error.message); return; }
    toast.success("Pengaturan tersimpan");
    await qc.invalidateQueries({ queryKey: ["settings"] });
  };
  return (
    <form onSubmit={(e) => void save(e)} className="max-w-2xl space-y-4">
      <h2 className="text-2xl font-bold text-primary">Website Settings</h2>
      {settingFields.map((f) => (
        <label key={f.k} className="block"><span className="text-sm font-bold">{f.l}</span><input name={f.k} defaultValue={data[f.k] ?? ""} className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3" /></label>
      ))}
      <button className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Simpan</button>
    </form>
  );
}
