
app.post('/pair', async (req, res) => {
  let sock;

  try {
    const cleanNumber = String(req.body.number || '')
      .replace(/[^0-9]/g, '');

    if (cleanNumber.length < 8 || cleanNumber.length > 15) {
      return res.status(400).json({
        error: 'سمه شمېره د هېواد له کوډ سره ولیکئ.'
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

    sock.ev.on('creds.update', saveCreds);

    const code = await sock.requestPairingCode(cleanNumber);

    return res.json({ code });

  } catch (err) {
    console.error('PAIR ERROR:', err);

    return res.status(500).json({
      error: 'د اتصال ستونزه: ' + (err.message || 'Unknown error')
    });
  }
});
