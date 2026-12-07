import Hero from "@/components/home/Hero";
import ProofBar from "@/components/home/ProofBar";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import AppReach from "@/components/home/AppReach";
import Pricing from "@/components/home/Pricing";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import { JsonLd } from "@/components/site/json-ld";
import { PANEL_ID, grafik, panelDugumu, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { plans } from "@/lib/site";

const BASLIK = "QR Menü ve Restoran Yönetim Paneli | Menuland İşletme";
const temel = plans.find((p) => p.id === "temel")!;
// "₺'den" yerine "TL'den": ek, okunuşa göre gelir (te-le-den).
const ACIKLAMA = `Restoran, kafe ve barlar için QR menü: 6 dil, 14 alerjen, Gel-Al, rezervasyon ve garson çağırma tek panelde. Masa başına ücret yok, aylık ${temel.monthly} TL'den.`;

export const metadata = sayfaMetadata({
  yol: "/",
  baslik: BASLIK,
  tamBaslik: true,
  aciklama: ACIKLAMA,
  paylasimBasligi: "Menuland İşletme | Menünüz, siparişleriniz ve müşterileriniz tek panelde",
});

const jsonLd = grafik(
  sayfaDugumu({ yol: "/", ad: BASLIK, aciklama: ACIKLAMA, hakkinda: PANEL_ID }),
  panelDugumu()
);

export default function HomePage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <Hero />
      <ProofBar />
      <Features />
      <HowItWorks />
      <AppReach />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
