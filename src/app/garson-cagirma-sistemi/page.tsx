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
import { formatTRY, links, plans } from "@/lib/site";
import { MENU_DILLERI } from "@/lib/urun";
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { sorular } from "@/data/sss";

// Garson çağırma sayfası: "garson çağırma sistemi", "QR garson çağırma", "masadan hesap isteme" arayan işletmeler için.
// Akış QR menüdeki Garson Çağır ve Hesap İste penceresiyle ve işletme panelindeki talepler sayfasıyla aynıdır.

const YOL = "/garson-cagirma-sistemi";
const temel = plans.find((p) => p.id === "temel")!;

const BASLIK = "QR Menüden Garson Çağırma Sistemi";
const ACIKLAMA =
  "Müşteri QR menüdeki düğmeyle garson çağırır ya da hesabı ister; talep masa numarası ve notuyla panelinize düşer. Masaya cihaz gerekmez, Temel pakettedir.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const diller = MENU_DILLERI.map((d) => d.ad);
const dilListesi = `${diller.slice(0, -1).join(", ")} ve ${diller[diller.length - 1]}`;

const adimlar = [
  {
    baslik: "Müşteri düğmeye dokunur",
    metin: "QR menünün üstündeki Garson Çağır ya da Hesap İste düğmesine dokunur. Ürün sayfasından da garson çağırabilir.",
  },
  {
    baslik: "Masa numarasını yazar",
    metin: "Açılan pencerede masa numarasını yazar. İsterse \"iki çay alabilir miyiz?\" gibi kısa bir not ekler.",
  },
  {
    baslik: "Talep panelinize düşer",
    metin: "Talep masa numarası ve notuyla panelinizdeki talepler sayfasına düşer. Panel ekranı açıksa sesli bildirim çalar.",
  },
  {
    baslik: "Garson masaya gider",
    metin: "Talebi gördüğünüzde okundu olarak işaretlersiniz. Okunmamış talepleri ayrıca süzüp görürsünüz.",
  },
];

const ozellikler = [
  {
    baslik: "Garson çağırma ve hesap isteme",
    metin: "QR menüde iki düğme yan yana durur. İkisini menü ayarlarından ayrı ayrı açıp kapatırsınız.",
  },
  {
    baslik: `${MENU_DILLERI.length} dilde`,
    metin: `Düğmeler ve pencere, QR menünün açıldığı dilde görünür: ${dilListesi}.`,
  },
  {
    baslik: "Uygulama ve üyelik gerekmez",
    metin: "Müşteri QR menüyü telefonunun tarayıcısında açar. Garson çağırmak için uygulama indirmez, üye olmaz.",
  },
  {
    baslik: "Sesli bildirim",
    metin: "Panel ekranı açıkken yeni talep geldiğinde ses çalar ve bildirim görünür. Paneli kasadaki bilgisayarda ya da bir tablette açık tutmanız yeterlidir.",
  },
  {
    baslik: "Üst üste basmaya sınır",
    metin: "Aynı masadan kısa sürede gönderilebilecek talep sayısı sınırlıdır. Yanlışlıkla art arda basılan düğme panelinizi doldurmaz.",
  },
  {
    baslik: "Masaya cihaz kurulmaz",
    metin: "Masalara çağrı düğmesi, alıcı ya da pil gerekmez. Müşterinin telefonu ve masadaki QR kod yeterlidir.",
  },
];

const garsonSorulari = sorular("garson-cagirma", "masa-qr-kodu", "uygulama-gerekir-mi", "menu-dilleri", "temel-premium-fark");

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu()
);

export default function GarsonCagirmaPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Garson çağırma"
        title="Masadan garson çağırma ve hesap isteme"
        description="Müşteriniz QR menüdeki Garson Çağır ya da Hesap İste düğmesine dokunur, masa numarasını yazar. Talep işletme panelinize düşer; panel açıksa sesli bildirim çalar."
        breadcrumb={[{ label: "Garson çağırma sistemi" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href={links.demoMenu} variant="outline" size="lg">
            Örnek menüde deneyin
          </CtaLink>
        </div>
      </PageHeader>

      <section aria-labelledby="garson-nedir-baslik" className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <BolumEtiketi>Tanım</BolumEtiketi>
            <h2 id="garson-nedir-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Garson çağırma sistemi nedir?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              <p>
                Garson çağırma sistemi, müşterinin el kaldırıp göz göze gelmeyi beklemeden garsonu masasına çağırmasını
                sağlar. Bunun için masalara kablosuz çağrı düğmeleri de kurulabilir. Menuland'de düğme QR menünün içindedir.
              </p>
              <p>
                Müşteri telefonunda açtığı QR menüde Garson Çağır ya da Hesap İste düğmesine dokunur, masa numarasını ve
                isterse kısa bir not yazar. Talep işletme panelinize düşer. Garson çağırma ve hesap isteme Temel paketle
                gelir (aylık {formatTRY(temel.monthly)}).{" "}
                <Link href="/fiyatlar" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Paketleri karşılaştırın
                </Link>
                .
              </p>
            </div>
          </div>
          <Reveal className="relative mx-auto w-full max-w-[17rem]">
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-[#FDCEAC]/50 blur-3xl" />
            <Image
              src="/img/qr-menu-garson-cagir.jpg"
              alt="Menuland QR menüsünün üst kısmı: İşletme Detayı, Garson Çağır ve Hesap İste düğmeleri"
              width={1170}
              height={2532}
              sizes="(min-width: 1024px) 272px, 65vw"
              className="h-auto w-full rounded-[2rem] shadow-xl shadow-stone-900/10 ring-1 ring-stone-200"
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="garson-nasil-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="garson-nasil-baslik" etiket="Nasıl çalışır" baslik="Düğmeden masaya dört adım" />
          <Adimlar adimlar={adimlar} />
        </div>
      </section>

      <section aria-labelledby="garson-ozellik-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="garson-ozellik-baslik"
            etiket="Neler var"
            baslik="Servisiniz için garson çağırma"
            aciklama="Garson çağırma ve hesap isteme Temel ve Premium paketlerin ikisinde de vardır."
          />
          <MaddeListesi maddeler={ozellikler} />
        </div>
      </section>

      <section aria-labelledby="garson-sss-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <BolumBasligi id="garson-sss-baslik" etiket="Sorular" baslik="Garson çağırma hakkında sorular" />
          <Reveal delay={0.05}>
            <SoruListesi sorular={garsonSorulari} ad="garson-sss" />
          </Reveal>
        </div>
      </section>

      <IlgiliSayfalar
        sayfalar={[
          { href: "/qr-menu", ad: "QR menü", metin: "Masadaki QR kodla açılan dijital menü." },
          { href: "/gel-al-siparis", ad: "Gel-Al sipariş", metin: "Uygulamadan komisyonsuz paket siparişi." },
          { href: "/rezervasyon-sistemi", ad: "Rezervasyon", metin: "Online masa taleplerini panelden yönetin." },
          { href: "/fiyatlar", ad: "Fiyatlar", metin: "Temel ve Premium paket, yıllık fiyatlar." },
        ]}
      />

      <SayfaCagrisi id="garson-cta-baslik" whatsappKodu="KRM-GARSON" baslik="Masadan garson çağırmayı bugün açın" />
    </>
  );
}
