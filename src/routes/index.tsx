import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronsDown, MapPin } from "lucide-react";
import { districts, townMapUrl, townSquareUrl, type District } from "@/lib/districts";
import { productsQuery, settingsQuery, type Product } from "@/lib/queries";
import { Reveal } from "@/components/site/ui-bits";
import { ItemCard, productLabels } from "@/components/site/ItemCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adieska Digital Town — A Little Town, A Big World of Creativity" },
      { name: "description", content: "Jelajahi 11 distrik kota digital Adieska17 Studio: Calistung, Storybook, Hijaiyah, Coloring, Puzzle, Digital Tools, dan lainnya." },
      { property: "og:title", content: "Welcome to Adieska Digital Town!" },
      { property: "og:description", content: "A Little Town, A Big World of Creativity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { data: settings } = useQuery(settingsQuery());
  const { data: products = [] } = useQuery(productsQuery());
  return (
    <>
      <section className="relative overflow-hidden bg-sky-gradient">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 pt-10 lg:grid-cols-[1fr_1.15fr] lg:pt-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1 text-sm font-bold text-secondary-foreground"><MapPin className="size-4" /> Area 01 · Town Square</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-primary sm:text-5xl lg:text-6xl">Welcome to Adieska Digital Town!</h1>
            <p className="mt-3 font-display text-xl text-foreground/80 sm:text-2xl">{settings?.tagline ?? "A Little Town, A Big World of Creativity."}</p>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {settings?.hero_description ?? "Sebuah kota miniatur tempat anak belajar, bermain, dan berkreasi — lengkap dengan worksheet, ebook, printable, rekomendasi tools digital, dan pojok parenting untuk orang tua."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" hash="town" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft hover:bg-primary/90">Explore the Town</Link>
              <Link to="/shop" className="rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground shadow-soft hover:brightness-95">Visit Digital Shop</Link>
            </div>
          </div>
          <img src={townSquareUrl} alt="Town Square Adieska Digital Town dengan maskot beruang Mimi dan Bona" width={1536} height={1024} fetchPriority="high" className="w-full rounded-[2rem] shadow-soft animate-float" />
        </div>
        <a href="#town" className="mx-auto flex w-fit flex-col items-center pb-8 text-sm font-bold text-primary">
          Scroll untuk menjelajahi kota <ChevronsDown className="mt-1 animate-bounce" />
        </a>
      </section>

      <section id="town" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl">Explore the Town</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">11 distrik, satu kota penuh kreativitas. Pilih tujuanmu atau terus scroll untuk berjalan-jalan.</p>
        </Reveal>
        <Reveal className="mt-8">
          <img src={townMapUrl} alt="Peta kota Adieska Digital Town" width={1672} height={941} loading="lazy" className="w-full rounded-[2rem] shadow-soft" />
        </Reveal>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {districts.map((d) => (
            <a key={d.id} href={`#${d.id}`} className="rounded-full border-2 border-sky bg-card px-4 py-2 text-sm font-bold text-primary hover:bg-secondary">{d.no} · {d.name}</a>
          ))}
        </div>
      </section>

      {districts.map((d, i) => <DistrictSection key={d.id} d={d} flip={i % 2 === 1} products={products} />)}
    </>
  );
}

function DistrictCta({ d }: { d: District }) {
  const cls = "inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft hover:bg-primary/90";
  if (d.link === "shop") return <Link to="/shop" search={{ category: d.name }} className={cls}>{d.cta}</Link>;
  if (d.link === "/play") return (
    <div className="flex flex-wrap gap-3">
      <Link to="/play" className={cls}>Play Now</Link>
      <Link to="/shop" search={{ category: d.name }} className="inline-block rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground">{d.cta}</Link>
    </div>
  );
  return <Link to={d.link} className={cls}>{d.cta}</Link>;
}

function DistrictSection({ d, flip, products }: { d: District; flip: boolean; products: Product[] }) {
  const items = d.link === "shop" || d.link === "/play" ? products.filter((p) => p.categories?.name === d.name).slice(0, 3) : [];
  return (
    <section id={d.id} className={`scroll-mt-20 py-16 ${flip ? "bg-cream" : ""}`}>
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className={`grid items-center gap-10 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {d.image ? (
            <img src={d.image} alt={`Bangunan ${d.name} di Adieska Digital Town`} width={1536} height={1024} loading="lazy" className="w-full rounded-[2rem] shadow-soft transition-transform duration-500 hover:scale-[1.02]" />
          ) : (
            <div className="grid aspect-[3/2] w-full place-items-center rounded-[2rem] bg-sky-gradient shadow-soft">
              <p className="font-display text-3xl font-bold text-primary">{d.name}</p>
            </div>
          )}
          <div>
            <p className="font-display text-lg font-bold text-sun">Area {d.no}</p>
            <h2 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">{d.name}</h2>
            <p className="mt-3 text-lg text-muted-foreground">{d.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {d.categories.map((c) => <li key={c} className="rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">{c}</li>)}
            </ul>
            <div className="mt-7"><DistrictCta d={d} /></div>
          </div>
        </Reveal>
        {items.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => <ItemCard key={p.id} cover={p.cover_url} name={p.name} price={p.price} category={p.categories?.name} labels={productLabels(p)} detail={{ productId: p.id }} buyUrl={p.checkout_url} />)}
          </div>
        )}
      </div>
    </section>
  );
}
