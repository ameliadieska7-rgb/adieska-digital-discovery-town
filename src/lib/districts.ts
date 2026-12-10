import townSquare from "@/assets/town/town-square.png.asset.json";
import calistung from "@/assets/town/calistung-house.png.asset.json";
import library from "@/assets/town/storybook-library.png.asset.json";
import hijaiyah from "@/assets/town/hijaiyah-house.png.asset.json";
import coloring from "@/assets/town/coloring-studio.png.asset.json";
import workshop from "@/assets/town/creative-workshop.webp.asset.json";
import cutPaste from "@/assets/town/cut-paste-park.webp.asset.json";
import puzzle from "@/assets/town/puzzle-playground.webp.asset.json";
import toolsHub from "@/assets/town/digital-tools-hub.webp.asset.json";
import affiliateMarket from "@/assets/town/affiliate-market.png.asset.json";
import parentCorner from "@/assets/town/parent-corner.png.asset.json";
import townMap from "@/assets/town/town-map.png.asset.json";

export const townMapUrl = townMap.url;
export const townSquareUrl = townSquare.url;

export type District = {
  id: string;
  no: string;
  name: string;
  intro: string;
  categories: string[];
  image: string | null;
  cta: string;
  /** "shop" districts link to the Digital Shop filtered by their own category name. */
  link: "shop" | "/tools" | "/affiliate" | "/parents" | "/play";
};

export const districts: District[] = [
  { id: "calistung", no: "02", name: "Calistung House", intro: "Pusat belajar membaca, menulis, dan berhitung dengan cara yang menyenangkan.", categories: ["Belajar Membaca", "Belajar Menulis", "Belajar Berhitung", "Alphabet", "Number Recognition", "Worksheet Calistung"], image: calistung.url, cta: "Explore Calistung House", link: "shop" },
  { id: "storybook", no: "03", name: "Storybook Library", intro: "Pusat literasi dan buku cerita anak yang penuh warna.", categories: ["Buku Cerita Anak", "Dongeng", "Storytelling", "Printable Storybook", "Aktivitas Literasi"], image: library.url, cta: "Explore Storybook Library", link: "shop" },
  { id: "hijaiyah", no: "04", name: "Hijaiyah House", intro: "Belajar huruf Hijaiyah dan aktivitas Islami yang ramah anak.", categories: ["Huruf Hijaiyah", "Belajar Iqra", "Aktivitas Islami", "Printable Islami", "Worksheet Hijaiyah"], image: hijaiyah.url, cta: "Explore Hijaiyah House", link: "shop" },
  { id: "coloring", no: "05", name: "Coloring Studio", intro: "Studio seni dan dunia mewarnai bersama Mimi & Bona.", categories: ["Coloring Pages", "Coloring Worksheets", "Drawing Activities", "Printable Art", "Creative Coloring"], image: coloring.url, cta: "Explore Coloring Studio", link: "shop" },
  { id: "workshop", no: "06", name: "Creative Workshop", intro: "Pusat template, printable, dan aktivitas kreatif.", categories: ["Digital Templates", "Printable Activities", "DIY Craft", "Educational Templates", "Creative Projects"], image: workshop.url, cta: "Explore Creative Workshop", link: "shop" },
  { id: "cutpaste", no: "07", name: "Cut & Paste Park", intro: "Taman aktivitas menggunting dan menempel untuk melatih motorik halus.", categories: ["Cutting Activities", "Pasting Activities", "Paper Craft", "Shape Matching", "Printable Cut & Paste"], image: cutPaste.url, cta: "Explore Cut & Paste Park", link: "shop" },
  { id: "puzzle", no: "08", name: "Puzzle Playground", intro: "Permainan edukatif dan latihan logika untuk otak kecil yang cerdas.", categories: ["Maze", "Puzzle", "Matching Games", "Logic Games", "Brain Training", "Interactive Educational Games"], image: puzzle.url, cta: "Play & Explore", link: "/play" },
  { id: "tools", no: "09", name: "Digital Tools Hub", intro: "Rekomendasi tools dan platform digital pilihan untuk kreator, guru, dan orang tua.", categories: ["AI Tools", "Website Builder", "Design Tools", "Video Editing", "Photo Editing", "Productivity Tools", "Creator Tools", "Learning Apps"], image: toolsHub.url, cta: "Explore Digital Tools", link: "/tools" },
  { id: "affiliate", no: "10", name: "Affiliate Market", intro: "Rekomendasi produk edukasi, mainan belajar, dan kebutuhan keluarga.", categories: ["Educational Products", "Learning Toys", "School Supplies", "Books", "Creative Supplies", "Parenting Products", "Digital Products", "Home & Lifestyle"], image: affiliateMarket.url, cta: "Explore Affiliate Market", link: "/affiliate" },
  { id: "parents", no: "11", name: "Parent Corner", intro: "Informasi parenting, literasi keluarga, dan ebook edukasi.", categories: ["Parenting Blog", "Ebook Edukasi", "Family Learning"], image: parentCorner.url, cta: "Explore Parent Corner", link: "/parents" },
];

export function formatPrice(price: number) {
  if (!price) return "Gratis";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);
}
