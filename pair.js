const express = require('express');
const fs = require('fs-extra');
const { exec } = require("child_process");
let router = express.Router();
const pino = require("pino");
const { Boom } = require("@hapi/boom");

const MESSAGE = process.env.MESSAGE || `
>╔═══✦ ✦ ✦═══╗  
👑    𝐎𝐌𝐄𝐇 𝐌𝐃   👑
╚═══✦ ✦ ✦═══╝  

⚡ 𝑾𝑬𝑳𝑪𝑶𝑴𝑬 𝑻𝑶 𝑻𝑯𝑬 𝑵𝑬𝑿𝑼𝑺 ⚡  
🔥 Power | Speed | Respect | Control 🔥  

༒ 𝖄𝖔𝖚𝖗 𝕾𝖊𝖘𝖘𝖎𝖔𝖓 𝕶𝖊𝖞 ༒  
┏━━━━━━━━━━━━━┓  
[☝️SESSION_ID_HERE☝️]  
┗━━━━━━━━━━━━━┛  
❌ 𝗗𝗢 𝗡𝗢𝗧 𝗦𝗛𝗔𝗥𝗘 𝗧𝗛𝗜𝗦 𝗞𝗘𝗬 ❌  

This is your key. This is your throne.  
Not Your Ally 🤝 · Not Your Brother 🥶 · Not Your Crew 💀  

━━━━━━━━━━━━━━━━━━━  

⚔️ 𝗦𝗬𝗦𝗧𝗘𝗠 𝗖𝗢𝗠𝗠𝗔𝗡𝗗𝗠𝗘𝗡𝗧𝗦 ⚔️  
☠️ Leak It = Lose The Throne  
⚡ Guard It = Hold Your Power  
👑 Your Bot = Your Legacy  

━━━━━━━━━━━━━━━━━━━  

👑 𝗔𝗳𝗳𝗶𝗹𝗶𝗮𝘁𝗲𝗱 𝘄𝗶𝘁𝗵 ᴹᴿ 𝕯𝖆𝖗𝖐 𝕺𝖒𝖊𝖍 👑  
🌹 𝗦𝗽𝗲𝗰𝗶𝗮𝗹 𝗔𝗰𝗸𝗻𝗼𝘄𝗹𝗲𝗱𝗴𝗲𝗺𝗲𝗻𝘁: 𝔸𝕃ℙℍ𝔸-𝕂𝕀ℕ𝔾 🌹  

━━━━━━━━━━━━━━━━━━━  

🛡 𝗣𝗼𝘄𝗲𝗿𝗲𝗱 𝗕𝘆: 「 𝙀𝙫𝙤𝙡𝙪𝙩𝙞𝙤𝙣𝙖𝙡 𝙏𝙚𝙘𝙝 ✘ 𝕺𝖒𝖊𝖍 」
`;

const { upload } = require('./mega');
const {
    default: makeWASocket,
    useMultiFileAuthState,
    delay,
    makeCacheableSignalKeyStore,
    Browsers,
    DisconnectReason
} = require("@whiskeysockets/baileys");

// Ensure the directory is empty when the app starts
if (fs.existsSync('./auth_info_baileys')) {
    fs.emptyDirSync(__dirname + '/auth_info_baileys');
}

router.get('/', async (req, res) => {
    let num = req.query.number;

    async function SUHAIL() {
        const { state, saveCreds } = await useMultiFileAuthState(`./auth_info_baileys`);
        try {
            let Smd = makeWASocket({
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }).child({ level: "fatal" })),
                },
                printQRInTerminal: false,
                logger: pino({ level: "fatal" }).child({ level: "fatal" }),
                browser: Browsers.macOS("Safari"),
            });

            if (!Smd.authState.creds.registered) {
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await Smd.requestPairingCode(num);
                if (!res.headersSent) {
                    await res.send({ code });
                }
            }

            Smd.ev.on('creds.update', saveCreds);
            Smd.ev.on("connection.update", async (s) => {
                const { connection, lastDisconnect } = s;

                if (connection === "open") {
                    try {
                        await delay(10000);
                        if (fs.existsSync('./auth_info_baileys/creds.json'));

                        const auth_path = './auth_info_baileys/';
                        let user = Smd.user.id;

                        function randomMegaId(length = 6, numberLength = 4) {
                            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
                            let result = '';
                            for (let i = 0; i < length; i++) {
                                result += characters.charAt(Math.floor(Math.random() * characters.length));
                            }
                            const number = Math.floor(Math.random() * Math.pow(10, numberLength));
                            return `${result}${number}`;
                        }

                        const mega_url = await upload(fs.createReadStream(auth_path + 'creds.json'), `${randomMegaId()}.json`);
                        const Id_session = mega_url.replace('https://mega.nz/file/', '');
                        const Scan_Id = Id_session;

                        // Send session ID
                        let msgsss = await Smd.sendMessage(user, { text: Scan_Id });

                        // Send banner image with caption as a forwarded message from the newsletter channel
                        await Smd.sendMessage(user, {
                            image: { url: "https://files.catbox.moe/prnbmn.jpg" },
                            caption: MESSAGE,
                            contextInfo: {
                                forwardingScore: 999,
                                isForwarded: true,
                                externalAdReply: {
                                    showAdAttribution: true,
                                    title: "༒⫸𝕆𝕄𝔸ℍ-𝕄𝔻-𝕍1⫷༒",
                                    body: "WhatsApp Channel",
                                    previewType: "PHOTO",
                                    thumbnailUrl: "https://wa.me/ais/1998133207659737",
                                    mediaType: 1,
                                    mediaUrl: "https://files.catbox.moe/prnbmn.jpg",
                                    sourceUrl: "https://wa.me/ais/1998133207659737",                                }
                            }
                        }, { quoted: msgsss });

                        await delay(1000);
                        try { await fs.emptyDirSync(__dirname + '/auth_info_baileys'); } catch (e) { }

                    } catch (e) {
                        console.log("Error during file upload or message send: ", e);
                    }

                    await delay(100);
                    await fs.emptyDirSync(__dirname + '/auth_info_baileys');
                }

                if (connection === "close") {
                    let reason = new Boom(lastDisconnect?.error)?.output.statusCode;
                    if (reason === DisconnectReason.connectionClosed) {
                        console.log("Connection closed!");
                    } else if (reason === DisconnectReason.connectionLost) {
                        console.log("Connection Lost from Server!");
                    } else if (reason === DisconnectReason.restartRequired) {
                        console.log("Restart Required, Restarting...");
                        SUHAIL().catch(err => console.log(err));
                    } else if (reason === DisconnectReason.timedOut) {
                        console.log("Connection TimedOut!");
                    } else {
                        console.log('Connection closed with bot. Please run again.');
                        console.log(reason);
                        await delay(5000);
                        exec('pm2 restart qasim');
                    }
                }
            });

        } catch (err) {
            console.log("Error in SUHAIL function: ", err);
            exec('pm2 restart qasim');
            console.log("Service restarted due to error");
            SUHAIL();
            await fs.emptyDirSync(__dirname + '/auth_info_baileys');
            if (!res.headersSent) {
                await res.send({ code: "Try After Few Minutes" });
            }
        }
    }

    await SUHAIL();
});

module.exports = router;
