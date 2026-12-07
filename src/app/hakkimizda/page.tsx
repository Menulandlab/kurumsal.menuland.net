import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/section";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import { BolumEtiketi } from "@/components/site/soru-listesi";
import { BolumBasligi, MaddeListesi } from "@/components/site/ozellik-parcalari";
import { contact, stats } from "@/lib/site";
import { MENU_DILLERI } from "@/lib/urun";
import { KURULUS_ID, WWW_URL, grafik, sayfaDugumu, sayfaMetadata } from "@/lib/seo";

// Hakkımızda: Menuland'in ne olduğu, kimin geliştirdiği ve nasıl çalıştığı. Sayılar src/lib/site.ts içindeki kaynaklı değerlerdir.
// Adres yazılmaz (menuland.net de yazmıyor).

const YOL = "/hakkimizda";
const BASLIK = "Hakkımızda: Menuland ve MLD Yazılım";
const ACIKLAMA =
  "Menuland; işletmeler için QR menü ve yönetim paneli, müşteriler için işletme keşfetme uygulamasıdır. Menuland'i MLD Yazılım geliştirir.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const MLD_URL = "https://mldyazilim.com/";

const linkSinifi = "font-semibold text-brand-700 underline-offset-4 hover:underline";

const isletmeIcin = [
  `${MENU_DILLERI.length} dilde açılan, 14 alerjeni gösteren QR menü`,
  "Komisyonsuz Gel-Al sipariş",
  "Rezervasyon yönetimi",
  "Garson çağırma ve hesap isteme",
  "Kampanya ve etkinlik duyuruları",
  "Menü ve görüntülenme istatistikleri",
];

const musteriIcin = [
  "İşletmeleri şehre, ilçeye ve kategoriye göre bulma",
  "Menüye, fiyatlara ve yorumlara bakma",
  "Gel-Al siparişi verme ve rezervasyon yapma",
  "PuanLand sadakat puanı kazanma",
];

const ilkeler = [
  {
    baslik: "Açık ve sabit fiyat",
    metin: (
      <>
        Masa başına ya da sipariş başına ücret almayız. Paket fiyatlarımız{" "}
        <Link href="/fiyatlar" className={linkSinifi}>
          fiyatlar sayfasında
        </Link>{" "}
        yazılıdır ve taahhüt yoktur.
      </>
    ),
  },
  {
    baslik: "Kurulumu birlikte yaparız",
    metin: "Menünüzü WhatsApp'tan gönderirseniz panele biz gireriz; menü girişi şu an ücretsiz. Panelin kullanımını görüntülü görüşmede birlikte yaparız.",
  },
  {
    baslik: "Türkiye'nin her ilinde",
    metin: "Kurulumu uzaktan, WhatsApp ve görüntülü görüşmeyle yaparız. Türkiye'nin her ilindeki işletmeyle çalışırız.",
  },
  {
    baslik: "Ulaşılabilir destek",
    metin: (
      <>
        Pazartesi–Cumartesi 09.00–18.00 arasında WhatsApp, telefon ve e-postayla yanıt veririz.{" "}
        <Link href="/iletisim" className={linkSinifi}>
          İletişim bilgilerimiz
        </Link>
        .
      </>
    ),
  },
];

const rakamlar = [
  {
    deger: stats.appStoreRating.toLocaleString("tr-TR", { minimumFractionDigits: 1 }),
    ad: `App Store Türkiye puanı (${stats.appStoreRatingCount} değerlendirme)`,
  },
  { deger: stats.googlePlayInstalls, ad: "Google Play indirme" },
  { deger: `${stats.listedBusinesses.toLocaleString("tr-TR")}+`, ad: "Menuland'de listelenen işletme (Kasım 2026)" },
];

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, tur: "AboutPage", hakkinda: KURULUS_ID })
);

export default function HakkimizdaPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Hakkımızda"
        title="İşletmeleri ve müşterilerini aynı yerde buluşturuyoruz"
        description={`Menuland; işletmeler için QR menü ve yönetim paneli, müşteriler için işletme keşfetme uygulamasıdır. Menuland'i ${contact.company} geliştirir.`}
        breadcrumb={[{ label: "Hakkımızda" }]}
        path={YOL}
      />

      <section aria-labelledby="hak-nedir-baslik" className="py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <BolumEtiketi>Menuland nedir?</BolumEtiketi>
            <h2 id="hak-nedir-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Bir panel, bir uygulama, aynı menü
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              <p>
                Menuland iki parçadan oluşur. İşletme tarafında Menuland İşletme paneli vardır: menü, QR menü, siparişler,
                rezervasyonlar ve kampanyalar buradan yönetilir. Müşteri tarafında{" "}
                <Link href="/indir" className={linkSinifi}>
                  Menuland uygulaması
                </Link>{" "}
                ve{" "}
                <a href={WWW_URL} className={linkSinifi}>
                  menuland.net
                </a>{" "}
                vardır: müşteri işletmeleri bulur, menüsüne bakar, sipariş verir ve rezervasyon yapar.
              </p>
              <p>
                İşletmenin panele bir kez girdiği menü üç yerde birden yayında olur: masadaki QR menüde, Menuland
                uygulamasında ve menuland.net'teki işletme sayfasında. Üçü aynı menüden beslendiği için fiyatı yalnızca
                panelde değiştirirsiniz.
              </p>
            </div>
          </div>

          <Reveal delay={0.05}>
            <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
              <div className="border-t-2 border-stone-900 pt-5">
                <h3 className="text-lg font-bold text-stone-900">İşletmeler için</h3>
                <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
                  {isletmeIcin.map((m) => (
                    <li key={m} className="py-3 text-[15px] text-stone-700">
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[15px]">
                  <Link href="/ozellikler" className={linkSinifi}>
                    Bütün özellikleri görün
                  </Link>
                </p>
              </div>
              <div className="border-t-2 border-stone-900 pt-5">
                <h3 className="text-lg font-bold text-stone-900">Müşteriler için</h3>
                <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
                  {musteriIcin.map((m) => (
                    <li key={m} className="py-3 text-[15px] text-stone-700">
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[15px]">
                  <Link href="/indir" className={linkSinifi}>
                    Uygulamayı indirin
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="hak-ilke-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="hak-ilke-baslik" etiket="Nasıl çalışırız" baslik="İşletmelere verdiğimiz sözler" />
          <MaddeListesi maddeler={ilkeler} />
        </div>
      </section>

      <section aria-labelledby="hak-rakam-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <BolumBasligi id="hak-rakam-baslik" etiket="Rakamlarla" baslik="Herkese açık rakamlar" />
          <Reveal delay={0.05}>
            <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-3">
              {rakamlar.map((r) => (
                <div key={r.ad} className="flex flex-col-reverse gap-1 border-t border-stone-300 pt-5">
                  <dt className="text-[15px] text-stone-600">{r.ad}</dt>
                  <dd className="text-4xl font-extrabold tracking-tight text-stone-900 tabular-nums">{r.deger}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-stone-500">
              Mağaza puanı ve indirme aralığı 7 Aralık 2026'da mağaza sayfalarından alındı.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="hak-destek-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <BolumEtiketi>Destekleyenler</BolumEtiketi>
            <h2 id="hak-destek-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Yanımızdaki kuruluşlar
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg">
              Menuland'i destekleyen kuruluşlar arasında İTÜ Çekirdek ve Ordu Ticaret ve Sanayi Odası yer alır.
            </p>
            <div className="mt-8 flex items-center gap-10">
              <Image
                src="/img/itucekirdek-menuland.png"
                alt="İTÜ Çekirdek"
                width={1773}
                height={1300}
                sizes="112px"
                className="h-16 w-auto object-contain"
              />
              <Image
                src="/img/orduticaretodasi.png"
                alt="Ordu Ticaret ve Sanayi Odası"
                width={1471}
                height={315}
                sizes="200px"
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>
          <div>
            <BolumEtiketi>Şirket</BolumEtiketi>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">Menuland'i kim geliştiriyor?</h2>
            <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg">
              Menuland'i{" "}
              <a href={MLD_URL} className={linkSinifi} target="_blank" rel="noopener">
                {contact.company}
              </a>{" "}
              geliştirir. Panel, QR menü, Menuland uygulaması ve menuland.net aynı ekipten çıkar. Hizmet koşulları{" "}
              <Link href="/kullanim-sartlari" className={linkSinifi}>
                kullanım şartları
              </Link>
              , kişisel verilerin işlenmesi{" "}
              <Link href="/gizlilik-politikasi" className={linkSinifi}>
                gizlilik politikası
              </Link>{" "}
              sayfasındadır.
            </p>
          </div>
        </div>
      </section>

      <SayfaCagrisi id="hak-cta-baslik" whatsappKodu="KRM-HAKKIMIZDA" baslik="İşletmenizi Menuland'e taşıyın" />
    </>
  );
}
