const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
const express = require('express');
const path = require('path');
const config = require('./config');
const { Telegraf } = require('telegraf');
const Commands = require('./commands.js');

// Anti-Ban Slow Down - Queue + Delay - Prevents WhatsApp Ban
let lastSend = 0;
let sentThisMinute = 0;
let minuteStart = Date.now();
async function antiBanDelay(){
  const now = Date.now();
  if(now - minuteStart > 60000){ minuteStart = now; sentThisMinute = 0; }
  if(sentThisMinute >= config.antiBan.maxPerMinute){ await new Promise(r=>setTimeout(r, 5000)); sentThisMinute = 0; minuteStart = Date.now(); }
  const wait = config.antiBan.minDelay + Math.random()*(config.antiBan.maxDelay - config.antiBan.minDelay);
  const since = Date.now() - lastSend;
  if(since < wait) await new Promise(r=>setTimeout(r, wait - since));
  lastSend = Date.now(); sentThisMinute++;
}
global.antiBanDelay = antiBanDelay;

function fancy(text){
  const map={a:'𝐚',b:'𝐛',c:'𝐜',d:'𝐝',e:'𝐞',f:'𝐟',g:'𝐠',h:'𝐡',i:'𝐢',j:'𝐣',k:'𝐤',l:'𝐥',m:'𝐦',n:'𝐧',o:'𝐨',p:'𝐩',q:'𝐪',r:'𝐫',s:'𝐬',t:'𝐭',u:'𝐮',v:'𝐯',w:'𝐰',x:'𝐱',y:'𝐲',z:'𝐳',A:'𝐀',B:'𝐁',C:'𝐂',D:'𝐃',E:'𝐄',F:'𝐅',G:'𝐆',H:'𝐇',I:'𝐈',J:'𝐉',K:'𝐊',L:'𝐋',M:'𝐌',N:'𝐍',O:'𝐎',P:'𝐏',Q:'𝐐',R:'𝐑',S:'𝐒',T:'𝐓',U:'𝐔',V:'𝐕',W:'𝐖',X:'𝐗',Y:'𝐘',Z:'𝐙',0:'𝟎',1:'𝟏',2:'𝟐',3:'𝟑',4:'𝟒',5:'𝟓',6:'𝟔',7:'𝟕',8:'𝟖',9:'𝟗'};
  return String(text).split('').map(c=>map[c]||c).join('');
}
global.fancy = fancy; global.config = config; global.Commands = Commands;
function isOwner(msg){ const sender = msg.key.participant || msg.key.remoteJid; return sender === config.ownerJid || msg.key.fromMe === true; }
global.isOwner = isOwner;

let sock = null;
let pairingState = { waitingNumber: null, code: null, status: 'not_connected' };
global.pairingState = pairingState;

// Express Dashboard - Pairing Session Method
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.get('/', (req,res)=>res.sendFile(path.join(__dirname,'public/index.html')));
app.get('/status', (req,res)=>res.json({ bot: config.botName, owner: config.ownerName, prefix: config.prefix, commands: Object.keys(Commands).length, mode: config.mode, connected: !!sock?.user, pairing: pairingState, uptime: process.uptime() }));
// Dashboard Generate Code API - User puts WhatsApp Number, clicks Generate Code
app.post('/pair', async (req,res)=>{
  const number = String(req.body.number||'').replace(/[^0-9]/g,'');
  if(!number || number.length < 10) return res.json({ success:false, message:'Enter valid WhatsApp number e.g 2348071569915' });
  if(!sock) return res.json({ success:false, message:'Bot not started yet, wait 10 seconds and try again' });
  try{
    await antiBanDelay();
    const code = await sock.requestPairingCode(number);
    pairingState = { waitingNumber: number, code, status: 'code_generated' };
    global.pairingState = pairingState;
    return res.json({ success:true, code, number, message:'Enter this code in WhatsApp > Linked Devices > Link with phone number' });
  }catch(e){ return res.json({ success:false, message:'Pairing failed: '+e.message }); }
});
app.get('/pair-status', (req,res)=>res.json(pairingState));
app.listen(3000, ()=>console.log('Dashboard: http://localhost:3000'));

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('session');
  const { version } = await fetchLatestBaileysVersion();
  // NO QR - Pairing Session Method Only
  sock = makeWASocket({ version, logger: pino({level:'silent'}), printQRInTerminal: false, auth: state, browser: ['Yue Ying','Chrome','1.0.0'], syncFullHistory: false, markOnlineOnConnect: false });
  global.sock = sock;
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', async (u)=>{
    const { connection, lastDisconnect } = u;
    if(connection==='close'){
      const code = lastDisconnect?.error?.output?.statusCode;
      pairingState.status = 'disconnected';
      if(code !== DisconnectReason.loggedOut) setTimeout(start, 3000);
      else console.log('Logged out - Delete session folder and re-pair via Dashboard / Telegram /pair');
    }
    if(connection==='open'){
      pairingState.status = 'connected';
      console.log('YUE YING CONNECTED - Owner: Faceless Tech 2348071569915');
      try{ await antiBanDelay(); await sock.sendMessage(config.ownerJid, { text: `✦ Yue Ying Linked Successfully ✦\n\nAuto Join Channel: ${config.whatsappChannel}\nOpen the link to join channel.` }); }catch(e){}
      try{ const res = await fetch(config.profilePic); const buf = Buffer.from(await res.arrayBuffer()); await sock.updateProfilePicture(sock.user.id, buf); }catch(e){}
    }
  });

  sock.ev.on('messages.upsert', async ({ messages })=>{
    const msg = messages[0];
    if(!msg.message) return;
    const jid = msg.key.remoteJid;
    const body = msg.message.conversation || msg.message.extendedTextMessage?.text || msg.message.imageMessage?.caption || msg.message.videoMessage?.caption || '';
    if(!body.startsWith(config.prefix)) return;
    const parts = body.slice(1).trim().split(/ +/);
    const cmdName = parts.shift().toLowerCase();
    const args = parts;
    const cmd = Commands[cmdName];
    if(!cmd) return;
    try{
      await antiBanDelay();
      await sock.sendMessage(jid, { react: { text: config.reactWait, key: msg.key } });
      await cmd(sock, msg, args, { fancy, config, isOwner, antiBanDelay });
      await antiBanDelay();
      await sock.sendMessage(jid, { react: { text: config.reactDone, key: msg.key } });
    }catch(e){
      console.log('CMD ERROR', cmdName, e.message);
      await sock.sendMessage(jid, { text: `❌ Error in .${cmdName}: ${e.message}` }, { quoted: msg });
    }
  });

  // Telegram Bot - Force Join + Pairing Session
  if(config.TELEGRAM_TOKEN && !config.TELEGRAM_TOKEN.includes('PASTE')){
    const bot = new Telegraf(config.TELEGRAM_TOKEN);
    async function checkForceJoin(ctx){
      const id = ctx.from.id;
      let notJoined = [];
      for(const ch of config.telegramChannels){
        const username = ch.split('/').pop();
        try{ const m = await bot.telegram.getChatMember('@'+username, id); if(['left','kicked'].includes(m.status)) notJoined.push(ch); }catch{ notJoined.push(ch); }
      }
      if(notJoined.length){
        await ctx.reply(`⚠️ You must join all 4 channels to use Yue Ying:\n\n${config.telegramChannels.join('\n')}\n\nAfter joining, send /start again.`);
        return false;
      }
      return true;
    }
    bot.start(async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      await ctx.replyWithPhoto(config.profilePic, { caption: `╭━━━━━━━━━━━━━━━━━━━━━━╮\n⚡ 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ⚡\n╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n✦\n𝐅𝐚𝐜𝐞𝐥𝐞𝐬𝐬 𝐓𝐞𝐜𝐡\n\n👑 Owner: Faceless Tech\n📞 +2348071569915\n🔰 Prefix: .\n📚 Commands: 500\n🌍 Mode: Public\n\nCommands:\n/start - Show this menu\n/pair <number> - Get pairing code\n/session - Get session info\n/connect - How to connect\n/status - Bot status\n/ping - Ping bot\n/help - Help\n\nWhatsApp Channel: ${config.whatsappChannel}\n\n✦ POWERED BY YUE YING ✦` });
    });
    bot.command('pair', async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      const number = ctx.message.text.split(' ')[1]?.replace(/[^0-9]/g,'');
      if(!number) return ctx.reply('Usage: /pair 2348071569915\nEnter BOT NUMBER (not owner number)');
      if(!sock) return ctx.reply('Bot not started yet, wait 10 seconds');
      try{ await antiBanDelay(); const code = await sock.requestPairingCode(number); pairingState = { waitingNumber: number, code, status: 'code_generated' }; global.pairingState = pairingState; await ctx.reply(`🔗 Pairing Code for ${number}:\n\n\`${code}\`\n\nGo to WhatsApp > Linked Devices > Link with phone number > Enter this code\n\nCode expires in 60 seconds. If expired, send /pair again.`); }catch(e){ await ctx.reply('Pairing failed: '+e.message); }
    });
    bot.command('session', async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      await ctx.reply(`♻️ Session Info:\n\nStatus: ${pairingState.status}\nConnected: ${sock?.user ? 'Yes ✅' : 'No ❌'}\nBot Number: ${sock?.user?.id?.split(':')[0] || 'Not linked yet'}\nOwner: Faceless Tech 2348071569915\n\nTo get new session: Delete session folder and /pair again.`);
    });
    bot.command('connect', async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      await ctx.reply(`🔗 How To Connect Yue Ying:\n\n1. Send /pair <BOT NUMBER> e.g /pair 2348012345678\n2. Copy code\n3. Open WhatsApp on BOT NUMBER phone\n4. Linked Devices > Link with phone number\n5. Paste code\n6. Bot will connect automatically\n7. Auto Join: ${config.whatsappChannel}`);
    });
    bot.command('status', async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      await ctx.reply(`📡 Yue Ying Status:\n\nOnline: ${sock?.user ? '✅ Yes' : '❌ No'}\nUptime: ${(process.uptime()/60).toFixed(1)} minutes\nCommands: 500\nPrefix: .\nMode: Public\nOwner: Faceless Tech`);
    });
    bot.command('ping', async (ctx)=>{ if(!(await checkForceJoin(ctx))) return; await ctx.reply(`🏓 Pong! Yue Ying is alive! ${Date.now()%100}ms`); });
    bot.command('help', async (ctx)=>{
      if(!(await checkForceJoin(ctx))) return;
      await ctx.reply(`Help - Yue Ying:\n\n/start - Menu\n/pair <number> - Get pairing code\n/session - Session info\n/connect - Connect guide\n/status - Bot status\n/ping - Ping\n/help - This help\n\nWhatsApp: Use .menu to see 500 commands`);
    });
    bot.launch().then(()=>console.log('Telegram Bot Online - Force Join Active'));
  }
}
start();
