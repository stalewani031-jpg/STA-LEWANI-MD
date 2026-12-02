const commands = {
    "!menu": "Welcome to STA LEWANI MD!",
    "!ping": "Pong! Bot is Online.",
    "!owner": "Owner: Sta Lewani",
    "!version": "Version: 1.0.0"
};

const command = process.argv[2];

if (commands[command]) {
    console.log(commands[command]);
} else {
    console.log("Unknown Command!");
}
