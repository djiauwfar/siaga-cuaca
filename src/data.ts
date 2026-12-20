import type React from 'react';
import type { Ionicons } from '@expo/vector-icons';

type Icon = React.ComponentProps<typeof Ionicons>['name'];
export const KEYS = { location: 'location', checks: 'checks', consent: 'consent', weather: 'weather:' };
export const LOCATIONS = [
  { name: 'Jakarta Barat', latitude: -6.1683, longitude: 106.7588 },
  { name: 'Jakarta Pusat', latitude: -6.1865, longitude: 106.8341 },
  { name: 'Jakarta Selatan', latitude: -6.2615, longitude: 106.8106 },
  { name: 'Jakarta Timur', latitude: -6.225, longitude: 106.9004 },
  { name: 'Jakarta Utara', latitude: -6.1384, longitude: 106.863 },
] as const;
export type LocationName = typeof LOCATIONS[number]['name'];
export type Weather = { location: LocationName; savedAt: string; current: { temperature_2m: number; relative_humidity_2m: number; wind_speed_10m: number; weather_code: number }; daily: { time: string[]; weather_code: number[]; precipitation_probability_max: (number | null)[]; temperature_2m_min: number[]; temperature_2m_max: number[] } };
export const ITEMS: {id:string; group:string; title:string; detail:string; icon:Icon}[] = [
  {id:'water',group:'Perlengkapan',title:'Air minum',detail:'Siapkan persediaan air bersih.',icon:'water-outline'},
  {id:'food',group:'Perlengkapan',title:'Makanan siap santap',detail:'Pilih makanan yang tahan lama.',icon:'fast-food-outline'},
  {id:'medicine',group:'Perlengkapan',title:'Obat dan P3K',detail:'Siapkan obat pribadi dan perlengkapan P3K.',icon:'medkit-outline'},
  {id:'light',group:'Perlengkapan',title:'Senter dan baterai',detail:'Sediakan penerangan cadangan.',icon:'flashlight-outline'},
  {id:'documents',group:'Dokumen & kontak',title:'Dokumen penting',detail:'Simpan salinan dalam wadah kedap air.',icon:'document-text-outline'},
  {id:'contacts',group:'Dokumen & kontak',title:'Kontak penting',detail:'Catat nomor keluarga dan layanan setempat.',icon:'call-outline'},
];
export const TOPICS: {id:string; title:string; icon:Icon}[] = [
  {id:'rain',title:'Persiapan hujan',icon:'rainy-outline'},
  {id:'flood',title:'Kesiapan banjir',icon:'water-outline'},
  {id:'heat',title:'Cuaca panas',icon:'sunny-outline'},
  {id:'supplies',title:'Perlengkapan darurat',icon:'bag-handle-outline'},
];
export function describe(code:number): {label:string; icon:Icon} {
  if (code === 0) return {label:'Cerah',icon:'sunny-outline'};
  if (code <= 3) return {label:'Berawan',icon:'partly-sunny-outline'};
  if (code === 45 || code === 48) return {label:'Berkabut',icon:'cloud-outline'};
  if (code >= 95) return {label:'Badai petir',icon:'thunderstorm-outline'};
  if (code >= 51 && code <= 82) return {label:'Hujan',icon:'rainy-outline'};
  return {label:'Cuaca berubah',icon:'cloud-outline'};
}
