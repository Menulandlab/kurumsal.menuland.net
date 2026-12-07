// Ürünle ilgili sabit bilgiler: birden çok sayfada ve llms.txt'te aynı liste kullanılır.

// QR menüdeki 14 alerjen uyarısı (işletme panelindeki alerjen listesiyle aynı sıra).
export const ALERJENLER = [
  "Gluten",
  "Süt",
  "Yumurta",
  "Fıstık",
  "Kabuklu yemiş",
  "Soya",
  "Susam",
  "Balık",
  "Kabuklular",
  "Hardal",
  "Kereviz",
  "Sülfit",
  "Acı bakla",
  "Yumuşakçalar",
] as const;

// QR menünün açıldığı diller. Ürün adı, açıklama, içindekiler ve alerjen metni her dil için panelden girilir;
// çevirisi girilmeyen alan Türkçe görünür. Arapça sağdan sola gösterilir.
export const MENU_DILLERI = [
  { kod: "tr", ad: "Türkçe" },
  { kod: "en", ad: "İngilizce" },
  { kod: "de", ad: "Almanca" },
  { kod: "fr", ad: "Fransızca" },
  { kod: "ru", ad: "Rusça" },
  { kod: "ar", ad: "Arapça" },
] as const;
