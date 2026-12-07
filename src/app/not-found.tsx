import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink } from "@/components/site/cta-link";
import { links } from "@/lib/site";

// Bulunamayan adresler için Türkçe sayfa. Next.js bu sayfayı 404 durum koduyla gönderir; dizine eklenmez.
export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

const oneriler = [
  { href: "/qr-menu", ad: "QR menü", aciklama: "QR menünün nasıl çalıştığını görün." },
  { href: "/fiyatlar", ad: "Fiyatlar", aciklama: "Temel ve Premium paketleri karşılaştırın." },
  { href: "/ozellikler", ad: "Tüm özellikler", aciklama: "Panelin bütün özelliklerine göz atın." },
  { href: "/sss", ad: "Sık sorulan sorular", aciklama: "Aklınıza takılanların yanıtlarını bulun." },
  { href: "/blog", ad: "Blog", aciklama: "QR menü ve işletme rehberlerini okuyun." },
  { href: "/iletisim", ad: "İletişim", aciklama: "WhatsApp, telefon ya da e-postayla bize ulaşın." },
];

export default function NotFound() {
  return (
    <section className="container-page py-20 sm:py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-wide text-brand-600">404</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
          Aradığınız sayfa burada değil
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-stone-600">
          Adres değişmiş ya da yanlış yazılmış olabilir. Aşağıdaki sayfalardan devam edebilirsiniz. İşletmeleri ve
          menülerini arıyorsanız{" "}
          <a href="https://www.menuland.net" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
            menuland.net
          </a>{" "}
          adresine bakın.
        </p>
      </div>

      <ul className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {oneriler.map((o) => (
          <li key={o.href} className="border-t border-stone-200 pt-5">
            <Link href={o.href} className="text-lg font-bold text-stone-900 underline-offset-4 hover:underline">
              {o.ad}
            </Link>
            <p className="mt-1 text-[15px] leading-relaxed text-stone-600">{o.aciklama}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap gap-3">
        <CtaLink href="/">Ana sayfaya dönün</CtaLink>
        <CtaLink href={links.panel} variant="ghost">
          İşletme paneline girin
        </CtaLink>
      </div>
    </section>
  );
}
