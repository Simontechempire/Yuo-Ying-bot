const { Telegraf, Markup } = require('telegraf');
const fs = require('fs');
let config;
try{ config = require('./config'); }catch{ try{ config = require('./settings'); }catch{ config = {}; } }
const TOKEN = config.TELEGRAM_TOKEN || config.telegramToken || process.env.TELEGRAM_TOKEN;
if(!TOKEN || TOKEN.includes('PASTE')){ console.log('Telegram TOKEN missing - Paste it in config.js'); module.exports = null; return; }
const bot = new Telegraf(TOKEN);
const CHANNELS = [
  { name:'Channel 1', link:'https://t.me/nayalovebotupdate', username:'@nayalovebotupdate' },
  { name:'Channel 2', link:'https://t.me/simontech2027', username:'@simontech2027' },
  { name:'Channel 3', link:'https://t.me/queenbackupchannel', username:'@queenbackupchannel' },
  { name:'Channel 4', link:'https://t.me/yuoying', username:'@yuoying' },
];
async function checkForceJoin(ctx){
  const id = ctx.from.id; let notJoined=[];
  for(const ch of CHANNELS){
    try{ const m = await bot.telegram.getChatMember(ch.username, id); if(['left','kicked'].includes(m.status)) notJoined.push(ch); }catch{ notJoined.push(ch); }
  }
  if(notJoined.length){
    await ctx.reply(`⚠️ You Must Join All 4 Channels To Use Yue Ying`, { ...Markup.inlineKeyboard([...notJoined.map(c=>[Markup.button.url(`📢 Join ${c.name}`, c.link)]), [Markup.button.callback('✅ I Joined - Check Again','check_join')]]) });
    return false;
  }
  return true;
}
function mainMenu(){ return Markup.inlineKeyboard([[Markup.button.callback('🔗 Pair / Connect','menu_pair'), Markup.button.callback('📡 Status','menu_status')], [Markup.button.callback('♻️ Session','menu_session'), Markup.button.callback('❌ Depair','menu_depair')], [Markup.button.callback('🏓 Ping','menu_ping'), Markup.button.callback('❓ Help','menu_help')]]); }
function backMenu(){ return Markup.inlineKeyboard([[Markup.button.callback('⬅️ Back To Menu','menu_back')]]); }
bot.start(async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; await ctx.replyWithPhoto('https://i.postimg.cc/XvfKDpCV/file-00000000f0a081f4b2317f3292ed0b18.png', { caption:`╭━━━━━━━━━━━━━━━━━━━━━━╮\n⚡ 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ⚡\n╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n✦\n𝐅𝐚𝐜𝐞𝐥𝐞𝐬𝐬 𝐓𝐞𝐜𝐡\n\n👑 Owner: Faceless Tech\n📞 +2348071569915\n🔰 Prefix: .\n📚 Commands: 500\n\nSelect below 👇`, ...mainMenu() }); });
bot.action('check_join', async(ctx)=>{ await ctx.answerCbQuery(); if(!(await checkForceJoin(ctx))) return; await ctx.reply('✅ All joined! Welcome to Yue Ying.', mainMenu()); });
bot.action('menu_back', async(ctx)=>{ await ctx.answerCbQuery(); await ctx.editMessageText('✦ Yue Ying Menu - Select 👇', mainMenu()); });
bot.action('menu_pair', async(ctx)=>{ await ctx.answerCbQuery(); await ctx.reply(`🔗 Pair / Connect\n\nSend:\n\`/pair 2348071569915\`\n\nReplace with BOT NUMBER.`, {parse_mode:'Markdown', ...backMenu()}); });
bot.action('menu_status', async(ctx)=>{ await ctx.answerCbQuery(); const s=global.sock; await ctx.reply(`📡 Status\nOnline: ${s?.user?'✅ Yes':'❌ No'}\nBot: ${s?.user?.id?.split(':')[0]||'Not linked'}\nUptime: ${(process.uptime()/60).toFixed(1)} min\nCommands: 500`, {parse_mode:'Markdown', ...backMenu()}); });
bot.action('menu_session', async(ctx)=>{ await ctx.answerCbQuery(); const s=global.sock; await ctx.reply(`♻️ Session\nStatus: ${global.connectionStatus||'not_connected'}\nConnected: ${s?.user?'Yes ✅':'No ❌'}\nOwner: Faceless Tech`, {parse_mode:'Markdown', ...backMenu()}); });
bot.action('menu_depair', async(ctx)=>{ await ctx.answerCbQuery(); await ctx.reply(`❌ Depair\nSend /depair to confirm logout`, {parse_mode:'Markdown', ...backMenu()}); });
bot.action('menu_ping', async(ctx)=>{ await ctx.answerCbQuery(); await ctx.reply(`🏓 Pong! ${Date.now()%100}ms`, backMenu()); });
bot.action('menu_help', async(ctx)=>{ await ctx.answerCbQuery(); await ctx.reply(`❓ Help\n/start - Menu\n/pair <number> - Pairing code\n/connect <number> - Same as /pair\n/session - Session\n/depair - Logout\n/status - Status\n/ping - Ping\n/help - Help`, {parse_mode:'Markdown', ...backMenu()}); });
bot.command('pair', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; const num=ctx.message.text.split(' ')[1]?.replace(/[^0-9]/g,''); if(!num) return ctx.reply('Usage: /pair 2348071569915', backMenu()); const s=global.sock; if(!s) return ctx.reply('Bot starting, wait 10s'); try{ const code=await s.requestPairingCode(num); global.pairingCode=code; await ctx.reply(`🔗 Code for ${num}:\n\n\`${code}\`\n\nWhatsApp > Linked Devices > Link with phone number > Enter code`, {parse_mode:'Markdown', ...backMenu()}); }catch(e){ await ctx.reply('❌ Failed: '+e.message); } });
bot.command('connect', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; const num=ctx.message.text.split(' ')[1]?.replace(/[^0-9]/g,''); if(!num) return ctx.reply('Usage: /connect 2348071569915', backMenu()); const s=global.sock; if(!s) return ctx.reply('Bot starting, wait 10s'); try{ const code=await s.requestPairingCode(num); global.pairingCode=code; await ctx.reply(`🔗 Connect Code for ${num}:\n\n\`${code}\`\n\nWhatsApp > Linked Devices > Link with phone number`, {parse_mode:'Markdown', ...backMenu()}); }catch(e){ await ctx.reply('❌ Failed: '+e.message); } });
bot.command('session', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; const s=global.sock; await ctx.reply(`♻️ Session\nStatus: ${global.connectionStatus}\nConnected: ${s?.user?'Yes ✅':'No ❌'}\nBot: ${s?.user?.id?.split(':')[0]||'Not linked'}`, {parse_mode:'Markdown', ...backMenu()}); });
bot.command('depair', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; try{ if(global.sock) await global.sock.logout().catch(()=>{}); if(fs.existsSync('./session')) fs.rmSync('./session',{recursive:true,force:true}); await ctx.reply('✅ Depaired! Session deleted. Send /pair <number> to link again.', backMenu()); setTimeout(()=>process.exit(0),2000); }catch(e){ await ctx.reply('❌ Depair failed: '+e.message); } });
bot.command('status', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; const s=global.sock; await ctx.reply(`📡 Status\nOnline: ${s?.user?'✅ Yes':'❌ No'}\nUptime: ${(process.uptime()/60).toFixed(1)} min\nCommands: 500`, {parse_mode:'Markdown', ...backMenu()}); });
bot.command('ping', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; await ctx.reply(`🏓 Pong! ${Date.now()%100}ms`, backMenu()); });
bot.command('help', async(ctx)=>{ if(!(await checkForceJoin(ctx))) return; await ctx.reply(`❓ Help\n/start - Menu\n/pair <number> - Pairing code\n/connect <number> - Same as /pair\n/session - Session\n/depair - Logout\n/status - Status\n/ping - Ping\n/help - Help`, {parse_mode:'Markdown', ...backMenu()}); });
bot.launch().then(()=>console.log('Telegram Bot ONLINE - Menu + Force Join')).catch(e=>console.log('Telegram ERROR: '+e.message));
module.exports = bot;
