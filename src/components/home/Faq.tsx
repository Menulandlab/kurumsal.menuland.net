import { Disclosure } from "@/components/site/disclosure";
import { Reveal, SectionHeading } from "@/components/site/section";
import Link from "next/link";
import { contact } from "@/lib/site";
import { sorular } from "@/data/sss";

// Sorular src/data/sss.ts'ten seçilir. Yapısal veri (FAQPage) yalnızca /sss sayfasında basılır.
export const faqs = sorular(
  "menuland-nedir",
  "uygulama-gerekir-mi",
  "masa-qr-kodu",
  "qr-yasal",
  "fiyat-guncelleme",
  "menu-dilleri",
  "alerjen-kalori",
  "gel-al-nasil",
  "temel-premium-fark",
  "yillik-indirim",
  "taahhut-iptal"
);

export default function Faq() {
  return (
    <section id="sss" aria-labelledby="sss-baslik" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="sss-baslik"
            align="left"
            eyebrow="Sıkça sorulan sorular"
            title="Aklınıza takılanlar"
            description={
              <>
                Paketler, ödeme, kurulum ve destekle ilgili bütün sorular{" "}
                <Link href="/sss" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                  sık sorulan sorular
                </Link>{" "}
                sayfasında. Cevabını bulamadığınız sorular için{" "}
                <a href={`mailto:${contact.supportEmail}`} className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
                  {contact.supportEmail}
                </a>{" "}
                adresine yazabilirsiniz.
              </>
            }
          />
        </div>
        <Reveal>
          <div className="divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-white px-6 sm:px-8">
            {faqs.map((f) => (
              <Disclosure key={f.q} summary={f.q} name="sss">
                <p className="pb-5 text-[15px] leading-relaxed text-stone-600">{f.a}</p>
              </Disclosure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
