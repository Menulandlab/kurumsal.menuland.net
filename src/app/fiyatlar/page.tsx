import Link from "next/link";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/section";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import { BolumEtiketi, SoruListesi } from "@/components/site/soru-listesi";
import { PricingPanel } from "@/components/home/Pricing";
import { formatTRY, plans, qrStand } from "@/lib/site";
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { MENU_DILLERI } from "@/lib/urun";
import { sorular } from "@/data/sss";

// Fiyat sayfası: "QR menü fiyatları" ve "QR menü ücreti" arayan işletme sahipleri için.
// Bütün fiyatlar src/lib/site.ts'ten gelir; sayfada elle fiyat yazılmaz.

const YOL = "/fiyatlar";
const temel = plans.find((p) => p.id === "temel")!;
const premium = plans.find((p) => p.id === "premium")!;

// Arama sonucundaki başlık: önce aranan ifade, sonra somut fiyat. Fiyat değişirse başlık da kendiliğinden değişir.
const BASLIK = `QR Menü Fiyatları: Aylık ${formatTRY(temel.monthly)} ve ${formatTRY(premium.monthly)} | Menuland İşletme`;
const ACIKLAMA = `QR menü fiyatları: Temel paket aylık ${formatTRY(temel.monthly)}, Premium aylık ${formatTRY(premium.monthly)}. Yıllıkta %20 indirim, şube fiyatları. Masa başına ücret ve taahhüt yok.`;

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, tamBaslik: true, aciklama: ACIKLAMA });

const dahil = [
  "Sınırsız kategori ve ürün",
  "Menünüzün QR kodu (PDF ve PNG)",
  `${MENU_DILLERI.length} dilde açılan QR menü`,
  "14 alerjen, kalori ve gramaj alanları",
  "Toplu fiyat güncelleme ve tükenen ürünü gizleme",
  "Garson çağırma ve hesap isteme bildirimleri",
  "Menuland uygulamasında ve haritada listelenme",
  "Gel-Al siparişlerinde sipariş başına komisyon yok",
];

const odeme = [
  {
    baslik: "Kartla, iyzico üzerinden",
    metin: "Ödemeyi işletme panelinden kartla yaparsınız. Ödeme altyapısı iyzico'dur; abonelik dönem sonunda otomatik yenilenir.",
  },
  {
    baslik: "Taahhüt yok",
    metin: "Aboneliğinizi istediğiniz zaman iptal edersiniz. Ödediğiniz dönemin sonuna kadar bütün özellikleri kullanmaya devam edersiniz.",
  },
  {
    baslik: "Fatura bilgileri",
    metin: "Satın almadan önce paneldeki fatura bilgilerinizi doldurursunuz: ad soyad ya da unvan, vergi numarası, vergi dairesi ve adres.",
  },
  {
    baslik: "Menü girişi şu an ücretsiz",
    metin: "Menünüzü WhatsApp'tan gönderirseniz ürünlerinizi ve fiyatlarınızı panele biz gireriz. Kendiniz girmek isterseniz hesabınızı hemen açabilirsiniz.",
  },
];

const fiyatSorulari = sorular(
  "temel-premium-fark",
  "yillik-indirim",
  "masa-basi-ucret",
  "sube-fiyati",
  "odeme-nasil",
  "taahhut-iptal",
  "gel-al-komisyon",
  "qr-stant"
);

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: BASLIK, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu({ zincirFiyatlari: true })
);

export default function FiyatlarPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Fiyatlar"
        title="QR menü fiyatları ve paketler"
        description={`Temel paket aylık ${formatTRY(temel.monthly)}, Premium paket aylık ${formatTRY(premium.monthly)}. Yıllık ödemede %20 indirim var. Masa başına ücret, sipariş komisyonu ya da taahhüt yok.`}
        breadcrumb={[{ label: "Fiyatlar" }]}
        path={YOL}
      />

      <section aria-label="Paketler" className="overflow-x-clip pb-20 sm:pb-24">
        <div className="container-page">
          <PricingPanel whatsappKodu="KRM-FIYATLAR" />
        </div>
      </section>

      <section aria-labelledby="dahil-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <BolumEtiketi>İki pakette de</BolumEtiketi>
            <h2 id="dahil-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Aylık ücrete neler dahil?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              Temel paket QR menünün bütün araçlarını içerir. Premium paket bunlara rezervasyon, kampanya ve etkinlik
              yönetimi, müşteri yorumları, gelişmiş raporlama ve öncelikli destek ekler. Özelliklerin tamamı{" "}
              <Link href="/ozellikler" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                özellikler sayfasında
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {dahil.map((d) => (
                <li key={d} className="flex gap-3 border-b border-stone-200 py-4 text-[15px] font-medium text-stone-800">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="odeme-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <BolumEtiketi>Ödeme ve iptal</BolumEtiketi>
            <h2 id="odeme-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Nasıl ödersiniz, nasıl iptal edersiniz?
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {odeme.map((o) => (
              <div key={o.baslik} className="border-t border-stone-300 pt-5">
                <h3 className="text-lg font-bold text-stone-900">{o.baslik}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{o.metin}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="stant-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <BolumEtiketi>İsteğe bağlı</BolumEtiketi>
            <h2 id="stant-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              QR masa standı
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              QR kodunuzu kendiniz de bastırabilirsiniz. Hazır stant isterseniz A6 boyutunda pleksi masa standını,
              masaya özel numaralı QR kartının tasarımı ve baskısıyla birlikte panelden sipariş verirsiniz. Ordu'da
              stantlar kurulumla birlikte elden teslim edilir; diğer illere kargoyla gönderilir.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[22rem] text-left text-[15px]">
                <caption className="sr-only">QR masa standı fiyatları, stant başına, KDV dahil</caption>
                <thead>
                  <tr className="border-b border-stone-300 text-sm text-stone-500">
                    <th scope="col" className="py-3 pr-4 font-semibold">
                      Adet
                    </th>
                    <th scope="col" className="py-3 font-semibold">
                      Stant başına (KDV dahil)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {qrStand.kademeler.map((k) => (
                    <tr key={k.min} className="border-b border-stone-200">
                      <td className="py-4 pr-4 font-medium text-stone-800">
                        {k.min}–{k.max} adet
                      </td>
                      <td className="py-4 text-lg font-bold text-stone-900 tabular-nums">{formatTRY(k.birimFiyat)}</td>
                    </tr>
                  ))}
                  <tr className="border-b border-stone-200">
                    <td className="py-4 pr-4 font-medium text-stone-800">Teslimat</td>
                    <td className="py-4 text-stone-700">
                      Ordu'da elden ücretsiz, diğer illere kargo {formatTRY(qrStand.kargoUcreti)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-stone-500">
              En az {qrStand.minAdet}, en çok {qrStand.maxAdet} adet sipariş verilir.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="fiyat-sss-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <BolumEtiketi>Sorular</BolumEtiketi>
            <h2 id="fiyat-sss-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Fiyatlarla ilgili sorular
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Diğer sorular için{" "}
              <Link href="/sss" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                sık sorulan sorular
              </Link>{" "}
              sayfasına bakın.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <SoruListesi sorular={fiyatSorulari} ad="fiyat-sss" />
          </Reveal>
        </div>
      </section>

      <SayfaCagrisi id="fiyatlar-cta-baslik" whatsappKodu="KRM-FIYATLAR" baslik="Paketinizi seçin, menünüzü bugün yayına alın" />
    </>
  );
}
