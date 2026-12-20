export const topics = {
  rain: 'persiapan menghadapi hujan',
  flood: 'kesiapan umum menghadapi potensi banjir',
  heat: 'persiapan menghadapi cuaca panas',
  supplies: 'perlengkapan darurat rumah tangga',
};
export function validate(input) {
  if (!input || typeof input !== 'object' || !Object.hasOwn(topics, input.topic)) return false;
  return input.weatherCode === null || (Number.isInteger(input.weatherCode) && input.weatherCode >= 0 && input.weatherCode <= 99);
}
export function promptFor(input) {
  return `Buat panduan singkat dalam bahasa Indonesia tentang ${topics[input.topic]}. Kode cuaca WMO saat ini: ${input.weatherCode ?? 'tidak tersedia'}. Berikan langkah persiapan umum, jangan menyimpulkan kondisi darurat dari kode cuaca. Jangan berikan instruksi evakuasi spesifik; anjurkan mengikuti BMKG, BPBD dan petugas setempat jika terjadi darurat.`;
}
