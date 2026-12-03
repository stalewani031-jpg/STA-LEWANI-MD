
const express = require('express');
const baileys = require('@whiskeysockets/baileys');
const pino = require('pino');
const fs = require('fs');
const path = require('path');

const makeWASocket = baileys.default || baileys.makeWASocket;
const {
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  Browsers
} = baileys;

const app = express();
const PORT = process.env.PORT || 3000;

const activeSockets = new Map();

app.use(express.json({ limit: '10kb' }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', name: 'STA-LEWANI-MD' });
});

app.post('/pair', async (req, res) => {
  let sock;

  try {
    const cleanNumber = String(req.body?.number || '')
      .replace(/[^0-9]/g, '');

    if (cleanNumber.length < 8 || cleanNumber.length > 15) {
      return res.status(400).json({
        error: 'سمه شمېره د هېواد له کوډ سره ولیکئ.'
      });
    }

    if (activeSockets.has(cleanNumber)) {
      return res.status(429).json({
        error: 'د دې شمېرې غوښتنه لا روانه ده. لږ انتظار وکړئ.'
      });
    }

    const sessionDir = path.join(
      __dirname,
      'sessions',
      cleanNumber
    );

    fs.mkdirSync(sessionDir, { recursive: true });

    const { state, saveCreds } =
      await useMultiFileAuthState(sessionDir);

    if (state.creds.registered) {
      return res.status(409).json({
        error: 'دا شمېره له مخکې وصل شوې ده.'
      });
    }

    const { version } = await fetchLatestBaileysVersion();

    sock = makeWASocket({
      version,
      logger: pino({ level: 'silent' }),
      auth: state,
      printQRInTerminal: false,
      browser: Browsers.ubuntu('Chrome')
    });

    activeSockets.set(cleanNumber, sock);

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
      if (update.connection === 'close') {
        activeSockets.delete(cleanNumber);
      }
    });

    const code = await sock.requestPairingCode(cleanNumber);

    return res.json({ code });

  } catch (err) {
    console.error('PAIR ERROR:', err);

    if (sock) {
      try {
        await sock.end();
      } catch (e) {
        console.error(e);
      }
    }

    return res.status(500).json({
      error: 'د اتصال ستونزه: ' +
        (err.message || 'Unknown error')
    });
  }
});

app.listen(PORT, () => {
  console.log('STA-LEWANI-MD Server running on port ' + PORT);
});
