import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { postQuery } from "@/lib/queries";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(postQuery(params.slug));
    if (!p) throw notFound();
    return { title: p.title, excerpt: p.excerpt, cover: p.cover_url };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Parent Corner` },
          { name: "description", content: loaderData.excerpt ?? loaderData.title },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt ?? "Artikel parenting Adieska17 Studio" },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `/blog/${params.slug}` },
          ...(loaderData.cover?.startsWith("https://") ? [{ property: "og:image", content: loaderData.cover }, { name: "twitter:image", content: loaderData.cover }] : []),
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Artikel — Adieska Digital Town" }, { name: "robots", content: "noindex" }],
    links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
  }),
  notFoundComponent: () => (
    <div className="px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-primary">Artikel tidak ditemukan</h1>
      <Link to="/parents" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Ke Parent Corner</Link>
    </div>
  ),
  errorComponent: () => <p className="px-4 py-24 text-center">Artikel gagal dimuat.</p>,
  component: Article,
});

function Article() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(postQuery(slug));
  if (!p) return null;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/parents" className="text-sm font-bold text-primary hover:underline">← Parent Corner</Link>
      <p className="mt-6 text-sm font-bold uppercase text-primary/70">{p.categories?.name ?? "Parenting"} · <time dateTime={p.published_at}>{new Date(p.published_at).toLocaleDateString("id-ID", { dateStyle: "long" })}</time></p>
      <h1 className="mt-2 text-4xl font-bold text-primary">{p.title}</h1>
      {p.cover_url && <img src={p.cover_url} alt={p.title} className="mt-6 w-full rounded-3xl shadow-soft" />}
      <div className="mt-8 whitespace-pre-line text-lg leading-relaxed">{p.content}</div>
    </article>
  );
}
