export interface BlogPost {
  slug: string;
  title: string;
  /** Arama sonucunda görünecek başlık. Verilmezse title kullanılır. */
  seoTitle?: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  /** İçerik sonradan değiştiyse güncelleme tarihi (ISO 8601). Site haritası ve yapısal veri bunu kullanır. */
  updated?: string;
  image: string;
  /** Görselin ne gösterdiğini anlatan metin. Verilmezse title kullanılır. */
  imageAlt?: string;
  category: string;
  readTime: string;
}

// Kaldırılan yazıların adresleri next.config.mjs içinde ilgili sayfalara yönlendirilir.
export const blogPosts: BlogPost[] = [
  {
    // Mevzuat özeti. Kaynaklar yazının sonunda; tarih, tutar ya da takvim değişirse "Son kontrol" satırı ve updated alanı da güncellenir.
    slug: "qr-menu-kullanirken-dikkat-edilmesi-gerekenler",
    title: "QR Menü Kullanırken Dikkat Edilmesi Gerekenler: 2026 Kuralları",
    seoTitle: "QR Menü Zorunlu mu? 2026 Fiyat Listesi Kuralları",
    excerpt:
      "QR menü zorunlu mu, basılı menü hâlâ gerekli mi? Kapıdaki fiyat listesi, servis ücreti yasağı, alerjen ve kalori takvimi: 2026 kuralları kaynaklarıyla.",
    author: "Akın Can Kabacık",
    date: "2024-05-18T14:30:00+03:00",
    updated: "2026-12-07T12:00:00+03:00",
    image: "/img/blog/qr-menu-ipucu.jpg",
    imageAlt: "Restoran masasında QR menü kodu olan şeffaf bir stant",
    category: "Rehber",
    readTime: "8 dk",
    content: `
      <p>QR menü artık Türkiye'de yönetmelikte tanımlı bir uygulamadır. Ticaret Bakanlığı 2025'te masalardaki fiyat listesinin karekodla da gösterilmesine izin verdi, 2026'da ise servis, masa ve kuver ücretini yasakladı. Tarım ve Orman Bakanlığı da menülere içerik ve kalori bilgisi zorunluluğu getirdi. Bu yazıda restoran, kafe ve pastanelerin QR menü kullanırken bilmesi gereken kuralları resmî kaynaklarıyla birlikte özetliyoruz.</p>
      <p><strong>Son kontrol: 7 Aralık 2026.</strong> Bu yazı bilgilendirme amaçlıdır ve hukuki danışmanlık değildir. Ceza tutarları her yıl 1 Ocak'ta güncellenir.</p>

      <h2>Kısa özet</h2>
      <ul>
        <li>QR menü yasaldır ama zorunlu değildir. Masadaki fiyat listesini karekodla da gösterebilirsiniz; müşteri isterse basılı listeyi ayrıca vermeniz gerekir.</li>
        <li>Giriş kapısının önündeki fiyat listesi zorunludur ve bu listenin yerine karekod kullanılamaz.</li>
        <li>Servis, masa ve kuver ücreti 30 Ocak 2026'dan beri istenemez ve menüye yazılamaz.</li>
        <li>Fiyatlar KDV dahil, Türk lirasıyla ve Türkçe yazılır. Satılan her ürün listede yer alır.</li>
        <li>14 alerjenin bilgisi restoran ve kafelerde 1 Ocak 2020'den beri zorunludur.</li>
        <li>İçerik ve kalori bilgisi kademeli olarak zorunlu hâle geliyor. Çoğu işletme için son tarihler 31 Aralık 2026 ve 31 Aralık 2027'dir.</li>
        <li>2026'da fiyat listesindeki her eksik ya da hatalı ürün için 3.973 TL idari para cezası uygulanır.</li>
      </ul>

      <h2>QR menü yasal mı, zorunlu mu?</h2>
      <p>QR menü yasaldır. Fiyat Etiketi Yönetmeliği'nin 11 Ekim 2025'te değişen 8. maddesine göre lokanta, restoran, kafe ve pastanelerde masalardaki fiyat listeleri "karekod ile de gösterilebilir". Aynı hüküm, müşteri isterse fiyat listesinin ayrıca verilmesini zorunlu tutar.</p>
      <p>QR menü zorunlu değildir. Yönetmelik karekodu yalnızca bir seçenek olarak tanır. Ticaret Bakanlığı da 22 Haziran 2026 tarihli tüketici rehberinde müşteriye yalnızca karekodun dayatılamayacağını yazdı. Bakanlığa göre QR menü basılı fiyat listesinin yerine geçmez; onu tamamlayan bir araçtır.</p>

      <h2>Kapıdaki ve masadaki fiyat listesi</h2>
      <p>Yönetmelik iki yerde fiyat listesi ister: giriş kapısının önünde ve masaların üstünde. Birden fazla giriş kapısı varsa her kapıya ayrı liste konur. Karekod izni yalnızca masalar için verilmiştir; kapıya fiyat listesi yerine QR kod asmak yeterli değildir.</p>
      <p>Ticaret Bakanlığı 28 Temmuz 2026 tarihli duyurusunda menülerin yalnızca karekodla sunulamayacağını, işletmelerin müşterinin görebileceği basılı fiyat listelerini de bulundurmak zorunda olduğunu açıkladı. Yönetmelikteki "istenirse ayrıca verilir" kuralı ile Bakanlığın "basılı listeyi bulundurun" açıklaması arasındaki fark resmî olarak netleşmedi. Denetimi Bakanlık yaptığı için en güvenli düzen şudur:</p>
      <ol>
        <li>Her giriş kapısının önüne güncel fiyat listesini asın.</li>
        <li>Masada QR menüyü kullanın.</li>
        <li>Basılı menüyü hazır tutun ve isteyen müşteriye hemen verin.</li>
      </ol>
      <p>Fiyatı QR menüde değiştirdiğinizde kapıdaki listeyi ve basılı menüyü de aynı fiyatla güncelleyin. Kapıdaki listede eski fiyatın kalması, hatalı fiyat listesi sayılabilir.</p>

      <h2>Fiyat listesinde neler yazmalı?</h2>
      <p>Aşağıdaki kurallar kapıdaki listeye, basılı menüye ve QR menüye aynı şekilde uygulanır. Parantez içindeki madde numaraları Fiyat Etiketi Yönetmeliği'ne aittir.</p>
      <ul>
        <li><strong>Bütün ürünler:</strong> Satılan her ürün listede yer almalıdır (md. 8/3). Listede olmayan her ürün ayrı bir aykırılık sayılır.</li>
        <li><strong>KDV dahil fiyat:</strong> Yazılan fiyat, tüm vergiler dahil müşterinin ödeyeceği son fiyattır (md. 4 ve 5/7).</li>
        <li><strong>Türk lirası:</strong> Fiyat "Türk Lirası", "TL" ya da "₺" ile yazılır (md. 9/4). Restoran ve kafeler için döviz istisnası yoktur.</li>
        <li><strong>Türkçe:</strong> Liste Türkçe olmalıdır (md. 5/2). İngilizce, Arapça ya da başka dillerdeki menü Türkçenin yanında ek olarak sunulabilir.</li>
        <li><strong>Porsiyon ve gramaj:</strong> Ürün farklı porsiyon, gram ya da adetle satılıyorsa her birimin fiyatı ayrı gösterilir (md. 10/2). Ticaret Bakanlığı döner, iskender ve hamburgerde gramajın menüde yazılmasını bekliyor ve bunu denetliyor.</li>
        <li><strong>Fiyatın başladığı tarih:</strong> Hizmet listelerinde fiyatın uygulanmaya başladığı tarih belirtilir (md. 5/7). Tüm liste için tek bir "son güncelleme" tarihinin yeterli olup olmadığına dair bir Bakanlık açıklaması yok. En güvenli yol, her fiyatın hangi tarihten beri geçerli olduğunun anlaşılmasıdır.</li>
        <li><strong>Okunaklı yazı:</strong> Rakam ve harfler okunabilir ve yeterli büyüklükte olmalı, hangi ürüne ait oldukları açıkça anlaşılmalıdır (md. 9/1).</li>
        <li><strong>İndirim:</strong> Menüde indirimli fiyat gösteriyorsanız indirimden önceki fiyatı da yazın (md. 11).</li>
      </ul>

      <h2>Servis, masa ve kuver ücreti yasak</h2>
      <p>30 Ocak 2026'dan beri lokanta, restoran, kafe ve pastanelerde servis ücreti, masa ücreti, kuver ücreti ya da başka bir adla ek ödeme istenemez (md. 8/6). Ticaret Bakanlığı'na göre menüde bu tür ücretlere ilişkin ifadelere de yer verilemez. Sipariş edilmeden masaya getirilen kuver ürünlerinin bedeli de istenemez. Bahşiş tamamen gönüllüdür ve zorunlu tutulamaz.</p>
      <p>Bu tarihten önce servis ücreti, fiyat listesinde gösterilmek şartıyla alınabiliyordu. Eski basılı menünüzde ya da QR menünüzde "servis ücreti" veya "kuver" satırı kaldıysa silin.</p>

      <h2>Alerjen bilgisi: 2020'den beri zorunlu</h2>
      <p>Türk Gıda Kodeksi Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği'ne göre restoran ve kafeler her yemeğin adını, içerdiği alerjenleri, alkol ve domuz kaynaklı bileşen bilgisini müşteriye yazılı olarak verir (md. 15/5). Tarım ve Orman Bakanlığı'na göre bu zorunluluk 1 Ocak 2020'den beri uygulanıyor. Esas alınan 14 alerjen şunlardır:</p>
      <ol>
        <li>Gluten içeren tahıllar (buğday, çavdar, arpa, yulaf)</li>
        <li>Kabuklular</li>
        <li>Yumurta</li>
        <li>Balık</li>
        <li>Yer fıstığı</li>
        <li>Soya</li>
        <li>Süt ve süt ürünleri (laktoz dahil)</li>
        <li>Sert kabuklu meyveler (badem, fındık, ceviz, kaju, antep fıstığı ve diğerleri)</li>
        <li>Kereviz</li>
        <li>Hardal</li>
        <li>Susam</li>
        <li>Kükürt dioksit ve sülfitler</li>
        <li>Acı bakla</li>
        <li>Yumuşakçalar</li>
      </ol>
      <p>Yönetmeliğin kılavuzuna göre alerjen bilgisi yemeğin adıyla birlikte ve vurgulanarak verilir; karekod da kabul edilen araçlardan biridir (Kılavuz 41.5). Kılavuz, Bakanlığın hazırladığı örnek alerjen afişinin kullanılabileceğini ve afişin işletmede müşterinin görebileceği bir yerde bulundurulmasını da söyler (Kılavuz 20.3). Bu yüzden alerjen bilgisini QR menüye ek olarak basılı menüde ya da afişte vermeniz en güvenli yoldur.</p>
      <p>Yemeğin adı da yanıltıcı olmamalıdır. Kılavuzdaki örneklere göre yer fıstığıyla yapılan baklava yalnızca "fıstıklı" değil "yer fıstıklı" diye yazılmalı, kaşar yerine eritme peyniri kullanılan pide "Kaşarlı Pide" olarak sunulmamalıdır (Kılavuz 22.24).</p>

      <h2>İçerik ve kalori bilgisi: kademeli takvim</h2>
      <p>Tarım ve Orman Bakanlığı, kılavuzun 10 Mart 2026 tarihli 2. revizyonuyla restoran ve kafelere yemeklerin içerik (bileşen) ve enerji (kalori) bilgisini verme zorunluluğu getirdi (Kılavuz 41.3). Yönetmeliğe göre işletmeler kılavuz hükümlerine de uymak zorundadır. Uyum takvimi işletmenin büyüklüğüne göre değişir (Kılavuz 47):</p>
      <div class="overflow-x-auto">
        <table>
          <thead>
            <tr><th>İşletme</th><th>İçerik bilgisi</th><th>Kalori bilgisi</th></tr>
          </thead>
          <tbody>
            <tr><td>Ulusal çapta zincir</td><td>1 Temmuz 2026</td><td>1 Temmuz 2026</td></tr>
            <tr><td>Yalnızca bir ilde üç ya da daha fazla şubesi olan</td><td>31 Aralık 2026</td><td>31 Aralık 2026</td></tr>
            <tr><td>Diğer tüm işletmeler</td><td>31 Aralık 2026</td><td>31 Aralık 2027</td></tr>
          </tbody>
        </table>
      </div>
      <p>Kılavuz, "ulusal çapta zincir" için bir tanım vermiyor. Kalori, porsiyonun toplam enerji değeri olarak yazılır; malzemeleri tek tek kaloriyle göstermek gerekmez. Kılavuz bu hesap için malzeme gramajlarını ve Bakanlığın TURKOMP veri tabanındaki ortalama değerleri kullanan bir örnek verir.</p>

      <h3>Bilgiyi QR menüyle veriyorsanız</h3>
      <p>İçerik ve kalori bilgisini karekodla verebilirsiniz. Bu durumda müşterinin kolayca görebileceği bir yere, bilgiye karekodla ulaşılabileceğini ve karekod okutacak cihazı olmayanlara istenirse verileceğini söyleyen yazılı bir not koymanız gerekir (Kılavuz 41.4). Masadaki karta ya da kapıdaki listeye şu notu ekleyebilirsiniz:</p>
      <blockquote><p>Ürünlerimizin içerik ve kalori bilgisine karekodla ulaşabilirsiniz. Karekod okutamayan misafirlerimize bu bilgiyi istek üzerine sunarız.</p></blockquote>

      <h3>Paket ve online siparişte</h3>
      <p>Uzaktan sipariş alıyorsanız alerjen, alkol ve domuz bilgisi sipariş tamamlanmadan önce gösterilmelidir (Yönetmelik md. 17/3). Kılavuza göre içerik ve kalori bilgisi de satın alma aşamasında verilir (Kılavuz 43.5). Bu hükmün uyum tarihi kılavuzda açıkça yazmıyor.</p>

      <h2>Kurallara uyulmazsa ceza ne kadar?</h2>
      <p>Fiyat listesine ilişkin aykırılıklarda 6502 sayılı Tüketicinin Korunması Hakkında Kanun'un 77. maddesi uygulanır. 2026'da her aykırılık için idari para cezası 3.973 TL'dir (Resmî Gazete, 23 Aralık 2025, sayı 33116). Aykırılık sayısı, listede eksik ya da hatalı gösterilen ürün sayısına göre belirlenir (md. 8/4). Örneğin fiyatı eksik ya da hatalı 50 ürün için olası ceza 50 × 3.973 TL = 198.650 TL'dir. Ticaret Bakanlığı 2024'te İstanbul'da bir kafe zincirine 384 ürün için toplam 834.048 TL ceza verildiğini açıklamıştı.</p>
      <p>Ceza tutarı her yıl yeniden değerleme oranıyla güncellenir ve 1 Ocak 2027'de değişmesi beklenir. Fiyat listelerini Ticaret İl Müdürlükleri, belediyeler ve ilgili odalar denetler. Alerjen, içerik ve kalori bilgisine ilişkin yaptırımlar ise 5996 sayılı Kanun kapsamında Tarım ve Orman Bakanlığı tarafından uygulanır.</p>

      <h2>Fiyatlar Bakanlık sistemine aktarılacak mı?</h2>
      <p>Yönetmelik, yiyecek ve içecek işletmelerinin fiyat listesi verilerini Bakanlığın kuracağı bir sisteme aktarmasını öngörür (md. 8/5). Hangi işletmelerin veri aktaracağını ve aktarımın nasıl yapılacağını Bakanlık ilan edecek; işletmeler ilandan sonraki üç ay içinde aktarımı yapacak. 7 Aralık 2026 itibarıyla bu usul ve esaslar ilan edilmedi. Bu yüzden bir QR menünün fiyatları Bakanlık sistemine aktardığı iddiası bugün için doğru olamaz. Resmî kaynaklarda QR menüler için bir Bakanlık onayı ya da sertifikası da bulunmuyor.</p>

      <h2>Kontrol listesi</h2>
      <ol>
        <li>Her giriş kapısının önünde güncel fiyat listesi var.</li>
        <li>Masada QR menü var ve basılı menü isteyen müşteriye hemen verilebiliyor.</li>
        <li>Satılan her ürün listede; fiyatlar KDV dahil ve TL ile yazılı.</li>
        <li>Porsiyon ve gramaj seçenekleri ayrı fiyatlarla gösteriliyor.</li>
        <li>Fiyatın hangi tarihten beri geçerli olduğu anlaşılıyor.</li>
        <li>Menüde servis, masa ya da kuver ücreti satırı yok.</li>
        <li>Her yemeğin alerjenleri adının yanında görünüyor ve alerjen afişi müşterinin görebileceği bir yerde.</li>
        <li>İçerik ve kalori bilgisi, işletmenize uyan son tarihten önce menüde olacak.</li>
        <li>Bu bilgiler QR menüyle veriliyorsa "istek üzerine sunulur" notu görünür bir yerde.</li>
        <li>QR menüdeki, kapıdaki ve basılı menüdeki fiyatlar aynı.</li>
      </ol>

      <h2>Menuland QR menüsünde bu bilgiler için hangi alanlar var?</h2>
      <p>Menuland QR menüsünde her ürün için fiyat, porsiyon gramajı, kalori (kcal), içindekiler ve 14 alerjen alanı bulunur. Alkol ya da domuz ürünü içeren ürünler de ayrı bir uyarıyla işaretlenir. Küçük, orta, büyük gibi porsiyon seçenekleri kendi fiyatlarıyla aynı ürünün altında gösterilir. Menü altı dilde açılır: Türkçe, İngilizce, Almanca, Fransızca, Rusça ve Arapça. Ürün bilgilerini her dil için panelden girersiniz; çevirisi girilmeyen alan Türkçe görünür.</p>
      <p>Fiyatı panelden değiştirdiğinizde QR menüde, Menuland uygulamasında ve menuland.net'teki işletme sayfanızda aynı fiyat görünür; masadaki QR kod değişmez. Bu alanları doldurmak, kapıdaki listeyi ve basılı menüyü güncel tutmak işletmenin sorumluluğundadır. Hiçbir QR menü yazılımı yasal uyumu tek başına sağlamaz.</p>
      <p><a href="/qr-menu">Menuland QR menüsünün nasıl çalıştığını</a>, <a href="/fiyatlar">paket fiyatlarını</a> ve <a href="/sss">sık sorulan soruları</a> inceleyebilirsiniz.</p>

      <h2>Kaynaklar</h2>
      <ul>
        <li><a href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=19819&amp;MevzuatTur=7&amp;MevzuatTertip=5" target="_blank" rel="noopener noreferrer">Fiyat Etiketi Yönetmeliği, güncel metin (mevzuat.gov.tr)</a></li>
        <li><a href="https://www.resmigazete.gov.tr/eskiler/2025/10/20251011-6.htm" target="_blank" rel="noopener noreferrer">Fiyat Etiketi Yönetmeliği'nde karekod değişikliği (Resmî Gazete, 11 Ekim 2025)</a></li>
        <li><a href="https://www.resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm" target="_blank" rel="noopener noreferrer">Fiyat Etiketi Yönetmeliği'nde servis ücreti değişikliği (Resmî Gazete, 30 Ocak 2026)</a></li>
        <li><a href="https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/fiyat-etiketleri-hakkinda-bilgilendirme" target="_blank" rel="noopener noreferrer">Ticaret Bakanlığı, Fiyat Etiketleri Hakkında Bilgilendirme (22 Haziran 2026)</a></li>
        <li><a href="https://ticaret.gov.tr/haberler/tuketici-haklarini-bilmek-guvenli-ve-adil-ticaretin-en-onemli-guvencesidir" target="_blank" rel="noopener noreferrer">Ticaret Bakanlığı duyurusu: menüler yalnızca karekodla sunulamaz (28 Temmuz 2026)</a></li>
        <li><a href="https://ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-fiyat-etiketi-yonetmeliginde-degisiklik-yapildi" target="_blank" rel="noopener noreferrer">Ticaret Bakanlığı duyurusu: servis ve kuver ücreti (30 Ocak 2026)</a></li>
        <li><a href="https://ticaret.gov.tr/haberler/ticaret-bakanligi-yiyecek-ve-icecek-sektorunde-doner-iskender-ve-hamburger-urunlerinde-menude-gramaj-bilgisi-verme-zorunlulugu-getirdi-gramaj-bilgisi-vermeyenlere-denetim-baslatti" target="_blank" rel="noopener noreferrer">Ticaret Bakanlığı duyurusu: döner, iskender ve hamburgerde gramaj (20 Kasım 2024)</a></li>
        <li><a href="https://ticaret.gov.tr/haberler/ticaret-bakanligi-restoran-ve-kafelerde-alinan-servis-ucretlerini-denetliyor" target="_blank" rel="noopener noreferrer">Ticaret Bakanlığı duyurusu: restoran ve kafe denetimleri (7 Nisan 2024)</a></li>
        <li><a href="https://www.resmigazete.gov.tr/eskiler/2025/12/20251223-6.htm" target="_blank" rel="noopener noreferrer">2026 yılı idari para cezaları tebliği (Resmî Gazete, 23 Aralık 2025)</a></li>
        <li><a href="https://kms.kaysis.gov.tr/Home/Goster/95839" target="_blank" rel="noopener noreferrer">TGK Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği (KAYSİS)</a></li>
        <li><a href="https://kms.kaysis.gov.tr/Home/Goster/204259" target="_blank" rel="noopener noreferrer">Yönetmeliğin Kılavuzu, Revizyon 002, 10 Mart 2026 (KAYSİS)</a></li>
        <li><a href="https://www.tarimorman.gov.tr/Konu/2023/Toplu_Tuketim_Yerlerinde_Alerjen_Bildirimi" target="_blank" rel="noopener noreferrer">Tarım ve Orman Bakanlığı, Toplu Tüketim Yerlerinde Alerjen Bildirimi</a></li>
        <li><a href="https://guvenilirgida.tarimorman.gov.tr/Haber/Detay/18459" target="_blank" rel="noopener noreferrer">Güvenilir Gıda, toplu tüketim yerlerinde içerik ve kalori bilgisi (30 Haziran 2026)</a></li>
      </ul>
    `,
  },
];
