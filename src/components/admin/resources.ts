export type FieldType = "text" | "url" | "number" | "textarea" | "image" | "category" | "checkbox" | "status" | "date";
export type Field = { key: string; label: string; type: FieldType; required?: boolean; hint?: string };
export type Resource = {
  id: string;
  table: "products" | "digital_tools" | "affiliate_products" | "ebooks" | "blog_posts";
  label: string;
  scope: string;
  titleKey: string;
  imageKey: string;
  fields: Field[];
};

const publishedField: Field = { key: "published", label: "Tampilkan di website (published)", type: "checkbox" };

export const resources: Resource[] = [
  { id: "shop", table: "products", label: "Digital Shop", scope: "shop", titleKey: "name", imageKey: "cover_url", fields: [
    { key: "name", label: "Nama Produk", type: "text", required: true },
    { key: "checkout_url", label: "Link CO / Purchase URL", type: "url", required: true },
    { key: "price", label: "Harga (Rp, isi 0 untuk gratis)", type: "number", required: true },
    { key: "cover_url", label: "Cover Produk", type: "image", required: true },
    { key: "category_id", label: "Kategori", type: "category" },
    { key: "description", label: "Deskripsi", type: "textarea" },
    { key: "target_age", label: "Target usia / audiens", type: "text" },
    { key: "is_free", label: "Label Free", type: "checkbox" },
    { key: "is_best_seller", label: "Label Best Seller", type: "checkbox" },
    { key: "is_new", label: "Label New Arrival", type: "checkbox" },
    { key: "is_featured", label: "Featured Product", type: "checkbox" },
    publishedField,
  ] },
  { id: "tools", table: "digital_tools", label: "Digital Tools", scope: "tools", titleKey: "name", imageKey: "cover_url", fields: [
    { key: "name", label: "Nama Tools", type: "text", required: true },
    { key: "website_url", label: "Website URL", type: "url", required: true },
    { key: "cover_url", label: "Logo / Cover", type: "image" },
    { key: "description", label: "Deskripsi", type: "textarea" },
    { key: "category_id", label: "Kategori", type: "category" },
    { key: "pricing", label: "Harga / info paket", type: "text" },
    { key: "affiliate_url", label: "Affiliate / referral URL", type: "url" },
    { key: "sort_order", label: "Urutan tampil (angka kecil tampil dulu)", type: "number" },
    publishedField,
  ] },
  { id: "affiliate", table: "affiliate_products", label: "Affiliate Market", scope: "affiliate", titleKey: "name", imageKey: "cover_url", fields: [
    { key: "name", label: "Nama Produk", type: "text", required: true },
    { key: "affiliate_url", label: "Link Affiliate", type: "url", required: true },
    { key: "price", label: "Harga (Rp)", type: "number", required: true },
    { key: "cover_url", label: "Cover", type: "image", required: true },
    { key: "category_id", label: "Kategori", type: "category" },
    { key: "description", label: "Deskripsi", type: "textarea" },
    { key: "badge", label: "Label rekomendasi (mis. Pilihan Bunda)", type: "text" },
    publishedField,
  ] },
  { id: "ebooks", table: "ebooks", label: "Ebook", scope: "ebook", titleKey: "name", imageKey: "cover_url", fields: [
    { key: "name", label: "Nama Ebook", type: "text", required: true },
    { key: "checkout_url", label: "Link checkout / download", type: "url", required: true },
    { key: "price", label: "Harga (Rp)", type: "number", required: true },
    { key: "cover_url", label: "Cover", type: "image", required: true },
    { key: "category_id", label: "Kategori", type: "category" },
    { key: "description", label: "Deskripsi", type: "textarea" },
    { key: "is_free", label: "Gratis", type: "checkbox" },
    publishedField,
  ] },
  { id: "blog", table: "blog_posts", label: "Blog", scope: "blog", titleKey: "title", imageKey: "cover_url", fields: [
    { key: "title", label: "Judul", type: "text", required: true },
    { key: "slug", label: "Alamat URL (slug)", type: "text", hint: "Kosongkan untuk dibuat otomatis dari judul" },
    { key: "cover_url", label: "Cover", type: "image" },
    { key: "category_id", label: "Kategori", type: "category" },
    { key: "excerpt", label: "Ringkasan", type: "textarea" },
    { key: "content", label: "Isi Artikel", type: "textarea", required: true },
    { key: "published_at", label: "Tanggal publikasi", type: "date" },
    { key: "status", label: "Status", type: "status" },
  ] },
];

export function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 80);
}

export type Values = Record<string, string | number | boolean | null>;

/** Validates a form and returns the row to save, or an error message. */
export function buildRow(r: Resource, v: Values): { row: Values } | { error: string } {
  const row: Values = {};
  for (const f of r.fields) {
    const raw = v[f.key];
    if (f.type === "checkbox") { row[f.key] = raw === true; continue; }
    if (f.type === "number") {
      const n = raw === "" || raw === null || raw === undefined ? NaN : Number(raw);
      if (Number.isNaN(n)) { if (f.required) return { error: `${f.label} wajib diisi` }; row[f.key] = 0; continue; }
      if (n < 0) return { error: `${f.label} tidak boleh negatif` };
      row[f.key] = n; continue;
    }
    const s = typeof raw === "string" ? raw.trim() : "";
    if (!s) { if (f.required) return { error: `${f.label} wajib diisi` }; row[f.key] = f.type === "status" ? "draft" : f.type === "date" ? new Date().toISOString().slice(0, 10) : null; continue; }
    if (f.type === "url" && !/^https?:\/\/\S+$/i.test(s)) return { error: `${f.label} harus berupa link yang diawali https://` };
    if (s.length > 20000) return { error: `${f.label} terlalu panjang` };
    row[f.key] = s;
  }
  if (r.table === "blog_posts") {
    const base = typeof row["slug"] === "string" ? row["slug"] : String(row["title"] ?? "");
    row["slug"] = slugify(base) || `artikel-${Date.now()}`;
  }
  return { row };
}
