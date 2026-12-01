const fs = require('fs');
const chalk = require('chalk');
require('../../../settings');

function sortCommandsStaircase(list) {
    return [...new Set(list.map((s) => String(s || '').trim()).filter(Boolean))].sort((a, b) => {
        const lenDiff = [...a].length - [...b].length;
        if (lenDiff !== 0) return lenDiff;
        return a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' });
    });
}

function buildMenuBlock(title, items) {
    const sorted = sortCommandsStaircase(items);
    return `\`⌜ ${title} ⌟\`\n${sorted.map((item) => `> ◦ ${item}`).join('\n')}`;
}

global.menuai = buildMenuBlock('Menu AI', [
    'ai', 'grok', 'deepl', 'bingai', 'fluxai', 'gemini', 'venice', 'sunora',
    'aivideo', 'chatgpt', 'hyperai', 'ringkas', 'webpilot', 'deepchat',
    'deepseek', 'humanize', 'publicai', 'bananaai 🅟', 'nsfwcheck',
    'translate', 'powerbrain'
]);

global.menuchannel = buildMenuBlock('Menu Channel', [
    'idch', 'stalkch', 'chinfo', 'setch 🅞', 'chcreate 🅞', 'chname 🅞',
    'chdesc 🅞', 'chpp 🅞', 'chfollow 🅞', 'chunfollow 🅞', 'chmute 🅞',
    'chunmute 🅞', 'chptv 🅞', 'chvn 🅞', 'kirimch 🅞', 'sendch 🅞',
    'fwdch 🅞', 'playch 🅞'
]);

global.menuroleplay = buildMenuBlock('Menu Roleplay', [
    'hug', 'pat', 'kiss', 'slap', 'cuddle', 'poke', 'blush', 'bonk',
    'bite', 'dance', 'rpprofile', 'rpmood', 'rpact'
]);

global.menuam = buildMenuBlock('Menu Alight Motion', [
    'amprem', 'bulkam', 'setam 🅞', 'addptam 🅞',
    'delptam 🅞', 'listptam 🅞', 'statusbulkam', 'addreselleram', 'delreselleram',
    'listreselleram'
]);

global.menujoin = buildMenuBlock('Menu Auto Join', [
    'join 🅞', 'cekjoin 🅞', 'autojoin 🅞', 'stopjoin 🅞'
]);

global.menucall = buildMenuBlock('Menu Call', [
    'callgrup', 'calllink', 'playcall', 'skipcall', 'stopcall', 'callaudio', 'callmusic',
    'callqueue', 'callvideo', 'callinvite', 'callpair 🅞', 'callstatus', 'clearqueue',
    'callquality', 'callsetup 🅞', 'calllogout 🅞', 'callaudioquality'
]);

global.menuclan = buildMenuBlock('Menu Clan', [
    'clanwar', 'claninfo', 'clanjoin', 'clankick', 'clanleave',
    'clancreate', 'claninvite', 'clanmembers', 'clanleaderboard',
    'clanxp', 'clanbank', 'clanboss', 'clanraid', 'clanrank', 'clanlevel',
    'clandesc', 'logoclan', 'clanraport', 'clanrename', 'clancheckin',
    'clandemote', 'clanpromote', 'clanupgrade', 'clanannounce', 'clanjoinraid',
    'clanwarscore', 'clanwaraccept', 'clanwarhistory'
]);

global.menudownload = buildMenuBlock('Menu Download', [
    'aio', 'ytdlp', 'ytmp3', 'ytmp4', 'capcut', 'gdrive', 'tiktok', 'ytdlpa', 'ytplaylist',
    'spotify', 'threads', 'twitter', 'ytmusic', 'videy 🅟', 'bstation', 'facebook',
    'gitclone', 'ytmlirik', 'instagram', 'mediafire', 'tiktokmp3', 'ytmsearch',
    'snackvideo', 'soundcloud', 'ytdlpsetup 🅞', 'setytcookies 🅞'
]);

global.menuephoto = buildMenuBlock('Menu Ephoto360', [
    'flagtext', '1917style', 'logomaker', 'royaltext', 'writetext', 'freecreate',
    'glitchtext', 'makingneon', 'neonglitch', 'sandsummer', 'flag3dtext',
    'galaxystyle', 'glowingtext', 'luxurygold', 'pixelglitch', 'summerbeach',
    'advancedglow', 'cartoonstyle', 'deletingtext', 'effectclouds', 'gradienttext',
    'lighteffects', 'blackpinklogo', 'papercutstyle', 'blackpinkstyle',
    'typographytext', 'underwatertext', 'watercolortext', 'galaxywallpaper',
    'multicoloredneon'
]);

global.menuextra = buildMenuBlock('Menu Extra', [
    'bing', 'joox', 'cuaca', 'deepl', 'bingai', 'kahoot', 'vtuber', 'bingimg',
    'cekmail', 'ringkas', 'webtoon', 'bacamail', 'deepchat', 'dramabox', 'humanize',
    'tempmail', 'jooxlirik', 'kahootans', 'vtubernews', 'yttranscript',
    'dramaboxtrend', 'webtoondetail', 'dramaboxdetail'
]);

global.menufun = buildMenuBlock('Menu Fun', [
    'coba', 'rate', 'bucin', 'jodoh', 'kapan', 'mimpi', 'puisi', 'putus', 'rules',
    'senja', 'siapa', 'sulap', 'tolak', 'top5', 'apakah', 'berapa', 'cekiq', 'dimana',
    'gombal', 'tembak', 'terima', 'akankah', 'bisakah', 'cekalay', 'cekhoki', 'cekimut',
    'cekjago', 'cekkece', 'cekkepo', 'cekkuat', 'ceklucu', 'ceknoob', 
    'confess', 'menfess', 'mengapa', 'birthday', 'cekbaper', 'cekbijak', 'cekbucin',
    'cekgabut', 'cekgacha', 'cekgalak', 'cekjodoh', 'cekjujur', 'cekjulid', 'cekkarma',
    'cekkaya', 'cekkeren', 'cekkocak', 'ceklapar', 'ceklebay', 'ceklemot', 'cekmalas',
    'ceknolep',  'cekpacar', 'cekrajin', 'cekramah', 'ceksabar', 'ceksange',
    'ceksetia', 'ceksigma', 'ceksopan', 'cektolol', 'cektoxic', 'cektulus', 'haruskah',
    'renungan', 'bagaimana', 'cekcantik', 'cekcerdas', 'cekenergi', 'cekgamer', 'cekjenius',
    'cekjomblo', 'cekkhodam', 'cekmiskin', 'cekpintar', 'cekrezeki', 'ceksadboy',
    'ceksultan', 'cektampan', 'cektegas', 'cektinggi', 'cekyandere', 'faktaunik',
    'menfessku', 'soulmatch', 'banmenfess 🅞', 'cekbahagia', 'cekbirahi', 'cekganteng',
    'cekhumoris', 'cekkpopers', 'cekmenfess', 'cekngantuk', 'ceksadgirl', 'setbirthday',
    'balasconfess', 'balasmenfess', 'birthdaylist', 'blokmenfess', 'cekcreative',
    'cekdermawan', 'cekromantis', 'cektsundere', 'lapormenfess', 'tarikmenfess',
    'tolakmenfess', 'cekkepribadian', 'cekintrovert', 'cekkarismatik', 'cekpemberani',
    'samaranmenfess', 'unblokmenfess'
]);

global.menugame = buildMenuBlock('Menu Game', [
    'ttc', '2048', 'dino', 'mbim', 'chess', 'plane', 'simon', 'snake', 'stack',
    'flappy', 'flybird', 'memory', 'riddle', 'tetris', 'wordle', 'dungeon', 'suitpvp',
    'asahotak', 'breakout', 'connect4', 'kataacak', 'richgame', 'tekateki',
    'werewolf', 'blackjack', 'family100', 'susunkata', 'tebakkata', 'tebakgame',
    'tebakhero', 'tebaklagu', 'tebaklogo', 'tictactoe', 'caklontong', 'tebakhewan',
    'tebakjorok', 'tebakkimia', 'tebaklirik', 'ulartangga', 'minesweeper',
    'sambungkata', 'siapakahaku',  'tebakgambar', 'tebaknegara',
    'tebakbendera', 'tebakinggris', 'tebakkalimat', 'tebakmakanan', 'tebakprofesi',
    'tebaktebakan', 'tebakgenshin', 'lengkapikalimat',
    'bomb', 'hangman', 'mathquiz', 'tebakangka', 'tebakemoji', 'stopgame'
]);

global.menugroup = buildMenuBlock('Menu Group', [
    'afk', 'acc 🅐', 'poll', 'absen', 'claim', 'intro', 'limit', 'on 🅐', 'add 🅐', 'off 🅐',
    'gajoin', 'galist', 'linkgc', 'kick 🅐', 'mute 🅐', 'open 🅐', 'warn 🅐',
    'cekidgc', 'getppgc', 'topchat', 'approve 🅐', 'close 🅐', 'delppgc 🅐', 'gaend 🅐',
    'pinchat 🅐', 'setppgc 🅐', 'totag 🅐', 'cekabsen', 'giveaway', 'delete 🅐',
    'demote 🅐', 'tagall 🅐', 'unwarn 🅐', 'sider', 'cekonline', 'kicksider 🅐', 'groupinfo', 'listadmin',
    'rulesgrup', 'addsewa 🅞', 'delsewa 🅞', 'hidetag 🅐', 'promote 🅐', 'setleft 🅐',
    'setopen 🅐', 'unpinchat 🅐', 'autoreply 🅐', 'gacreate 🅐', 'gadelete 🅐', 'gareroll 🅐', 'listsewa 🅞',
    'listwarn', 'setclose 🅐', 'setintro 🅐', 'slowmode 🅐', 'resetchat 🅐',
    'resetwarn 🅐', 'selfthisgc 🅐', 'setdeskgc 🅐', 'setnamegc 🅐', 'addbadword 🅐', 'delbadword 🅐',
    'hapusabsen 🅐', 'mulaiabsen 🅐', 'mutemember 🅐', 'setwelcome 🅐',
    'listbadword 🅐', 'publicthisgc 🅐', 'resetlinkgc 🅐', 'addcmdsticker 🅐', 'delcmdsticker 🅐', 'listcmdsticker',
    'levelupnotif 🅐', 'setrulesgrup 🅐',
    'sistemsewa 🅞', 'unmutemember 🅐', 'settheme 🅐', 'cekonoff 🅐', 'jagagrup 🅐'
]);

global.menujagagrup = buildMenuBlock('Menu Jaga Grup', [
    'jagagrup 🅐', 'panelgrup 🅐', 'cekonoff 🅐', 'on 🅐', 'off 🅐',
    'antilink 🅐', 'antilink2 🅐', 'antilinkwa 🅐', 'antilinkall 🅐',
    'antispam 🅐', 'antivirtex 🅐', 'antisticker 🅐', 'antidocument 🅐',
    'antihidetag 🅐', 'antibadword 🅐', 'antiswgc 🅐', 'antiswgckick 🅐',
    'antitagsw 🅐', 'antitagswkick 🅐', 'antijudol 🅐', 'antiphising 🅐',
    'welcome 🅐', 'left 🅐', 'levelupgrup 🅐', 'mutegrup 🅐',
    'slowmode 🅐', 'setopen 🅐', 'setclose 🅐', 'addbadword 🅐', 'delbadword 🅐'
]);

global.menuislami = buildMenuBlock('Menu Islami', [
    'ayat', 'quran', 'surah', 'yasin', 'hadits', 'tahlil', 'tafsir', 'murottal',
    'ayatkursi', 'doaharian', 'kisahnabi', 'niatpuasa', 'dzikirpagi', 'asmaulhusna',
    'bacaanaswaja', 'bacaansholat', 'dzikirpetang', 'haditsarbain', 'jadwalsholat',
    'kisahsahabat', 'sholatsunnah', 'sholatjenazah', 'kalenderhijriah',
    'dzikirsebelumtidur', 'dzikirsetelahsholat'
]);

global.menujpm = buildMenuBlock('Menu Jpm', [
    'jpm 🅞', 'swgc 🅞', 'jpmtag 🅞', 'autojpm 🅞', 'autoswgc 🅞', 'jpmpilih 🅞',
    'stoppush 🅞', 'stopswgc 🅞', 'jpmstatus 🅞', 'autojpmtag 🅞', 'pushkontak 🅞',
    'setdelayjpm 🅞', 'stopautojpm 🅞', 'setdelayswgc 🅞', 'stopautoswgc 🅞',
    'setdelayjpmtag 🅞', 'stopautojpmtag 🅞', 'setdelayautoswgc 🅞',
    'setdelaypushkontak 🅞'
]);

global.menuinspector = buildMenuBlock('Menu LID Inspector', [
    'jid', 'lid', 'ceklid', 'inspect', 'listlid', 'wastalk'
]);

global.menumaker = buildMenuBlock('Menu Maker', [
    'hd', 'iqc', 'ektp', 'nokia', 'fakeff', 'fakeml', 'fakewa', 'remini', 'fakeatm',
    'iqcpink', 'tobotak', 'tohitam', 'topixel', 'codesnap', 'darkness', 'fakecall',
    'fakedana', 'iqcmerah', 'kalender', 'kwitansi', 'pakustad', 'removebg', 'bananagen',
    'fakestory', 'faketweet', 'musiccard', 'tofigure 🅟', 'buatquotes', 'iqcwindows',
    'fakespotify', 'boardingpass', 'commentquote', 'fakebankjago', 'fakefbkomen', 'fakesertifikat'
]);

global.menuowner = buildMenuBlock('Menu Owner', [
    'ban 🅞', 'bcpc 🅞', 'bcgc 🅞', 'ping 🅞', 'self 🅞', 'addbl 🅞', 'delbl 🅞', 'getsc 🅞', 'unban 🅞', 'cekapi 🅞', 'cekmenu', 'listoff 🅞',
    'backup 🅞', 'listbl 🅞', 'public 🅞', 'savedb 🅞', 'addprem 🅞', 'autobio 🅞', 'blpilih 🅞',
    'delprem 🅞', 'listban 🅞', 'setmenu 🅞', 'addlimit 🅞', 'addowner 🅞', 'anticall 🅞', 'autoread 🅞',
    'buatgrup 🅞', 'dbstatus 🅞', 'dellimit 🅞', 'listgrub 🅞', 'listprem 🅞', 'outallgc 🅞',
    'outpilih 🅞', 'setblog 🅞', 'setlimit 🅞', 'addplugin 🅞', 'delplugin 🅞', 'developer 🅞',
    'getplugin 🅞', 'outopengc 🅞', 'setprefix 🅞', 'antidelete 🅞', 'autobackup 🅞', 'clearcache 🅞', 'listplugin 🅞',
    'outclosegc 🅞', 'setrestart 🅞', 'autoreactsw 🅞', 'settimezone 🅞', 'togglefitur 🅞',
    'clearsessions 🅞', 'levelupnotif 🅞', 'listgrubopen 🅞', 'reloadplugin 🅞', 'listgrubclose 🅞',
    'resetlimitall 🅞', 'setlimitharian 🅞',
    'updatesc 🅞', 'cekupdate 🅞', 'notifupdate 🅞', 'cekonoff 🅞',
    'autotyping 🅞', 'readsw 🅞', 'kirimch 🅞', 'sendch 🅞', 'fwdch 🅞',
    'getsw 🅞', 'listsw 🅞',
    'backupsesi 🅞', 'restoresesi 🅞', 'syncsesi 🅞', 'backupclone 🅞',
    'customreact 🅞', 'addreact 🅞', 'setreact 🅞', 'delreact 🅞', 'listreact 🅞',
    'clearreact 🅞', 'reactcount 🅞', 'savereact 🅞', 'setrules 🅞',
    'addmoney 🅞', 'delmoney 🅞', 'addbank 🅞', 'addexp 🅞', 'addlevel 🅞',
    'setlevel 🅞', 'adddiamond 🅞', 'addgold 🅞', 'addpotion 🅞', 'additem 🅞', 'delitem 🅞'
]);

global.menusetup = buildMenuBlock('Menu Setup Bot', [
    'setpay 🅞', 'ceksetup 🅞', 'setascii 🅞', 'setimage 🅞', 'setowner 🅞',
    'setthumb 🅞', 'resetsetup 🅞', 'setbotname 🅞', 'setpackname 🅞',
    'setaudiomenu 🅞', 'setnamaowner 🅞'
]);

global.menucloner = buildMenuBlock('Menu Setup Cloner', [
    'clonepay 🅞', 'cekcloner 🅞', 'clonestop 🅞', 'cloneascii 🅞', 'cloneaudio 🅞',
    'cloneimage 🅞', 'cloneowner 🅞', 'clonethumb 🅞', 'clonelogout 🅞',
    'resetcloner 🅞', 'clonebotname 🅞', 'clonerestart 🅞', 'clonepackname 🅞',
    'clonenamaowner 🅞', 'backupclone 🅞'
]);

global.menuprem = buildMenuBlock('Menu Premium', [
    'tempo 🅟', 'videy 🅟', 'asupan 🅟', 'bananaai 🅟', 'tofigure 🅟', 'toprompt 🅟'
]);

global.menuprimbon = buildMenuBlock('Menu Primbon', [
    'shio', 'tarot', 'weton', 'zodiak', 'artinama', 'fengshui', 'haribaik',
    'artimimpi', 'harisangar', 'jodohnama', 'nagasasra', 'arahrejeki',
    'peletweton', 'sifatusaha', 'angkatakdir', 'garistangan', 'khodamweton',
    'primbonjawa', 'rejekiweton', 'simbolmimpi', 'ramalancinta', 'ramalanjodoh',
    'tanggallahir', 'haripernikahan', 'potensipenyakit'
]);

global.menurich = buildMenuBlock('Menu Rich Game', [
    'dam', 'ttc', 'uno', '2048', 'ceme', 'dino', 'ludo', 'mbim', 'pong', 'chess',
    'gaple', 'mafia', 'plane', 'poker', 'simon', 'snake', 'stack', 'whack', 'bjrich',
    'flappy', 'isekai', 'memory', 'sudoku', 'tetris', 'typing', 'wordle', 'destroy',
    'geodash', 'othello', 'breakout', 'connect4', 'mathrich', 'richcard', 'richcode',
    'richgame', 'richping', 'catchstar', 'colortest', 'richstats', 'richtable',
    'undercover', 'minesweeper', 'ulartanggarich'
]);

global.menusearch = buildMenuBlock('Menu Search', [
    'ptv', 'yts', 'play',  'chord', 'lirik', 'sfile',  'berita',
    'gimage', 'playch 🅞', 'asupan 🅟', 'happymod', 'pinterest', 'playstore',
    'playtiktok', 'tiktoksearch',
    'wiki', 'kripto', 'nasa', 'detik', 'cookpad', 'mcpedl', 'hokchar'
]);

global.menustalk = buildMenuBlock('Menu Stalk', [
    'ffstalk', 'igstalk', 'wastalk', 'npmstalk', 'mlbbstalk', 'githubstalk',
    'robloxstalk', 'tiktokstalk', 'telegramstalk', 'ytstalk'
]);

global.menusticker = buildMenuBlock('Menu Stiker', [
    's', 'qc', 'swm', 'brat', 'sreact', 'stiker', 'saudio', 'qcpink', 'bratvid', 'qchitam',
    'qcputih', 'sticker', 'stikerly', 'bratgura', 'bratpink', 'emojigif', 'emojimix',
     'stikerlydl', 'bratgambar', 'bratgambarhd',
    'smeme', 'ttp', 'attp', 'bratgreen'
]);

global.menuaudio = buildMenuBlock('Menu Audio Studio', [
    '8d', 'robot', 'slowed', 'reverb', 'reverse', 'cutaudio', 'chipmunk',
    'bassboost', 'deepvoice', 'nightcore',
    'echo', 'earrape', 'fast', 'slow', 'fat', 'blown', 'smooth', 'tupai',
    'pitch', 'flanger', 'chorus', 'tremolo', 'distortion', 'apulsator'
]);

global.menutools = buildMenuBlock('Menu Tools', [
    'qu', 'lid', 'ocr', 'rvo', 'tod', 'tts', 'font', 'kbbi', 'uguu', 'gempa',
    'ipwho', 'ssweb', 'togif', 'toimg', 'tomp3', 'tovn', 'tourl', 'wrml',
    'vov2', 'blur', 'catbox', 'volume', 'inspect', 'listlid', 'pixhost',
    'spoiler', 'vov2ext', 'viewonce', 'tempo 🅟', 'top4top',
    'tovideo', 'wastalk', 'esmtocjs', 'cjstoesm', 'harilibur', 'nikparser',
    'pomodoro', 'qrcustom', 'readmore', 'spamngl', 'carifitur', 'dnslookup',
    'livescore', 'shortlink', 'whatmusic', 'cekphising', 'text2sound',
    'toprompt 🅟', 'infotourney', 'font1 - font10', 'sound1 - sound200',
    'calc', 'base64', 'text2biner', 'biner2text', 'barcode', 'kurs', 'jarak',
    'cekoperator', 'cekplat', 'kodebahasa', 'kodewilayah', 'cekwa', 'cekbio',
    'getpp', 'toptv', 'tofile', 'compress', 'compressvid', 'img2pdf',
    'speedtest', 'clonesite', 'cariloker', 'ingatkan', 'listingat', 'delingat'
]);

global.menusewa = global.menugroup;
global.menugc = global.menuowner;

global.mainmenu = buildMenuBlock('Daftar Menu', [
    'allmenu', 'menu ai', 'menu am', 'menu fun', 'menu jpm', 'menu lid',
    'menu call', 'menu clan', 'menu game', 'menu join', 'menu rich',
    'menu audio', 'menu extra', 'menu group', 'menu jagagrup', 'menu maker',
    'menu owner', 'menu setup', 'menu stalk', 'menu tools', 'menu cloner',
    'menu ephoto', 'menu islami', 'menu search', 'menu stiker', 'menu channel',
    'menu premium', 'menu primbon', 'menu download', 'menu roleplay'
]);

global.allmenu = [
    global.menuai,
    global.menuam,
    global.menuaudio,
    global.menuchannel,
    global.menujoin,
    global.menucall,
    global.menuclan,
    global.menudownload,
    global.menuephoto,
    global.menuextra,
    global.menufun,
    global.menugame,
    global.menugroup,
    global.menujagagrup,
    global.menuislami,
    global.menujpm,
    global.menuinspector,
    global.menumaker,
    global.menuowner,
    global.menuprem,
    global.menuprimbon,
    global.menurich,
    global.menuroleplay,
    global.menusearch,
    global.menusetup,
    global.menucloner,
    global.menustalk,
    global.menusticker,
    global.menutools,
].join('\n\n');

let file = require.resolve(__filename);
fs.unwatchFile(file);
fs.watchFile(file, () => {
    fs.unwatchFile(file);
    console.log(chalk.redBright(`Update ${__filename}`));
    delete require.cache[file];
    require(file);
});
