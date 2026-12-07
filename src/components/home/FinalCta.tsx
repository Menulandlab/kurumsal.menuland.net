import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/site/section";
import { CtaLink } from "@/components/site/cta-link";
import { contact, links, whatsappLink } from "@/lib/site";

// Ana sayfanın son çağrı bandı. Açık şeftali zemin, kutusuz; koyu zemin kullanılmaz.
export default function FinalCta() {
  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="scroll-mt-20 border-y border-[#FDCEAC] bg-[#FDCEAC]/45 py-20 sm:py-28"
    >
      <Reveal className="container-page text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-bold tracking-[0.16em] text-[#AD3300] uppercase">
          <span aria-hidden className="h-px w-8 bg-[#D63F00]" />
          Başlayın
          <span aria-hidden className="h-px w-8 bg-[#D63F00]" />
        </p>
        <h2
          id="iletisim-baslik"
          className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-balance text-stone-900 sm:text-5xl sm:leading-[1.08]"
        >
          Menünüzü bugün dijitale taşıyın
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-stone-700">
          Hesabınızı açın, menünüzü ekleyin, QR kodunuzu masalara koyun. Takıldığınız yerde WhatsApp'tan yardımcı
          oluyoruz.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href={whatsappLink("KRM-SON")} variant="whatsapp" size="lg">
            <MessageCircle />
            WhatsApp'tan yazın
          </CtaLink>
        </div>

        <ul className="mx-auto mt-10 flex max-w-2xl flex-col justify-center gap-3 text-sm text-stone-700 sm:flex-row sm:gap-8">
          <li>
            <a href={contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 hover:text-stone-900">
              <Phone className="size-4 text-[#AD3300]" aria-hidden />
              {contact.phone}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.supportEmail}`}
              className="inline-flex min-h-11 items-center gap-2 hover:text-stone-900"
            >
              <Mail className="size-4 text-[#AD3300]" aria-hidden />
              {contact.supportEmail}
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
