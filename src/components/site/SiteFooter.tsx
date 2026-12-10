import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";

export function SiteFooter() {
  const { data: s } = useQuery(settingsQuery());
  const social = [
    { label: "Instagram", href: s?.instagram_url },
    { label: "TikTok", href: s?.tiktok_url },
    { label: "Threads", href: s?.threads_url },
  ].filter((x): x is { label: string; href: string } => Boolean(x.href));
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">Adieska Digital Town</p>
          <p className="mt-2 text-primary-foreground/80">{s?.tagline ?? "A Little Town, A Big World of Creativity."}</p>
          <p className="mt-4 font-display text-lg text-sun">by Adieska17 Studio</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="font-display text-lg">Studio</p>
          <Link to="/about" className="hover:underline">About Us</Link>
          {s?.contact_email ? <a href={`mailto:${s.contact_email}`} className="hover:underline">Contact</a> : <Link to="/about" hash="contact" className="hover:underline">Contact</Link>}
          {social.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noreferrer" className="hover:underline">{x.label}</a>)}
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="font-display text-lg">Legal</p>
          <Link to="/legal/$page" params={{ page: "privacy" }} className="hover:underline">Privacy Policy</Link>
          <Link to="/legal/$page" params={{ page: "terms" }} className="hover:underline">Terms & Conditions</Link>
          <Link to="/legal/$page" params={{ page: "affiliate-disclosure" }} className="hover:underline">Affiliate Disclosure</Link>
          <Link to="/admin" className="hover:underline opacity-70">Admin</Link>
        </div>
      </div>
      <p className="border-t border-primary-foreground/20 py-5 text-center text-sm text-primary-foreground/80">© 2026 Adieska17 Studio. All rights reserved.</p>
    </footer>
  );
}
