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
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { ALERJENLER, MENU_DILLERI } from "@/lib/urun";
import { sorular } from "@/data/sss";
import { MEVZUAT_REHBERI } from "@/lib/sayfalar";

// QR menü sayfası: "QR menü", "QR menü oluşturma", "dijital menü" ve "karekod menü" arayan işletmeler için.
// Sayfadaki her iddia canlıdaki özelliklerle aynıdır; sayılar ve fiyatlar src/lib'den gelir.

const YOL = "/qr-menu";
const temel = plans.find((p) => p.id === "temel")!;
const diller = MENU_DILLERI.map((d) => d.ad).join(", ");

const BASLIK = "QR Menü Oluşturma ve Dijital Menü";
const ACIKLAMA =
  "Restoran ve kafeniz için QR menü oluşturun: 6 dil, 14 alerjen, kalori ve gramaj bilgisi. Fiyatı panelden değiştirin; QR kodu yeniden bastırmanız gerekmez.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const adimlar = [
  {
    baslik: "Menünüzü girin",
    metin: (
      <>
        Ürünlerinizi, fiyatlarınızı ve fotoğraflarınızı panele bir kez girersiniz. İsterseniz menünüzü WhatsApp'tan
        gönderin, biz girelim; menü girişi şu an ücretsiz.
      </>
    ),
  },
  {
    baslik: "QR kodunuzu indirin",
    metin: "Menünüzün QR kodunu panelden PDF ya da PNG olarak indirir, istediğiniz matbaada bastırırsınız. Bütün masalarda aynı kod kullanılır.",
  },
  {
    baslik: "Masalara yerleştirin",
    metin: (
      <>
        Kodları dilediğiniz matbaada bastırırsınız. Hazır pleksi stant isterseniz{" "}
        <Link href="/fiyatlar#stant-baslik" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
          panelden sipariş verebilirsiniz
        </Link>
        .
      </>
    ),
  },
  {
    baslik: "Panelden güncelleyin",
    metin: "Fiyat değiştiğinde ya da bir ürün bittiğinde menüyü panelden düzenlersiniz. Masadaki QR kod aynı kalır.",
  },
];

const icerik = [
  {
    baslik: "Fotoğraf, açıklama ve içindekiler",
    metin: "Her ürüne fotoğraf, açıklama ve içindekiler bilgisi eklenir. Kategori ve ürün sayısında sınır yoktur.",
  },
  {
    baslik: "Fiyat, kalori ve gramaj",
    metin: "Ürün sayfasında fiyatın yanında kalori (kcal) ve porsiyon gramajı görünür. Küçük, orta, büyük gibi porsiyon seçenekleri kendi fiyatlarıyla tek ürünün altında toplanır.",
  },
  {
    baslik: "14 alerjen uyarısı",
    metin: `${ALERJENLER.join(", ")}. Ürüne eklediğiniz alerjenler menüde uyarı olarak gösterilir.`,
  },
  {
    baslik: `${MENU_DILLERI.length} dilde menü`,
    metin: `QR menü ${diller} dillerinde açılır. Ürün adı, açıklama, içindekiler ve alerjen bilgilerini her dil için panelden girersiniz; çevirisi girilmeyen alan Türkçe görünür. Arapça menü sağdan sola gösterilir.`,
  },
  {
    baslik: "Menü içi arama",
    metin: "Uzun menülerde müşteriniz aradığı ürünü adıyla bulur.",
  },
  {
    baslik: "Markanıza uygun görünüm",
    metin: "Menü başlığını ve ana rengini işletmenizin kimliğine göre ayarlarsınız.",
  },
  {
    baslik: "Size özel menü adresi",
    metin: "Menünüz işletmeniz.menuland.net biçiminde kendi adresinizde yayınlanır. Aynı adresi Instagram profilinize ve Google'daki işletme kaydınıza ekleyebilirsiniz.",
  },
  {
    baslik: "Garson çağırma ve hesap isteme",
    metin: (
      <>
        Müşteri QR menüdeki düğmeyle garson çağırır ya da hesabı ister; bildirim panelinize düşer.{" "}
        <Link href="/garson-cagirma-sistemi" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
          Garson çağırma nasıl çalışır?
        </Link>
      </>
    ),
  },
];

const yonetim = [
  {
    baslik: "Toplu fiyat güncelleme",
    metin: "Fiyatları tek tek ya da yüzde artış ve indirimle toplu değiştirirsiniz. Yeni fiyat bütün masalardaki menüde görünür.",
  },
  {
    baslik: "Tükenen ürünü gizleme",
    metin: "Biten ürünü tek tıkla menüden kaldırır, yeniden geldiğinde aynı şekilde açarsınız.",
  },
  {
    baslik: "Görüntülenme istatistikleri",
    metin: "Menünüzün kaç kez ve en çok hangi saatlerde açıldığını panelden izlersiniz. Premium pakette raporlar daha ayrıntılıdır.",
  },
  {
    baslik: "Her cihazdan erişim",
    metin: "Panel tarayıcıda çalışır. Bilgisayardan, tabletten ya da telefondan girersiniz; program kurmanız gerekmez.",
  },
];

const farklar = [
  {
    baslik: "Masadaki kod aynı kalır",
    metin: "Fiyatı panelden değiştirdiğinizde QR menü de değişir; masadaki kodu yeniden bastırmazsınız. Kapıdaki fiyat listenizi de aynı fiyatlarla güncel tutun.",
  },
  {
    baslik: "Biten ürün menüde görünmez",
    metin: "Müşteri olmayan ürünü sipariş etmeye çalışmaz; ürünü gizlemek bir tıklama sürer.",
  },
  {
    baslik: "Alerjen ve kalori her ürünün yanında",
    metin: "Garsona sormadan önce müşteri ürünün içindekilerini, kalorisini ve alerjenlerini kendisi okur.",
  },
  {
    baslik: "Yabancı misafir kendi dilinde okur",
    metin: "Çevirisini girdiğiniz ürünler İngilizce, Almanca, Fransızca, Rusça ya da Arapça görünür.",
  },
];

const qrSorulari = sorular(
  "karekod-nedir",
  "uygulama-gerekir-mi",
  "internet-gerekir-mi",
  "masa-qr-kodu",
  "qr-zorunlu-mu",
  "qr-yasal",
  "fiyat-guncelleme",
  "menu-dilleri",
  "alerjen-kalori",
  "servis-ucreti",
  "menu-adresi",
  "qr-stant",
  "kurulum-suresi"
);

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu()
);

export default function QrMenuPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="QR menü"
        title="Restoran ve kafeler için QR menü"
        description="Menünüzü panele bir kez girin; müşteriniz masadaki QR kodu okutsun, menünüzü uygulama indirmeden telefonunda açsın. Fiyatları, alerjenleri ve altı dili tek yerden yönetin."
        breadcrumb={[{ label: "QR menü" }]}
        path={YOL}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href={links.demoMenu} variant="outline" size="lg">
            Canlı menüyü görün
          </CtaLink>
        </div>
      </PageHeader>

      <section aria-labelledby="nedir-baslik" className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <BolumEtiketi>Tanım</BolumEtiketi>
            <h2 id="nedir-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              QR menü nedir?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              <p>
                QR menü, restoran ve kafelerde fiyat listesini masada dijital olarak da sunan menüdür. Masadaki karekodu
                telefon kamerasıyla okutan müşteri menüyü tarayıcıda açar; uygulama indirmesi ya da üye olması gerekmez.
              </p>
              <p>
                Menuland QR menüsünde her ürünün fotoğrafı, fiyatı, içindekileri, kalorisi, porsiyon gramajı ve alerjen
                uyarıları bir arada görünür. Menüyü işletme panelinden yönetirsiniz: bir fiyatı değiştirdiğinizde bütün
                masalardaki menü değişir, QR kodu yeniden bastırmanız gerekmez.
              </p>
              <p>
                QR menü basılı fiyat listesinin yerine geçmez, onu tamamlar. Ticaret Bakanlığı'na göre giriş kapısındaki
                fiyat listesi ve müşteri istediğinde verilecek basılı liste yine gereklidir.{" "}
                <Link href={MEVZUAT_REHBERI} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Kuralların özetini okuyun
                </Link>
                .
              </p>
              <p>
                Temel paket aylık {formatTRY(temel.monthly)}; masa başına ücret yoktur.{" "}
                <Link href="/fiyatlar" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Bütün fiyatları görün
                </Link>
                .
              </p>
            </div>
          </div>
          <Reveal className="relative mx-auto w-full max-w-[19rem]">
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-[#FDCEAC]/50 blur-3xl" />
            <Image
              src="/img/mockups/hero-qr-menu.png"
              alt="Menuland QR menüde bir ürün sayfası: fotoğraf, fiyat, kalori, alerjen uyarıları ve içindekiler"
              width={1320}
              height={2647}
              sizes="(min-width: 1024px) 304px, 70vw"
              className="h-auto w-full"
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="nasil-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="nasil-baslik"
            etiket="Nasıl çalışır"
            baslik="Dört adımda QR menü"
            aciklama="Menünüz hazırsa kurulum aynı gün tamamlanabilir."
          />
          <Adimlar adimlar={adimlar} />
        </div>
      </section>

      <section aria-labelledby="icerik-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="icerik-baslik"
            etiket="Müşterinin gördüğü"
            baslik="QR menünüzde neler var?"
            aciklama="Masadaki kodu okutan müşterinin telefonunda açılan menü."
          />
          <MaddeListesi maddeler={icerik} />
        </div>
      </section>

      <section aria-labelledby="yonetim-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="yonetim-baslik"
            etiket="Sizin gördüğünüz"
            baslik="Menünüzü panelden yönetin"
            aciklama={
              <>
                QR menü işletme panelinin bir parçasıdır. Aynı panelden{" "}
                <Link href="/gel-al-siparis" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Gel-Al siparişlerini
                </Link>{" "}
                ve{" "}
                <Link href="/rezervasyon-sistemi" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  rezervasyonları
                </Link>{" "}
                da yönetirsiniz.
              </>
            }
          />
          <MaddeListesi maddeler={yonetim} />
        </div>
      </section>

      <section aria-labelledby="fark-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi
            id="fark-baslik"
            etiket="Karşılaştırma"
            baslik="Basılı menünün yanında ne kazandırır?"
            aciklama={
              <>
                QR menü basılı fiyat listesini tamamlar, yerine geçmez.{" "}
                <Link href={MEVZUAT_REHBERI} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  QR menü kurallarının özeti
                </Link>
              </>
            }
          />
          <MaddeListesi maddeler={farklar} />
        </div>
      </section>

      <section aria-labelledby="qr-sss-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <BolumBasligi id="qr-sss-baslik" etiket="Sorular" baslik="QR menü hakkında sorular" />
          <Reveal delay={0.05}>
            <SoruListesi sorular={qrSorulari} ad="qr-sss" />
          </Reveal>
        </div>
      </section>

      <IlgiliSayfalar
        sayfalar={[
          { href: "/fiyatlar", ad: "Fiyatlar", metin: "Temel ve Premium paketler, yıllık ve şube fiyatları." },
          { href: "/garson-cagirma-sistemi", ad: "Garson çağırma", metin: "Masadan garson çağırma ve hesap isteme." },
          { href: "/gel-al-siparis", ad: "Gel-Al sipariş", metin: "Uygulamadan komisyonsuz paket siparişi." },
          { href: "/ozellikler", ad: "Tüm özellikler", metin: "Panelin bütün özellikleri ve paketleri." },
        ]}
      />

      <SayfaCagrisi id="qr-cta-baslik" whatsappKodu="KRM-QRMENU" />
    </>
  );
}
