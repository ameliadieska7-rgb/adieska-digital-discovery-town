import { createFileRoute, notFound } from "@tanstack/react-router";

const pages: Record<string, { title: string; body: string[] }> = {
  privacy: { title: "Privacy Policy", body: [
    "Adieska Digital Town tidak meminta akun dari pengunjung. Kami tidak menjual data pribadi.",
    "Pembelian dilakukan di platform checkout pihak ketiga; data pembayaranmu diproses oleh platform tersebut sesuai kebijakan privasinya.",
    "Penyedia hosting kami memasang satu cookie yang benar-benar diperlukan agar setiap halaman dimuat dari versi situs yang sama. Cookie ini tidak berisi informasi tentangmu dan kedaluwarsa dalam 7 hari.",
    "Kami dapat menghitung statistik kunjungan dasar (halaman yang dikunjungi, asal kunjungan, negara, perangkat, kecepatan halaman, dan error) tanpa cookie dan tanpa mengidentifikasi pengunjung. Lovable mengumpulkan data ini untuk kami; kebijakan privasi Lovable (https://lovable.dev/privacy) menjelaskan pengelolaannya.",
  ] },
  terms: { title: "Terms & Conditions", body: [
    "Produk digital Adieska17 Studio ditujukan untuk penggunaan pribadi dan pendidikan non-komersial kecuali dinyatakan lain.",
    "Dilarang menjual ulang atau mendistribusikan ulang file tanpa izin tertulis.",
    "Transaksi diproses melalui tautan checkout eksternal dan tunduk pada ketentuan platform tersebut.",
  ] },
  "affiliate-disclosure": { title: "Affiliate Disclosure", body: [
    "Sebagian tautan di Adieska Digital Town, termasuk di Affiliate Market dan Digital Tools Hub, merupakan affiliate atau referral link.",
    "Jika kamu membeli melalui tautan tersebut, Adieska17 Studio dapat menerima komisi tanpa biaya tambahan untukmu.",
    "Kami hanya merekomendasikan produk yang kami anggap bermanfaat untuk anak dan keluarga.",
  ] },
};

export const Route = createFileRoute("/legal/$page")({
  loader: ({ params }) => { const p = pages[params.page]; if (!p) throw notFound(); return { title: p.title }; },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Legal"} — Adieska Digital Town` },
      { name: "description", content: `${loaderData?.title ?? "Legal"} Adieska Digital Town oleh Adieska17 Studio.` },
      { property: "og:title", content: loaderData?.title ?? "Legal" },
      { property: "og:description", content: "Adieska Digital Town" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `/legal/${params.page}` }],
  }),
  notFoundComponent: () => <p className="px-4 py-24 text-center">Halaman tidak ditemukan.</p>,
  errorComponent: () => <p className="px-4 py-24 text-center">Halaman gagal dimuat.</p>,
  component: Legal,
});

function Legal() {
  const { page } = Route.useParams();
  const p = pages[page];
  if (!p) return null;
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold text-primary">{p.title}</h1>
      {p.body.map((b) => <p key={b} className="mt-5 text-lg leading-relaxed">{b}</p>)}
    </article>
  );
}
