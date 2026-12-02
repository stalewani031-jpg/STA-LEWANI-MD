const readline = require("readline");

const CHANNEL_LINK =
"https://whatsapp.com/channel/0029Vb7nnGCATRSlTZaQfu2k";

const commands = {
    "!menu": `
👑 STA LEWANI MD

Available Commands:
!menu
!ping
!owner
!error
!about
!version

🎓 Global English Institute:
${CHANNEL_LINK}
`,

    "!ping": `
Pong! Bot is Online. 🟢

🎓 Our Channel:
${CHANNEL_LINK}
`,

    "!owner": `
Owner: Sta Lewani 👑
Bot: STA LEWANI MD

🎓 Official Channel:
${CHANNEL_LINK}
`,

    "!error": `
❌ Error Information

If you need help, contact the owner.

🎓 Our Channel:
${CHANNEL_LINK}
`,

    "!about": `
STA LEWANI MD
Developed by: Sta Lewani
Version: 1.0.0

${CHANNEL_LINK}
`,

    "!version": `
STA LEWANI MD
Version: 1.0.0

${CHANNEL_LINK}
`
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("👑 STA LEWANI MD");
console.log("Bot Status: Online");

rl.setPrompt("STA LEWANI MD > ");
rl.prompt();

rl.on("line", (input) => {
    const command = input.trim().toLowerCase();

    if (command === "!exit") {
        console.log("Bot Stopped.");
        rl.close();
        return;
    }

    const reply = commands[command] ||
        `❌ Unknown Command!
Please type !menu

🎓 Channel:
${CHANNEL_LINK}`;

    console.log(reply);
    rl.prompt();
});
