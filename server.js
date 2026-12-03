const path = require("path");app.use(express.json());app.use(express.static(path.join(__dirname, "public")));app.listen(3000, () => {const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`STA LEWANI MD running on port ${PORT}`);
});const express = require("express");

const app = express();
app.use(express.json());

const VERIFY_TOKEN = "STA_LEWANI_VERIFY_2026";

app.get("/", (req, res) => {
    res.send("STA LEWANI MD is Online!");
});

app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        return res.status(200).send(challenge);
    }

    res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
    console.log("WhatsApp message received:");
    console.log(JSON.stringify(req.body, null, 2));
    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log("STA LEWANI MD running on port 3000");
});
