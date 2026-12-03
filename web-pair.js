const express = require('express');
const baileys = require('@whiskeysockets/baileys');
const makeWASocket = baileys.default || baileys.makeWASocket;
const { useMultiFileAuthState, fetchLatestBaileysVersion, Browsers } = baileys;
const pino = require('pino');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="ps" dir="rtl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>STA-LEWANI-MD</title><style>body{font-family:sans-serif;background:#0f172a;color:#f8fafc;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.card{background:#1e293b;padding:24px;border-radius:14px;width:100%;max-width:380px}input,button{width:100%;padding:12px;border-radius:8px;margin-bottom:12px;box-sizing:border-box;font-size:16px}input{border:1px solid #475569;background:#0f172a;color:#fff}button{border:none;background:#22c55e;color:#052e16;font-weight:bold;cursor:pointer}#result{margin-top:12px;padding:12px;border-radius:8px;background:#0f172a;word-break:break-all}</style></head><body><div class="card"><h2>STA-LEWANI-MD</h2><p>شمېره د هېواد کوډ سره دننه کړئ (بې له +):</p><input id="phone" type="text" placeholder="93796086894"/><button onclick="getCode()">کوډ واخلئ</button><div id="result">په انتظار کې...</div></div><script>async function getCode(){const phone=document.getElementById('phone').value.trim();const out=document.getElementById('result');out.textContent='کوډ جوړېږي...';try{const r=await fetch('/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone})});const data=await r.json();out.innerHTML=data.code?'<strong>کوډ:</strong> <span style="color:#4ade80;font-size:20px;">'+data.code+'</span>':'<span style="color:#f87171;">'+(data.error||'ستونزه')+'</span>';}catch(e){out.textContent='د سرور اړیکه ونیول شوه.';}}</script></body></html>`);
});

app.post('/pair', async (req, res) => {
  try {
    const cleanNumber = String(req.body.phone || '').replace(/[^0-9]/g, '');
    if (!cleanNumber || cleanNumber.length < 8) {
      return res.status(400).json({ error: 'سمه شمېره ولیکئ.' });
    }
    const sessionDir = path.join(__dirname, 'sessions', cleanNumber);
    fs.mkdirSync(sessionDir, { recursive: true });
    const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
    const { version } = await fetchLatestBaileysVersion();
    const sock = makeWASocket({
      version,
      logger: pino({ level: 'silent' }),
      auth: state,
      printQRInTerminal: false,
      browser: Browsers.ubuntu('Chrome')
    });
    sock.ev.on('creds.update', saveCreds);
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(cleanNumber);
        res.json({ code });
      } catch (err) {
        res.status(500).json({ error: err?.message || 'د کوډ جوړولو ستونزه' });
      }
    }, 3000);
  } catch (err) {
    res.status(500).json({ error: err?.message || 'سرور ایرر' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('STA-LEWANI-MD Server: http://localhost:3000'));
