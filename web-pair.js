function waitForPairingCode(sock, number) {
  return new Promise((resolve, reject) => {
    let requested = false;
    let settled = false;

    const cleanup = () => {
      clearTimeout(timer);
      sock.ev.off('connection.update', onUpdate);
    };

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new Error('WhatsApp اتصال پر وخت چمتو نه شو.'));
      }
    }, 30000);

    const onUpdate = async (update) => {
      if (update.connection === 'close') {
        if (!settled) {
          settled = true;
          cleanup();
          reject(new Error('WhatsApp اتصال بند شو.'));
        }
        return;
      }

      if (!requested &&
          (update.connection === 'connecting' || update.qr)) {
        requested = true;

        try {
          await new Promise(r => setTimeout(r, 5000));

          if (settled) return;

          const code = await sock.requestPairingCode(number);

          if (!settled) {
            settled = true;
            cleanup();
            resolve(code);
          }
        } catch (err) {
          if (!settled) {
            settled = true;
            cleanup();
            reject(err);
          }
        }
      }
    };

    sock.ev.on('connection.update', onUpdate);
  });
}const translations = {
  ps: {
    dir: "rtl",
    brand: "STA LEWANI MD",
    subBrand: "څلور ژبنی پییرینګ سیستم",
    langTitle: "خپله خوښه ژبه وټاکئ",
    langSub: "خپله ژبه وټاکئ",
    selectedText: "✓ Selected",
    phoneLabel: "د واټساپ شمېره د هېواد له کوډ سره دننه کړئ (بې له +):",
    phonePlaceholder: "مثلاً 93700000000",
    getCodeBtn: "کوډ واخلئ",
    waitingText: "په انتظار کې...",
    stepsTitle: "د نښلولو لارښود",
    step1: "خپله شمېره د هېواد له کوډ سره دننه کړئ.",
    step2: "د کوډ ترلاسه کولو غوښتنه وکړئ او کوډ واخلئ.",
    step3: "په واټساپ کې Linked Devices ته لاړ شئ او Link with phone number instead وټاکئ.",
    step4: "کوډ دننه کړئ او حساب ونښلوئ.",
    cmdsTitle: "د روبوټ کمانډونه",
    footer: "STA LEWANI MD • Powered by Sta Lewani"
  },
  fa: {
    dir: "rtl",
    brand: "STA LEWANI MD",
    subBrand: "سیستم اتصال چهارزبانه",
    langTitle: "زبان خود را انتخاب کنید",
    langSub: "زبان خود را انتخاب کنید",
    selectedText: "✓ انتخاب شد",
    phoneLabel: "شماره واتساپ را با کد کشور وارد کنید (بدون +):",
    phonePlaceholder: "مثلاً 93700000000",
    getCodeBtn: "دریافت کد",
    waitingText: "در انتظار...",
    stepsTitle: "راهنمای اتصال",
    step1: "شماره خود را با کد کشور وارد کنید.",
    step2: "درخواست دریافت کد داده و کد را بگیرید.",
    step3: "در واتساپ به Linked Devices بروید و Link with phone number instead را بزنید.",
    step4: "کد را وارد کرده و حساب را متصل کنید.",
    cmdsTitle: "دستورات ربات",
    footer: "STA LEWANI MD • Powered by Sta Lewani"
  },
  ur: {
    dir: "rtl",
    brand: "STA LEWANI MD",
    subBrand: "کثیر لسانی پیئرنگ سسٹم",
    langTitle: "اپنی زبان منتخب کریں",
    langSub: "اپنی زبان منتخب کریں",
    selectedText: "✓ منتخب شدہ",
    phoneLabel: "ملک کے کوڈ کے ساتھ واٹس ایپ نمبر درج کریں (+ کے بغیر):",
    phonePlaceholder: "مثال کے طور پر 923000000000",
    getCodeBtn: "کوڈ حاصل کریں",
    waitingText: "براہ کرم انتظار کریں...",
    stepsTitle: "جوڑنے کا طریقہ",
    step1: "ملک کے کوڈ کے ساتھ اپنا نمبر درج کریں۔",
    step2: "کوڈ حاصل کرنے کی درخواست کریں اور کوڈ لیں۔",
    step3: "واٹس ایپ میں Linked Devices میں جائیں اور Link with phone number instead منتخب کریں۔",
    step4: "کوڈ درج کریں اور اکاؤنٹ جوڑیں۔",
    cmdsTitle: "بوٹ کمانڈز",
    footer: "STA LEWANI MD • Powered by Sta Lewani"
  },
  en: {
    dir: "ltr",
    brand: "STA LEWANI MD",
    subBrand: "Multi-Language Pairing System",
    langTitle: "Choose Your Language",
    langSub: "Choose your language",
    selectedText: "✓ Selected",
    phoneLabel: "Enter WhatsApp number with country code (without +):",
    phonePlaceholder: "e.g. 93700000000",
    getCodeBtn: "Get Code",
    waitingText: "Please wait...",
    stepsTitle: "How to Link",
    step1: "Enter your number with the country code.",
    step2: "Request and get your pairing code.",
    step3: "Open Linked Devices in WhatsApp and tap Link with phone number instead.",
    step4: "Enter the code and link your account.",
    cmdsTitle: "Bot Commands",
    footer: "STA LEWANI MD • Powered by Sta Lewani"
  }
};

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
