import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/section";
import { BolumEtiketi } from "@/components/site/soru-listesi";

// Özellik sayfalarının ortak parçaları. Kutusuz düzen: büyük başlık, ince ayırıcı çizgiler, bol boşluk.

export function BolumBasligi({
  id,
  etiket,
  baslik,
  aciklama,
}: {
  id: string;
  etiket: string;
  baslik: React.ReactNode;
  aciklama?: React.ReactNode;
}) {
  return (
    <Reveal className="max-w-2xl">
      <BolumEtiketi>{etiket}</BolumEtiketi>
      <h2 id={id} className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
        {baslik}
      </h2>
      {aciklama && <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">{aciklama}</p>}
    </Reveal>
  );
}

/** Numaralı adımlar. Numaralar sırayla gelir, atlanmaz. */
export function Adimlar({ adimlar }: { adimlar: { baslik: string; metin: React.ReactNode }[] }) {
  return (
    <Reveal delay={0.05}>
      <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {adimlar.map((a, i) => (
          <li key={a.baslik} className="border-t-2 border-stone-900 pt-5">
            <span className="text-sm font-bold text-brand-700 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-lg font-bold text-stone-900">{a.baslik}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{a.metin}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/** İki sütunlu madde listesi: başlık ve kısa açıklama, üstte ince çizgi. */
export function MaddeListesi({
  maddeler,
}: {
  maddeler: { baslik: string; metin: React.ReactNode; etiket?: string }[];
}) {
  return (
    <Reveal delay={0.05}>
      <ul className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {maddeler.map((m) => (
          <li key={m.baslik} className="border-t border-stone-300 pt-5">
            <h3 className="flex flex-wrap items-baseline gap-x-3 text-lg font-bold text-stone-900">
              {m.baslik}
              {m.etiket && <span className="text-xs font-bold tracking-[0.12em] text-brand-700 uppercase">{m.etiket}</span>}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{m.metin}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** Sayfanın sonunda ilgili sayfalara bağlantılar (iç bağlantı ağı). */
export function IlgiliSayfalar({ sayfalar }: { sayfalar: { href: string; ad: string; metin: string }[] }) {
  return (
    <section aria-labelledby="ilgili-baslik" className="border-t border-stone-200 py-16 sm:py-20">
      <div className="container-page">
        <h2 id="ilgili-baslik" className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
          İlgili sayfalar
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {sayfalar.map((s) => (
            <li key={s.href} className="border-t border-stone-300 pt-4">
              <Link href={s.href} className="group inline-flex items-center gap-2 text-base font-bold text-stone-900">
                {s.ad}
                <ArrowRight className="size-4 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <p className="mt-1.5 text-[15px] leading-relaxed text-stone-600">{s.metin}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
