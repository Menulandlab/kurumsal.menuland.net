import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, MapPin, MessageCircle, QrCode, ShoppingBag, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal, SectionHeading } from "@/components/site/section";
import { CtaLink } from "@/components/site/cta-link";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import { formatTRY, links, plans, whatsappLink } from "@/lib/site";
import { PANEL_ID, WWW_URL, grafik, sayfaDugumu, sayfaMetadata } from "@/lib/seo";

// Hizmet bölgeleri: Menuland Türkiye'nin her ilinde çalışır. Ordu yalnızca yerinde kurulum yapılan il olarak anılır.

const YOL = "/bolgeler";
const BASLIK = "Türkiye Geneli QR Menü ve Uzaktan Kurulum";
const ACIKLAMA =
  "Menuland QR menü ve işletme paneli Türkiye'nin her ilinde çalışır. Kurulumu uzaktan yapıyoruz; menünüzü WhatsApp'tan gönderin, panele biz girelim.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const SEHIRLER_URL = `${WWW_URL}/sehirler`;

const linkSinifi = "font-semibold text-brand-700 underline-offset-4 hover:underline";

const herIlde: { icon: LucideIcon; title: string; text: React.ReactNode }[] = [
  {
    icon: QrCode,
    title: "QR menü ve işletme paneli",
    text: "Panel tarayıcıda çalışır. Hesabınızı açar, menünüzü girer ve QR kodunuzu bulunduğunuz yerden indirirsiniz.",
  },
  {
    icon: ShoppingBag,
    title: "Gel-Al sipariş ve rezervasyon",
    text: "Siparişler ve masa talepleri, işletmeniz hangi ilde olursa olsun aynı panele düşer.",
  },
  {
    icon: Smartphone,
    title: "Uygulamada ve menuland.net'te listelenme",
    text: (
      <>
        İşletmeniz menüsüyle birlikte Menuland uygulamasında ve menuland.net'te, il ve ilçe aramalarında ve haritada
        görünür.{" "}
        <a href={SEHIRLER_URL} className={linkSinifi}>
          İl il listeye bakın
        </a>
        .
      </>
    ),
  },
];

// Uzaktan kurulum akışı. Menü girişi 12.11.2026'dan beri ücretsiz.
const uzaktanAdimlar = [
  {
    title: "WhatsApp'tan yazın",
    text: "İşletmenizin adını ve şehrini yazın. Pazartesi–Cumartesi 09.00–18.00 arasında yanıtlıyoruz.",
  },
  {
    title: "Kısa bir tanışma",
    text: "Görüntülü görüşmede masa sayınızı, menünüzü ve menünüzün hangi dillerde açılmasını istediğinizi konuşuyoruz.",
  },
  {
    title: "Menünüzü gönderin",
    text: "Menünüzün fotoğrafları, PDF'i ya da Excel listesi yeterli. Ürünleri ve fiyatları panele biz giriyoruz; alerjen ve içerik bilgisini sizden aldığımız hâliyle yazıyoruz.",
  },
  {
    title: "Taslağı onaylayın",
    text: "Menünüzün bağlantısını gönderiyoruz. Düzeltilecek yerleri yazmanız yeterli; değişiklikleri biz yapıyoruz.",
  },
  {
    title: "Birlikte kuruyoruz",
    text: "Görüntülü görüşmede panele girişi, fiyat değiştirmeyi ve garson çağırmayı birlikte deniyoruz. QR kodunuzun baskıya hazır PDF'ini de gönderiyoruz.",
  },
];

const sorular = [
  {
    q: "Menuland'i hangi illerde kullanabilirim?",
    a: "Türkiye'nin her ilinde. QR menü, Gel-Al sipariş, rezervasyon ve kampanya özellikleri bulunduğunuz ilden bağımsız çalışır; fiyatlar her ilde aynıdır.",
  },
  {
    q: "İşletmem Menuland uygulamasında görünür mü?",
    a: "Evet. Menuland'e eklenen işletmeler menüleriyle birlikte Menuland uygulamasında ve menuland.net'te listelenir; müşteriler işletmenizi il ve ilçe aramalarında ve haritada bulur.",
  },
  {
    q: "Kurulum için yanıma gelmeniz gerekiyor mu?",
    a: "Hayır. Kurulumu uzaktan yapıyoruz: menünüzü WhatsApp'tan gönderirsiniz, panele biz gireriz ve panelin kullanımını görüntülü görüşmede birlikte yaparız. Dilerseniz hesabınızı açıp menünüzü kendiniz de girebilirsiniz. Ordu'daki işletmelere yerinde kurulum da yapıyoruz.",
  },
];

const jsonLd = grafik(sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, hakkinda: PANEL_ID }));

export default function BolgelerPage() {
  const temel = plans.find((p) => p.id === "temel") ?? plans[0];
  const premium = plans.find((p) => p.id === "premium") ?? plans[1];

  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Hizmet bölgeleri"
        title="Menuland Türkiye'nin her ilinde çalışır"
        description="QR menü, işletme paneli ve Menuland uygulaması Türkiye'nin her ilinde kullanılabilir. Kurulumu uzaktan yapıyoruz; menünüzü WhatsApp'tan gönderirseniz panele biz gireriz."
        breadcrumb={[{ label: "Hizmet bölgeleri" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href={whatsappLink("KRM-BOLGE1")} variant="outline" size="lg">
            <MessageCircle />
            WhatsApp'tan sorun
          </CtaLink>
        </div>
      </PageHeader>

      <section aria-labelledby="her-ilde-baslik" className="py-16 sm:py-20">
        <div className="container-page">
          {/* Sayfa başlığının hemen altında: ilk ekranda görünebileceği için animasyonsuz. */}
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.12em] text-brand-700 uppercase">Tüm Türkiye</p>
            <h2 id="her-ilde-baslik" className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Her ilde bugün kullanabileceğiniz hizmetler
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              İşletme paneli ve QR menü internet üzerinden çalışır; şehrinize ekip gelmesini beklemeniz gerekmez.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {herIlde.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t-2 border-stone-900 pt-5">
                <Icon className="size-6 text-brand-700" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-stone-900">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-stone-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="uzaktan-kurulum"
        aria-labelledby="uzaktan-kurulum-baslik"
        className="scroll-mt-24 border-t border-stone-200 py-16 sm:py-20"
      >
        <div className="container-page">
          <SectionHeading
            id="uzaktan-kurulum-baslik"
            align="left"
            eyebrow="Kurulum"
            title="Uzaktan kurulum: menünüzü biz giriyoruz"
            description="Menünüzü WhatsApp'tan göndermeniz yeterli; ürünlerinizi ve fiyatlarınızı panele biz giriyoruz. Menü girişi şu an ücretsiz."
          />
          <Reveal className="mt-12">
            <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {uzaktanAdimlar.map((s, i) => (
                <li key={s.title} className="border-t border-stone-300 pt-6">
                  <span aria-hidden className="block text-4xl font-extrabold tracking-tight text-brand-500 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-stone-900">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="mt-12 flex flex-col gap-6 border-t border-stone-200 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-[15px] leading-relaxed text-stone-600">
              Fiyatlar her ilde aynıdır: Temel paket aylık {formatTRY(temel.monthly)}, Premium paket aylık{" "}
              {formatTRY(premium.monthly)}. İlk yıllık ödemenizden sonraki 60 gün içinde vazgeçerseniz ödediğiniz
              bedelin tamamını iade ediyoruz.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <CtaLink href={whatsappLink("KRM-UZAKTAN")} variant="whatsapp" size="lg">
                <MessageCircle />
                WhatsApp'tan başvurun
              </CtaLink>
              <CtaLink href={links.panel} variant="outline" size="lg">
                Kendim başlayacağım
                <ArrowRight />
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="ordu-baslik" className="border-t border-stone-200 py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-brand-700 uppercase">Yerinde kurulum</p>
            <h2 id="ordu-baslik" className="mt-3 flex items-center gap-2 text-3xl font-extrabold tracking-tight text-stone-900">
              <MapPin className="size-7 text-brand-600" aria-hidden />
              Ordu
            </h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-stone-700 sm:text-lg">
              Ordu'daki işletmelere kurulumu isterseniz yerinde yapıyoruz: menünüzü sizinle birlikte gözden geçiriyor,
              QR kodunuzu masalarınıza yerleştiriyoruz. Diğer illerde aynı kurulumu uzaktan yapıyoruz.
            </p>
            <p className="mt-4 text-[15px]">
              <Link href="/ordu-qr-menu" className={`inline-flex min-h-11 items-center gap-1.5 ${linkSinifi}`}>
                Ordu'da QR menü ve yerinde kurulum
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="bolge-sss-baslik" className="border-t border-stone-200 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading id="bolge-sss-baslik" align="left" eyebrow="Sık sorulanlar" title="Bölgelerle ilgili sorular" />
          <Reveal className="mt-10">
            <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {sorular.map((f) => (
                <div key={f.q} className="border-t border-stone-300 pt-5">
                  <dt className="text-base font-bold text-stone-900">{f.q}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-stone-600">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <SayfaCagrisi id="bolgeler-cta-baslik" whatsappKodu="KRM-BOLGE2" baslik="Hangi ilde olursanız olun, bugün başlayın" />
    </>
  );
}
