import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Search } from "lucide-react";
import { categoriesQuery, productsQuery } from "@/lib/queries";
import { ItemCard, productLabels } from "@/components/site/ItemCard";
import { EmptyState, PageHero } from "@/components/site/ui-bits";

const search = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
});

export const Route = createFileRoute("/shop/")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Digital Shop — Adieska Digital Town" },
      { name: "description", content: "Worksheet, ebook, printable, template, dan activity pack edukatif dari Adieska17 Studio." },
      { property: "og:title", content: "Digital Shop — Adieska Digital Town" },
      { property: "og:description", content: "Produk digital edukatif untuk anak dari Adieska17 Studio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

const tags = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New Arrivals" },
  { id: "best", label: "Best Sellers" },
  { id: "free", label: "Free" },
];

const chip = (active: boolean) => `rounded-full px-4 py-2 text-sm font-bold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-accent"}`;

function Shop() {
  const { q = "", category, tag } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: products = [], isLoading } = useQuery(productsQuery());
  const { data: cats = [] } = useQuery(categoriesQuery("shop"));
  const term = q.toLowerCase();
  const list = products.filter((p) =>
    (!term || p.name.toLowerCase().includes(term) || (p.description ?? "").toLowerCase().includes(term)) &&
    (!category || p.categories?.name === category) &&
    (!tag || (tag === "featured" && p.is_featured) || (tag === "new" && p.is_new) || (tag === "best" && p.is_best_seller) || (tag === "free" && p.is_free)),
  );
  return (
    <>
      <PageHero eyebrow="Digital Shop" title="Toko Produk Digital Adieska17" text="Worksheet, ebook, printable, template, educational games, dan activity packs siap unduh untuk belajar di rumah maupun di kelas." />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <label className="relative block">
          <span className="sr-only">Cari produk</span>
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => void navigate({ to: ".", search: (prev) => ({ ...prev, q: e.target.value || undefined }), replace: true })}
            placeholder="Cari produk..."
            className="h-12 w-full rounded-full border-2 border-border bg-card pl-12 pr-4 text-base outline-hidden focus:border-primary"
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <Link key={t.id} to="." search={(prev) => ({ ...prev, tag: prev.tag === t.id ? undefined : t.id })} className={chip(tag === t.id)}>{t.label}</Link>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link to="." search={(prev) => ({ ...prev, category: undefined })} className={chip(!category)}>Semua Kategori</Link>
          {cats.map((c) => (
            <Link key={c.id} to="." search={(prev) => ({ ...prev, category: c.name })} className={chip(category === c.name)}>{c.name}</Link>
          ))}
        </div>
        <div className="mt-8">
          {isLoading ? <p className="text-muted-foreground">Memuat produk…</p> : list.length === 0 ? (
            <EmptyState title="Belum ada produk di sini" text="Produk baru akan segera hadir. Coba kategori lain atau kembali lagi nanti." />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((p) => <ItemCard key={p.id} cover={p.cover_url} name={p.name} price={p.price} category={p.categories?.name} labels={productLabels(p)} detail={{ productId: p.id }} buyUrl={p.checkout_url} buyLabel={p.is_free ? "Download" : "Buy Now"} />)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
