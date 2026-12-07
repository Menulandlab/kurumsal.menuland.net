// Sitenin tek bilgi kaynağı: adresler, iletişim, fiyatlar ve sitede gösterilen sayılar.
// Sayıları değiştirirken kaynağını yanındaki yoruma yazın; sitede yalnızca doğrulanabilen sayılar yer alır.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kurumsal.menuland.net";

export const links = {
  panel: "https://isletme.menuland.net",
  demoMenu: "https://menulandcafe.menuland.net",
  appStore: "https://apps.apple.com/tr/app/menuland/id6618147785?l=tr",
  googlePlay: "https://play.google.com/store/apps/details?id=com.mycompany.menuland&pli=1",
};

// WhatsApp mesajının sonundaki kod, yazanın hangi butondan geldiğini gösterir.
// Diğer sitelerdeki kodlar: WEB-* (menuland.net), PNL-* (işletme paneli), MLD-* (mldyazilim.com).
export type WhatsappCode =
  | "KRM-ALT" // her sayfanın altbilgisi
  | "KRM-NASIL" // ana sayfa, "Nasıl çalışır" bölümü
  | "KRM-FIYAT" // ana sayfa, fiyatların altı
  | "KRM-SON" // ana sayfa, en alttaki çağrı kutusu
  | "KRM-HIZMET" // /hizmetler
  | "KRM-OZELLIK" // /ozellikler
  | "KRM-BOLGE1" // /bolgeler, üstteki buton
  | "KRM-BOLGE2" // /bolgeler, alttaki buton
  | "KRM-ORDU1" // /ordu-qr-menu (Ordu açılış sayfası), üstteki buton
  | "KRM-ORDU2" // /ordu-qr-menu (Ordu açılış sayfası), alttaki buton
  | "KRM-UZAKTAN" // /bolgeler, "Uzaktan kurulum" bölümü
  | "KRM-FIYATLAR" // /fiyatlar
  | "KRM-QRMENU" // /qr-menu
  | "KRM-GELAL" // /gel-al-siparis
  | "KRM-REZERVASYON" // /rezervasyon-sistemi
  | "KRM-GARSON" // /garson-cagirma-sistemi
  | "KRM-SSS" // /sss
  | "KRM-ILETISIM" // /iletisim
  | "KRM-HAKKIMIZDA" // /hakkimizda
  | "KRM-BLOG"; // blog yazılarının sonundaki çağrı

export function whatsappLink(code: WhatsappCode) {
  const text = `Merhaba, Menuland hakkında bilgi almak istiyorum.\n\n(Kod: ${code})`;
  return `https://wa.me/908508401302?text=${encodeURIComponent(text)}`;
}

export const contact = {
  phone: "0850 840 13 02",
  phoneHref: "tel:+908508401302",
  supportEmail: "destek@menuland.net",
  infoEmail: "info@menuland.net",
  company: "MLD Yazılım",
};

// Kaynaklar (depo herkese açık; iç kaynak adı ve ayrıntılı iç sayı yazılmaz):
// - appStoreRating: App Store Türkiye'deki herkese açık puan, 23.11.2026'da 5,0 (13 değerlendirme); 7.12.2026'da aynı.
// - googlePlayInstalls: Google Play'deki herkese açık indirme aralığı, 7.12.2026'da "1.000+".
// - listedBusinesses: menuland.net'te yayında olan onaylı işletmeler, 23.11.2026; aşağı yuvarlanıp "+" ile yazılır.
//   İşletme panelinin giriş ekranında da aynı sayı var.
// - qrMenuViews: 1 Eylül–23 Kasım 2026 arasındaki QR menü görüntülemeleri, demo menüler hariç; aşağı yuvarlanır.
// - orduVenues: yalnızca Ordu'ya özel sayfalarda (/bolgeler, /ordu-qr-menu) kullanılır (17.10.2026).
export const stats = {
  appStoreRating: 5.0,
  appStoreRatingCount: 13,
  googlePlayInstalls: "1.000+",
  listedBusinesses: 3900,
  orduVenues: 340,
  qrMenuViews: 31000,
};

export type Plan = {
  id: "temel" | "premium";
  name: string;
  description: string;
  monthly: number;
  // Yıllık ödemede aylık karşılık ve tek seferde ödenen toplam.
  yearly: number;
  yearlyTotal: number;
  chainMonthly: number;
  chainYearly: number;
  chainYearlyTotal: number;
  cta: string;
  highlighted?: boolean;
  features: string[];
};

// Paket özellikleri işletme panelindeki fiyat sayfasıyla aynı (fe.isletme.menuland.net src/app/pricing/page.tsx).
// Garson çağırma ve hesap isteme 5.11.2026'dan beri Temel pakette (panel ac518d1); Premium bunu "Temel paketteki her şey" ile içerir.
export const basicFeatures = [
  "Sınırsız kategori ve ürün",
  "QR kod oluşturucu",
  "Garson çağırma ve hesap isteme",
  "Temel istatistikler",
  "İşletme bilgileri yönetimi",
  "E-posta desteği",
];

export const premiumFeatures = [
  "Rezervasyon yönetimi",
  "Kampanya oluşturma",
  "Etkinlik yönetimi",
  "Müşteri yorumları ve analizi",
  "Gelişmiş raporlama",
  "Önceliklendirilmiş destek",
];

// Yıllık toplamlar işletme panelindeki fiyat sayfasıyla aynı (fe.isletme.menuland.net src/app/pricing/page.tsx).
export const plans: Plan[] = [
  {
    id: "temel",
    name: "Temel",
    description: "Dijital menüye geçmek isteyen işletmeler için başlangıç paketi.",
    monthly: 349,
    yearly: 279,
    yearlyTotal: 3350,
    chainMonthly: 279,
    chainYearly: 223,
    chainYearlyTotal: 2680,
    cta: "Temel ile başlayın",
    features: basicFeatures,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Rezervasyon, kampanya ve müşteri etkileşimini tek yerden yönetmek isteyenler için.",
    monthly: 649,
    yearly: 519,
    yearlyTotal: 6230,
    chainMonthly: 519,
    chainYearly: 415,
    chainYearlyTotal: 4984,
    cta: "Premium ile başlayın",
    highlighted: true,
    features: ["Temel paketteki her şey", ...premiumFeatures],
  },
];

// İsteğe bağlı QR masa standı paketi: A6 pleksi stant ile masaya özel numaralı QR kartının tasarımı ve baskısı.
// Fiyatlar KDV dahil, stant başınadır; işletme panelindeki sipariş ekranıyla aynıdır (api.isletme
// lib/product_orders.php, qrStandCatalog; 7.12.2026'da kontrol edildi). En az 5, en çok 100 adet.
export const qrStand = {
  minAdet: 5,
  maxAdet: 100,
  kademeler: [
    { min: 5, max: 9, birimFiyat: 179 },
    { min: 10, max: 19, birimFiyat: 159 },
    { min: 20, max: 100, birimFiyat: 149 },
  ],
  kargoUcreti: 150,
};

export const formatTRY = (value: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(value) + " ₺";
