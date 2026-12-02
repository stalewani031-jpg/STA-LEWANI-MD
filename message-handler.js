const categories = require("./commands");
const startTime = Date.now();

const CHANNEL = "https://whatsapp.com/channel/0029Vb7nnGCATRSlTZaQfu2k";

function handleMessage(message) {
    const cmd = message.trim().toLowerCase();

    switch (cmd) {
        case ".menu":
case ".menu":
case ".help":
    return `
╭━━〔 STA LEWANI MD 〕━━╮
┃ 👑 Owner: Sta Lewani
┃ ⚙️ Prefix: .
┃ 📦 Commands: ${Object.values(categories).join(" ").split(/\s+/).filter(Boolean).length}
╰━━━━━━━━━━━━━━━━━━╯

${Object.entries(categories).map(([name, commands]) =>
`╭━━〔 ${name} 〕━━╮
${commands.split(" ").join("  ")}
╰━━━━━━━━━━━━━━━━━━╯`
).join("\n\n")}

🎓 Global English Institute
${CHANNEL}
`;        case ".help":
            return `
╭━━〔 STA LEWANI MD 〕━━╮
┃ ✦ Owner: Sta Lewani
┃ ✦ Prefix: .
┃ ✦ Version: 1.0.0
╰━━━━━━━━━━━━━━━━━━╯

╭━━〔 MAIN COMMANDS 〕━━╮
┃ .menu
┃ .ping
┃ .owner
┃ .error
┃ .about
┃ .info
┃ .alive
┃ .runtime
┃ .version
┃ .status
┃ .repo
┃ .channel
┃ .support
╰━━━━━━━━━━━━━━━━━━╯

🎓 Global English Institute
${CHANNEL}`;

        case ".ping":
            return `🏓 PONG!\nSTA LEWANI MD is Online!\n\n${CHANNEL}`;

        case ".owner":
            return `👑 Owner: Sta Lewani\n\n${CHANNEL}`;

        case ".error":
            return `⚠️ د ستونزې راپور مالک ته واستوئ.\nOwner: Sta Lewani\n\n${CHANNEL}`;

        case ".about":
        case ".info":
            return `🤖 STA LEWANI MD\nVersion: 1.0.0\nOwner: Sta Lewani\n\n${CHANNEL}`;

        case ".alive":
            return `✅ STA LEWANI MD is Alive!\n\n${CHANNEL}`;

        case ".runtime":
            return `⏱️ Runtime: ${Math.floor((Date.now() - startTime) / 1000)} seconds`;

        case ".version":
            return "STA LEWANI MD Version: 1.0.0";

        case ".status":
            return "🟢 Status: Running\nMode: Development";

        case ".repo":
            return "📁 Repository: Not published yet.";

        case ".channel":
            return `🎓 Global English Institute\n${CHANNEL}`;

        case ".support":
            return `Support: Contact Owner Sta Lewani.\n${CHANNEL}`;

        default:
            return `❌ Unknown command!\nType .menu to see commands.\n\n${CHANNEL}`;
    }
}

module.exports = handleMessage;
