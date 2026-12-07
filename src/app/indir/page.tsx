import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/section";
import { cn } from "@/lib/utils";
import { links, stats } from "@/lib/site";
import { sayfaMetadata } from "@/lib/seo";
import DownloadFeatures, { StoreRedirect } from "./DownloadFeatures";

const YOL = "/indir";

export const metadata = sayfaMetadata({
  yol: YOL,
  baslik: "Menuland Uygulamasını İndirin",
  aciklama:
    "Menuland uygulamasıyla restoran ve kafeleri keşfedin, menülere bakın, Gel-Al sipariş verin ve PuanLand puanı kazanın. iPhone ve Android için ücretsiz.",
});

const rating = stats.appStoreRating.toLocaleString("tr-TR", { minimumFractionDigits: 1 });

// Mağaza rozetleri (mağazaların kendi siyah rozetleri).
function StoreBadges({ className }: { className?: string }) {
  const linkClass = "rounded-[7px] transition-transform hover:-translate-y-0.5";
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={links.appStore}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <Image src="/img/app-store-badge.svg" alt="App Store'dan indirin" width={132} height={48} className="h-12 w-auto" />
      </a>
      <a
        href={links.googlePlay}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <Image src="/img/google-play-badge.svg" alt="Google Play'den indirin" width={129} height={48} className="h-12 w-auto" />
      </a>
    </div>
  );
}

export default function DownloadPage() {
  return (
    <>
      <StoreRedirect />

      <PageHeader
        eyebrow="Menuland mobil uygulaması"
        title="Şehrin lezzet haritası cebinizde"
        description="Menuland'deki restoran ve kafeleri keşfedin, menülere göz atın, Gel-Al sipariş verin ve PuanLand ile puan kazanın. iPhone ve Android için ücretsiz."
        breadcrumb={[{ label: "Uygulamayı indirin" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">
          <div>
            <StoreBadges />
            <p className="mt-4 flex items-center gap-1.5 text-sm text-stone-600">
              <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              App Store'da {rating} puan
            </p>
          </div>

          {/* Karekod masaüstünde anlamlı: telefonla okutulunca bu sayfa açılır ve cihaza uygun mağazaya yönlendirir. */}
          <div className="hidden items-center gap-4 rounded-2xl border border-stone-200 bg-white p-3 pr-5 shadow-sm md:flex">
            <Image
              src="/img/qr-download.svg"
              alt="Menuland uygulamasının indirme sayfasını açan karekod"
              width={112}
              height={112}
              className="size-28 rounded-lg"
            />
            <p className="max-w-[11rem] text-sm leading-snug text-stone-600">
              <span className="block font-semibold text-stone-900">Telefonunuzla okutun</span>
              Kamerayı karekoda tutun; telefonunuza uygun mağaza açılır.
            </p>
          </div>
        </div>
      </PageHeader>

      <DownloadFeatures />

      {/* Kapanış bandı: açık şeftali zemin, kutusuz; koyu zemin kullanılmaz. */}
      <section aria-labelledby="indir-cta-baslik" className="border-y border-[#FDCEAC] bg-[#FDCEAC]/45 py-16 sm:py-20">
        <Reveal className="container-page text-center">
          <h2 id="indir-cta-baslik" className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Menuland'i ücretsiz indirin
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-700">
            iPhone'da App Store'dan, Android telefonlarda Google Play'den indirebilirsiniz.
          </p>
          <StoreBadges className="mt-8 justify-center" />
          <p className="mt-10 text-sm text-stone-700">
            İşletme sahibi misiniz?{" "}
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-semibold text-stone-900 underline decoration-[#D63F00] underline-offset-4 hover:decoration-stone-900"
            >
              İşletmenizi Menuland'e ekleyin
            </Link>
          </p>
        </Reveal>
      </section>
    </>
  );
}
