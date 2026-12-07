import { blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/site";

// Blog yazılarının RSS akışı. Metinler XML'e kaçışlanarak yazılır; "&" gibi bir karakter akışı bozmasın.

// Next.js 15'ten beri GET rota işleyicileri varsayılan olarak her istekte çalışır. Akış derlemede bir kez üretilir.
export const dynamic = "force-static";

const xml = (metin: string) =>
  metin.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const sonTarih = (p: (typeof blogPosts)[number]) => new Date(p.updated ?? p.date);

export async function GET() {
  const yazilar = [...blogPosts].sort((a, b) => sonTarih(b).getTime() - sonTarih(a).getTime());

  const items = yazilar
    .map((post) => {
      const adres = `${SITE_URL}/blog/${post.slug}`;
      return `
    <item>
      <title>${xml(post.title)}</title>
      <link>${adres}</link>
      <guid isPermaLink="true">${adres}</guid>
      <description>${xml(post.excerpt)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <category>${xml(post.category)}</category>
      <dc:creator>${xml(post.author)}</dc:creator>
    </item>`;
    })
    .join("");

  const sonGuncelleme = yazilar.length ? sonTarih(yazilar[0]).toUTCString() : new Date().toUTCString();

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Menuland İşletme Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>QR menü, fiyat listesi kuralları ve restoran işletmeciliği üzerine rehberler.</description>
    <language>tr</language>
    <lastBuildDate>${sonGuncelleme}</lastBuildDate>${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
