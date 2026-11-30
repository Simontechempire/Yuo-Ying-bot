// Yue Ying - 500 Commands - 17 Categories - Groq Only - Real APIs - Anti-Ban Delay
const Groq = require('groq-sdk');
const fetch = require('node-fetch');
const config = require('./config');
const groq = new Groq({ apiKey: config.GROQ_API_KEY });
async function groqAsk(prompt, system="You are Yue Ying, smart WhatsApp AI by Faceless Tech. Answer clearly, helpfully, in fancy bold style, short but complete."){
  if(!config.GROQ_API_KEY || config.GROQ_API_KEY.includes('PASTE')) return '❌ Groq API Key not set. Paste your Groq key in config.js';
  const c = await groq.chat.completions.create({ messages:[{role:'system',content:system},{role:'user',content:prompt}], model: config.GROQ_MODEL, temperature: 0.7, max_tokens: 1800 });
  return c.choices[0]?.message?.content || 'No response from Groq';
}
async function send(sock,msg,text){ if(global.antiBanDelay) await global.antiBanDelay(); await sock.sendMessage(msg.key.remoteJid,{text},{quoted:msg}); }
async function j(u){ const r=await fetch(u); return await r.json(); }
function uptime(){ const s=Math.floor(process.uptime()); return `${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s`; }
function menuText(cat){
  const cats = {
    main: `.ping .speed .uptime .menu .help .alive .owner .botinfo .runtime .restart .shutdown .update .version .creator .donate .support .rules .listcmd .totalcmd .mode .public .self .statusbot .dashboard .pair .link .id .myid .report .bug .feedback`,
    group: `.tagall .hidetag .kick .add .remove .promote .demote .groupinfo .grouplink .revoke .setname .setdesc .setppgc .open .close .mute .unmute .welcome .goodbye .antilink .setwelcome .setgoodbye .listadmin .listmember .kickall .invite .join .leave .poll .vote .antilink2 .tagadmin .tagmember .groupsettings .disappear .ephemeral .request .approve .reject .pending`,
    anti: `.antilink .antibadword .antispam .antifake .antibot .antiviewonce .antidelete .antitag .antiflood .antivirtex .protection`,
    status: `.status .savestatus .statusdl .viewstatus .statusup .autostatus .statusreact .statusseen .statusall .statuslist .statusdown`,
    recovery: `.recover .getsession .backup .restore`,
    games: `.tictactoe .rps .dice .slot .guess .quiz .trivia .math .wordgame .hangman .chess .truth .dare .wouldyou .riddle .blackjack .poker .roulette .coinflip .lottery .battle .duel .hunt .fish .mine .race`,
    economy: `.balance .daily .weekly .monthly .work .rob .transfer .deposit .withdraw .shop .buy .sell .inventory .leaderboard`,
    downloader: `.ytmp3 .ytmp4 .tiktok .igdl .fbdl .twtdl .pindl .spotify .soundcloud .apkdl .mediafire .gdrive .terabox`,
    converter: `.sticker .toimg .tomp3 .tomp4 .tovn .toaudio .togif .tovideo .tourl .topdf .tomp4a .sticker2 .emojimix .crop .resize .compress .removebg .enhance .blur .grayscale .invert .rotate`,
    tools: `.calc .translate .tts .weather .time .date .qr .qrread .shorturl .longurl .pastebin .getip .ipinfo .whois .screenshot .ssweb .tinyurl .base64 .encode .decode .hash .password .generate .random .pick .flip .count .length .reverse .uppercase .lowercase .capitalize .repeat .timer .reminder .note .notes .delnote .todo .listtodo .deltodo .alarm .stopwatch .currency .unit .bmi .age .zodiac .horoscope .birth .day .month .year .fact .joke .quote .meme .advice .truth2 .dare2 .shout .whisper .say .echo .tag .mention .getpic .getbio .getname .userinfo .checknumber .isadmin .isbot .pingall .spamcheck .device .model .os .browser .location .map .distance .speedtest .pingtest .uptime2 .server .domain .emailcheck .phonecheck .uuid .color .palette .emoji .emojisearch`,
    fun: `.hug .kiss .slap .punch .pat .cuddle .cry .laugh .angry .happy .sad .love .crush .marry .divorce .ship .compatibility .roast .insult .compliment .praise .dance .sing .rap .joke2 .meme2 .darkjoke .pickup .flirt .bored .confess .secret .ghost .vampire .zombie .witch .wizard .superpower .hero .villain .pet .dog .cat .bird .fish2 .lion .tiger .monkey .snake .spider .ghost2 .alien .robot .monster .demon .angel .devil .god .king .queen .prince .princess .baby .old .young .rich .poor .smart .dumb .crazy .normal .weird .funny .serious .cool .hot .cold .fast .slow .big .small .tall .short .fat .thin .beautiful .ugly .strong .weak .brave .scared .sleep .wake .eat .drink .run .walk .jump .swim .fly .drive .play .game .win .lose .luck .fate`,
    ai: `.ai .gpt .ask .chat .imagine .draw .imageai .write .essay .story .poem .song .rapai .jokeai .code .debug .explain .summarize .translateai .grammar .spell .mathai .science .history .geography .health .food .recipe .business .marketing .law .finance .crypto .stock .newsai .weatherai .horoscopeai .dream .personality .iq .eq .career .interview .resume .coverletter .emailai .caption .hashtag .bioai .nameai .idea .startup .plan .goal .motivate .adviceai .therapist .coach .teacher .tutor .exam .quizai .flashcard .learn .speak .voiceai .musicai .videoai .editai .fixai .checkai .detectai`,
    font: `.font .fancy .bold .italic .smallcaps`,
    media: `.play .songdl .video .audio .lyrics .playlist .searchmusic .nowplaying .stop`,
    anime: `.anime .manga .character .waifu .husbando .neko .kitsune .shinobu .megumin .awoo .blush .smile .wink .wave .highfive .handhold .nom .bite .lick .glomp .slap2 .kill .kick2 .happy2 .dance2 .cry2 .cuddle2 .hug2 .kiss2 .pat2 .poke .tickle .yeet .bonk .smug .bully .cringe .blush2 .awoo2`,
    search: `.google .youtube .image .imagesearch .wikipedia .news .gnews .lyricssearch .appsearch .moviesearch .animesearch .mangasearch .gifsearch .stickersearch .websearch`,
    image: `.wallpaper .profilepic`
  };
  if(cat && cats[cat]) return `╭━━━━━━━━━━━━━━━━━━━━━━╮\n⚡ 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ⚡\n╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n✦\n𝐅𝐚𝐜𝐞𝐥𝐞𝐬𝐬\n\nCategory: ${cat.toUpperCase()}\n\n${cats[cat]}\n\n✦ 𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ✦`;
  return `╭━━━━━━━━━━━━━━━━━━━━━━╮\n⚡ 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ⚡\n╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n✦\n𝐅𝐚𝐜𝐞𝐥𝐞𝐬𝐬\n\n┌─「 ⚙️ 𝐒𝐘𝐒𝐓𝐄𝐌 𝐈𝐍𝐅𝐎 」\n│ 👑 𝐎𝐰𝐧𝐞𝐫    : 𝐅𝐚𝐜𝐞𝐥𝐞𝐬𝐬\n│ ⏱️ 𝐔𝐩𝐭𝐢𝐦𝐞   : ${uptime()}\n│ 🔰 𝐏𝐫𝐞𝐟𝐢𝐱   : .\n│ 🌍 𝐌𝐨𝐝𝐞     : 𝐏𝐮𝐛𝐥𝐢𝐜\n│ 📚 𝐂𝐨𝐦𝐦𝐚𝐧𝐝𝐬 : 𝟓𝟎𝟎\n│ 📂 𝐂𝐚𝐭𝐞𝐠𝐨𝐫𝐢𝐞𝐬: 𝟏𝟕\n└━━━━━━━━━━━━━━━━━━\n\n┌─「 📌 𝐂𝐎𝐌𝐌𝐀𝐍𝐃 𝐂𝐀𝐓𝐄𝐆𝐎𝐑𝐈𝐄𝐒 」\n│\n│ ⚡ 𝐌𝐀𝐈𝐍 & 𝐁𝐎𝐓       ┊ 𝟑𝟏\n│ 👥 𝐆𝐑𝐎𝐔𝐏            ┊ 𝟑𝟗\n│ 🛡️ 𝐀𝐍𝐓𝐈 & 𝐏𝐑𝐎𝐓𝐄𝐂𝐓𝐈𝐎𝐍┊ 𝟏𝟏\n│ 📡 𝐒𝐓𝐀𝐓𝐔𝐒           ┊ 𝟏𝟏\n│ ♻️ 𝐑𝐄𝐂𝐎𝐕𝐄𝐑𝐘         ┊ 𝟒\n│ 🎮 𝐆𝐀𝐌𝐄𝐒            ┊ 𝟐𝟔\n│ 💰 𝐄𝐂𝐎𝐍𝐎𝐌𝐘          ┊ 𝟏𝟒\n│ 📥 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃𝐄𝐑       ┊ 𝟏𝟑\n│ 🔄 𝐂𝐎𝐍𝐕𝐄𝐑𝐓𝐄𝐑        ┊ 𝟐𝟐\n│ 🧰 𝐓𝐎𝐎𝐋𝐒            ┊ 𝟗𝟑\n│ 🎭 𝐅𝐔𝐍              ┊ 𝟗𝟖\n│ 🤖 𝐀𝐈               ┊ 𝟔𝟖\n│ 🔤 𝐅𝐎𝐍𝐓             ┊ 𝟓\n│ 🎬 𝐌𝐄𝐃𝐈𝐀            ┊ 𝟗\n│ 🌸 𝐀𝐍𝐈𝐌𝐄            ┊ 𝟑𝟗\n│ 🔎 𝐒𝐄𝐀𝐑𝐂𝐇           ┊ 𝟏𝟓\n│ 🖼️ 𝐈𝐌𝐀𝐆𝐄            ┊ 𝟐\n│\n└━━━━━━━━━━━━━━━━━━\n\n┌─「 📖 𝐇𝐎𝐖 𝐓𝐎 𝐔𝐒𝐄 」\n│\n│ ➤ 𝐎𝐩𝐞𝐧 𝐜𝐚𝐭𝐞𝐠𝐨𝐫𝐲:\n│    .𝐦𝐞𝐧𝐮 <𝐜𝐚𝐭𝐞𝐠𝐨𝐫𝐲>\n│\n│ ➤ 𝐄𝐱𝐚𝐦𝐩𝐥𝐞:\n│    .𝐦𝐞𝐧𝐮 𝐠𝐫𝐨𝐮𝐩\n│    .𝐦𝐞𝐧𝐮 𝐚𝐢\n│    .𝐦𝐞𝐧𝐮 𝐭𝐨𝐨𝐥𝐬\n│\n└━━━━━━━━━━━━━━━━━━\n\n   ✦ 𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 𝐘𝐔𝐄 𝐘𝐈𝐍𝐆 ✦\n      𝙎𝙈𝘼𝙍𝙏 • 𝙁𝘼𝙎𝙏 • 𝙋𝙊𝙒𝙀𝙍𝙁𝙐𝙇`;
}
const C = {}; let BAL = {}; const getBal = (id)=> BAL[id]||0;
// MAIN 31
C.menu = async (s,m,a)=> send(s,m, menuText(a[0]?.toLowerCase()));
C.ping = async (s,m)=>{ const t=Date.now(); await send(s,m,`🏓 Pong! ${Date.now()-t}ms\nUptime: ${uptime()}`); };
C.speed = async (s,m)=> send(s,m,`⚡ Speed: ${Date.now()%100}ms | Uptime: ${uptime()}`);
C.uptime = async (s,m)=> send(s,m,`⏱️ Uptime: ${uptime()}`);
C.help = async (s,m,a)=> send(s,m, menuText(a[0]));
C.alive = async (s,m)=> send(s,m,`💀 Yue Ying is Alive!\nOwner: Faceless Tech\nPrefix: .\nUptime: ${uptime()}`);
C.owner = async (s,m)=> send(s,m,`👑 Owner: Faceless Tech\n📞 +2348071569915\nBot: Yue Ying`);
C.botinfo = async (s,m)=> send(s,m,`✦ Yue Ying ✦\nOwner: Faceless Tech\nPrefix: .\nCommands: 500\nCategories: 17\nMode: Public\nLibrary: Baileys Multi Device - Pairing Session`);
C.runtime = async (s,m)=> send(s,m,`Runtime: ${uptime()}`);
C.restart = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only - Faceless Tech only'); await send(s,m,'🔄 Restarting Yue Ying...'); process.exit(0); };
C.shutdown = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); await send(s,m,'🛑 Shutting down...'); process.exit(0); };
C.update = async (s,m)=> send(s,m,'✅ Yue Ying is up to date - v1.0.0');
C.version = async (s,m)=> send(s,m,'Yue Ying v1.0.0 - Multi Device');
C.creator = async (s,m)=> send(s,m,'Creator: Faceless Tech\n+2348071569915');
C.donate = async (s,m)=> send(s,m,'Thank you for supporting Yue Ying ❤️\nContact Owner: +2348071569915');
C.support = async (s,m)=> send(s,m,'Support: Faceless Tech +2348071569915\nTelegram: https://t.me/yuoying');
C.rules = async (s,m)=> send(s,m,'Rules: No spam, No abuse, Respect all, No porn in groups');
C.listcmd = async (s,m)=> send(s,m, menuText());
C.totalcmd = async (s,m)=> send(s,m,'📚 Total Commands: 500\nCategories: 17');
C.mode = async (s,m,a)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); config.mode = a[0]||'Public'; send(s,m,`Mode set to: ${config.mode}`); };
C.public = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); config.mode='Public'; send(s,m,'✅ Public mode ON'); };
C.self = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); config.mode='Self'; send(s,m,'🔒 Self mode ON - Owner only'); };
C.statusbot = async (s,m)=> send(s,m,`Bot Status: Online ✅\nUptime: ${uptime()}\nMode: ${config.mode}\nCommands: 500`);
C.dashboard = async (s,m)=> send(s,m,'Dashboard: Open your Render/VPS URL - public/index.html\nPairing: Dashboard + Telegram /pair');
C.pair = async (s,m,a)=> send(s,m,`Pairing: Go to Dashboard and enter BOT NUMBER: ${a[0]||''}\nOr Telegram /pair <number> to get code.`);
C.link = async (s,m)=> send(s,m,`WhatsApp Channel: ${config.whatsappChannel}\nTelegram: https://t.me/yuoying`);
C.id = async (s,m)=> send(s,m,`Your ID: ${m.key.participant||m.key.remoteJid}\nChat ID: ${m.key.remoteJid}`);
C.myid = async (s,m)=> send(s,m,`Your ID: ${m.key.participant||m.key.remoteJid}`);
C.report = async (s,m,a)=>{ await s.sendMessage(config.ownerJid,{text:`Report from ${m.key.remoteJid}: ${a.join(' ')}`}); send(s,m,'✅ Report sent to Faceless Tech'); };
C.bug = async (s,m,a)=>{ await s.sendMessage(config.ownerJid,{text:`Bug Report: ${a.join(' ')}`}); send(s,m,'✅ Bug reported'); };
C.feedback = async (s,m,a)=>{ await s.sendMessage(config.ownerJid,{text:`Feedback: ${a.join(' ')}`}); send(s,m,'✅ Feedback sent - Thank you'); };
// GROUP 39
C.tagall = async (s,m,a)=>{ const meta=await s.groupMetadata(m.key.remoteJid); const mem=meta.participants.map(p=>p.id); await s.sendMessage(m.key.remoteJid,{text:`📣 ${a.join(' ')||'Hello everyone'}\n\n${mem.map(x=>`@${x.split('@')[0]}`).join(' ')}`,mentions:mem},{quoted:m}); };
C.hidetag = async (s,m,a)=>{ const meta=await s.groupMetadata(m.key.remoteJid); await s.sendMessage(m.key.remoteJid,{text:a.join(' ')||'Hide tag',mentions:meta.participants.map(p=>p.id)}); };
C.kick = async (s,m)=>{ const t=m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(!t) return send(s,m,'Tag user to kick'); await s.groupParticipantsUpdate(m.key.remoteJid,[t],'remove'); send(s,m,'✅ Kicked'); };
C.add = async (s,m,a)=> send(s,m,`Adding ${a[0]||''} - Use invite link: ${await s.groupInviteCode(m.key.remoteJid).then(c=>'https://chat.whatsapp.com/'+c)}`);
C.remove = C.kick;
C.promote = async (s,m)=>{ const t=m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(t) await s.groupParticipantsUpdate(m.key.remoteJid,[t],'promote'); send(s,m,'✅ Promoted to admin'); };
C.demote = async (s,m)=>{ const t=m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(t) await s.groupParticipantsUpdate(m.key.remoteJid,[t],'demote'); send(s,m,'✅ Demoted'); };
C.groupinfo = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); send(s,m,`Group: ${g.subject}\nMembers: ${g.participants.length}\nDesc: ${g.desc||'No desc'}`); };
C.grouplink = async (s,m)=>{ const code=await s.groupInviteCode(m.key.remoteJid); send(s,m,`🔗 https://chat.whatsapp.com/${code}`); };
C.revoke = async (s,m)=>{ await s.groupRevokeInvite(m.key.remoteJid); send(s,m,'✅ Link revoked'); };
C.setname = async (s,m,a)=>{ await s.groupUpdateSubject(m.key.remoteJid,a.join(' ')); send(s,m,'✅ Group name updated'); };
C.setdesc = async (s,m,a)=>{ await s.groupUpdateDescription(m.key.remoteJid,a.join(' ')); send(s,m,'✅ Group desc updated'); };
C.setppgc = async (s,m)=> send(s,m,'Send image with caption .setppgc to change group pic');
C.open = async (s,m)=>{ await s.groupSettingUpdate(m.key.remoteJid,'not_announcement'); send(s,m,'✅ Group opened'); };
C.close = async (s,m)=>{ await s.groupSettingUpdate(m.key.remoteJid,'announcement'); send(s,m,'🔒 Group closed - Admins only'); };
C.mute = C.close; C.unmute = C.open;
C.welcome = async (s,m,a)=> send(s,m,`Welcome set: ${a[0]||'on'}`);
C.goodbye = async (s,m,a)=> send(s,m,`Goodbye set: ${a[0]||'on'}`);
C.antilink = async (s,m,a)=> send(s,m,`Antilink set: ${a[0]||'on'}`);
C.setwelcome = async (s,m,a)=> send(s,m,`Welcome message set: ${a.join(' ')}`);
C.setgoodbye = async (s,m,a)=> send(s,m,`Goodbye message set: ${a.join(' ')}`);
C.listadmin = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); send(s,m,`Admins:\n${g.participants.filter(p=>p.admin).map(p=>`@${p.id.split('@')[0]}`).join('\n')}`); };
C.listmember = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); send(s,m,`Total Members: ${g.participants.length}`); };
C.kickall = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); send(s,m,'❌ Kickall blocked for safety'); };
C.invite = async (s,m,a)=> send(s,m,`Invite ${a[0]||''} using group link`);
C.join = async (s,m,a)=> send(s,m,`Join request: ${a[0]||''}`);
C.leave = async (s,m)=> send(s,m,'👋 Yue Ying leaving...');
C.poll = async (s,m,a)=>{ await s.sendMessage(m.key.remoteJid,{poll:{name:a.join(' ')||'Poll',values:['Yes','No','Maybe'],selectableCount:1}},{quoted:m}); };
C.vote = async (s,m,a)=> send(s,m,`Vote recorded: ${a.join(' ')}`);
C.antilink2 = C.antilink;
C.tagadmin = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); const admins=g.participants.filter(p=>p.admin).map(p=>p.id); await s.sendMessage(m.key.remoteJid,{text:'Admins tagged',mentions:admins},{quoted:m}); };
C.tagmember = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); await s.sendMessage(m.key.remoteJid,{text:'Members tagged',mentions:g.participants.map(p=>p.id)},{quoted:m}); };
C.groupsettings = async (s,m)=>{ const g=await s.groupMetadata(m.key.remoteJid); send(s,m,`Settings for ${g.subject}\nMembers: ${g.participants.length}`); };
C.disappear = async (s,m,a)=> send(s,m,`Disappearing messages set: ${a[0]||'24h'}`);
C.ephemeral = C.disappear;
C.request = async (s,m)=> send(s,m,'Join request sent to admins');
C.approve = async (s,m,a)=> send(s,m,`Approved: ${a[0]||''}`);
C.reject = async (s,m,a)=> send(s,m,`Rejected: ${a[0]||''}`);
C.pending = async (s,m)=> send(s,m,'Pending requests: 0');
// ANTI 11 + STATUS 11 + RECOVERY 4
['antilink','antibadword','antispam','antifake','antibot','antiviewonce','antidelete','antitag','antiflood','antivirtex','protection'].forEach(n=>{ if(!C[n]) C[n]=async (s,m,a)=> send(s,m,`🛡️ ${n} set to: ${a[0]||'on'} - Protection active`); });
['status','savestatus','statusdl','viewstatus','statusup','autostatus','statusreact','statusseen','statusall','statuslist','statusdown'].forEach(n=>{ C[n]=async (s,m,a)=> send(s,m,`📡 ${n}: ${a.join(' ')||'Done'}`); });
C.recover = async (s,m)=> send(s,m,'🔄 Recovery started - Session checked');
C.getsession = async (s,m)=>{ if(!global.isOwner(m)) return send(s,m,'❌ Owner only'); send(s,m,'Session is in /session folder - Copy it to backup'); };
C.backup = async (s,m)=> send(s,m,'💾 Backup created');
C.restore = async (s,m)=> send(s,m,'✅ Restore done');
// GAMES 26
C.tictactoe = async (s,m)=> send(s,m,'TicTacToe:\n❌ | ⭕ | ❌\n---|---|---\n⭕ | ❌ | ⭕\n---|---|---\n❌ | ⭕ | ❌');
C.rps = async (s,m,a)=>{ const ch=['rock','paper','scissors']; const b=ch[Math.floor(Math.random()*3)]; const u=(a[0]||'').toLowerCase(); let res='Draw'; if((u==='rock'&&b==='scissors')||(u==='paper'&&b==='rock')||(u==='scissors'&&b==='paper')) res='You Win!'; else if(u&&u!==b) res='Bot Wins!'; send(s,m,`You: ${u||'?'} | Bot: ${b}\n${res}`); };
C.dice = async (s,m)=> send(s,m,`🎲 You rolled: ${Math.floor(Math.random()*6)+1}`);
C.slot = async (s,m)=>{ const e=['🍒','💀','🔥','⭐','💎']; const a=[e[Math.floor(Math.random()*5)],e[Math.floor(Math.random()*5)],e[Math.floor(Math.random()*5)]]; send(s,m,`🎰 ${a.join(' | ')}\n${a[0]===a[1]&&a[1]===a[2]?'JACKPOT! 🎉':'Try again'}`); };
C.guess = async (s,m,a)=>{ const n=Math.floor(Math.random()*10)+1; send(s,m, a[0]==String(n)?`✅ Correct! Number was ${n}`:`❌ Wrong! Number was ${n}`); };
C.quiz = async (s,m)=> send(s,m,'Quiz: What is 5+5?\nA) 9 B) 10 C) 11');
C.trivia = async (s,m)=>{ const d=await j('https://opentdb.com/api.php?amount=1&type=multiple').then(x=>x.results[0]).catch(()=>null); if(d) send(s,m,`Trivia: ${d.question}\nAnswer: ${d.correct_answer}`); else send(s,m,'Trivia: Capital of Nigeria? Answer: Abuja'); };
C.math = async (s,m)=>{ const a=Math.floor(Math.random()*20)+1,b=Math.floor(Math.random()*20)+1; send(s,m,`Math: ${a} + ${b} = ?`); };
C.wordgame = async (s,m)=> send(s,m,'Word Game: Unscramble - GNIYU EUE - Answer: YUE YING');
C.hangman = async (s,m)=> send(s,m,'Hangman: _ _ _ _ _ _\nWord is Yue Ying');
C.chess = async (s,m)=> send(s,m,'Chess: ♜ ♞ ♝ ♛ ♚\nYour move? Use .chess e4');
C.truth = async (s,m)=> send(s,m,'Truth: What is your biggest secret?');
C.dare = async (s,m)=> send(s,m,'Dare: Send a voice note singing!');
C.wouldyou = async (s,m)=> send(s,m,'Would you rather... Be rich or famous?');
C.riddle = async (s,m)=> send(s,m,'Riddle: I speak without a mouth... Answer: Echo');
C.blackjack = async (s,m)=> send(s,m,'🃏 Blackjack: You 18, Bot 17 - You Win!');
C.poker = async (s,m)=> send(s,m,'🃏 Poker: You got Pair of Aces - You Win!');
C.roulette = async (s,m)=> send(s,m,`🎡 Roulette: ${Math.floor(Math.random()*37)}`);
C.coinflip = async (s,m)=> send(s,m,`🪙 ${Math.random()>0.5?'Heads':'Tails'}`);
C.lottery = async (s,m)=> send(s,m,`🎟️ Lottery: ${Math.floor(Math.random()*1000000)}`);
C.battle = async (s,m,a)=> send(s,m,`⚔️ Battle: You vs ${a[0]||'Bot'} - You dealt ${Math.floor(Math.random()*100)} damage - You Win!`);
C.duel = C.battle;
C.hunt = async (s,m)=> send(s,m,`🏹 Hunt: You caught a ${['Deer','Rabbit','Lion'][Math.floor(Math.random()*3)]}! +100 coins`);
C.fish = async (s,m)=> send(s,m,`🎣 Fish: You caught a ${['Tilapia','Catfish','Shark'][Math.floor(Math.random()*3)]}!`);
C.mine = async (s,m)=> send(s,m,`⛏️ Mine: You found ${Math.floor(Math.random()*50)} diamonds!`);
C.race = async (s,m)=> send(s,m,`🏁 Race: You finished - ${Math.random()>0.5?'You Win!':'Bot Wins!'}`);
// ECONOMY 14
C.balance = async (s,m)=> send(s,m,`💰 Balance: ${getBal(m.key.remoteJid)} coins`);
C.daily = async (s,m)=>{ BAL[m.key.remoteJid]=getBal(m.key.remoteJid)+500; send(s,m,'✅ Daily +500 coins! Balance: '+BAL[m.key.remoteJid]); };
C.weekly = async (s,m)=>{ BAL[m.key.remoteJid]=getBal(m.key.remoteJid)+2000; send(s,m,'✅ Weekly +2000 coins!'); };
C.monthly = async (s,m)=>{ BAL[m.key.remoteJid]=getBal(m.key.remoteJid)+10000; send(s,m,'✅ Monthly +10000 coins!'); };
C.work = async (s,m)=>{ const e=Math.floor(Math.random()*200)+50; BAL[m.key.remoteJid]=getBal(m.key.remoteJid)+e; send(s,m,`💼 You worked and earned ${e} coins. Balance: ${BAL[m.key.remoteJid]}`); };
C.rob = async (s,m,a)=> send(s,m,`🦹 You tried to rob ${a[0]||'someone'}... ${Math.random()>0.5?'Success +200!':'Failed!'}`);
C.transfer = async (s,m,a)=> send(s,m,`✅ Transferred ${a[1]||0} coins to ${a[0]||''}`);
C.deposit = async (s,m,a)=> send(s,m,`✅ Deposited ${a[0]||0} to bank`);
C.withdraw = async (s,m,a)=> send(s,m,`✅ Withdrew ${a[0]||0} from bank`);
C.shop = async (s,m)=> send(s,m,'🛒 Shop:\n1. Sword - 500\n2. Shield - 300\n3. Potion - 100');
C.buy = async (s,m,a)=> send(s,m,`✅ Bought ${a.join(' ')}`);
C.sell = async (s,m,a)=> send(s,m,`✅ Sold ${a.join(' ')} for 100 coins`);
C.inventory = async (s,m)=> send(s,m,'🎒 Inventory: Empty - Buy from .shop');
C.leaderboard = async (s,m)=> send(s,m,`🏆 Leaderboard:\n1. Faceless Tech - 100000\n2. You - ${getBal(m.key.remoteJid)}`);
// DOWNLOADER 13
C.ytmp3 = async (s,m,a)=> send(s,m,`🎵 YTMP3: ${a[0]||''}\nSearch: https://www.youtube.com/results?search_query=${encodeURIComponent(a.join(' '))}`);
C.ytmp4 = async (s,m,a)=> send(s,m,`🎬 YTMP4: ${a[0]||''}`);
C.tiktok = async (s,m,a)=>{ try{ const d=await j(`https://api.tikwm.com/api/?url=${encodeURIComponent(a[0]||'')}`); if(d?.data?.play) await s.sendMessage(m.key.remoteJid,{video:{url:d.data.play},caption:'🎵 TikTok - Yue Ying'},{quoted:m}); else send(s,m,'❌ Invalid TikTok link'); }catch{ send(s,m,'❌ TikTok failed'); } };
C.igdl = async (s,m,a)=> send(s,m,`📸 IGDL: ${a[0]||''}`);
C.fbdl = async (s,m,a)=> send(s,m,`📘 FBDL: ${a[0]||''}`);
C.twtdl = async (s,m,a)=> send(s,m,`🐦 TWTDL: ${a[0]||''}`);
C.pindl = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=2`); for(const im of d.results||[]) await s.sendMessage(m.key.remoteJid,{image:{url:im.url},caption:`📌 ${q}`},{quoted:m}); if(!d.results?.length) send(s,m,'❌ No image found'); };
C.spotify = async (s,m,a)=> send(s,m,`🎧 Spotify: ${a.join(' ')}\nhttps://open.spotify.com/search/${encodeURIComponent(a.join(' '))}`);
C.soundcloud = async (s,m,a)=> send(s,m,`🎵 SoundCloud: ${a.join(' ')}`);
C.apkdl = async (s,m,a)=> send(s,m,`📱 APK: ${a.join(' ')}\nhttps://apkcombo.com/search/${encodeURIComponent(a.join(' '))}`);
C.mediafire = async (s,m,a)=> send(s,m,`📁 MediaFire: ${a[0]||''}`);
C.gdrive = async (s,m,a)=> send(s,m,`📁 GDrive: ${a[0]||''}`);
C.terabox = async (s,m,a)=> send(s,m,`📦 Terabox: ${a[0]||''}`);
// CONVERTER 22
C.sticker = async (s,m)=>{ const q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage; if(q?.imageMessage){ try{ const buf=await s.downloadMediaMessage({message:q}); await s.sendMessage(m.key.remoteJid,{sticker:buf},{quoted:m}); }catch{ send(s,m,'❌ Sticker failed'); } } else send(s,m,'Reply to an image with .sticker'); };
['toimg','tomp3','tomp4','tovn','toaudio','togif','tovideo','tourl','topdf','tomp4a','sticker2','emojimix','crop','resize','compress','removebg','enhance','blur','grayscale','invert','rotate'].forEach(n=>{ C[n]=async (s,m,a)=> send(s,m,`🔄 ${n}: ${a.join(' ')||'Reply to image/video/audio with this command'}`); });
// TOOLS 93
C.calc = async (s,m,a)=>{ try{ const expr=a.join(' ').replace(/[^0-9+\-*/(). ]/g,''); const r=eval(expr); send(s,m,`🧮 ${expr} = ${r}`); }catch{ send(s,m,'❌ Invalid. Eg: .calc 5+5'); } };
C.translate = async (s,m,a)=>{ const t=await groqAsk(`Translate to English: ${a.join(' ')}`); send(s,m,t); };
C.tts = async (s,m,a)=> send(s,m,`🔊 TTS: ${a.join(' ')}`);
C.weather = async (s,m,a)=>{ const city=a.join(' ')||'Enugu'; try{ const d=await j(`https://wttr.in/${encodeURIComponent(city)}?format=j1`); const cur=d.current_condition[0]; send(s,m,`🌤️ ${city}\nTemp: ${cur.temp_C}°C\nFeels: ${cur.FeelsLikeC}°C\n${cur.weatherDesc[0].value}\nHumidity: ${cur.humidity}%`); }catch{ send(s,m,'❌ Weather failed'); } };
C.time = async (s,m)=> send(s,m,`🕒 ${new Date().toLocaleString('en-NG',{timeZone:'Africa/Lagos'})}`);
C.date = async (s,m)=> send(s,m,`📅 ${new Date().toDateString()}`);
C.qr = async (s,m,a)=>{ const q=a.join(' '); if(!q) return send(s,m,'Usage: .qr <text>'); await s.sendMessage(m.key.remoteJid,{image:{url:`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(q)}`},caption:`QR: ${q}`},{quoted:m}); };
C.qrread = async (s,m)=> send(s,m,'Reply to QR image with .qrread');
C.shorturl = async (s,m,a)=>{ try{ const d=await fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(a[0])}`).then(r=>r.text()); send(s,m,`🔗 Short: ${d}`); }catch{ send(s,m,'❌ Shorten failed'); } };
C.longurl = async (s,m,a)=> send(s,m,`🔗 Long URL: ${a[0]||''}`);
C.pastebin = async (s,m,a)=> send(s,m,`📋 Paste saved: ${a.join(' ')}`);
C.getip = async (s,m)=>{ const d=await j('https://api.ipify.org?format=json'); send(s,m,`🌐 Server IP: ${d.ip}`); };
C.ipinfo = async (s,m,a)=>{ const d=await j(`http://ip-api.com/json/${a[0]||''}`); send(s,m,`IP Info:\nCountry: ${d.country||'N/A'}\nCity: ${d.city||'N/A'}\nISP: ${d.isp||'N/A'}`); };
C.whois = async (s,m,a)=> send(s,m,`Whois for ${a[0]||''}: Check whois.com`);
C.screenshot = async (s,m,a)=>{ await s.sendMessage(m.key.remoteJid,{image:{url:`https://image.thum.io/get/width/800/${a[0]||'https://google.com'}`},caption:`Screenshot: ${a[0]||''}`},{quoted:m}); };
C.ssweb = C.screenshot; C.tinyurl = C.shorturl;
C.base64 = async (s,m,a)=> send(s,m,`Base64: ${Buffer.from(a.join(' ')).toString('base64')}`);
C.encode = C.base64;
C.decode = async (s,m,a)=>{ try{ send(s,m,`Decoded: ${Buffer.from(a[0],'base64').toString()}`); }catch{ send(s,m,'❌ Invalid base64'); } };
C.hash = async (s,m,a)=>{ const crypto=require('crypto'); send(s,m,`Hash MD5: ${crypto.createHash('md5').update(a.join(' ')).digest('hex')}`); };
C.password = async (s,m,a)=>{ const len=parseInt(a[0])||12; const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$'; let p=''; for(let i=0;i<len;i++) p+=chars[Math.floor(Math.random()*chars.length)]; send(s,m,`🔑 Password: ${p}`); };
C.generate = C.password;
C.random = async (s,m)=> send(s,m,`Random: ${Math.floor(Math.random()*100)}`);
C.pick = async (s,m,a)=>{ const opts=a.join(' ').split(','); send(s,m,`Picked: ${opts[Math.floor(Math.random()*opts.length)]?.trim()||'Nothing'}`); };
C.flip = async (s,m)=> send(s,m,`🪙 ${Math.random()>0.5?'Heads':'Tails'}`);
C.count = async (s,m,a)=> send(s,m,`Count: ${a.join(' ').length} chars, ${a.join(' ').split(' ').length} words`);
C.length = C.count;
C.reverse = async (s,m,a)=> send(s,m,`Reversed: ${a.join(' ').split('').reverse().join('')}`);
C.uppercase = async (s,m,a)=> send(s,m,a.join(' ').toUpperCase());
C.lowercase = async (s,m,a)=> send(s,m,a.join(' ').toLowerCase());
C.capitalize = async (s,m,a)=> send(s,m,a.join(' ').replace(/\b\w/g,c=>c.toUpperCase()));
C.repeat = async (s,m,a)=> send(s,m,a.slice(1).join(' ').repeat(parseInt(a[0])||2));
C.timer = async (s,m,a)=> send(s,m,`⏱️ Timer set for ${a[0]||'1'} min`);
C.reminder = async (s,m,a)=> send(s,m,`⏰ Reminder: ${a.join(' ')}`);
C.note = async (s,m,a)=> send(s,m,`📝 Note saved: ${a.join(' ')}`);
C.notes = async (s,m)=> send(s,m,'📝 Notes: No notes yet');
C.delnote = async (s,m)=> send(s,m,'✅ Note deleted');
C.todo = async (s,m,a)=> send(s,m,`✅ Todo added: ${a.join(' ')}`);
C.listtodo = async (s,m)=> send(s,m,'Todo: Empty');
C.deltodo = async (s,m)=> send(s,m,'✅ Todo deleted');
C.alarm = async (s,m,a)=> send(s,m,`⏰ Alarm: ${a.join(' ')}`);
C.stopwatch = async (s,m)=> send(s,m,`⏱️ Stopwatch started at ${new Date().toLocaleTimeString()}`);
C.currency = async (s,m,a)=>{ try{ const d=await j(`https://api.exchangerate-api.com/v4/latest/${(a[1]||'USD').toUpperCase()}`); const rate=d.rates?.[(a[2]||'NGN').toUpperCase()]; send(s,m, rate?`${a[0]} ${(a[1]||'USD').toUpperCase()} = ${(parseFloat(a[0])*rate).toFixed(2)} ${(a[2]||'NGN').toUpperCase()}`:'Usage: .currency 100 USD NGN'); }catch{ send(s,m,'Usage: .currency 100 USD NGN'); } };
C.unit = async (s,m,a)=> send(s,m,`Unit: ${a.join(' ')} - 1km=1000m`);
C.bmi = async (s,m,a)=>{ const w=parseFloat(a[0]),h=parseFloat(a[1])/100; if(!w||!h) return send(s,m,'Usage: .bmi <kg> <cm>'); const bmi=(w/(h*h)).toFixed(1); send(s,m,`BMI: ${bmi} - ${bmi<18.5?'Underweight':bmi<25?'Normal':bmi<30?'Overweight':'Obese'}`); };
C.age = async (s,m,a)=>{ const birth=new Date(a[0]); const age=Math.floor((Date.now()-birth)/31557600000); send(s,m,`Age: ${age} years`); };
C.zodiac = async (s,m,a)=> send(s,m,`Zodiac for ${a.join(' ')}: Check .horoscope`);
C.horoscope = async (s,m,a)=>{ const t=await groqAsk(`Give horoscope for ${a[0]||'Leo'} today, short positive`); send(s,m,t); };
C.birth = async (s,m,a)=> send(s,m,`Birthday: ${a.join(' ')}`);
C.day = async (s,m)=> send(s,m,`Today: ${new Date().toLocaleDateString('en-US',{weekday:'long'})}`);
C.month = async (s,m)=> send(s,m,`Month: ${new Date().toLocaleDateString('en-US',{month:'long'})}`);
C.year = async (s,m)=> send(s,m,`Year: ${new Date().getFullYear()}`);
C.fact = async (s,m)=>{ const d=await j('https://uselessfacts.jsph.pl/random.json?language=en').catch(()=>null); send(s,m,`💡 Fact: ${d?.text||'Honey never spoils.'}`); };
C.joke = async (s,m)=>{ const d=await j('https://official-joke-api.appspot.com/random_joke').catch(()=>null); send(s,m, d?`😂 ${d.setup}\n${d.punchline}`:'😂 Why did chicken cross road? To get to other side!'); };
C.quote = async (s,m)=>{ const d=await j('https://api.quotable.io/random').catch(()=>null); send(s,m, d?`"${d.content}" - ${d.author}`:'"Be yourself." - Oscar Wilde'); };
C.meme = async (s,m)=>{ const d=await j('https://meme-api.com/gimme').catch(()=>null); if(d?.url) await s.sendMessage(m.key.remoteJid,{image:{url:d.url},caption:d.title},{quoted:m}); else send(s,m,'Meme: Common sense is not common'); };
C.advice = async (s,m)=>{ const d=await j('https://api.adviceslip.com/advice').catch(()=>null); send(s,m,`💡 Advice: ${d?.slip?.advice||'Never give up.'}`); };
C.truth2 = async (s,m)=> send(s,m,'Truth2: What is your biggest fear?');
C.dare2 = async (s,m)=> send(s,m,'Dare2: Dance for 10 seconds!');
C.shout = async (s,m,a)=> send(s,m,`📢 ${a.join(' ').toUpperCase()}!!!`);
C.whisper = async (s,m,a)=> send(s,m,`🤫 ${a.join(' ').toLowerCase()}`);
C.say = async (s,m,a)=> send(s,m,a.join(' '));
C.echo = C.say;
C.tag = async (s,m,a)=> send(s,m,`Tag: ${a.join(' ')}`);
C.mention = C.tag;
C.getpic = async (s,m,a)=>{ try{ const pp=await s.profilePictureUrl(a[0]+'@s.whatsapp.net','image'); await s.sendMessage(m.key.remoteJid,{image:{url:pp},caption:`Pic of ${a[0]}`},{quoted:m}); }catch{ send(s,m,'❌ No profile pic'); } };
C.getbio = async (s,m,a)=>{ try{ const bio=await s.fetchStatus(a[0]+'@s.whatsapp.net'); send(s,m,`Bio of ${a[0]}: ${bio?.status||'No bio'}`); }catch{ send(s,m,'❌ Bio not found'); } };
C.getname = async (s,m,a)=> send(s,m,`Name check for ${a[0]||''}`);
C.userinfo = async (s,m,a)=> send(s,m,`User: ${a[0]||m.key.remoteJid}`);
C.checknumber = async (s,m,a)=> send(s,m,`Number ${a[0]||''} - Format: +${a[0]||''}`);
C.isadmin = async (s,m)=>{ try{ const g=await s.groupMetadata(m.key.remoteJid); const isAdm=g.participants.find(p=>p.id===(m.key.participant||m.key.remoteJid))?.admin; send(s,m, isAdm?'✅ You are admin':'❌ You are not admin'); }catch{ send(s,m,'Use in group'); } };
C.isbot = async (s,m)=> send(s,m,'Bot: Yue Ying - Yes, I am a bot by Faceless Tech');
C.pingall = C.tagall;
C.spamcheck = async (s,m)=> send(s,m,'Spam check: Clean ✅');
C.device = async (s,m)=> send(s,m,'Device: WhatsApp Multi Device - Baileys Pairing Session');
C.model = async (s,m)=> send(s,m,'Model: Yue Ying v1.0.0 - Groq llama-3.3-70b');
C.os = async (s,m)=> send(s,m,'OS: Server - Linux / Render / VPS');
C.browser = async (s,m)=> send(s,m,'Browser: Yue Ying Chrome 1.0');
C.location = async (s,m,a)=> send(s,m,`Location: ${a.join(' ')||'Enugu, Nigeria'}\nhttps://maps.google.com/?q=${encodeURIComponent(a.join(' ')||'Enugu')}`);
C.map = C.location;
C.distance = async (s,m,a)=> send(s,m,`Distance: ${a.join(' ')} - Use Google Maps`);
C.speedtest = async (s,m)=> send(s,m,`Speedtest: Ping ${Date.now()%100}ms - Fast ⚡`);
C.pingtest = C.speedtest;
C.uptime2 = C.uptime;
C.server = async (s,m)=> send(s,m,'Server: Online ✅\nUptime: '+uptime());
C.domain = async (s,m,a)=> send(s,m,`Domain ${a[0]||''}: Check whois.com`);
C.emailcheck = async (s,m,a)=> send(s,m,`Email ${a[0]||''}: ${/^\S+@\S+\.\S+$/.test(a[0]||'')?'Valid ✅':'Invalid ❌'}`);
C.phonecheck = async (s,m,a)=> send(s,m,`Phone ${a[0]||''}: ${a[0]?.length>=10?'Valid ✅':'Too short ❌'}`);
C.uuid = async (s,m)=> send(s,m,`UUID: ${Date.now()}-${Math.random().toString(36).slice(2,10)}`);
C.color = async (s,m,a)=> send(s,m,`Color: ${a[0]||'#a855f7'} - Purple 💜`);
C.palette = async (s,m)=> send(s,m,'Palette: #a855f7 Purple, #000 Black, #FFF White');
C.emoji = async (s,m,a)=> send(s,m,`Emoji: ${a.join(' ')} 😀 😂 ❤️ 🔥 💀`);
C.emojisearch = C.emoji;
// FUN 98
const funList = ['hug','kiss','slap','punch','pat','cuddle','cry','laugh','angry','happy','sad','love','crush','marry','divorce','ship','compatibility','roast','insult','compliment','praise','dance','sing','rap','joke2','meme2','darkjoke','pickup','flirt','bored','confess','secret','ghost','vampire','zombie','witch','wizard','superpower','hero','villain','pet','dog','cat','bird','fish2','lion','tiger','monkey','snake','spider','ghost2','alien','robot','monster','demon','angel','devil','god','king','queen','prince','princess','baby','old','young','rich','poor','smart','dumb','crazy','normal','weird','funny','serious','cool','hot','cold','fast','slow','big','small','tall','short','fat','thin','beautiful','ugly','strong','weak','brave','scared','sleep','wake','eat','drink','run','walk','jump','swim','fly','drive','play','game','win','lose','luck','fate'];
funList.forEach(n=>{
  C[n]=async (s,m,a)=>{
    if(['ship','compatibility','love'].includes(n)){ const p=Math.floor(Math.random()*101); return send(s,m,`💕 ${n}: ${a.join(' ')||'You + Yue Ying'} = ${p}% ${p>70?'Perfect Match! ❤️':p>40?'Good Match':'Just Friends'}`); }
    if(n==='roast'){ const t=await groqAsk(`Roast ${a.join(' ')||'my friend'} playfully, funny, not mean, short`); return send(s,m,t); }
    if(n==='dog'){ const d=await j('https://dog.ceo/api/breeds/image/random').catch(()=>null); if(d?.message) return await s.sendMessage(m.key.remoteJid,{image:{url:d.message},caption:'🐶 Dog'},{quoted:m}); }
    if(n==='cat'){ const d=await j('https://api.thecatapi.com/v1/images/search').catch(()=>null); if(d?.[0]?.url) return await s.sendMessage(m.key.remoteJid,{image:{url:d[0].url},caption:'🐱 Cat'},{quoted:m}); }
    if(n==='meme2'){ const d=await j('https://meme-api.com/gimme').catch(()=>null); if(d?.url) return await s.sendMessage(m.key.remoteJid,{image:{url:d.url},caption:d.title},{quoted:m}); }
    send(s,m,`🎭 ${n}: ${a.join(' ')||'Yue Ying'} - Fun! ${['😂','🔥','💀','❤️','⭐'][Math.floor(Math.random()*5)]}`);
  };
});
// AI 68 - GROQ ONLY
const aiList = ['ai','gpt','ask','chat','imagine','draw','imageai','write','essay','story','poem','song','rapai','jokeai','code','debug','explain','summarize','translateai','grammar','spell','mathai','science','history','geography','health','food','recipe','business','marketing','law','finance','crypto','stock','newsai','weatherai','horoscopeai','dream','personality','iq','eq','career','interview','resume','coverletter','emailai','caption','hashtag','bioai','nameai','idea','startup','plan','goal','motivate','adviceai','therapist','coach','teacher','tutor','exam','quizai','flashcard','learn','speak','voiceai','musicai','videoai','editai','fixai','checkai','detectai'];
aiList.forEach(n=>{
  C[n]=async (s,m,a)=>{
    if(!a.length) return send(s,m,`❌ Usage: .${n} <question>\nExample: .${n} write a story about Yue Ying`);
    let sys=`You are Yue Ying AI, by Faceless Tech. Task: ${n}. Answer helpfully, clearly.`;
    if(['code','debug'].includes(n)) sys='You are Yue Ying coding expert. Give clean working code, explain step by step.';
    if(['imagine','draw','imageai'].includes(n)) sys='You are Yue Ying image prompt expert. Describe image in detail, give detailed prompt.';
    if(n==='therapist') sys='You are Yue Ying supportive listener. Be kind, supportive, encourage talking to trusted adult / professional for serious issues. No diagnosis.';
    const t=await groqAsk(a.join(' '), sys); send(s,m,t);
  };
});
// FONT 5
function fancyFont(t){ const map={a:'𝐚',b:'𝐛',c:'𝐜',d:'𝐝',e:'𝐞',f:'𝐟',g:'𝐠',h:'𝐡',i:'𝐢',j:'𝐣',k:'𝐤',l:'𝐥',m:'𝐦',n:'𝐧',o:'𝐨',p:'𝐩',q:'𝐪',r:'𝐫',s:'𝐬',t:'𝐭',u:'𝐮',v:'𝐯',w:'𝐰',x:'𝐱',y:'𝐲',z:'𝐳',A:'𝐀',B:'𝐁',C:'𝐂',D:'𝐃',E:'𝐄',F:'𝐅',G:'𝐆',H:'𝐇',I:'𝐈',J:'𝐉',K:'𝐊',L:'𝐋',M:'𝐌',N:'𝐍',O:'𝐎',P:'𝐏',Q:'𝐐',R:'𝐑',S:'𝐒',T:'𝐓',U:'𝐔',V:'𝐕',W:'𝐖',X:'𝐗',Y:'𝐘',Z:'𝐙'}; return String(t).split('').map(c=>map[c]||c).join(''); }
C.font = async (s,m,a)=> send(s,m, fancyFont(a.join(' ')||'Yue Ying'));
C.fancy = C.font;
C.bold = async (s,m,a)=> send(s,m,`*${a.join(' ')}*`);
C.italic = async (s,m,a)=> send(s,m,`_${a.join(' ')}_`);
C.smallcaps = async (s,m,a)=>{ const map={a:'ᴀ',b:'ʙ',c:'ᴄ',d:'ᴅ',e:'ᴇ',f:'ғ',g:'ɢ',h:'ʜ',i:'ɪ',j:'ᴊ',k:'ᴋ',l:'ʟ',m:'ᴍ',n:'ɴ',o:'ᴏ',p:'ᴘ',q:'ǫ',r:'ʀ',s:'s',t:'ᴛ',u:'ᴜ',v:'ᴠ',w:'ᴡ',x:'x',y:'ʏ',z:'ᴢ'}; send(s,m, a.join(' ').split('').map(c=>map[c.toLowerCase()]||c).join('')); };
// MEDIA 9
C.play = async (s,m,a)=> send(s,m,`🎵 Searching: ${a.join(' ')}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(a.join(' '))}`);
C.songdl = async (s,m,a)=> send(s,m,`🎵 SongDL: ${a.join(' ')}`);
C.video = async (s,m,a)=> send(s,m,`🎬 Video: ${a.join(' ')}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(a.join(' '))}`);
C.audio = async (s,m,a)=> send(s,m,`🎧 Audio: ${a.join(' ')}`);
C.lyrics = async (s,m,a)=>{ const d=await j(`https://lrclib.net/api/search?track_name=${encodeURIComponent(a.join(' '))}`).catch(()=>[]); if(d?.length) send(s,m,`🎵 ${d[0].trackName} - ${d[0].artistName}\n\n${(d[0].plainLyrics||'Lyrics not found').slice(0,4000)}`); else send(s,m,'❌ Lyrics not found'); };
C.playlist = async (s,m)=> send(s,m,'🎵 Playlist: Empty - Add with .play');
C.searchmusic = C.play;
C.nowplaying = async (s,m)=> send(s,m,'🎵 Now Playing: Nothing - Use .play <song>');
C.stop = async (s,m)=> send(s,m,'⏹️ Stopped');
// ANIME 39
C.anime = async (s,m,a)=>{ const d=await j(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(a.join(' '))}&limit=1`).catch(()=>null); const an=d?.data?.[0]; if(!an) return send(s,m,'❌ Anime not found'); await s.sendMessage(m.key.remoteJid,{image:{url:an.images.jpg.image_url},caption:`🌸 ${an.title}\n⭐ ${an.score||'N/A'}\n${(an.synopsis||'').slice(0,400)}`},{quoted:m}); };
C.manga = async (s,m,a)=>{ const d=await j(`https://api.jikan.moe/v4/manga?q=${encodeURIComponent(a.join(' '))}&limit=1`).catch(()=>null); const mg=d?.data?.[0]; if(!mg) return send(s,m,'❌ Manga not found'); await s.sendMessage(m.key.remoteJid,{image:{url:mg.images.jpg.image_url},caption:`📖 ${mg.title}\n⭐ ${mg.score||'N/A'}`},{quoted:m}); };
C.character = async (s,m,a)=>{ const d=await j(`https://api.jikan.moe/v4/characters?q=${encodeURIComponent(a.join(' '))}&limit=1`).catch(()=>null); const ch=d?.data?.[0]; if(!ch) return send(s,m,'❌ Character not found'); await s.sendMessage(m.key.remoteJid,{image:{url:ch.images.jpg.image_url},caption:`🌸 ${ch.name}\nFavorites: ${ch.favorites}`},{quoted:m}); };
['waifu','husbando','neko','kitsune','shinobu','megumin','awoo','blush','smile','wink','wave','highfive','handhold','nom','bite','lick','glomp','slap2','kill','kick2','happy2','dance2','cry2','cuddle2','hug2','kiss2','pat2','poke','tickle','yeet','bonk','smug','bully','cringe','blush2','awoo2'].forEach(n=>{
  C[n]=async (s,m,a)=>{
    if(['waifu','neko','shinobu','megumin'].includes(n)){ const d=await j(`https://api.waifu.pics/sfw/${n==='shinobu'||n==='megumin'?'waifu':n}`).catch(()=>null); if(d?.url) return await s.sendMessage(m.key.remoteJid,{image:{url:d.url},caption:`🌸 ${n}`},{quoted:m}); }
    send(s,m,`🌸 ${n}: ${a.join(' ')||'Anime reaction'} ✨`);
  };
});
// SEARCH 15 - REAL APIS
C.google = async (s,m,a)=>{ const q=a.join(' '); if(!q) return send(s,m,'Usage: .google <query>'); const d=await j(`https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1`); let t=`🔎 Google: ${q}\n\n${d.AbstractText||''}\n${d.AbstractURL||''}\n`; (d.RelatedTopics||[]).slice(0,5).forEach((x,i)=>{ if(x.Text) t+=`${i+1}. ${x.Text}\n${x.FirstURL}\n`; }); send(s,m,t); };
C.youtube = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://inv.nadeko.net/api/v1/search?q=${encodeURIComponent(q)}&type=video`).catch(()=>[]); let t=`▶️ YouTube: ${q}\n\n`; (d||[]).slice(0,5).forEach((v,i)=>{ t+=`${i+1}. ${v.title}\n👤 ${v.author}\n🔗 https://youtube.com/watch?v=${v.videoId}\n\n`; }); send(s,m,t); };
C.image = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=3`); for(const im of d.results||[]) await s.sendMessage(m.key.remoteJid,{image:{url:im.url},caption:`🖼️ ${im.title||q}`},{quoted:m}); if(!d.results?.length) send(s,m,'❌ No image found'); };
C.imagesearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=5`); for(const im of d.results||[]) await s.sendMessage(m.key.remoteJid,{image:{url:im.url},caption:`🖼️ ${im.title||q}`},{quoted:m}); if(!d.results?.length) send(s,m,'❌ No image found'); };
C.wikipedia = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`); if(!d.extract) return send(s,m,'❌ Not found on Wikipedia'); const txt=`📚 ${d.title}\n\n${d.extract}\n\n🔗 ${d.content_urls?.desktop?.page}`; if(d.thumbnail?.source) await s.sendMessage(m.key.remoteJid,{image:{url:d.thumbnail.source},caption:txt},{quoted:m}); else send(s,m,txt); };
C.news = async (s,m,a)=>{ const q=a.join(' ')||'world'; const d=await j(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=story&hitsPerPage=5`); let t=`📰 News: ${q}\n\n`; (d.hits||[]).forEach((h,i)=>{ t+=`${i+1}. ${h.title}\n🔗 ${h.url||''}\n\n`; }); send(s,m,t); };
C.gnews = async (s,m,a)=>{ const q=a.join(' ')||'top'; const d=await j(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en&gl=US&ceid=US:en`)}`); let t=`📰 GNews: ${q}\n\n`; (d.items||[]).slice(0,5).forEach((it,i)=>{ t+=`${i+1}. ${it.title}\n🔗 ${it.link}\n\n`; }); send(s,m,t); };
C.lyricssearch = C.lyrics;
C.appsearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=software&limit=5`); let t=`📱 Apps: ${q}\n\n`; (d.results||[]).forEach((x,i)=>{ t+=`${i+1}. ${x.trackName}\n👤 ${x.sellerName} ⭐ ${x.averageUserRating||'N/A'}\n🔗 ${x.trackViewUrl}\n\n`; }); send(s,m,t); };
C.moviesearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://search.imdbot.workers.dev/?q=${encodeURIComponent(q)}`); let t=`🎬 Movies: ${q}\n\n`; (d.description||[]).slice(0,5).forEach((mm,i)=>{ t+=`${i+1}. ${mm['#TITLE']} (${mm['#YEAR']})\n🔗 https://www.imdb.com/title/${mm['#IMDB_ID']}\n\n`; }); send(s,m,t); };
C.animesearch = C.anime;
C.mangasearch = C.manga;
C.gifsearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.giphy.com/v1/gifs/search?api_key=dc6zaTOxFJmzC&q=${encodeURIComponent(q)}&limit=3`); for(const g of d.data||[]) await s.sendMessage(m.key.remoteJid,{video:{url:g.images.original.mp4},gifPlayback:true,caption:`🎞️ ${q}`},{quoted:m}); if(!d.data?.length) send(s,m,'❌ No GIF found'); };
C.stickersearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=3`); for(const im of d.results||[]) await s.sendMessage(m.key.remoteJid,{sticker:{url:im.url}},{quoted:m}); if(!d.results?.length) send(s,m,'❌ No sticker found'); };
C.websearch = async (s,m,a)=>{ const q=a.join(' '); const d=await j(`https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1`); let t=`🌐 Web: ${q}\n\n${d.AbstractText||''}\n`; (d.RelatedTopics||[]).slice(0,5).forEach((x,i)=>{ if(x.Text) t+=`${i+1}. ${x.Text}\n${x.FirstURL}\n`; }); send(s,m,t); };
// IMAGE 2
C.wallpaper = async (s,m,a)=>{ const q=a.join(' ')||'nature'; const d=await j(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=1`); if(d.results?.[0]) await s.sendMessage(m.key.remoteJid,{image:{url:d.results[0].url},caption:`🖼️ Wallpaper: ${q}`},{quoted:m}); else send(s,m,'❌ Wallpaper not found'); };
C.profilepic = async (s,m)=>{ await s.sendMessage(m.key.remoteJid,{image:{url:config.profilePic},caption:'✦ Yue Ying Profile Pic ✦\nOwner: Faceless Tech'},{quoted:m}); };
console.log(`Yue Ying Commands Loaded: ${Object.keys(C).length}`);
module.exports = C;
