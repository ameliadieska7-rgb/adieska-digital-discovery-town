import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { districts } from "@/lib/districts";
import { PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/play")({
  head: () => ({
    meta: [
      { title: "Puzzle Playground — Memory Match" },
      { name: "description", content: "Permainan mencocokkan kartu untuk melatih memori anak di Puzzle Playground." },
      { property: "og:title", content: "Puzzle Playground — Adieska Digital Town" },
      { property: "og:description", content: "Mainkan game memory match gratis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/play" }],
  }),
  component: Play,
});

const faces = ["🐻", "🎨", "📚", "✂️", "🧩", "⭐"];
type Card = { id: number; face: string };

function makeDeck(): Card[] {
  const arr = [...faces, ...faces].map((face, id) => ({ id, face, r: Math.random() }));
  return arr.toSorted((a, b) => a.r - b.r).map(({ id, face }) => ({ id, face }));
}

function Play() {
  const [deck, setDeck] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  useEffect(() => setDeck(makeDeck()), []);
  const reset = () => { setDeck(makeDeck()); setOpen([]); setDone([]); setMoves(0); };
  const flip = (c: Card) => {
    if (open.length === 2 || open.includes(c.id) || done.includes(c.face)) return;
    const next = [...open, c.id];
    setOpen(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((id) => deck.find((d) => d.id === id)?.face);
      if (a && a === b) { setDone((d) => [...d, a]); setOpen([]); }
      else setTimeout(() => setOpen([]), 800);
    }
  };
  const won = done.length === faces.length;
  return (
    <>
      <PageHero eyebrow="Area 08" title="Puzzle Playground" text="Memory Match: temukan pasangan kartu yang sama!" image={districts.find((d) => d.id === "puzzle")?.image} />
      <section className="mx-auto max-w-2xl px-4 py-10 text-center">
        <p className="font-display text-xl text-primary">Langkah: {moves} {won && "· Hebat, kamu menang! 🎉"}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {deck.map((c) => {
            const shown = open.includes(c.id) || done.includes(c.face);
            return (
              <button key={c.id} onClick={() => flip(c)} aria-label={shown ? c.face : "Kartu tertutup"} className={`aspect-square rounded-2xl text-4xl font-bold shadow-soft transition-colors ${shown ? "bg-secondary" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}>
                {shown ? c.face : "?"}
              </button>
            );
          })}
        </div>
        <button onClick={reset} className="mt-8 rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground">Main Lagi</button>
      </section>
    </>
  );
}
