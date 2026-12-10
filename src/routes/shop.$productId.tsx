import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { productQuery, productsQuery } from "@/lib/queries";
import { formatPrice } from "@/lib/districts";
import { ItemCard, productLabels } from "@/components/site/ItemCard";

export const Route = createFileRoute("/shop/$productId")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productQuery(params.productId));
    if (!p) throw notFound();
    return { name: p.name, description: p.description, cover: p.cover_url };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Adieska Digital Town` },
          { name: "description", content: loaderData.description ?? `${loaderData.name} dari Adieska17 Studio.` },
          { property: "og:title", content: loaderData.name },
          { property: "og:description", content: loaderData.description ?? "Produk digital Adieska17 Studio" },
          { property: "og:type", content: "product" },
          { property: "og:url", content: `/shop/${params.productId}` },
          ...(loaderData.cover.startsWith("https://") ? [{ property: "og:image", content: loaderData.cover }, { name: "twitter:image", content: loaderData.cover }] : []),
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Produk — Adieska Digital Town" }, { name: "robots", content: "noindex" }],
    links: [{ rel: "canonical", href: `/shop/${params.productId}` }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-primary">Produk tidak ditemukan</h1>
      <Link to="/shop" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Kembali ke Digital Shop</Link>
    </div>
  ),
  errorComponent: () => <p className="px-4 py-24 text-center">Produk gagal dimuat. Coba muat ulang halaman.</p>,
  component: Detail,
});

function Detail() {
  const { productId } = Route.useParams();
  const { data: p } = useSuspenseQuery(productQuery(productId));
  const { data: all = [] } = useQuery(productsQuery());
  if (!p) return null;
  const related = all.filter((x) => x.id !== p.id && x.category_id && x.category_id === p.category_id).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link to="/shop" className="text-sm font-bold text-primary hover:underline">← Digital Shop</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] bg-muted shadow-soft">
          <img src={p.cover_url} alt={p.name} className="aspect-[4/3] w-full object-contain p-4" />
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            {p.categories?.name && <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">{p.categories.name}</span>}
            {productLabels(p).map((l) => <span key={l} className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground">{l}</span>)}
          </div>
          <h1 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">{p.name}</h1>
          <p className="mt-4 font-display text-3xl font-bold">{formatPrice(p.price)}</p>
          {p.target_age && <p className="mt-2 text-muted-foreground">Usia / audiens: <b>{p.target_age}</b></p>}
          {p.description && <p className="mt-6 whitespace-pre-line text-lg leading-relaxed">{p.description}</p>}
          <a href={p.checkout_url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-soft hover:bg-primary/90">{p.is_free ? "Download Gratis" : "Buy Now"}</a>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-primary">Produk Terkait</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <ItemCard key={r.id} cover={r.cover_url} name={r.name} price={r.price} category={r.categories?.name} labels={productLabels(r)} detail={{ productId: r.id }} buyUrl={r.checkout_url} />)}
          </div>
        </section>
      )}
    </div>
  );
}
