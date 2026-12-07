import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/section";
import { JsonLd } from "@/components/site/json-ld";
import { BolumEtiketi, SoruListesi } from "@/components/site/soru-listesi";
import { BolumBasligi } from "@/components/site/ozellik-parcalari";
import { contact, links, whatsappLink } from "@/lib/site";
import { KURULUS_ID, grafik, sayfaDugumu, sayfaMetadata } from "@/lib/seo";
import { sorular } from "@/data/sss";

// İletişim: WhatsApp, telefon ve e-posta. Adres yazılmaz (menuland.net de yazmıyor).

const YOL = "/iletisim";
const BASLIK = "İletişim ve Destek";
const ACIKLAMA = `Menuland'e WhatsApp'tan, ${contact.phone} numarasından ya da e-postayla ulaşın. Pazartesi–Cumartesi 09.00–18.00 arasında yanıtlıyoruz.`;

export const metadata = sayfaMetadata({ yol: YOL, baslik: BASLIK, aciklama: ACIKLAMA });

const SAATLER = "Pazartesi–Cumartesi 09.00–18.00";

const kanallar = [
  {
    ikon: MessageCircle,
    ad: "WhatsApp",
    deger: "WhatsApp'tan yazın",
    href: whatsappLink("KRM-ILETISIM"),
    dis: true,
    metin: "Paketler, kurulum ve menü girişi için en hızlı yol. İşletmenizin adını ve şehrini yazmanız yeterli.",
  },
  {
    ikon: Phone,
    ad: "Telefon",
    deger: contact.phone,
    href: contact.phoneHref,
    dis: false,
    metin: "Konuşarak anlatmak isterseniz arayın.",
  },
  {
    ikon: Mail,
    ad: "Destek e-postası",
    deger: contact.supportEmail,
    href: `mailto:${contact.supportEmail}`,
    dis: false,
    metin: "Panel, QR menü ve abonelikle ilgili teknik sorular için.",
  },
  {
    ikon: Mail,
    ad: "Genel e-posta",
    deger: contact.infoEmail,
    href: `mailto:${contact.infoEmail}`,
    dis: false,
    metin: "İş birliği ve diğer konular için.",
  },
];

const iletisimSorulari = sorular("kurulum-kim", "kurulum-suresi", "destek-saatleri", "odeme-nasil");

const jsonLd = grafik(
  sayfaDugumu({ yol: YOL, ad: `${BASLIK} | Menuland İşletme`, aciklama: ACIKLAMA, tur: "ContactPage", hakkinda: KURULUS_ID })
);

export default function IletisimPage() {
  return (
    <>
      <JsonLd veri={jsonLd} />
      <PageHeader
        eyebrow="İletişim"
        title="Bize ulaşın"
        description={`Paketler, kurulum ya da panel hakkındaki sorularınız için WhatsApp'tan yazın, arayın ya da e-posta gönderin. ${SAATLER} arasında yanıtlıyoruz.`}
        breadcrumb={[{ label: "İletişim" }]}
        path={YOL}
      />

      <section aria-labelledby="ilt-kanal-baslik" className="py-20 sm:py-24">
        <div className="container-page">
          <h2 id="ilt-kanal-baslik" className="sr-only">
            İletişim kanalları
          </h2>
          <Reveal>
            <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
              {kanallar.map((k) => {
                const Ikon = k.ikon;
                return (
                  <li key={k.ad} className="border-t-2 border-stone-900 pt-5">
                    <p className="flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-brand-700 uppercase">
                      <Ikon className="size-4" aria-hidden />
                      {k.ad}
                    </p>
                    <a
                      href={k.href}
                      {...(k.dis ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-3 inline-flex min-h-11 items-center gap-2 text-2xl font-extrabold tracking-tight text-stone-900 underline-offset-4 hover:underline sm:text-3xl"
                    >
                      {k.deger}
                      {k.dis && <ArrowRight className="size-5 text-brand-600" aria-hidden />}
                    </a>
                    <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{k.metin}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <dl className="mt-14 grid gap-x-12 gap-y-6 border-t border-stone-200 pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold text-stone-900">Çalışma saatleri</dt>
              <dd className="mt-1 text-[15px] text-stone-600">{SAATLER}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-stone-900">Hizmet bölgesi</dt>
              <dd className="mt-1 text-[15px] text-stone-600">Türkiye'nin her ili; kurulum uzaktan yapılır.</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-stone-900">Şirket</dt>
              <dd className="mt-1 text-[15px] text-stone-600">
                {contact.company} ·{" "}
                <Link href="/hakkimizda" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Hakkımızda
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="ilt-musteri-baslik" className="border-t border-stone-200 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <BolumEtiketi>Menuland kullanıyorsanız</BolumEtiketi>
            <h2 id="ilt-musteri-baslik" className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Panelinize buradan girin
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg">
              Menünüzü, siparişlerinizi ve aboneliğinizi{" "}
              <a href={links.panel} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                işletme panelinden
              </a>{" "}
              yönetirsiniz. Sık sorulan bütün sorular{" "}
              <Link href="/sss" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                sık sorulan sorular
              </Link>{" "}
              sayfasındadır.
            </p>
          </div>
          <div>
            <BolumBasligi id="ilt-sss-baslik" etiket="Sorular" baslik="Kurulum ve destek" />
            <div className="mt-8">
              <SoruListesi sorular={iletisimSorulari} ad="ilt-sss" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
