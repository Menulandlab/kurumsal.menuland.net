// /llms.txt: yapay zekâ yanıt motorları (ChatGPT, Claude, Perplexity, Gemini) için sitenin özeti (llmstxt.org biçimi).
// Bütün sayılar ve fiyatlar src/lib/site.ts'ten, sayfa listesi src/lib/sayfalar.ts'ten gelir; burada elle sayı yazılmaz.
// Yalnızca sitede de yazan, doğrulanmış bilgiler yer alır.

import { SITE_URL, contact, formatTRY, links, plans, stats } from "@/lib/site";
import { MEVZUAT_REHBERI, sayfalar } from "@/lib/sayfalar";
import { blogPosts } from "@/data/blog-posts";
import { ALERJENLER, MENU_DILLERI } from "@/lib/urun";

export const dynamic = "force-static";

const temel = plans.find((p) => p.id === "temel")!;
const premium = plans.find((p) => p.id === "premium")!;
const sayi = (n: number) => n.toLocaleString("tr-TR");
const adres = (yol: string) => (yol === "/" ? `${SITE_URL}/` : `${SITE_URL}${yol}`);

function metin() {
  const grup = (g: string) =>
    sayfalar
      .filter((s) => s.grup === g)
      .map((s) => `- [${s.ad}](${adres(s.yol)}): ${s.ozet}`)
      .join("\n");

  const yazilar = blogPosts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`).join("\n");

  return `# Menuland İşletme

> Menuland İşletme; restoran, kafe ve barlar için QR menü ve yönetim panelidir. İşletme menüsünü panele bir kez girer; masadaki QR kodu okutan müşteri menüyü uygulama indirmeden telefonunun tarayıcısında açar. Aynı panelden Gel-Al siparişleri, rezervasyonlar, garson çağırma bildirimleri, kampanyalar ve istatistikler yönetilir. Panel tarayıcıda çalışır, program kurulmaz. Menuland'i ${contact.company} geliştirir ve Türkiye'nin her ilinde kullanılabilir.

Bu dosya ${SITE_URL} adresindeki kurumsal sitenin özetidir. Müşterilerin işletmeleri keşfettiği tüketici sitesi https://www.menuland.net adresindedir; işletme paneli ${links.panel} adresindedir.

## Temel bilgiler

- Ürün: Menuland İşletme Paneli (QR menü ve restoran yönetim yazılımı, web tabanlı).
- Kimler için: restoran, kafe ve barlar gibi yeme-içme işletmeleri; tek şubeli işletmeler ve zincirler.
- Geliştiren: ${contact.company}. Destekleyenler bölümünde İTÜ Çekirdek ve Ordu Ticaret ve Sanayi Odası yer alır.
- Hizmet bölgesi: Türkiye'nin bütün illeri. Ordu'da kurulum işletmeye gidilerek, diğer illerde uzaktan yapılır. Uzaktan kurulumda menüyü WhatsApp'tan göndermek yeterlidir; menü girişi şu an ücretsizdir.
- Örnek QR menü: ${links.demoMenu}
- Menuland uygulamasında listelenen işletme sayısı: ${sayi(stats.listedBusinesses)}'den fazla (Kasım 2026).

## QR menü

- Müşteri masadaki QR kodu telefon kamerasıyla okutur; menü tarayıcıda açılır. Uygulama indirmek ya da üye olmak gerekmez.
- Menünün QR kodu panelden PDF ya da PNG olarak indirilir; bütün masalarda aynı kod kullanılır. İsteğe bağlı QR masa standı paketinde her masaya özel numaralı QR kartı vardır.
- QR menü ${MENU_DILLERI.length} dilde açılır: ${MENU_DILLERI.map((d) => d.ad).join(", ")}. Ürün adı, açıklama, içindekiler ve alerjen bilgileri her dil için panelden girilir; çevirisi girilmeyen alan Türkçe görünür. Arapça menü sağdan sola gösterilir.
- Her ürün için fiyat, 14 alerjen uyarısı, kalori ve porsiyon gramajı alanları vardır. Alerjenler: ${ALERJENLER.join(", ")}.
- Alkol ya da domuz ürünü içeren ürünler menüde ayrı bir uyarıyla işaretlenir. Alerjen ve içerik bilgilerini işletme girer; menüde bu bilgilerin işletme tarafından sağlandığı yazar.
- Fiyatlar tek tek ya da yüzde artış ve indirimle toplu güncellenir; yeni fiyat bütün masalarda aynı menüde görünür. Tükenen ürün tek tıkla gizlenir.
- Porsiyon seçenekleri (küçük, orta, büyük gibi) kendi fiyatlarıyla tek ürün altında toplanır. Menüde arama vardır; menü başlığı ve ana renk işletmeye göre ayarlanır.
- Menü, işletmeadi.menuland.net biçiminde işletmeye özel bir adreste yayınlanır.

## Sipariş, rezervasyon ve servis

- Garson çağırma ve hesap isteme: müşteri QR menüdeki Garson Çağır ya da Hesap İste düğmesine dokunur ve masa numarasını yazar; talep masa numarası ve notuyla panele düşer, panel açıksa sesli bildirim çalar. Masalara cihaz kurulmaz, müşteri uygulama indirmez. Temel pakette vardır.
- Gel-Al sipariş: müşteri Menuland mobil uygulamasından sipariş verir; açık panelde sesli bildirim çalar, işletme siparişi onaylar ve hazırlık süresini belirler. Sipariş başına komisyon alınmaz.
- Rezervasyon: müşteri Menuland uygulamasından tarih, saat ve kişi sayısı seçerek masa talebi gönderir; işletme talebi panelden onaylar ya da açıklama yazarak reddeder. Telefonla alınan rezervasyonlar da panele eklenir. Premium pakettedir.
- Kampanya ve etkinlik duyuruları Menuland uygulamasında yayınlanır (Premium). Müşteri yorumları ve puanları panelden izlenir (Premium).
- İstatistikler: menünün kaç kez ve en çok hangi saatlerde görüntülendiği izlenir; Premium pakette raporlar daha ayrıntılıdır.
- İşletme menüsüyle birlikte Menuland mobil uygulamasında, şehir ve ilçe aramalarında ve haritada listelenir. Müşteriler yorum ve rezervasyonla PuanLand sadakat puanı kazanır.

## Fiyatlar (Türk lirası)

- Temel paket: aylık ${formatTRY(temel.monthly)}. Yıllık ödemede ${formatTRY(temel.yearlyTotal)} tek seferde (aylık ${formatTRY(temel.yearly)} karşılığı).
- Premium paket: aylık ${formatTRY(premium.monthly)}. Yıllık ödemede ${formatTRY(premium.yearlyTotal)} tek seferde (aylık ${formatTRY(premium.yearly)} karşılığı).
- Yıllık ödemede %20 indirim uygulanır.
- 2–5 şubeli işletmeler: her şube kendi aboneliğini alır; şube başına aylık Temel ${formatTRY(temel.chainMonthly)}, Premium ${formatTRY(premium.chainMonthly)}. Yıllıkta şube başına Temel ${formatTRY(temel.chainYearlyTotal)}, Premium ${formatTRY(premium.chainYearlyTotal)}.
- 6 ve daha fazla şube için özel fiyat ve destek planı hazırlanır.
- Masa başına ücret yoktur; masa sayısı artınca fiyat değişmez. Taahhüt yoktur, abonelik istenildiği zaman iptal edilir. Ödeme iyzico üzerinden yapılır ve abonelik otomatik yenilenir.
- Ayrıntı: ${SITE_URL}/fiyatlar

## Türkiye'de QR menü kuralları (özet, son kontrol 7 Aralık 2026)

- QR menü yasaldır ama zorunlu değildir. Fiyat Etiketi Yönetmeliği fiyat listesini giriş kapısının önünde ve masalarda ister. Masalardaki liste karekodla gösterilebilir; kapıdaki liste basılı olmalıdır.
- Ticaret Bakanlığı menülerin yalnızca karekodla sunulamayacağını, basılı fiyat listesinin de bulundurulması gerektiğini açıklamıştır. Müşteri isterse fiyat listesi ayrıca verilir.
- 30 Ocak 2026'dan beri lokanta, restoran, kafe ve pastanelerde servis, masa ya da kuver ücreti istenemez.
- 14 alerjenin bilgisi 1 Ocak 2020'den beri zorunludur. İçerik ve kalori bilgisi kademeli olarak zorunlu hâle gelir: ulusal zincirlerde 1 Temmuz 2026, tek ilde üç ve daha fazla şubesi olanlarda 31 Aralık 2026; diğer işletmelerde içerik bilgisi 31 Aralık 2026, kalori bilgisi 31 Aralık 2027.
- Bu özet hukuki danışmanlık değildir. Resmî kaynaklarıyla ayrıntılı rehber: ${SITE_URL}${MEVZUAT_REHBERI}

## İletişim

- WhatsApp ve telefon: ${contact.phone} (Pazartesi–Cumartesi 09.00–18.00 arasında yanıtlanır)
- E-posta: ${contact.supportEmail} (destek), ${contact.infoEmail} (genel)
- İşletme paneli (kayıt ve giriş): ${links.panel}

## Sayfalar

${grup("urun")}

## Rehber ve kaynaklar

${grup("rehber")}

## Blog yazıları

${yazilar}

## Kurumsal

${grup("kurumsal")}

## Optional

${grup("yasal")}
- [Menuland (tüketici sitesi)](https://www.menuland.net): Türkiye genelinde restoran ve kafeleri menüleriyle keşfetme sitesi.
- [Menuland iOS uygulaması](${links.appStore})
- [Menuland Android uygulaması](${links.googlePlay})

## In English

Menuland İşletme is a web-based QR menu and restaurant management panel for restaurants, cafés and bars in Türkiye, developed by ${contact.company}. Guests scan a table QR code and open the menu in their phone browser without installing an app. The menu opens in ${MENU_DILLERI.length} languages (Turkish, English, German, French, Russian, Arabic) and shows price, 14 allergens, calories and portion weight for each item. The same panel handles commission-free pickup orders placed through the Menuland app, table reservations, waiter-call and bill requests, campaigns and view statistics. Plans: Temel ${formatTRY(temel.monthly)} per month and Premium ${formatTRY(premium.monthly)} per month, with 20% off on yearly billing; no per-table fees and no commitment.
`;
}

export function GET() {
  return new Response(metin(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
