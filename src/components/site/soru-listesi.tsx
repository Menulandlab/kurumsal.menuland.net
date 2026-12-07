import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Disclosure } from "@/components/site/disclosure";
import type { SoruCevap } from "@/lib/seo";

type Soru = SoruCevap & { id?: string; baglanti?: { href: string; metin: string } };

// Açılır soru-cevap listesi. Kutusuz: yalnızca ince ayırıcı çizgiler. Cevaplar kapalıyken de sayfada yer alır,
// arama motorları ve ekran okuyucular hepsini okur.
export function SoruListesi({ sorular, ad }: { sorular: Soru[]; ad?: string }) {
  return (
    <div className="divide-y divide-stone-200 border-y border-stone-200">
      {sorular.map((s) => (
        <Disclosure key={s.q} summary={s.q} name={ad}>
          <div id={s.id} className="max-w-3xl pb-5 text-[15px] leading-relaxed text-stone-600">
            <p>{s.a}</p>
            {s.baglanti && (
              <p className="mt-2">
                <Link
                  href={s.baglanti.href}
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-700 underline-offset-4 hover:underline"
                >
                  {s.baglanti.metin}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </p>
            )}
          </div>
        </Disclosure>
      ))}
    </div>
  );
}

// Sayfa içi bölüm etiketi: ince çizgiyle başlayan, harf aralıklı küçük yazı.
export function BolumEtiketi({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
      <span aria-hidden className="h-px w-8 bg-brand-600" />
      {children}
    </p>
  );
}
