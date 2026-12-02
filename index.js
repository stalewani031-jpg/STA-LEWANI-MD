const handleMessage = require("./message-handler");
const readline = require("readline");

console.log("================================");
console.log("       STA LEWANI MD");
console.log("================================");
console.log("Status: Online");
console.log("Prefix: .");
console.log("Type .menu to see commands.");
console.log("Type .exit to stop.");
console.log("================================");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.setPrompt("STA LEWANI MD > ");
rl.prompt();

rl.on("line", (message) => {
    if (message.trim().toLowerCase() === ".exit") {
        console.log("Bot Stopped.");
        rl.close();
        return;
    }

    console.log(handleMessage(message));
    rl.prompt();
});
