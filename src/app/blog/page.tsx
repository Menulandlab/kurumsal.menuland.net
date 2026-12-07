import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import BlogImage from "@/components/BlogImage";
import { blogPosts, type BlogPost } from "@/data/blog-posts";
import { sayfaMetadata } from "@/lib/seo";

const YOL = "/blog";

export const metadata = {
  ...sayfaMetadata({
    yol: YOL,
    baslik: "Blog: QR Menü Rehberleri",
    aciklama:
      "QR menü, fiyat listesi kuralları ve restoran işletmeciliği üzerine Menuland ekibinin hazırladığı, kaynaklı ve güncel rehberler.",
  }),
  alternates: {
    canonical: YOL,
    types: { "application/rss+xml": "/blog/rss.xml" },
  },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });

/** Kutusuz yazı satırı: solda görsel, sağda başlık, özet ve tarih. Satırın tamamı yazıya bağlanır. */
function YaziSatiri({ post, oncelikli }: { post: BlogPost; oncelikli: boolean }) {
  return (
    <article className="group relative grid gap-6 border-t-2 border-stone-900 pt-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand-500">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-stone-100">
        {/* Başlık hemen yanında okunduğu için görsel süs sayılır; alt boş bırakıldı. */}
        <BlogImage
          src={post.image}
          alt=""
          sizes="(min-width: 768px) 40vw, 100vw"
          priority={oncelikli}
          fallbackText={post.category}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="text-sm font-bold tracking-[0.12em] text-brand-700 uppercase">{post.category}</p>
        <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-balance text-stone-900 transition-colors group-hover:text-brand-700 sm:text-3xl">
          {/* Satırın tamamı bu bağlantıyla tıklanır (after: katmanı). */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-stone-700">{post.excerpt}</p>
        <p className="mt-4 text-sm text-stone-600">
          {post.updated ? (
            <>
              Güncellendi: <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          ) : (
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          )}
          <span aria-hidden> · </span>
          {post.readTime} okuma
        </p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-brand-700">
          Yazıyı okuyun
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const sonTarih = (p: BlogPost) => new Date(p.updated ?? p.date).getTime();
  const posts = [...blogPosts].sort((a, b) => sonTarih(b) - sonTarih(a));

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="QR menü ve restoran rehberleri"
        description="QR menü, fiyat listesi kuralları ve restoran işletmeciliği üzerine kaynaklı rehberler. Mevzuat değiştikçe yazıları güncelliyoruz."
        breadcrumb={[{ label: "Blog" }]}
        path={YOL}
      />

      <section aria-label="Blog yazıları" className="py-16 sm:py-20">
        <div className="container-page">
          <ul role="list" className="grid gap-14">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <YaziSatiri post={post} oncelikli={i === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
