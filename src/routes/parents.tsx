import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ebooksQuery, postsQuery } from "@/lib/queries";
import { districts } from "@/lib/districts";
import { ItemCard } from "@/components/site/ItemCard";
import { EmptyState, PageHero, Reveal } from "@/components/site/ui-bits";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "Parent Corner — Adieska Digital Town" },
      { name: "description", content: "Blog parenting, ebook edukasi, dan ide family learning untuk orang tua dan guru." },
      { property: "og:title", content: "Parent Corner — Adieska Digital Town" },
      { property: "og:description", content: "Blog parenting, ebook edukasi, dan family learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/parents" }],
  }),
  component: Parents,
});

const family = [
  { t: "Ide Kegiatan Keluarga", d: "Masak bersama, berkebun mini, atau membuat buku cerita keluarga di akhir pekan." },
  { t: "Belajar di Rumah", d: "Rutinitas belajar 15 menit sehari dengan worksheet dan permainan ringan." },
  { t: "Rekomendasi Edukasi", d: "Pilihan buku, mainan, dan aplikasi belajar yang sesuai usia anak." },
  { t: "Tips Orang Tua & Guru", d: "Cara memberi pujian yang membangun dan menjaga semangat belajar anak." },
];

function Parents() {
  const { data: posts = [] } = useQuery(postsQuery());
  const { data: ebooks = [] } = useQuery(ebooksQuery());
  return (
    <>
      <PageHero eyebrow="Area 11" title="Parent Corner" text="Pusat informasi parenting, literasi keluarga, dan ebook edukasi." image={districts.find((d) => d.id === "parents")?.image} />
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-12">
        <section id="blog" className="scroll-mt-20">
          <h2 className="text-3xl font-bold text-primary">Parenting Blog</h2>
          <div className="mt-6">
            {posts.length === 0 ? <EmptyState title="Belum ada artikel" text="Artikel parenting pertama akan segera terbit." /> : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <Link key={p.id} to="/blog/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-transform hover:-translate-y-1">
                    <div className="aspect-[16/9] bg-muted">{p.cover_url && <img src={p.cover_url} alt={p.title} loading="lazy" className="size-full object-cover" />}</div>
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase text-primary/70">{p.categories?.name ?? "Parenting"} · {new Date(p.published_at).toLocaleDateString("id-ID", { dateStyle: "medium" })}</p>
                      <h3 className="mt-2 text-xl font-bold group-hover:text-primary">{p.title}</h3>
                      {p.excerpt && <p className="mt-2 line-clamp-3 text-muted-foreground">{p.excerpt}</p>}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
        <section id="ebooks" className="scroll-mt-20">
          <h2 className="text-3xl font-bold text-primary">Ebook Edukasi</h2>
          <div className="mt-6">
            {ebooks.length === 0 ? <EmptyState title="Belum ada ebook" text="Ebook edukasi akan segera tersedia." /> : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {ebooks.map((e) => <ItemCard key={e.id} cover={e.cover_url} name={e.name} price={e.is_free ? 0 : e.price} category={e.categories?.name} labels={[e.is_free ? "Gratis" : "Berbayar"]} buyUrl={e.checkout_url} buyLabel={e.is_free ? "Download" : "Buy Now"}
                  extra={e.description ? <p className="line-clamp-3 text-sm text-muted-foreground">{e.description}</p> : null} />)}
              </div>
            )}
          </div>
        </section>
        <section id="family">
          <h2 className="text-3xl font-bold text-primary">Family Learning</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {family.map((f) => (
              <Reveal key={f.t} className="rounded-3xl bg-cream p-6 shadow-soft">
                <h3 className="text-lg font-bold text-primary">{f.t}</h3>
                <p className="mt-2 text-muted-foreground">{f.d}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
