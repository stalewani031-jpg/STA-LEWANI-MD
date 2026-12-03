const translations = {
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

const commandsData = [
  {
    cmd: ".menu",
    icon: "🌐",
    ps: { title: "د کمانډونو مېنو", desc: "د ټولو کمانډونو لېست ښکاره کوي." },
    fa: { title: "منوی دستورات", desc: "فهرست تمام دستورات را نمایش می‌دهد." },
    ur: { title: "کمانڈز مینو", desc: "تمام کمانڈز کی فہرست دکھاتا ہے۔" },
    en: { title: "Commands Menu", desc: "Displays the list of all commands." }
  },
  {
    cmd: ".ping",
    icon: "⚡",
    ps: { title: "د ځواب ازموینه", desc: "د روبوټ د ځواب سرعت معلوموي." },
    fa: { title: "تست پاسخ", desc: "سرعت پاسخ‌دهی ربات را می‌سنجد." },
    ur: { title: "رسپانس ٹیسٹ", desc: "بوٹ کے جواب دینے کی رفتار جانچتا ہے۔" },
    en: { title: "Response Test", desc: "Measures the bot's response speed." }
  },
  {
    cmd: ".owner",
    icon: "👑",
    ps: { title: "د مالک معلومات", desc: "د روبوټ د مالک معلومات ښيي." },
    fa: { title: "اطلاعات مالک", desc: "اطلاعات مالک ربات را نشان می‌دهد." },
    ur: { title: "مالک کی معلومات", desc: "بوٹ کے مالک کی تفصیلات دکھاتا ہے۔" },
    en: { title: "Owner Info", desc: "Shows information about the bot owner." }
  },
  {
    cmd: ".error",
    icon: "🛠️",
    ps: { title: "د ستونزې راپور", desc: "د ستونزو د راپور ورکولو لپاره." },
    fa: { title: "گزارش خطا", desc: "برای گزارش مشکلات و خطاها." },
    ur: { title: "خرابی کی رپورٹ", desc: "مسائل اور خرابیوں کی اطلاع کے لیے." },
    en: { title: "Error Report", desc: "Used for reporting issues and errors." }
  },
  {
    cmd: ".about",
    icon: "ℹ️",
    ps: { title: "زموږ په اړه", desc: "د روبوټ په اړه معلومات ښيي." },
    fa: { title: "درباره ما", desc: "اطلاعاتی درباره ربات ارائه می‌دهد." },
    ur: { title: "ہمارے بارے میں", desc: "بوٹ کے بارے میں معلومات دیتا ہے۔" },
    en: { title: "About Us", desc: "Provides information about the bot." }
  },
  {
    cmd: ".info",
    icon: "📌",
    ps: { title: "عمومي معلومات", desc: "اړین معلومات وړاندې کوي." },
    fa: { title: "اطلاعات عمومی", desc: "اطلاعات ضروری را ارائه می‌دهد." },
    ur: { title: "عمومی معلومات", desc: "ضروری معلومات فراہم کرتا ہے۔" },
    en: { title: "General Info", desc: "Provides essential information." }
  },
  {
    cmd: ".alive",
    icon: "💚",
    ps: { title: "د فعالیت حالت", desc: "ښيي چې روبوټ فعال دی که نه." },
    fa: { title: "وضعیت فعالیت", desc: "نشان می‌دهد که ربات فعال است یا خیر." },
    ur: { title: "فعالیت کی حالت", desc: "دکھاتا ہے کہ بوٹ فعال ہے یا نہیں." },
    en: { title: "Activity Status", desc: "Shows whether the bot is active." }
  },
  {
    cmd: ".runtime",
    icon: "⏱️",
    ps: { title: "د فعالیت موده", desc: "د روبوټ د فعال پاتې کېدو وخت ښيي." },
    fa: { title: "مدت فعالیت", desc: "مدت زمان فعال ماندن ربات را نشان می‌دهد." },
    ur: { title: "فعال رہنے کا دورانیہ", desc: "بوٹ کے فعال رہنے کا دورانیہ دکھاتا ہے۔" },
    en: { title: "Runtime", desc: "Shows how long the bot has been running." }
  },
  {
    cmd: ".version",
    icon: "🔖",
    ps: { title: "د نسخې معلومات", desc: "د روبوټ نسخه ښکاره کوي." },
    fa: { title: "اطلاعات نسخه", desc: "نسخه ربات را نمایش می‌دهد." },
    ur: { title: "ورژن کی معلومات", desc: "بوٹ کا ورژن دکھاتا ہے۔" },
    en: { title: "Version Info", desc: "Displays the bot version." }
  },
  {
    cmd: ".status",
    icon: "📊",
    ps: { title: "اوسنی وضعیت", desc: "د روبوټ اوسنی حالت ښيي." },
    fa: { title: "وضعیت فعلی", desc: "حالت کنونی ربات را نشان می‌دهد." },
    ur: { title: "موجودہ حالت", desc: "بوٹ کی حالیہ صورتحال دکھاتا ہے۔" },
    en: { title: "Current Status", desc: "Shows the bot's current state." }
  },
  {
    cmd: ".repo",
    icon: "📦",
    ps: { title: "د پروژې سرچینه", desc: "د پروژې سرچینې ته لارښوونه کوي." },
    fa: { title: "مخزن پروژه", desc: "به مخزن یا منبع پروژه راهنمایی می‌کند." },
    ur: { title: "پراجیکٹ کا سورس", desc: "پراجیکٹ کے سورس کوڈ کی طرف رہنمائی کرتا ہے۔" },
    en: { title: "Project Repo", desc: "Points to the project repository." }
  },
  {
    cmd: ".channel",
    icon: "📢",
    ps: { title: "رسمي چینل", desc: "رسمي چینل ښکاره کوي." },
    fa: { title: "کانال رسمی", desc: "کانال رسمی را نمایش می‌دهد." },
    ur: { title: "آفیشل چینل", desc: "آفیشل چینل دکھاتا ہے۔" },
    en: { title: "Official Channel", desc: "Displays the official channel." }
  },
  {
    cmd: ".support",
    icon: "🤝",
    ps: { title: "تخنیکي مرسته", desc: "د مرستې او ملاتړ معلومات وړاندې کوي." },
    fa: { title: "پشتیبانی فنی", desc: "اطلاعات کمک و پشتیبانی را ارائه می‌دهد." },
    ur: { title: "فنی مدد", desc: "مدد اور سپورٹ کی معلومات فراہم کرتا ہے۔" },
    en: { title: "Technical Support", desc: "Provides help and support details." }
  }
];
const express = require('express');
const baileys = require('@whiskeysockets/baileys');
const makeWASocket = baileys.default || baileys.makeWASocket;
const { useMultiFileAuthState, fetchLatestBaileysVersion, Browsers } = baileys;
const pino = require('pino');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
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
