import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { formatPrice } from "@/lib/districts";

type Props = {
  cover: string | null;
  name: string;
  price?: number | null | undefined;
  priceText?: string | null | undefined;
  category?: string | null | undefined;
  labels?: string[] | undefined;
  detail?: { productId: string } | undefined;
  buyUrl: string;
  buyLabel?: string | undefined;
  extra?: ReactNode | undefined;
};

export function ItemCard({ cover, name, price, priceText, category, labels = [], detail, buyUrl, buyLabel = "Buy Now", extra }: Props) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] bg-muted">
        {cover ? <img src={cover} alt={name} loading="lazy" className="size-full object-contain p-2" /> : <div className="grid size-full place-items-center font-display text-3xl text-primary/40">{name.slice(0, 1)}</div>}
        {labels.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1">
            {labels.map((l) => <span key={l} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-secondary-foreground">{l}</span>)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {category && <p className="text-xs font-bold uppercase tracking-wide text-primary/70">{category}</p>}
        <h3 className="line-clamp-2 text-lg font-bold leading-snug">{name}</h3>
        {extra}
        <p className="mt-auto font-display text-xl font-bold text-primary">{priceText ?? formatPrice(price ?? 0)}</p>
        <div className="flex gap-2">
          {detail && <Link to="/shop/$productId" params={detail} className="flex-1 rounded-full border-2 border-primary px-3 py-2 text-center text-sm font-bold text-primary hover:bg-accent">Detail</Link>}
          <a href={buyUrl} target="_blank" rel="noopener noreferrer sponsored" className="flex-1 rounded-full bg-primary px-3 py-2 text-center text-sm font-bold text-primary-foreground hover:bg-primary/90">{buyLabel}</a>
        </div>
      </div>
    </article>
  );
}

export function productLabels(p: { is_free: boolean; is_best_seller: boolean; is_new: boolean; is_featured: boolean }) {
  return [p.is_free && "Free", p.is_best_seller && "Best Seller", p.is_new && "New", p.is_featured && "Featured"].filter((x): x is string => Boolean(x));
}
