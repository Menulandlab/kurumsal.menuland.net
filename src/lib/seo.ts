// Sayfa başlıkları, paylaşım bilgileri ve yapısal veri (JSON-LD) için ortak yardımcılar.
//
// Her sayfa metadata'sını sayfaMetadata() ile üretir. Next.js alt sayfada openGraph tanımlanmazsa kök düzenin
// openGraph bilgisini (ana sayfanın adresi ve başlığı) olduğu gibi kullanır; paylaşılan her alt sayfa ana sayfa gibi
// görünürdü. Yardımcı her sayfaya kendi adresini, başlığını ve görselini yazar.
//
// Yapısal veride kuruluş, www.menuland.net'teki kuruluşla aynı kimliği (@id) taşır. İki site aynı Menuland'i anlatır;
// arama motorları ve yapay zekâ yanıt motorları iki siteyi tek kuruluşa bağlar.

import type { Metadata } from "next";
import { SITE_URL, contact, links, plans, type Plan } from "@/lib/site";

export const MARKA = "Menuland İşletme";
export const WWW_URL = "https://www.menuland.net";
export const INSTAGRAM_URL = "https://www.instagram.com/menulandapp/";

export const KURULUS_ID = `${WWW_URL}/#kurulus`;
export const SITE_ID = `${SITE_URL}/#site`;
export const PANEL_ID = `${SITE_URL}/#panel`;

export const VARSAYILAN_GORSEL = {
  url: "/img/og-kurumsal.jpg",
  width: 1200,
  height: 630,
  alt: "Menuland İşletme: restoranlar için QR menü ve yönetim paneli",
};

type Gorsel = { url: string; width?: number; height?: number; alt: string };

type SayfaBilgisi = {
  /** Sitedeki yol, ör. "/fiyatlar". Ana sayfa için "/". */
  yol: string;
  /** Arama sonucundaki başlık. Şablon sonuna " | Menuland İşletme" ekler; 40 karakteri geçmemesi iyi olur. */
  baslik: string;
  /** Şablon eklenmesin (ana sayfa gibi başlığın tamamı yazıldığında). */
  tamBaslik?: boolean;
  /** Arama sonucundaki açıklama; 150–155 karakteri geçmemeli. */
  aciklama: string;
  /** Paylaşım kartındaki başlık. Verilmezse arama başlığı kullanılır. */
  paylasimBasligi?: string;
  tur?: "website" | "article";
  gorsel?: Gorsel;
  dizinlenmesin?: boolean;
  /** Yalnızca yazılar için. */
  yayin?: { yayinTarihi: string; guncellemeTarihi?: string; yazar: string; bolum?: string };
};

export function sayfaMetadata(s: SayfaBilgisi): Metadata {
  const tamBaslik = s.tamBaslik ? s.baslik : `${s.baslik} | ${MARKA}`;
  const paylasimBasligi = s.paylasimBasligi ?? tamBaslik;
  const gorsel = s.gorsel ?? VARSAYILAN_GORSEL;

  const openGraph: Metadata["openGraph"] = s.yayin
    ? {
        type: "article",
        url: s.yol,
        title: paylasimBasligi,
        description: s.aciklama,
        siteName: MARKA,
        locale: "tr_TR",
        images: [gorsel],
        publishedTime: s.yayin.yayinTarihi,
        modifiedTime: s.yayin.guncellemeTarihi ?? s.yayin.yayinTarihi,
        authors: [s.yayin.yazar],
        section: s.yayin.bolum,
      }
    : {
        type: "website",
        url: s.yol,
        title: paylasimBasligi,
        description: s.aciklama,
        siteName: MARKA,
        locale: "tr_TR",
        images: [gorsel],
      };

  return {
    title: s.tamBaslik ? { absolute: s.baslik } : s.baslik,
    description: s.aciklama,
    alternates: { canonical: s.yol },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: paylasimBasligi,
      description: s.aciklama,
      images: [{ url: gorsel.url, alt: gorsel.alt }],
    },
    ...(s.dizinlenmesin ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Sitedeki yolu tam adrese çevirir. */
export const tamAdres = (yol: string) => (yol === "/" ? `${SITE_URL}/` : `${SITE_URL}${yol}`);

// ---------------------------------------------------------------------------------------------------------------
// Yapısal veri düğümleri. Her sayfa bunları tek bir @graph içinde basar (JsonLd bileşeni).

/** www.menuland.net'teki kuruluşla aynı kimlik ve aynı bilgiler; yalnızca yasal ad eklenir. */
export const kurulusDugumu = {
  "@type": "Organization",
  "@id": KURULUS_ID,
  name: "Menuland",
  legalName: contact.company,
  url: WWW_URL,
  logo: `${WWW_URL}/images/menuland-600x200.png`,
  email: contact.infoEmail,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+90-850-840-13-02",
    contactType: "customer support",
    areaServed: "TR",
    availableLanguage: "Turkish",
  },
  sameAs: [INSTAGRAM_URL, links.appStore, links.googlePlay, SITE_URL],
};

export const siteDugumu = {
  "@type": "WebSite",
  "@id": SITE_ID,
  name: MARKA,
  alternateName: "Menuland Kurumsal",
  url: `${SITE_URL}/`,
  inLanguage: "tr-TR",
  publisher: { "@id": KURULUS_ID },
};

const aylikTeklif = (p: Plan, zincir = false) => ({
  "@type": "Offer",
  name: zincir ? `${p.name} paket, şube başına (2–5 şube)` : `${p.name} paket, aylık`,
  price: zincir ? p.chainMonthly : p.monthly,
  priceCurrency: "TRY",
  url: `${SITE_URL}/fiyatlar`,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: zincir ? p.chainMonthly : p.monthly,
    priceCurrency: "TRY",
    billingDuration: "P1M",
    unitText: zincir ? "şube başına aylık" : "aylık",
  },
  ...(zincir
    ? { eligibleQuantity: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5, unitText: "şube" } }
    : {}),
});

const yillikTeklif = (p: Plan) => ({
  "@type": "Offer",
  name: `${p.name} paket, yıllık`,
  price: p.yearlyTotal,
  priceCurrency: "TRY",
  url: `${SITE_URL}/fiyatlar`,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: p.yearlyTotal,
    priceCurrency: "TRY",
    billingDuration: "P1Y",
    unitText: "yıllık, tek seferde",
  },
});

/** İşletme paneli: fiyatlar src/lib/site.ts'ten gelir. Uygulama mağazası puanı tüketici uygulamasına ait olduğu için burada yoktur. */
export function panelDugumu({ zincirFiyatlari = false }: { zincirFiyatlari?: boolean } = {}) {
  return {
    "@type": "SoftwareApplication",
    "@id": PANEL_ID,
    name: "Menuland İşletme Paneli",
    alternateName: "Menuland QR Menü",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "QR menü ve restoran yönetim yazılımı",
    operatingSystem: "Web tarayıcısı",
    url: `${SITE_URL}/`,
    inLanguage: "tr-TR",
    image: `${SITE_URL}${VARSAYILAN_GORSEL.url}`,
    description:
      "Restoran, kafe ve barlar için QR menü, 6 dilde menü, 14 alerjen ve gramaj bilgisi, Gel-Al sipariş, rezervasyon, garson çağırma, kampanya ve istatistikleri tek panelden yöneten bulut yazılımı.",
    featureList: [
      "QR menü ve baskıya hazır QR kod (PDF veya PNG)",
      "14 alerjen, kalori ve gramaj alanları",
      "Ürün ve kategori bilgilerini farklı dillerde girme",
      "Toplu yüzde fiyat güncelleme ve tükenen ürünü gizleme",
      "Garson çağırma ve hesap isteme bildirimleri",
      "Komisyonsuz Gel-Al sipariş (Menuland uygulaması üzerinden)",
      "Rezervasyon, kampanya ve etkinlik yönetimi (Premium)",
      "Görüntülenme ve yoğun saat istatistikleri",
    ],
    provider: { "@id": KURULUS_ID },
    offers: [
      ...plans.map((p) => aylikTeklif(p)),
      ...plans.map((p) => yillikTeklif(p)),
      ...(zincirFiyatlari ? plans.map((p) => aylikTeklif(p, true)) : []),
    ],
  };
}

/** Sayfanın kendisi. hakkinda verilirse sayfanın neyi anlattığını gösterir (ör. panel). */
export function sayfaDugumu({
  yol,
  ad,
  aciklama,
  tur = "WebPage",
  hakkinda,
}: {
  yol: string;
  ad: string;
  aciklama: string;
  tur?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage" | "ItemPage";
  hakkinda?: string;
}) {
  const adres = tamAdres(yol);
  return {
    "@type": tur,
    "@id": `${adres}#sayfa`,
    url: adres,
    name: ad,
    description: aciklama,
    inLanguage: "tr-TR",
    isPartOf: { "@id": SITE_ID },
    ...(hakkinda ? { about: { "@id": hakkinda } } : {}),
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${VARSAYILAN_GORSEL.url}` },
  };
}

export type Kirinti = { href?: string; label: string };

/** Sayfa üstündeki konum satırıyla aynı sırayı yapısal veriye çevirir. Son öğenin adresi sayfanın kendisidir. */
export function kirintiDugumu(kirintilar: Kirinti[], buSayfa?: string) {
  const ogeler = [{ href: "/", label: "Ana sayfa" }, ...kirintilar];
  return {
    "@type": "BreadcrumbList",
    itemListElement: ogeler.map((k, i) => {
      const href = k.href ?? (i === ogeler.length - 1 ? buSayfa : undefined);
      return {
        "@type": "ListItem",
        position: i + 1,
        name: k.label,
        ...(href ? { item: tamAdres(href) } : {}),
      };
    }),
  };
}

export type SoruCevap = { q: string; a: string };

export function sssDugumu(sorular: SoruCevap[], yol?: string) {
  return {
    "@type": "FAQPage",
    ...(yol ? { "@id": `${tamAdres(yol)}#sss` } : {}),
    mainEntity: sorular.map((s) => ({
      "@type": "Question",
      name: s.q,
      acceptedAnswer: { "@type": "Answer", text: s.a },
    })),
  };
}

/** Birden çok düğümü tek bir JSON-LD belgesinde toplar. */
export function grafik(...dugumler: (object | false | null | undefined)[]) {
  return {
    "@context": "https://schema.org",
    "@graph": dugumler.filter(Boolean),
  };
}
