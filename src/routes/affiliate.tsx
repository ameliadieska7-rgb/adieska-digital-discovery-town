import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { affiliatesQuery, categoriesQuery } from "@/lib/queries";
import { districts } from "@/lib/districts";
import { ItemCard } from "@/components/site/ItemCard";
import { EmptyState, PageHero } from "@/components/site/ui-bits";
import { CategoryChips } from "@/components/site/CategoryChips";

export const Route = createFileRoute("/affiliate")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Affiliate Market — Adieska Digital Town" },
      { name: "description", content: "Rekomendasi produk edukasi, mainan belajar, alat tulis, buku, dan kebutuhan keluarga." },
      { property: "og:title", content: "Affiliate Market — Adieska Digital Town" },
      { property: "og:description", content: "Rekomendasi produk edukasi, mainan belajar, alat tulis, buku, dan kebutuhan keluarga." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/affiliate" }],
  }),
  component: Affiliate,
});

function Affiliate() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: items = [], isLoading } = useQuery(affiliatesQuery());
  const { data: cats = [] } = useQuery(categoriesQuery("affiliate"));
  const list = items.filter((t) => !category || t.categories?.name === category);
  return (
    <>
      <PageHero eyebrow="Area 10" title="Affiliate Market" text="Produk pilihan yang kami rekomendasikan untuk belajar dan bermain di rumah." image={districts.find((d) => d.id === "affiliate")?.image} />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div role="note" className="mb-6 rounded-2xl bg-secondary/50 p-4 text-sm font-semibold">
          Disclosure: sebagian tautan di halaman ini adalah affiliate link. Pembelian melalui tautan tersebut dapat menghasilkan komisi untuk Adieska17 Studio. <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }} className="underline">Selengkapnya</Link>
        </div>
        <CategoryChips names={cats.map((c) => c.name)} active={category} onPick={(c) => void navigate({ to: ".", search: c ? { category: c } : {} })} />
        <div className="mt-8">
          {isLoading ? <p>Memuat…</p> : list.length === 0 ? <EmptyState title="Belum ada produk" text="Rekomendasi produk akan segera ditambahkan." /> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((t) => (
                <ItemCard key={t.id} cover={t.cover_url} name={t.name} price={t.price} category={t.categories?.name} labels={t.badge ? [t.badge] : []} buyUrl={t.affiliate_url} buyLabel="View Product"
                  extra={t.description ? <p className="line-clamp-3 text-sm text-muted-foreground">{t.description}</p> : null} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
