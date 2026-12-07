// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Uzak görsel kaynağı tanımlı değil: görsel iyileştirme (/_next/image) yalnızca sitenin kendi görsellerini işler.
  // ESLint ayarı eslint.config.mjs'te; Next.js 16'dan beri derleme sırasında lint çalışmaz.
  // Tarayıcı hedefi package.json'daki "browserslist" alanında. Next.js 16'nın varsayılanı Safari 16.4; hedef Safari 15.4'e
  // indirildi, böylece iOS 15.4–16.3 kullanan eski iPhone'larda da sayfa JavaScript'i çalışır. CSS bu ayardan etkilenmez.
  // Kalıcı yönlendirmeler (308). Arama motorları eski adresin değerini yeni adrese taşır.
  async redirects() {
    return [
      // Eski kayıt adresi: işletme paneline geçici (307) yönlendirme. Sayfa yerine sunucu yönlendirmesi kullanılır.
      { source: '/kayit', destination: 'https://isletme.menuland.net', permanent: false },
      // İşletme sayfaları www.menuland.net'te. Eski /business/... adresleri buradan API'ye vekil ediliyordu ve sayfa
      // yerine boş bir doğrulama ekranı gösteriyordu.
      {
        source: '/business/:path*',
        destination: 'https://www.menuland.net/business/:path*',
        permanent: true,
      },
      // Tüketiciye yönelik yazı www.menuland.net'te aynı adresle yayında; iki sitede aynı yazı kopya içerik sayılır.
      {
        source: '/blog/orduda-deniz-keyfi-bedava-ilce-ilce-ucretsiz-en-guzel-sahiller-ve-plajlar',
        destination:
          'https://www.menuland.net/blog/orduda-deniz-keyfi-bedava-ilce-ilce-ucretsiz-en-guzel-sahiller-ve-plajlar',
        permanent: true,
      },
      // 2024'ten kalan kısa yazılar, aynı konuyu bugünkü bilgilerle anlatan sayfalara taşındı.
      { source: '/blog/restoran-isletmeciliginde-dijitallesmenin-onemi', destination: '/qr-menu', permanent: true },
      { source: '/blog/2024-restoran-trendleri-teknoloji-ve-lezzet', destination: '/blog', permanent: true },
      { source: '/blog/musteri-sadakati-dijital-dunyada-mudavim-yaratmak', destination: '/ozellikler', permanent: true },
      { source: '/blog/garson-cagirma-sistemleri-operasyonel-hiz', destination: '/garson-cagirma-sistemi', permanent: true },
      { source: '/blog/sosyal-medya-ve-restoran-etkilesimi', destination: '/qr-menu', permanent: true },
    ];
  },
};

export default nextConfig;
