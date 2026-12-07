import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/site";
import { sayfalar } from "@/lib/sayfalar";

// Tarihler sayfanın içeriğinin en son değiştiği gündür (src/lib/sayfalar.ts ve yazıların updated alanı).
// Derleme anını yazmak her yayında bütün sayfaları "değişti" gösterirdi; arama motorları böyle tarihlere güvenmez.
const istanbulGunu = (gun: string) => new Date(`${gun}T12:00:00+03:00`);

export default function sitemap(): MetadataRoute.Sitemap {
  const sayfaKayitlari = sayfalar.map((s) => ({
    url: s.yol === "/" ? `${SITE_URL}/` : `${SITE_URL}${s.yol}`,
    lastModified: istanbulGunu(s.guncelleme),
  }));

  const yaziKayitlari = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
  }));

  return [...sayfaKayitlari, ...yaziKayitlari];
}
