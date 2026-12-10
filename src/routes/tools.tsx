import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { categoriesQuery, toolsQuery } from "@/lib/queries";
import { districts } from "@/lib/districts";
import { ItemCard } from "@/components/site/ItemCard";
import { EmptyState, PageHero } from "@/components/site/ui-bits";
import { CategoryChips } from "@/components/site/CategoryChips";

export const Route = createFileRoute("/tools")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Digital Tools Hub — Adieska Digital Town" },
      { name: "description", content: "Rekomendasi AI tools, website builder, design, video, foto, produktivitas, dan aplikasi belajar." },
      { property: "og:title", content: "Digital Tools Hub — Adieska Digital Town" },
      { property: "og:description", content: "Rekomendasi AI tools, website builder, design, video, foto, produktivitas, dan aplikasi belajar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tools" }],
  }),
  component: Tools,
});

function Tools() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: tools = [], isLoading } = useQuery(toolsQuery());
  const { data: cats = [] } = useQuery(categoriesQuery("tools"));
  const list = tools.filter((t) => !category || t.categories?.name === category);
  return (
    <>
      <PageHero eyebrow="Area 09" title="Digital Tools Hub" text="Kumpulan tools dan platform digital pilihan untuk kreator, guru, dan orang tua." image={districts.find((d) => d.id === "tools")?.image} />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <CategoryChips names={cats.map((c) => c.name)} active={category} onPick={(c) => void navigate({ to: ".", search: c ? { category: c } : {} })} />
        <p className="mt-4 text-sm text-muted-foreground">Sebagian tautan merupakan affiliate/referral link. Pembelian melalui tautan tersebut dapat memberi kami komisi tanpa biaya tambahan untukmu.</p>
        <div className="mt-8">
          {isLoading ? <p>Memuat…</p> : list.length === 0 ? <EmptyState title="Belum ada tools" text="Rekomendasi tools akan segera ditambahkan." /> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((t) => (
                <ItemCard key={t.id} cover={t.cover_url} name={t.name} priceText={t.pricing || "Lihat paket"} category={t.categories?.name} buyUrl={t.affiliate_url || t.website_url} buyLabel="Visit Tool"
                  extra={t.description ? <p className="line-clamp-3 text-sm text-muted-foreground">{t.description}</p> : null} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
