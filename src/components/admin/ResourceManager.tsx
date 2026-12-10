import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { db, uploadImage } from "@/lib/admin-db";
import { categoriesQuery } from "@/lib/queries";
import { buildRow, type Resource, type Values } from "./resources";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const publicKeys: Record<string, string[]> = { products: ["products"], digital_tools: ["tools"], affiliate_products: ["affiliates"], ebooks: ["ebooks"], blog_posts: ["posts"] };

export function ResourceManager({ r }: { r: Resource }) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Values | null>(null);
  const [toDelete, setToDelete] = useState<Values | null>(null);
  const list = useQuery({
    queryKey: ["admin", r.table],
    queryFn: async () => {
      const { data, error } = await db.from(r.table).select("*").order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      const rows: Values[] = data ?? [];
      return rows;
    },
  });
  const refresh = async () => {
    await qc.invalidateQueries({ queryKey: ["admin", r.table] });
    await qc.invalidateQueries({ queryKey: publicKeys[r.table] ?? [] });
    await qc.invalidateQueries({ queryKey: ["product"] });
    await qc.invalidateQueries({ queryKey: ["post"] });
  };
  const remove = async () => {
    if (!toDelete) return;
    const { error } = await db.from(r.table).delete().eq("id", String(toDelete["id"]));
    setToDelete(null);
    if (error) { toast.error(error.message); return; }
    toast.success("Terhapus");
    await refresh();
  };
  const togglePublish = async (row: Values) => {
    const patch = r.table === "blog_posts" ? { status: row["status"] === "published" ? "draft" : "published" } : { published: !row["published"] };
    const { error } = await db.from(r.table).update(patch).eq("id", String(row["id"]));
    if (error) toast.error(error.message); else await refresh();
  };
  if (editing) return <ResourceForm r={r} initial={editing} onDone={async (saved) => { setEditing(null); if (saved) await refresh(); }} />;
  const rows = list.data ?? [];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-primary">{r.label}</h2>
        <button onClick={() => setEditing({})} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground"><Plus className="size-4" /> Tambah</button>
      </div>
      {list.isLoading ? <p className="mt-6">Memuat…</p> : rows.length === 0 ? <p className="mt-6 rounded-2xl bg-muted p-6 text-muted-foreground">Belum ada data. Klik "Tambah" untuk mulai.</p> : (
        <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
          {rows.map((row) => {
            const pub = r.table === "blog_posts" ? row["status"] === "published" : row["published"] === true;
            const img = row[r.imageKey];
            return (
              <li key={String(row["id"])} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 p-3 sm:flex">
                <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-muted">{typeof img === "string" && <img src={img} alt="" className="size-full object-cover" />}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{String(row[r.titleKey] ?? "")}</p>
                  <p className="text-xs text-muted-foreground">{"price" in row ? `Rp ${Number(row["price"]).toLocaleString("id-ID")} · ` : ""}{pub ? "Published" : r.table === "blog_posts" ? "Draft" : "Disembunyikan"}</p>
                </div>
                <div className="col-span-2 flex shrink-0 gap-2">
                  <button onClick={() => void togglePublish(row)} className="rounded-full border border-border px-3 py-1.5 text-sm font-bold">{pub ? "Sembunyikan" : "Publish"}</button>
                  <button onClick={() => setEditing(row)} aria-label="Edit" className="grid size-9 place-items-center rounded-full bg-accent"><Pencil className="size-4" /></button>
                  <button onClick={() => setToDelete(row)} aria-label="Hapus" className="grid size-9 place-items-center rounded-full bg-destructive text-destructive-foreground"><Trash2 className="size-4" /></button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <AlertDialog open={toDelete !== null} onOpenChange={(o) => { if (!o) setToDelete(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus "{String(toDelete?.[r.titleKey] ?? "")}"?</AlertDialogTitle>
            <AlertDialogDescription>Data ini akan dihapus permanen dari website.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={() => void remove()}>Hapus</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function ResourceForm({ r, initial, onDone }: { r: Resource; initial: Values; onDone: (saved: boolean) => Promise<void> }) {
  const isNew = !initial["id"];
  const [v, setV] = useState<Values>(() => (isNew ? { published: true, status: "draft" } : { ...initial }));
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const { data: cats = [] } = useQuery(categoriesQuery(r.scope));
  const set = (k: string, val: Values[string]) => setV((p) => ({ ...p, [k]: val }));
  const onFile = async (key: string, file: File | undefined) => {
    if (!file) return;
    setUploading(key);
    try { set(key, await uploadImage(file)); toast.success("Gambar terunggah"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Upload gagal"); }
    finally { setUploading(null); }
  };
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = buildRow(r, v);
    if ("error" in res) { toast.error(res.error); return; }
    setBusy(true);
    const q = isNew ? db.from(r.table).insert([res.row]) : db.from(r.table).update(res.row).eq("id", String(initial["id"]));
    const { error } = await q;
    setBusy(false);
    if (error) { toast.error(error.code === "23505" ? "Alamat URL (slug) sudah dipakai" : error.message); return; }
    toast.success("Tersimpan");
    await onDone(true);
  };
  const input = "mt-1 h-11 w-full rounded-xl border border-input bg-background px-3";
  return (
    <form onSubmit={(e) => void save(e)} className="max-w-2xl space-y-5">
      <h2 className="text-2xl font-bold text-primary">{isNew ? "Tambah" : "Edit"} · {r.label}</h2>
      <p className="text-sm text-muted-foreground">Kolom bertanda * wajib diisi. Lainnya opsional.</p>
      {r.fields.map((f) => {
        const val = v[f.key];
        const label = <span className="text-sm font-bold">{f.label}{f.required && " *"}</span>;
        if (f.type === "checkbox") return (
          <label key={f.key} className="flex items-center gap-3"><input type="checkbox" checked={val === true} onChange={(e) => set(f.key, e.target.checked)} className="size-5 accent-primary" />{label}</label>
        );
        if (f.type === "image") return (
          <div key={f.key}>
            {label}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <div className="size-24 overflow-hidden rounded-2xl bg-muted">{typeof val === "string" && val && <img src={val} alt="Pratinjau" className="size-full object-cover" />}</div>
              <label className="cursor-pointer rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">
                {uploading === f.key ? "Mengunggah…" : val ? "Ganti gambar" : "Upload gambar"}
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={(e) => void onFile(f.key, e.target.files?.[0])} />
              </label>
            </div>
          </div>
        );
        if (f.type === "textarea") return <label key={f.key} className="block">{label}<textarea value={typeof val === "string" ? val : ""} onChange={(e) => set(f.key, e.target.value)} rows={f.key === "content" ? 14 : 4} className="mt-1 w-full rounded-xl border border-input bg-background p-3" /></label>;
        if (f.type === "category") return (
          <label key={f.key} className="block">{label}
            <select value={typeof val === "string" ? val : ""} onChange={(e) => set(f.key, e.target.value)} className={input}>
              <option value="">— Tanpa kategori —</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
        );
        if (f.type === "status") return (
          <label key={f.key} className="block">{label}
            <select value={typeof val === "string" ? val : "draft"} onChange={(e) => set(f.key, e.target.value)} className={input}>
              <option value="draft">Draft</option><option value="published">Published</option>
            </select>
          </label>
        );
        return (
          <label key={f.key} className="block">{label}
            <input type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "url" ? "url" : "text"} min={f.type === "number" ? 0 : undefined}
              value={val === null || val === undefined || typeof val === "boolean" ? "" : String(val)} onChange={(e) => set(f.key, e.target.value)} placeholder={f.type === "url" ? "https://" : undefined} className={input} />
            {f.hint && <span className="text-xs text-muted-foreground">{f.hint}</span>}
          </label>
        );
      })}
      <div className="flex gap-3">
        <button disabled={busy || uploading !== null} className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground disabled:opacity-60">{busy ? "Menyimpan…" : "Simpan"}</button>
        <button type="button" onClick={() => void onDone(false)} className="rounded-full border border-border px-6 py-3 font-bold">Batal</button>
      </div>
    </form>
  );
}
