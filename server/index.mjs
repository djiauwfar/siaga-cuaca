import http from 'node:http';
import { validate, promptFor } from './policy.mjs';

const port = Number(process.env.PORT || 8787);
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const send = (res, status, body) => { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}); res.end(JSON.stringify(body)); };
http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, {configured: Boolean(key && key !== 'YOUR_KEY')});
  if (req.method !== 'POST' || req.url !== '/api/generate') return send(res, 404, {error:'Endpoint tidak ditemukan.'});
  if (!key || key === 'YOUR_KEY') return send(res, 503, {error:'API key Gemini belum dikonfigurasi di server.'});
  try {
    let body = '';
    for await (const chunk of req) { body += chunk; if (body.length > 4096) return send(res, 413, {error:'Permintaan terlalu besar.'}); }
    let input; try { input = JSON.parse(body); } catch { return send(res, 400, {error:'Format permintaan tidak valid.'}); }
    if (!validate(input)) return send(res, 400, {error:'Topik atau kode cuaca tidak valid.'});
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {method:'POST', headers:{'Content-Type':'application/json','x-goog-api-key':key}, body:JSON.stringify({contents:[{parts:[{text:promptFor(input)}]}]}), signal:AbortSignal.timeout(25000)});
    if (!response.ok) return send(res, 502, {error:'Gemini tidak dapat memproses permintaan. Periksa API key, model, dan kuota.'});
    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim();
    if (!answer) return send(res, 502, {error:'Gemini tidak memberikan jawaban.'});
    return send(res, 200, {answer, model});
  } catch { return send(res, 502, {error:'Server AI gagal menghubungi Gemini.'}); }
}).listen(port, '127.0.0.1', () => console.log(`Server AI berjalan di http://localhost:${port}`));
