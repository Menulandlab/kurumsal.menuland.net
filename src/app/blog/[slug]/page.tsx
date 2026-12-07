import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import BlogImage from "@/components/BlogImage";
import { blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/site";
import { KURULUS_ID, SITE_ID, grafik, sayfaMetadata, tamAdres } from "@/lib/seo";

// Next.js 15'ten beri rota parametreleri Promise olarak gelir; okunmadan önce beklenir.
type Params = { params: Promise<{ slug: string }> };

const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return sayfaMetadata({
    yol: `/blog/${post.slug}`,
    // Yazı başlıkları uzun olduğu için marka kısa yazılır; arama sonucunda başlık 60 karakter civarında kesilir.
    baslik: `${post.seoTitle ?? post.title} | Menuland`,
    tamBaslik: true,
    aciklama: post.excerpt,
    paylasimBasligi: post.title,
    gorsel: post.image ? { url: post.image, alt: post.imageAlt ?? post.title } : undefined,
    yayin: {
      yayinTarihi: post.date,
      guncellemeTarihi: post.updated,
      yazar: post.author,
      bolum: post.category,
    },
  });
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const yol = `/blog/${post.slug}`;
  const adres = tamAdres(yol);
  const ekip = post.author === "Menuland Ekibi";

  // Yazının yapısal verisi. Konum satırı (BreadcrumbList) PageHeader'dan gelir; kuruluş ve site düğümleri kök düzende.
  const jsonLd = grafik({
    "@type": "BlogPosting",
    "@id": `${adres}#yazi`,
    headline: post.title,
    description: post.excerpt,
    image: post.image ? [`${SITE_URL}${post.image}`] : undefined,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "tr-TR",
    articleSection: post.category,
    mainEntityOfPage: adres,
    isPartOf: { "@id": SITE_ID },
    author: ekip
      ? { "@id": KURULUS_ID }
      : { "@type": "Person", name: post.author, worksFor: { "@id": KURULUS_ID } },
    publisher: { "@id": KURULUS_ID },
  });

  // Bazı yazılarda özet, ilk paragrafla aynı; o durumda başlıkta tekrar göstermiyoruz.
  const showExcerpt = !post.content.includes(post.excerpt);

  return (
    <>
      <JsonLd veri={jsonLd} />

      <article>
        <PageHeader
          eyebrow={post.category}
          title={post.title}
          description={showExcerpt ? post.excerpt : undefined}
          breadcrumb={[{ href: "/blog", label: "Blog" }, { label: post.title }]}
          path={yol}
        >
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
            <span className="font-semibold text-stone-900">{post.author}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && (
              <>
                <span aria-hidden>·</span>
                <span>
                  Güncellendi: <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
            <span aria-hidden>·</span>
            <span>{post.readTime} okuma</span>
          </p>
        </PageHeader>

        <div className="container-page py-12 sm:py-16">
          <div className="max-w-3xl">
            {post.image && (
              <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-stone-200 sm:mb-12">
                <BlogImage
                  src={post.image}
                  alt={post.imageAlt ?? post.title}
                  sizes="(min-width: 768px) 768px, 100vw"
                  priority
                  fallbackText={post.category}
                />
              </div>
            )}

            <div
              className="prose prose-stone prose-lg max-w-none prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-stone-900 prose-a:font-semibold prose-a:text-brand-700 prose-strong:text-stone-900 prose-img:rounded-2xl prose-table:text-base"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <p className="mt-12 border-t border-stone-200 pt-6">
              <Link
                href="/blog"
                className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Tüm yazılar
              </Link>
            </p>
          </div>
        </div>
      </article>

      <SayfaCagrisi id="yazi-cta-baslik" whatsappKodu="KRM-BLOG" />
    </>
  );
}
