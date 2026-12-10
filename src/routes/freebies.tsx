import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ebooksQuery, productsQuery } from "@/lib/queries";
import { ItemCard, productLabels } from "@/components/site/ItemCard";
import { EmptyState, PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/freebies")({
  head: () => ({
    meta: [
      { title: "Freebies — Adieska Digital Town" },
      { name: "description", content: "Worksheet, coloring pages, template, aktivitas edukatif, dan ebook gratis dari Adieska17 Studio." },
      { property: "og:title", content: "Freebies — Adieska Digital Town" },
      { property: "og:description", content: "Worksheet, coloring pages, template, aktivitas edukatif, dan ebook gratis dari Adieska17 Studio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/freebies" }],
  }),
  component: Freebies,
});

function Freebies() {
  const { data: products = [] } = useQuery(productsQuery());
  const { data: ebooks = [] } = useQuery(ebooksQuery());
  const free = products.filter((p) => p.is_free || p.price === 0);
  const freeBooks = ebooks.filter((e) => e.is_free || e.price === 0);
  return (
    <>
      <PageHero eyebrow="Freebies" title="Hadiah Gratis dari Kota" text="Free Worksheets, Free Coloring Pages, Free Templates, Free Educational Activities, dan Free Ebooks." />
      <div className="mx-auto max-w-7xl px-4 py-10">
        {free.length + freeBooks.length === 0 ? <EmptyState title="Freebies segera hadir" text="Kami sedang menyiapkan materi gratis untukmu." /> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {free.map((p) => <ItemCard key={p.id} cover={p.cover_url} name={p.name} price={0} category={p.categories?.name} labels={productLabels(p)} detail={{ productId: p.id }} buyUrl={p.checkout_url} buyLabel="Download" />)}
            {freeBooks.map((e) => <ItemCard key={e.id} cover={e.cover_url} name={e.name} price={0} category={e.categories?.name ?? "Free Ebook"} labels={["Free Ebook"]} buyUrl={e.checkout_url} buyLabel="Download" />)}
          </div>
        )}
      </div>
    </>
  );
}
