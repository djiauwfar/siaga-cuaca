import { LOCATIONS, LocationName, Weather } from './data';

async function request(url:string, init:RequestInit = {}, timeout = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try { return await fetch(url, {...init, signal:controller.signal}); } finally { clearTimeout(timer); }
}
export async function loadWeather(location:LocationName):Promise<Weather> {
  const place = LOCATIONS.find(item => item.name === location);
  if (!place) throw new Error('Wilayah tidak ditemukan.');
  const params = new URLSearchParams({latitude:String(place.latitude), longitude:String(place.longitude), current:'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code', daily:'weather_code,precipitation_probability_max,temperature_2m_min,temperature_2m_max', timezone:'Asia/Jakarta', forecast_days:'5'});
  const response = await request('https://api.open-meteo.com/v1/forecast?' + params);
  if (!response.ok) throw new Error('Gagal mengambil cuaca.');
  const data = await response.json();
  if (!data.current || !data.daily || !Array.isArray(data.daily.time)) throw new Error('Data cuaca tidak valid.');
  return {location, savedAt:new Date().toISOString(), current:data.current, daily:data.daily};
}
export async function askAI(topic:string, weatherCode:number|null):Promise<{answer:string; model:string}> {
  const base = process.env.EXPO_PUBLIC_AI_URL || 'http://localhost:8787';
  const response = await request(base.replace(/\/$/, '') + '/api/generate', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({topic, weatherCode})}, 30000);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Server AI tidak dapat memproses permintaan.');
  return data;
}
