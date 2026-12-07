"use client";

import { m } from "motion/react";
import { ClipboardList, MessageCircle, Printer, UserPlus } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/section";
import { CtaLink } from "@/components/site/cta-link";
import { links, whatsappLink } from "@/lib/site";

// Ana sayfadaki üç adım. Açık zemin; koyu zemin kullanılmaz.

const steps = [
  {
    icon: UserPlus,
    title: "Hesabınızı açın",
    text: "İşletme panelinden kaydolun, size uygun paketi seçin.",
  },
  {
    icon: ClipboardList,
    title: "Menünüzü ekleyin",
    text: "Kategorileri, ürünleri, fiyatları, fotoğrafları ve alerjen bilgilerini girin.",
  },
  {
    icon: Printer,
    title: "QR kodu masalara koyun",
    text: "Menünüzün QR kodunu PDF veya PNG olarak indirip yazdırın. Menünüz yayında.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="nasil-calisir"
      aria-labelledby="nasil-calisir-baslik"
      className="scroll-mt-20 border-y border-stone-200 py-20 sm:py-28"
    >
      <div className="container-page">
        <SectionHeading
          id="nasil-calisir-baslik"
          eyebrow="Nasıl çalışır"
          title="Üç adımda dijital menü"
          description="Teknik bilgi gerekmez. Menünüz hazırsa aynı gün yayına alabilirsiniz."
        />

        <div className="relative mt-16">
          {/* Adımları bağlayan çizgi (masaüstü) */}
          <div aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-stone-200 md:block">
            <m.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="h-px origin-left bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500"
            />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
            {steps.map((step, i) => (
              <m.li
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.15 }}
                className="text-center"
              >
                <span className="relative mx-auto flex size-14 items-center justify-center rounded-full bg-[#FDCEAC]">
                  <step.icon className="size-6 text-[#AD3300]" aria-hidden />
                  <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg font-bold text-stone-900">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-stone-600">{step.text}</p>
              </m.li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaLink href={links.panel} size="lg">
            Hesabınızı açın
          </CtaLink>
          <CtaLink href={whatsappLink("KRM-NASIL")} variant="outline" size="lg">
            <MessageCircle />
            Kurulumda yardım alın
          </CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
