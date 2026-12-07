import { ArrowRight, MessageCircle } from "lucide-react";
import { CtaLink } from "@/components/site/cta-link";
import { Reveal } from "@/components/site/section";
import { formatTRY, links, plans, whatsappLink, type WhatsappCode } from "@/lib/site";

// Alt sayfaların sonundaki çağrı bandı. Açık şeftali zemin, kutusuz; koyu zemin kullanılmaz.
export function SayfaCagrisi({
  id,
  whatsappKodu,
  baslik = "Menünüzü bugün QR menüye taşıyın",
  metin,
}: {
  id: string;
  whatsappKodu: WhatsappCode;
  baslik?: string;
  metin?: React.ReactNode;
}) {
  const temel = plans.find((p) => p.id === "temel") ?? plans[0];
  const premium = plans.find((p) => p.id === "premium") ?? plans[1];
  return (
    <section aria-labelledby={id} className="border-y border-[#FDCEAC] bg-[#FDCEAC]/45 py-16 sm:py-20">
      <Reveal className="container-page grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-[#AD3300] uppercase">
            <span aria-hidden className="h-px w-8 bg-[#D63F00]" />
            Başlayın
          </p>
          <h2 id={id} className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            {baslik}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg">
            {metin ?? (
              <>
                Temel paket {formatTRY(temel.monthly)}/ay, Premium paket {formatTRY(premium.monthly)}/ay. Masa başına
                ücret yok, taahhüt yok. Menünüzü WhatsApp'tan gönderirseniz panele biz gireriz; menü girişi şu an
                ücretsiz.
              </>
            )}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <CtaLink href={links.panel} size="lg">
            Hemen başlayın
            <ArrowRight />
          </CtaLink>
          <CtaLink href={whatsappLink(whatsappKodu)} variant="whatsapp" size="lg">
            <MessageCircle />
            WhatsApp'tan yazın
          </CtaLink>
        </div>
      </Reveal>
    </section>
  );
}
