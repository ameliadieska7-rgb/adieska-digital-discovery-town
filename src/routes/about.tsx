import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";
import { townMapUrl } from "@/lib/districts";
import { PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Adieska Digital Town" },
      { name: "description", content: "Tentang Adieska17 Studio dan Adieska Digital Town." },
      { property: "og:title", content: "About Adieska17 Studio" },
      { property: "og:description", content: "A Little Town, A Big World of Creativity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const { data: s } = useQuery(settingsQuery());
  return (
    <>
      <PageHero eyebrow="About" title="Tentang Adieska17 Studio" text="Adieska Digital Town adalah ekosistem digital yang menggabungkan edukasi anak, produk digital, kreativitas, teknologi, dan informasi parenting dalam satu kota miniatur yang ceria." image={townMapUrl} />
      <section id="contact" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-14 text-center">
        <h2 className="text-3xl font-bold text-primary">Contact</h2>
        {s?.contact_email ? (
          <a href={`mailto:${s.contact_email}`} className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">{s.contact_email}</a>
        ) : <p className="mt-4 text-muted-foreground">Informasi kontak akan segera tersedia.</p>}
        <div className="mt-6 flex justify-center gap-3">
          {[["Instagram", s?.instagram_url], ["TikTok", s?.tiktok_url], ["Threads", s?.threads_url]].map(([l, h]) => h ? <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full bg-secondary px-4 py-2 font-bold text-secondary-foreground">{l}</a> : null)}
        </div>
      </section>
    </>
  );
}
