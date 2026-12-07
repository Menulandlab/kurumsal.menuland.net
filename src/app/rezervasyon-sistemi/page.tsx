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
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { sorular } from "@/data/sss";

// Rezervasyon sayfası: "restoran rezervasyon sistemi", "online masa rezervasyonu" arayan işletmeler için.
// Akış Menuland mobil uygulamasındaki rezervasyon formuyla ve işletme panelindeki rezervasyon ekranıyla aynıdır.

const YOL = "/rezervasyon-sistemi";
const premium = plans.find((p) => p.id === "premium")!;

const BASLIK = "Restoran Rezervasyon Sistemi";
const ACIKLAMA =
  "Online masa rezervasyonu: müşteri tarih, saat ve kişi sayısını Menuland uygulamasından seçer, talep panelinize düşer; siz onaylar ya da reddedersiniz.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const adimlar = [
  {
    baslik: "Müşteri talebini gönderir",
    metin: "Menuland uygulamasında işletme sayfanızdan tarih, saat ve kişi sayısını seçer; adını ve telefonunu yazar.",
  },
  {
    baslik: "Özel isteğini ekler",
    metin: "İsterse not bırakır: doğum günü, cam kenarı ya da bebek sandalyesi gibi istekler talebin yanında görünür.",
  },
  {
    baslik: "Talep panelinize düşer",
    metin: "Kimin, kaç kişiyle, hangi gün ve saatte geleceğini panelde görür; talebi onaylar ya da reddedersiniz.",
  },
  {
    baslik: "Müşteri sonucu görür",
    metin: "Müşteri rezervasyonunun durumunu ve sizin yazdığınız açıklamayı uygulamadaki Rezervasyonlarım bölümünde görür.",
  },
];

const ozellikler = [
  {
    baslik: "Bekleyen talepler bir bakışta",
    metin: "Onay bekleyen, onaylanan, reddedilen ve iptal edilen rezervasyonlar ayrı sekmelerde durur. Panelin üstünde bekleyen talep sayısı ile bugün onaylanan rezervasyon sayısı görünür.",
  },
  {
    baslik: "Onay sizde",
    metin: "Talep kendiliğinden kesinleşmez. Doluluğunuza bakar, onaylar ya da reddedersiniz. Reddederken müşteriye kısa bir açıklama yazarsınız; isterseniz başka bir saat önerirsiniz.",
  },
  {
    baslik: "Telefonla gelenler de aynı listede",
    metin: "Telefonla ya da yüz yüze aldığınız rezervasyonları panelden siz eklersiniz. Böylece bütün rezervasyonlarınız tek listede toplanır.",
  },
  {
    baslik: "Rezervasyon alımını açıp kapatın",
    metin: "Dolu olduğunuz günlerde rezervasyon alımını panelden kapatır, uygun olduğunuzda yeniden açarsınız.",
  },
  {
    baslik: "PuanLand puanı",
    metin: "Rezervasyonu onaylanan müşteri PuanLand sadakat puanı kazanır; puanını işletmelerin kampanyalarında kullanır.",
  },
  {
    baslik: "Uygulamada görünürlük",
    metin: "İşletmeniz Menuland uygulamasında menüsüyle birlikte, şehir ve ilçe aramalarında ve haritada listelenir. Sizi yeni keşfeden müşteri rezervasyonu oradan yapar.",
  },
];

const rezervasyonSorulari = sorular("rezervasyon", "puanland", "uygulamada-listelenme", "temel-premium-fark", "taahhut-iptal");

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu()
);

export default function RezervasyonPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Rezervasyon"
        title="Restoran ve kafeler için rezervasyon sistemi"
        description="Müşteriniz masasını Menuland uygulamasından ayırtır, talep işletme panelinize düşer. Kimin, kaç kişiyle ve saat kaçta geleceğini görür; onaylar ya da reddedersiniz."
        breadcrumb={[{ label: "Rezervasyon sistemi" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href="/fiyatlar" variant="outline" size="lg">
            Premium paketi inceleyin
          </CtaLink>
        </div>
      </PageHeader>

      <section aria-labelledby="rez-nedir-baslik" className="py-20 sm:py-24">
        <div className="container-page max-w-4xl">
          <BolumEtiketi>Premium pakette</BolumEtiketi>
          <h2 id="rez-nedir-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Telefon defteri yerine tek liste
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
            <p>
              Rezervasyonları telefonla, mesajla ve deftere yazarak toplamak yoğun saatte hata yaptırır. Menuland'de
              online masa talepleri ve telefonla aldığınız rezervasyonlar tek bir listede toplanır: her kayıtta müşterinin
              adı, telefonu, tarih, saat, kişi sayısı ve varsa notu yazar.
            </p>
            <p>
              Rezervasyon yönetimi Premium paketle gelir (aylık {formatTRY(premium.monthly)}). Premium paket ayrıca
              kampanya ve etkinlik yönetimi, müşteri yorumları, gelişmiş raporlama ve öncelikli destek içerir.{" "}
              <Link href="/fiyatlar" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                Paketleri karşılaştırın
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="rez-nasil-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="rez-nasil-baslik" etiket="Nasıl çalışır" baslik="Talepten onaya dört adım" />
          <Adimlar adimlar={adimlar} />
        </div>
      </section>

      <section aria-labelledby="rez-ozellik-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="rez-ozellik-baslik" etiket="Neler var" baslik="Rezervasyonlarınız kontrolünüzde" />
          <MaddeListesi maddeler={ozellikler} />
        </div>
      </section>

      <section aria-labelledby="rez-sss-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <BolumBasligi id="rez-sss-baslik" etiket="Sorular" baslik="Rezervasyon hakkında sorular" />
          <Reveal delay={0.05}>
            <SoruListesi sorular={rezervasyonSorulari} ad="rez-sss" />
          </Reveal>
        </div>
      </section>

      <IlgiliSayfalar
        sayfalar={[
          { href: "/qr-menu", ad: "QR menü", metin: "Masadaki QR kodla açılan dijital menü." },
          { href: "/gel-al-siparis", ad: "Gel-Al sipariş", metin: "Uygulamadan komisyonsuz paket siparişi." },
          { href: "/ozellikler", ad: "Tüm özellikler", metin: "Kampanya, etkinlik ve raporlama dahil." },
          { href: "/fiyatlar", ad: "Fiyatlar", metin: "Premium paket ve yıllık fiyatlar." },
        ]}
      />

      <SayfaCagrisi
        id="rez-cta-baslik"
        whatsappKodu="KRM-REZERVASYON"
        baslik="Rezervasyonları tek listeden yönetin"
      />
    </>
  );
}
