import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import CookieConsent from "@/components/CookieConsent";
import { SITE_URL } from "@/lib/site";
import { MARKA, VARSAYILAN_GORSEL, grafik, kurulusDugumu, siteDugumu } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

// Her sayfa kendi başlığını, açıklamasını, adresini ve paylaşım bilgisini sayfaMetadata() ile yazar (src/lib/seo.ts).
// Buradakiler yalnızca kendi bilgisini yazmayan sayfalarda (ör. 404) kullanılır. Kök düzene kanonik adres yazılmaz:
// yazılsaydı kendi adresini yazmayan her sayfa kendini ana sayfanın kopyası diye bildirirdi.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `QR Menü ve Restoran Yönetim Paneli | ${MARKA}`, template: `%s | ${MARKA}` },
  description:
    "Restoran, kafe ve barlar için QR menü, Gel-Al sipariş, rezervasyon ve garson çağırma tek panelde. Masa başına ücret yok, taahhüt yok.",
  applicationName: MARKA,
  openGraph: {
    siteName: MARKA,
    locale: "tr_TR",
    type: "website",
    images: [VARSAYILAN_GORSEL],
  },
  twitter: { card: "summary_large_image", images: [VARSAYILAN_GORSEL.url] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#ff4d00",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // data-scroll-behavior: globals.css'teki yumuşak kaydırma yalnızca sayfa içi bağlantılarda çalışır;
  // sayfadan sayfaya geçişte Next.js yeni sayfayı doğrudan en üstten açar.
  return (
    <html lang="tr" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        {/* Google Analytics ve Meta pikseli yalnızca çerez onayından sonra yüklenir (CookieConsent). */}
        <JsonLd veri={grafik(kurulusDugumu, siteDugumu)} />

        <Providers>
          <a
            href="#icerik"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
          >
            İçeriğe geç
          </a>
          <Header />
          <main id="icerik">{children}</main>
          <Footer />
        </Providers>
        <CookieConsent />
      </body>
    </html>
  );
}
