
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

function waitForPairingCode(sock, number) {
  return new Promise((resolve, reject) => {
    let requested = false;

    const timer = setTimeout(() => {
      reject(new Error('WhatsApp اتصال پر وخت چمتو نه شو. بیا هڅه وکړئ.'));
    }, 25000);

    const onUpdate = async (update) => {
      if (update.connection === 'close' && !requested) {
        clearTimeout(timer);
        sock.ev.off('connection.update', onUpdate);
        reject(new Error('WhatsApp اتصال بند شو. بیا هڅه وکړئ.'));
        return;
      }

      if (
        !requested &&
        (update.connection === 'connecting' || update.qr)
      ) {
        requested = true;

        try {
          const code = await sock.requestPairingCode(number);
          clearTimeout(timer);
          sock.ev.off('connection.update', onUpdate);
          resolve(code);
        } catch (err) {
          clearTimeout(timer);
          sock.ev.off('connection.update', onUpdate);
          reject(err);
        }
      }
    };

    sock.ev.on('connection.update', onUpdate);
  });
}

app.post('/pair', async (req, res) => {
  let sock;
  let cleanNumber = '';

  try {
    cleanNumber = String(req.body?.number || '')
      .replace(/[^0-9]/g, '');

    if (cleanNumber.length < 8 || cleanNumber.length > 15) {
      return res.status(400).json({
        error: 'سمه شمېره د هېواد له کوډ سره ولیکئ.'
      });
    }

    if (activeSockets.has(cleanNumber)) {
      return res.status(429).json({
        error: 'د دې شمېرې غوښتنه روانه ده. لږ انتظار وکړئ.'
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

      if (update.connection === 'open') {
        console.log('STA-LEWANI-MD connected:', cleanNumber);
      }
    });

    const code = await waitForPairingCode(sock, cleanNumber);

    return res.json({ code });

  } catch (err) {
    console.error('PAIR ERROR:', err);

    if (cleanNumber) {
      activeSockets.delete(cleanNumber);
    }

    if (sock) {
      try {
        await sock.end();
      } catch (e) {
        console.error('Socket close error:', e);
      }
    }

    if (!res.headersSent) {
      return res.status(500).json({
        error: 'د اتصال ستونزه: ' +
          (err.message || 'Unknown error')
      });
    }
  }
});

app.listen(PORT, () => {
  console.log('STA-LEWANI-MD running on port ' + PORT);
});
