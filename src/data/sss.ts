// Sık sorulan soruların tek kaynağı. /sss sayfası hepsini gösterir ve yapısal veriyi (FAQPage) yalnızca orada basar;
// Google aynı soru-cevabın sitede tek yerde işaretlenmesini ister. Ana sayfa ve özellik sayfaları buradan seçer.
//
// Cevaplarda yalnızca doğrulanmış bilgi yer alır. Fiyatlar src/lib/site.ts'ten gelir; elle fiyat yazılmaz.

import { contact, formatTRY, plans } from "@/lib/site";
import { ALERJENLER, MENU_DILLERI } from "@/lib/urun";
import type { SoruCevap } from "@/lib/seo";
import { MEVZUAT_REHBERI } from "@/lib/sayfalar";

const temel = plans.find((p) => p.id === "temel")!;
const premium = plans.find((p) => p.id === "premium")!;

/** Cevabın altında gösterilen isteğe bağlı bağlantı (yapısal veriye girmez). */
export type SoruBaglantisi = { href: string; metin: string };
export type SssSorusu = SoruCevap & { id: string; baglanti?: SoruBaglantisi };

const REHBER_BAGLANTISI: SoruBaglantisi = { href: MEVZUAT_REHBERI, metin: "QR menü kuralları rehberini okuyun" };

export type SssKonusu = {
  id: string;
  baslik: string;
  sorular: SssSorusu[];
};

export const sssKonulari: SssKonusu[] = [
  {
    id: "genel",
    baslik: "Genel",
    sorular: [
      {
        id: "menuland-nedir",
        q: "Menuland nedir, işletmeme ne sağlar?",
        a: "Menuland; restoran, kafe ve barların menüsünü QR menüye taşıyan, Gel-Al siparişi, rezervasyonu ve kampanyaları tek panelden yönetmeyi sağlayan bir işletme yazılımıdır. İşletmeniz ayrıca Menuland mobil uygulamasında da listelenir.",
      },
      {
        id: "uygulama-gerekir-mi",
        q: "Müşterilerimin uygulama indirmesi gerekiyor mu?",
        a: "Hayır. Masadaki QR kodu okutan müşteri, menüyü telefonunun kamerası veya tarayıcısıyla doğrudan açar. Üye olması da gerekmez.",
      },
      {
        id: "internet-gerekir-mi",
        q: "QR menü için internet bağlantısı gerekir mi?",
        a: "Evet. QR menü bir web sayfası olarak açılır; müşterinizin telefonunda mobil veri ya da işletmenizin kablosuz ağı olması yeterlidir. Müşteri isterse fiyat listesini ayrıca vermeniz gerektiği için bağlantısı olmayan müşterilere basılı listeyi gösterebilirsiniz.",
      },
      {
        id: "program-kurulur-mu",
        q: "Panel için bilgisayarıma program kurmam gerekiyor mu?",
        a: "Hayır. İşletme paneli tarayıcıda çalışır. Bilgisayardan, tabletten ya da telefondan girebilirsiniz.",
      },
      {
        id: "hangi-iller",
        q: "Menuland hangi şehirlerde kullanılabilir?",
        a: "Türkiye'nin her ilinde kullanılabilir. Ordu'da kurulumu işletmenize gelerek yapıyoruz; diğer illerde aynı kurulumu uzaktan, WhatsApp ve görüntülü görüşmeyle yapıyoruz.",
      },
    ],
  },
  {
    id: "qr-menu",
    baslik: "QR menü",
    sorular: [
      {
        id: "karekod-nedir",
        q: "QR menü ile karekod menü aynı şey mi?",
        a: "Evet. Karekod, QR kodun Türkçe adıdır ve mevzuatta da bu ad kullanılır. Müşteri masadaki kodu telefonunun kamerasıyla okuttuğunda menü telefonunda açılır. Dijital menü daha geniş bir addır; tablet ya da ekranda gösterilen menüleri de kapsar.",
      },
      {
        id: "masa-qr-kodu",
        q: "Masalar için QR kodu nasıl hazırlarım?",
        a: "Panelin menü bölümünden menünüzün QR kodunu PDF ya da PNG olarak indirir, istediğiniz matbaada bastırırsınız. Bütün masalarda aynı kod kullanılır; müşteri garson çağırırken ya da hesap isterken masa numarasını kendisi yazar. Hazır baskı isterseniz her masaya özel numaralı QR kartıyla gelen pleksi masa standını panelden sipariş verebilirsiniz.",
      },
      {
        id: "fiyat-guncelleme",
        q: "Fiyatları ve tükenen ürünleri kendim güncelleyebilir miyim?",
        a: "Evet. Fiyatları tek tek veya toplu yüzde artış ve indirimle güncelleyebilir, tükenen ürünü tek tıkla gizleyip yeniden açabilirsiniz. Değişiklik bütün masalardaki QR menüde görünür; kodları yeniden bastırmanız gerekmez.",
      },
      {
        id: "menu-dilleri",
        q: "QR menü hangi dillerde açılır?",
        a: `QR menü ${MENU_DILLERI.length} dilde açılır: ${MENU_DILLERI.map((d) => d.ad).join(", ")}. Ürün adı, açıklama, içindekiler ve alerjen bilgilerini her dil için panelden girersiniz; çevirisi girilmeyen alan Türkçe görünür. Arapça menü sağdan sola gösterilir.`,
      },
      {
        id: "alerjen-kalori",
        q: "Menüde alerjen, kalori ve gramaj bilgisi gösterebilir miyim?",
        a: `Evet. Her ürün için fiyat, kalori, porsiyon gramajı ve 14 alerjen uyarısı alanları vardır: ${ALERJENLER.join(", ")}. Bu bilgileri girdiğinizde müşterileriniz masada QR kodu okutarak hepsini görebilir. Alkol ya da domuz ürünü içeren ürünler de ayrı bir uyarıyla işaretlenir.`,
        baglanti: REHBER_BAGLANTISI,
      },
      {
        id: "porsiyon",
        q: "Bir ürüne porsiyon seçenekleri ekleyebilir miyim?",
        a: "Evet. Küçük, orta, büyük gibi seçenekleri kendi fiyatlarıyla tek ürünün altında toplayabilirsiniz.",
      },
      {
        id: "menu-adresi",
        q: "Menümün internet adresi ne olur?",
        a: "Menünüz işletmeniz.menuland.net biçiminde size özel bir adreste yayınlanır. Bu adresi Instagram profilinize ya da Google'daki işletme kaydınıza da ekleyebilirsiniz.",
      },
      {
        id: "qr-stant",
        q: "Basılı QR masa standı alabilir miyim?",
        a: "Evet. A6 boyutunda pleksi masa standını, masaya özel numaralı QR kartıyla birlikte panelden sipariş verebilirsiniz. En az 5 adet sipariş verilir; Ordu'da stantlar kurulumla birlikte elden teslim edilir, diğer illere kargoyla gönderilir. Güncel fiyatlar fiyatlar sayfasındadır.",
      },
      {
        // Kaynak: Fiyat Etiketi Yönetmeliği md. 8/1 ve 8/2 (RG 11.10.2025); ayrıntılar ve kaynaklar rehber yazıda.
        id: "qr-zorunlu-mu",
        q: "QR menü kullanmak zorunlu mu?",
        a: "Hayır. QR menü yasaldır ama zorunlu değildir. Zorunlu olan, giriş kapısının önünde ve masalarda fiyat listesi bulundurmaktır. Masalardaki liste karekodla gösterilebilir; kapıdaki liste ise basılı olmalıdır.",
        baglanti: REHBER_BAGLANTISI,
      },
      {
        // Kaynak: Fiyat Etiketi Yönetmeliği md. 8/1 ve 8/2 (RG 11.10.2025); Ticaret Bakanlığı tüketici rehberi (22.06.2026) ve duyurusu (28.07.2026).
        id: "qr-yasal",
        q: "QR menü basılı menünün yerine geçer mi?",
        a: "Hayır. Fiyat Etiketi Yönetmeliği'ne göre masalarda fiyat listesi karekodla da gösterilebilir, ama giriş kapısının önündeki fiyat listesi zorunludur ve müşteri isterse fiyat listesi ayrıca verilir. Ticaret Bakanlığı da QR menünün basılı listeyi tamamlayan bir araç olduğunu, yerine geçmediğini açıklamıştır. Fiyatlar KDV dahil, Türk lirasıyla ve Türkçe yazılır.",
        baglanti: REHBER_BAGLANTISI,
      },
      {
        // Kaynak: Fiyat Etiketi Yönetmeliği md. 8/6 (RG 30.01.2026, sayı 33153).
        id: "servis-ucreti",
        q: "Menüye servis ya da kuver ücreti yazabilir miyim?",
        a: "Hayır. 30 Ocak 2026'dan beri lokanta, restoran, kafe ve pastanelerde servis ücreti, masa ücreti, kuver ücreti ya da başka bir adla ek ödeme istenemez ve menüde bu tür ifadelere yer verilemez. Sipariş edilmeden masaya getirilen kuver ürünleri de ücretlendirilemez.",
        baglanti: REHBER_BAGLANTISI,
      },
    ],
  },
  {
    id: "siparis-ve-servis",
    baslik: "Sipariş, rezervasyon ve servis",
    sorular: [
      {
        id: "gel-al-nasil",
        q: "Gel-Al siparişleri bana nasıl ulaşır?",
        a: "Müşteri Menuland uygulamasından sipariş verdiğinde açık olan panel ekranınızda sesli bildirim çalar. Siparişi onaylayıp tahmini hazırlık süresini belirlersiniz.",
      },
      {
        id: "gel-al-komisyon",
        q: "Gel-Al siparişlerinden komisyon alıyor musunuz?",
        a: "Hayır. Sipariş başına komisyon alınmaz; yalnızca paketinizin sabit aylık ya da yıllık ücretini ödersiniz.",
      },
      {
        id: "garson-cagirma",
        q: "Garson çağırma nasıl çalışır?",
        a: "Müşteri QR menüdeki Garson Çağır ya da Hesap İste düğmesine dokunur ve masa numarasını yazar. Talep panelinize düşer; panel ekranı açıksa sesli bildirim çalar. Düğmeleri menü ayarlarından ayrı ayrı açıp kapatırsınız. Garson çağırma ve hesap isteme Temel pakette vardır.",
      },
      {
        id: "rezervasyon",
        q: "Online rezervasyon hangi pakette var?",
        a: "Rezervasyon yönetimi Premium pakettedir. Müşterinin Menuland uygulamasından gönderdiği masa talebi panelinize düşer; talebi onaylar ya da açıklama yazarak reddedersiniz. Telefonla aldığınız rezervasyonları da panele ekler, hepsini tek listede görürsünüz.",
      },
      {
        id: "puanland",
        q: "PuanLand nedir?",
        a: "PuanLand, Menuland uygulamasının sadakat puanıdır. Müşteriler yorum, rezervasyon gibi işlemlerle puan kazanır ve puanlarını işletmelerin kampanyalarında kullanır.",
      },
      {
        id: "uygulamada-listelenme",
        q: "İşletmem Menuland uygulamasında görünür mü?",
        a: "Evet. İşletmeniz menüsüyle birlikte Menuland uygulamasında, şehir ve ilçe aramalarında ve haritada listelenir. Kampanya ve etkinlik duyuruları Premium paketle uygulamada yayınlanır.",
      },
    ],
  },
  {
    id: "paketler-ve-odeme",
    baslik: "Paketler ve ödeme",
    sorular: [
      {
        id: "temel-premium-fark",
        q: "Temel ve Premium paket arasındaki fark nedir?",
        a: `Temel paket (${formatTRY(temel.monthly)}/ay) sınırsız ürün, QR menü, garson çağırma ile hesap isteme bildirimleri ve temel istatistikleri içerir. Premium paket (${formatTRY(premium.monthly)}/ay) bunlara ek olarak rezervasyon, kampanya ve etkinlik yönetimi, müşteri yorumları, gelişmiş raporlama ve öncelikli destek sunar.`,
      },
      {
        id: "yillik-indirim",
        q: "Yıllık ödemede indirim var mı?",
        a: `Evet, yıllık ödemede %20 indirim uygulanır. Temel paket yıllık ${formatTRY(temel.yearlyTotal)} (aylık ${formatTRY(temel.yearly)}'ye denk), Premium paket yıllık ${formatTRY(premium.yearlyTotal)} (aylık ${formatTRY(premium.yearly)}'ye denk) olarak tek seferde ödenir.`,
      },
      {
        id: "masa-basi-ucret",
        q: "Masa sayısına göre ücret ödüyor muyum?",
        a: "Hayır. Ücret masa sayınıza göre değişmez; yeni masa eklediğinizde aynı QR kodunu o masaya da koyarsınız.",
      },
      {
        id: "sube-fiyati",
        q: "Birden fazla şubem var, fiyat nasıl hesaplanır?",
        a: `Her şube kendi aboneliğini alır ve hepsini tek merkezden yönetirsiniz. 2–5 şubeli işletmelerde şube başına aylık Temel ${formatTRY(temel.chainMonthly)}, Premium ${formatTRY(premium.chainMonthly)} uygulanır. 6 ve daha fazla şube için size özel fiyat ve destek planı hazırlıyoruz.`,
      },
      {
        id: "odeme-nasil",
        q: "Ödemeyi nasıl yaparım?",
        a: "Ödemeyi işletme panelinden kartla, iyzico güvenli ödeme altyapısı üzerinden yaparsınız. Abonelik dönem sonunda otomatik yenilenir. Satın almadan önce paneldeki fatura bilgilerinizi (ad soyad ya da unvan, vergi numarası, vergi dairesi ve adres) doldurmanız gerekir.",
      },
      {
        id: "taahhut-iptal",
        q: "Taahhüt var mı, nasıl iptal ederim?",
        a: "Taahhüt yok. Aboneliğinizi istediğiniz zaman iptal edebilirsiniz; ödediğiniz dönemin sonuna kadar tüm özellikleri kullanmaya devam edersiniz.",
      },
    ],
  },
  {
    id: "kurulum-ve-destek",
    baslik: "Kurulum ve destek",
    sorular: [
      {
        id: "kurulum-kim",
        q: "Menümü panele kim girecek?",
        a: "İsterseniz hesabınızı açıp menünüzü kendiniz girersiniz. İsterseniz menünüzü WhatsApp'tan gönderirsiniz, ürünlerinizi ve fiyatlarınızı panele biz gireriz; menü girişi şu an ücretsiz. Ardından panelin kullanımını görüntülü görüşmede birlikte yaparız.",
      },
      {
        id: "kurulum-suresi",
        q: "Kurulum ne kadar sürer?",
        a: "Menünüz hazırsa kurulum aynı gün tamamlanabilir. Görüntülü görüşmede masa sayınızı, menünüzü ve menünüzün hangi dillerde açılmasını istediğinizi konuşuruz; QR kodunuzu indirip bastırdığınızda menünüz yayındadır.",
      },
      {
        id: "destek-saatleri",
        q: "Destek almak için size nasıl ulaşırım?",
        a: `WhatsApp'tan yazabilir, ${contact.phone} numarasını arayabilir ya da ${contact.supportEmail} adresine e-posta gönderebilirsiniz. Pazartesi–Cumartesi 09.00–18.00 arasında yanıtlıyoruz. Premium pakette talepleriniz önceliklendirilir.`,
      },
    ],
  },
];

/** Bir sorunun tamamını kimliğinden bulur; özellik sayfaları ve ana sayfa bu yolla seçer. */
export function sorular(...idler: string[]) {
  const hepsi = sssKonulari.flatMap((k) => k.sorular);
  return idler.map((id) => {
    const s = hepsi.find((x) => x.id === id);
    if (!s) throw new Error(`Soru bulunamadı: ${id}`);
    return s;
  });
}
