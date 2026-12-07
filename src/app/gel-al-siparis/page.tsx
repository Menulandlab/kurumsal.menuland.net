import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/section";
import { CtaLink } from "@/components/site/cta-link";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import { BolumEtiketi, SoruListesi } from "@/components/site/soru-listesi";
import { Adimlar, BolumBasligi, IlgiliSayfalar, MaddeListesi } from "@/components/site/ozellik-parcalari";
import { links } from "@/lib/site";
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { sorular } from "@/data/sss";

// Gel-Al sipariş sayfası: "gel al sipariş sistemi", "komisyonsuz online sipariş" arayan işletmeler için.
// Akış Menuland mobil uygulamasındaki Gel-Al sepetiyle ve işletme panelindeki sipariş ekranıyla aynıdır.

const YOL = "/gel-al-siparis";
const BASLIK = "Komisyonsuz Gel-Al Sipariş Sistemi";
const ACIKLAMA =
  "Müşteriniz Menuland uygulamasından Gel-Al siparişi verir, panelinizde sesli bildirim çalar. Ödeme teslimde yapılır; sipariş başına komisyon alınmaz.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const adimlar = [
  {
    baslik: "Müşteri sepetini hazırlar",
    metin: "Menuland uygulamasında işletmenizin menüsünden ürünleri sepete ekler, isterse sipariş notu yazar.",
  },
  {
    baslik: "Teslim alma zamanını seçer",
    metin: "Siparişi en kısa sürede ya da ileri bir saatte almak istediğini seçer; adını ve telefonunu bırakır.",
  },
  {
    baslik: "Panelinizde bildirim çalar",
    metin: "Sipariş açık olan panel ekranınıza düşer ve sesli bildirim çalar. Siparişi onaylar, hazırlık süresini belirlersiniz.",
  },
  {
    baslik: "Müşteri gelir, teslim alır",
    metin: "Müşteri siparişinin durumunu uygulamadan izler. Ödemeyi teslim alırken kartla ya da nakit yapar.",
  },
];

const ozellikler = [
  {
    baslik: "Sipariş başına komisyon yok",
    metin: "Gel-Al siparişlerinden pay alınmaz. Yalnızca paketinizin sabit aylık ya da yıllık ücretini ödersiniz.",
  },
  {
    baslik: "Ödeme teslimde",
    metin: "Müşteri sipariş verirken teslimde kartla ya da nakit ödeyeceğini seçer. Para doğrudan size ödenir.",
  },
  {
    baslik: "Sesli sipariş bildirimi",
    metin: "Yeni sipariş geldiğinde açık panel ekranınızda ses çalar. Paneli kasadaki bilgisayarda ya da bir tablette açık tutmanız yeterlidir.",
  },
  {
    baslik: "Onay ve hazırlık süresi",
    metin: "Siparişi onaylarken hazırlık süresini belirlersiniz; müşteri bu süreyi uygulamada görür.",
  },
  {
    baslik: "Sipariş takibi",
    metin: "Müşteri siparişinin alındığını, onaylandığını ve hazır olduğunu uygulamadan adım adım izler.",
  },
  {
    baslik: "Ayrı menü hazırlamazsınız",
    metin: (
      <>
        Gel-Al menüsü panele girdiğiniz menüden gelir; aynı menü{" "}
        <Link href="/qr-menu" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
          QR menünüzde
        </Link>{" "}
        de yayındadır.
      </>
    ),
  },
];

const gelAlSorulari = sorular("gel-al-nasil", "gel-al-komisyon", "uygulamada-listelenme", "temel-premium-fark", "taahhut-iptal");

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu()
);

export default function GelAlPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Gel-Al sipariş"
        title="Komisyonsuz Gel-Al sipariş sistemi"
        description="Müşteriniz Menuland uygulamasından siparişini verir, gelip teslim alır. Sipariş panelinize sesli bildirimle düşer; sipariş başına komisyon alınmaz."
        breadcrumb={[{ label: "Gel-Al sipariş" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href="/fiyatlar" variant="outline" size="lg">
            Fiyatları görün
          </CtaLink>
        </div>
      </PageHeader>

      <section aria-labelledby="gelal-nedir-baslik" className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <BolumEtiketi>Tanım</BolumEtiketi>
            <h2 id="gelal-nedir-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Gel-Al sipariş nedir?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              <p>
                Gel-Al, müşterinin siparişini önceden verip işletmeye gelerek teslim aldığı sipariş türüdür. Kurye
                yoktur; müşteri sırada beklemez, siz de siparişi müşteri gelmeden hazırlarsınız.
              </p>
              <p>
                Menuland'de Gel-Al siparişi Menuland mobil uygulamasından verilir. İşletmeniz uygulamada menüsüyle
                birlikte listelenir; sipariş işletme panelinize düşer. Ödeme teslimde yapıldığı için sipariş başına
                komisyon ya da online ödeme kesintisi yoktur.
              </p>
            </div>
          </div>
          <Reveal className="relative mx-auto w-full max-w-[17rem]">
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-[#FDCEAC]/50 blur-3xl" />
            <Image
              src="/img/mobil-gel-al-siparis.png"
              alt="Menuland uygulamasında Gel-Al sepeti: ürünler, teslim alma zamanı, iletişim bilgileri ve teslimde ödeme seçenekleri"
              width={1170}
              height={2532}
              sizes="(min-width: 1024px) 272px, 65vw"
              className="h-auto w-full rounded-[2rem] shadow-xl shadow-stone-900/10 ring-1 ring-stone-200"
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="gelal-nasil-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="gelal-nasil-baslik" etiket="Nasıl çalışır" baslik="Siparişten teslime dört adım" />
          <Adimlar adimlar={adimlar} />
        </div>
      </section>

      <section aria-labelledby="gelal-ozellik-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="gelal-ozellik-baslik"
            etiket="Neler var"
            baslik="İşletmeniz için Gel-Al"
            aciklama="Gel-Al, Temel ve Premium paketlerin ikisinde de vardır."
          />
          <MaddeListesi maddeler={ozellikler} />
        </div>
      </section>

      <section aria-labelledby="gelal-sss-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <BolumBasligi id="gelal-sss-baslik" etiket="Sorular" baslik="Gel-Al hakkında sorular" />
          <Reveal delay={0.05}>
            <SoruListesi sorular={gelAlSorulari} ad="gelal-sss" />
          </Reveal>
        </div>
      </section>

      <IlgiliSayfalar
        sayfalar={[
          { href: "/qr-menu", ad: "QR menü", metin: "Masadaki QR kodla açılan dijital menü." },
          { href: "/rezervasyon-sistemi", ad: "Rezervasyon", metin: "Online masa taleplerini panelden yönetin." },
          { href: "/indir", ad: "Menuland uygulaması", metin: "Müşterilerinizin sipariş verdiği uygulama." },
          { href: "/fiyatlar", ad: "Fiyatlar", metin: "Paketler, yıllık ve şube fiyatları." },
        ]}
      />

      <SayfaCagrisi
        id="gelal-cta-baslik"
        whatsappKodu="KRM-GELAL"
        baslik="Gel-Al siparişlerini komisyonsuz alın"
      />
    </>
  );
}
