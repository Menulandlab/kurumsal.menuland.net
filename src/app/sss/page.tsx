import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { JsonLd } from "@/components/site/json-ld";
import { SayfaCagrisi } from "@/components/site/sayfa-cagrisi";
import { BolumEtiketi, SoruListesi } from "@/components/site/soru-listesi";
import { contact } from "@/lib/site";
import { grafik, sayfaDugumu, sayfaMetadata, sssDugumu } from "@/lib/seo";
import { sssKonulari } from "@/data/sss";

// Bütün sık sorulan sorular tek sayfada. Sitedeki soru-cevaplar için yapısal veri (FAQPage) yalnızca burada basılır.

const YOL = "/sss";
const BASLIK = "QR Menü Sık Sorulan Sorular";
const ACIKLAMA =
  "QR menü, paketler, ödeme, kurulum, Gel-Al sipariş, rezervasyon ve garson çağırma hakkında işletmelerin en çok sorduğu sorular ve yanıtları.";

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const hepsi = sssKonulari.flatMap((k) => k.sorular);
const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA }),
  sssDugumu(hepsi, YOL)
);

export default function SssPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="Sık sorulan sorular"
        title="QR menü ve Menuland hakkında merak edilenler"
        description={`İşletmelerin bize en çok sorduğu ${hepsi.length} soru, konularına göre. Burada bulamadığınız sorular için WhatsApp'tan yazabilir ya da ${contact.phone} numarasını arayabilirsiniz.`}
        breadcrumb={[{ label: "Sık sorulan sorular" }]}
        path={YOL}
      />

      <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Konular" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold text-stone-900">Konular</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 lg:flex-col">
            {sssKonulari.map((k) => (
              <li key={k.id}>
                <a href={`#${k.id}`} className="inline-flex min-h-9 items-center text-[15px] text-stone-600 hover:text-stone-900">
                  {k.baslik}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-16">
          {sssKonulari.map((k) => (
            <section key={k.id} id={k.id} aria-labelledby={`${k.id}-baslik`} className="scroll-mt-24">
              <BolumEtiketi>{k.sorular.length} soru</BolumEtiketi>
              <h2 id={`${k.id}-baslik`} className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                {k.baslik}
              </h2>
              <div className="mt-6">
                <SoruListesi sorular={k.sorular} />
              </div>
            </section>
          ))}

          <p className="text-[15px] leading-relaxed text-stone-600">
            Paketleri karşılaştırmak için{" "}
            <Link href="/fiyatlar" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
              fiyatlar
            </Link>
            , bütün özellikleri görmek için{" "}
            <Link href="/ozellikler" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
              özellikler
            </Link>{" "}
            sayfasına bakabilirsiniz.
          </p>
        </div>
      </div>

      <SayfaCagrisi id="sss-cta-baslik" whatsappKodu="KRM-SSS" />
    </>
  );
}
