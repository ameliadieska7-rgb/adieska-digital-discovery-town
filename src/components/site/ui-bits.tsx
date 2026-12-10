import { ArrowUp, PackageOpen } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-sky bg-card/70 px-6 py-14 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary animate-float"><PackageOpen className="size-8" /></span>
      <h3 className="mt-4 text-xl font-bold text-primary">{title}</h3>
      <p className="mt-1 max-w-md text-muted-foreground">{text}</p>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform hover:-translate-y-1">
      <ArrowUp />
    </button>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image?: string | null | undefined }) {
  return (
    <section className="bg-sky-gradient">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <p className="inline-block rounded-full bg-secondary px-4 py-1 text-sm font-bold text-secondary-foreground">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold text-primary md:text-5xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{text}</p>
        </div>
        {image && <img src={image} alt={title} width={1536} height={1024} className="w-full rounded-3xl shadow-soft animate-float" />}
      </div>
    </section>
  );
}
