// Yapısal veriyi (JSON-LD) sayfaya basar. "<" kaçırılır; metinlerdeki bir "</script>" belgeyi bozamaz.
export function JsonLd({ veri }: { veri: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }}
    />
  );
}
