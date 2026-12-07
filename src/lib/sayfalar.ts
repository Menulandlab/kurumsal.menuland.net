// Sitenin sayfa listesi: site haritası (sitemap.xml) ve yapay zekâ özet dosyası (llms.txt) buradan üretilir.
//
// guncelleme: sayfanın içeriği en son ne zaman anlamlı biçimde değişti (YYYY-MM-DD). Yalnızca başlık ya da kod
// değiştiğinde tarih ilerletilmez; arama motorları bu tarihe ancak doğru olduğu sürece güvenir.

export type SayfaKaydi = {
  yol: string;
  ad: string;
  /** llms.txt'te sayfanın yanında görünen tek cümlelik özet. */
  ozet: string;
  guncelleme: string;
  grup: "urun" | "rehber" | "kurumsal" | "yasal";
};

export const sayfalar: SayfaKaydi[] = [
  {
    yol: "/",
    ad: "Ana sayfa",
    ozet: "Menuland işletme panelinin özeti: QR menü, Gel-Al sipariş, rezervasyon, garson çağırma, paketler ve fiyatlar.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/qr-menu",
    ad: "QR menü",
    ozet: "QR menünün nasıl çalıştığı: baskıya hazır QR kod, altı dil, 14 alerjen, kalori ve gramaj alanları, fiyat güncelleme.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/fiyatlar",
    ad: "Fiyatlar ve paketler",
    ozet: "Temel ve Premium paketlerin aylık, yıllık ve şube başına fiyatları, paket karşılaştırması ve ödeme koşulları.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/ozellikler",
    ad: "Tüm özellikler",
    ozet: "İşletme panelinin bütün özellikleri ve hangi pakette oldukları.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/gel-al-siparis",
    ad: "Gel-Al sipariş",
    ozet: "Komisyonsuz Gel-Al sipariş: müşteri Menuland uygulamasından sipariş verir, işletme panelde sesli bildirimle görür.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/rezervasyon-sistemi",
    ad: "Rezervasyon sistemi",
    ozet: "Online masa rezervasyonu: talepler panele düşer, işletme onaylar ya da iptal eder (Premium paket).",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/garson-cagirma-sistemi",
    ad: "Garson çağırma sistemi",
    ozet: "QR kodla garson çağırma ve hesap isteme: müşteri masadan çağırır, bildirim panele düşer (Temel paket).",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/hizmetler",
    ad: "Hizmetler",
    ozet: "Dijital menü, sipariş, rezervasyon ve kampanya hizmetleri ile kurulum ve destek koşulları.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/bolgeler",
    ad: "Hizmet bölgeleri",
    ozet: "Menuland Türkiye'nin her ilinde kullanılır; Ordu dışında kurulum uzaktan yapılır ve menü girişi şu an ücretsizdir.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/ordu-qr-menu",
    ad: "Ordu QR menü",
    ozet: "Ordu'daki işletmeler için yerinde QR menü kurulumu.",
    guncelleme: "2026-12-07",
    grup: "urun",
  },
  {
    yol: "/sss",
    ad: "Sık sorulan sorular",
    ozet: "QR menü, paketler, ödeme, kurulum, Gel-Al, rezervasyon ve mobil uygulama hakkında sorular ve yanıtları.",
    guncelleme: "2026-12-07",
    grup: "rehber",
  },
  {
    yol: "/blog",
    ad: "Blog",
    ozet: "QR menü ve restoran işletmeciliği üzerine rehber yazılar.",
    guncelleme: "2026-12-07",
    grup: "rehber",
  },
  {
    yol: "/indir",
    ad: "Mobil uygulama",
    ozet: "Menuland mobil uygulaması: işletmeleri keşfetme, menülere bakma, Gel-Al sipariş ve PuanLand.",
    guncelleme: "2026-10-29",
    grup: "rehber",
  },
  {
    yol: "/hakkimizda",
    ad: "Hakkımızda",
    ozet: "Menuland'i kimin geliştirdiği, neyi amaçladığı ve destekleyen kurumlar.",
    guncelleme: "2026-12-07",
    grup: "kurumsal",
  },
  {
    yol: "/iletisim",
    ad: "İletişim",
    ozet: "WhatsApp, telefon ve e-posta ile iletişim; yanıt saatleri.",
    guncelleme: "2026-12-07",
    grup: "kurumsal",
  },
  {
    yol: "/gizlilik-politikasi",
    ad: "Gizlilik politikası",
    ozet: "Menuland mobil uygulamasının gizlilik politikası.",
    guncelleme: "2026-11-10",
    grup: "yasal",
  },
  {
    yol: "/kullanim-sartlari",
    ad: "Kullanım şartları",
    ozet: "Menuland mobil uygulamasının kullanım şartları.",
    guncelleme: "2026-10-29",
    grup: "yasal",
  },
];

/** QR menü, fiyat listesi, alerjen ve kalori kurallarını özetleyen rehber yazı. Birden fazla sayfa buna bağlanır. */
export const MEVZUAT_REHBERI = "/blog/qr-menu-kullanirken-dikkat-edilmesi-gerekenler";
