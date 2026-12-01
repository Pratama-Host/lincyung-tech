'use strict';
const COMMAND_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const EXACT_ID = {
  cuaca:'cuaca',ringkas:'ringkas',terjemah:'terjemah',buka:'buka',tutup:'tutup',grup:'grup',weton:'weton',jodoh:'jodoh',apakah:'apakah',bisakah:'bisakah',haruskah:'haruskah',akankah:'akankah',menfess:'pesanrahasia',balasmenfess:'balaspesanrahasia',menfessku:'pesanrahasiaaku',cekmenfess:'cekpesanrahasia',tarikmenfess:'tarikpesanrahasia',tolakmenfess:'tolakpesanrahasia',blokmenfess:'blokirpesanrahasia',unblokmenfess:'bukablokirpesanrahasia',lapormenfess:'laporkanpesanrahasia',samaranmenfess:'anonimkanpesanrahasia',banmenfess:'larangpesanrahasia',apulsator:'pulsasi',blown:'pecah',chorus:'paduansuara',distortion:'distorsi',earrape:'audioekstrem',echo:'gema',fast:'cepat',fat:'suaraberat',flanger:'efekflanger',pitch:'tinggikanpitch',slow:'lambat',smooth:'halus',tremolo:'getaran',tupai:'tupai',allmenu:'semuamenu',weather:'cuaca',news:'berita',lyrics:'lirik',summarize:'ringkas',summary:'ringkas',
  download:'unduh',search:'cari',find:'cari',play:'putar',music:'musik',song:'lagu',sticker:'stiker',
  image:'gambar',photo:'foto',video:'video',audio:'audio',group:'grup',channel:'saluran',user:'pengguna',
  owner:'pemilik',help:'bantuan',menu:'menu',info:'info',status:'status',list:'daftar',add:'tambah',
  delete:'hapus',del:'hapus',remove:'hapus',set:'atur',get:'ambil',check:'cek',cek:'cek',open:'buka',
  close:'tutup',start:'mulai',stop:'hentikan',reset:'reset',clear:'bersihkan',create:'buat',make:'buat',
  new:'baru',join:'gabung',leave:'keluar',approve:'setujui',reject:'tolak',block:'blokir',
  unblock:'bukablokir',kick:'keluarkan',promote:'naikkan',demote:'turunkan',rank:'peringkat',
  level:'level',upgrade:'tingkatkan',rename:'gantinama',description:'deskripsi',rules:'aturan',
  link:'tautan',profile:'profil',picture:'foto',avatar:'avatar',translate:'terjemah',
  calculator:'kalkulator',calc:'hitung',convert:'ubah',text:'teks',binary:'biner',file:'berkas',
  upload:'unggah',screenshot:'tangkapanlayar',inspect:'periksa',stalk:'lacak',top:'teratas',
  total:'total',count:'jumlah',online:'online',offline:'offline',restart:'mulaiulang',
  reload:'muatulang',backup:'cadangkan',restore:'pulihkan',sync:'sinkronkan',save:'simpan',
  edit:'ubah',update:'perbarui',toggle:'alihkan',on:'aktif',off:'nonaktif',birthday:'ulangtahun',
  reminder:'pengingat',remind:'ingatkan',report:'laporkan',font:'huruf',volume:'volume',
  speed:'kecepatan',truth:'jujur',dare:'tantangan',weather:'cuaca',earthquake:'gempa',
  quran:'alquran',prayer:'doa',primbon:'primbon',horoscope:'ramalanzodiak',chess:'catur',
  game:'permainan',qrcode:'kodeqr',qr:'qr',base64:'base64',barcode:'barcode',tiktok:'tiktok',
  spotify:'spotify',youtube:'youtube',twitter:'twitter',whatsapp:'whatsapp',telegram:'telegram',
  github:'github',roblox:'roblox',mlbb:'mlbb',ff:'freefire'
};
const CATEGORY_VERB = {
  downloader:'unduh',search:'cari',stalk:'lacak',maker:'buat',owner:'kelola',setup:'atur',
  inspector:'periksa',primbon:'ramal',richgame:'main',game:'main',fun:'main',islami:'baca',
  sticker:'buatstiker',tools:'olah',extras:'info',ephoto:'buatfoto',audio:'olahaudio',
  group:'kelolagrup',clan:'kelolaklan',channel:'kelolasaluran',menu:'menu',
  broadcast:'siarkan',am:'kelolaam',call:'panggil'
};
const CATEGORY_CODE = {
  downloader:'und',search:'car',stalk:'lac',maker:'bua',owner:'own',setup:'atu',
  inspector:'cek',primbon:'ram',richgame:'gam',game:'mai',fun:'fun',islami:'isl',
  sticker:'stk',tools:'alt',extras:'inf',ephoto:'pho',audio:'aud',group:'grp',
  clan:'cln',channel:'chn',menu:'men',broadcast:'brc',am:'am',call:'cal'
};
function normalize(value) {
  const s=String(value||'').trim().toLowerCase();
  return COMMAND_RE.test(s)?s:'';
}
function unionFind(values) {
  const parent=new Map(values.map(v=>[v,v]));
  const find=v=>{let r=v;while(parent.get(r)!==r)r=parent.get(r);let c=v;while(parent.get(c)!==c){const n=parent.get(c);parent.set(c,r);c=n;}return r;};
  const join=(a,b)=>{if(!parent.has(a)||!parent.has(b))return;const x=find(a),y=find(b);if(x!==y)parent.set(y,x);};
  return {find,join};
}
function blockAfter(source,index) {
  const open=source.indexOf('{',index);
  if(open<0)return '';
  let depth=0;
  for(let i=open;i<source.length;i++){
    if(source[i]==='{')depth++;
    else if(source[i]==='}'&&--depth===0)return source.slice(open+1,i);
  }
  return source.slice(open+1);
}
function extractCommandList(source) {
  const code=String(source||'');
  const literal=code.match(/\bcommands\s*:\s*\[([\s\S]*?)\]/);
  if(literal)return {kind:'literal',commands:[...literal[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1])};
  const objectKeys=code.match(/\bcommands\s*:\s*Object\.keys\(\s*([A-Za-z_$][\w$]*)\s*\)/);
  if(objectKeys){
    const name=objectKeys[1];
    const declaration=code.match(new RegExp('const\\s+'+name+'\\s*=\\s*\\{([\\s\\S]*?)\\n\\};'));
    if(declaration){
      const keys=[...declaration[1].matchAll(/^ {4}([a-z0-9_-]+)\s*:/gm)].map(m=>m[1]);
      return {kind:'object-keys',objectName:name,objectSource:declaration[1],commands:keys};
    }
  }
  const variable=code.match(/\bcommands\s*:\s*([A-Za-z_$][\w$]*)\s*,/);
  if(variable){
    const name=variable[1];
    const declaration=code.match(new RegExp('const\\s+'+name+'\\s*=\\s*\\[([\\s\\S]*?)\\]'));
    if(declaration)return {kind:'computed-list',commands:[...declaration[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1])};
  }
  return {kind:'none',commands:[]};
}
function commandGroups(source,commands) {
  const extracted=extractCommandList(source);
  const dynamicObject=String(source||'').match(/\bcommands\s*:\s*Object\.keys\(\s*([A-Za-z_$][\w$]*)\s*\)/);
  if(dynamicObject){
    const declaration=String(source||'').match(new RegExp('const\\s+'+dynamicObject[1]+'\\s*=\\s*\\{([\\s\\S]*?)\\n\\};'));
    const pairs=declaration?[...declaration[1].matchAll(/^ {4}([a-z0-9_-]+)\s*:\s*['"]([a-z0-9_-]+)['"]\s*,?/gm)]:[];
    if(pairs.length){
      const byTarget=new Map();
      for(const pair of pairs){if(!byTarget.has(pair[2]))byTarget.set(pair[2],[]);byTarget.get(pair[2]).push(pair[1]);}
      const groups=[...byTarget.values()].map(g=>g.filter(v=>commands.includes(v))).filter(g=>g.length);
      const covered=new Set(groups.flat());
      for(const value of commands)if(!covered.has(value))groups.push([value]);
      return groups;
    }
    return commands.map(value=>[value]);
  }
  const values=[...new Set(commands.map(normalize).filter(Boolean))],declared=new Set(values),uf=unionFind(values);
  const code=String(source||''),handled=new Set();
  const orPattern=/(?:cmd|command)\s*={2,3}\s*(['"])([a-z0-9_-]+)\1(?:\s*\|\|\s*(?:cmd|command)\s*={2,3}\s*(['"])([a-z0-9_-]+)\3)+/g;
  for(const match of code.matchAll(orPattern)){
    const tokens=[...match[0].matchAll(/['"]([a-z0-9_-]+)['"]/g)].map(m=>m[1]).filter(v=>declared.has(v));
    for(const token of tokens)handled.add(token);
    const body=blockAfter(code,match.index+match[0].length);
    const branchSpecific=tokens.some(token=>body.includes("cmd === '"+token+"'")||body.includes('cmd === "'+token+'"')||body.includes("command === '"+token+"'")||body.includes('command === "'+token+'"'));
    if(tokens.length>1&&!branchSpecific)for(let i=1;i<tokens.length;i++)uf.join(tokens[0],tokens[i]);
  }
  const singlePattern=/(?:cmd|command)\s*={2,3}\s*(['"])([a-z0-9_-]+)\1/g;
  for(const match of code.matchAll(singlePattern))if(declared.has(match[2]))handled.add(match[2]);
  const casePattern=/(?:case\s+(['"])([a-z0-9_-]+)\1\s*:\s*){2,}/g;
  const singleCasePattern=/case\s+(['"])([a-z0-9_-]+)\1\s*:/g;
  for(const match of code.matchAll(singleCasePattern))if(declared.has(match[2]))handled.add(match[2]);
  for(const match of code.matchAll(casePattern)){
    const tokens=[...match[0].matchAll(/['"]([a-z0-9_-]+)['"]/g)].map(m=>m[1]).filter(v=>declared.has(v));
    for(const token of tokens)handled.add(token);
    if(tokens.length>1)for(let i=1;i<tokens.length;i++)uf.join(tokens[0],tokens[i]);
  }
  const includesPattern=/\[((?:\s*['"][a-z0-9_-]+['"]\s*,?)+)\]\s*\.includes\s*\(\s*(?:cmd|command)\s*\)/g;
  for(const match of code.matchAll(includesPattern)){
    const tokens=[...match[1].matchAll(/['"]([a-z0-9_-]+)['"]/g)].map(m=>m[1]).filter(v=>declared.has(v));
    for(const token of tokens)handled.add(token);
    if(tokens.length>1)for(let i=1;i<tokens.length;i++)uf.join(tokens[0],tokens[i]);
  }
  const byRoot=new Map(),order=new Map(values.map((v,i)=>[v,i]));
  for(const value of values)if(handled.has(value)){
    const root=uf.find(value);
    if(!byRoot.has(root))byRoot.set(root,[]);
    byRoot.get(root).push(value);
  }
  const result=[...byRoot.values()].map(g=>g.sort((a,b)=>order.get(a)-order.get(b)));
  const unhandled=values.filter(v=>!handled.has(v));
  if(unhandled.length)result.push(unhandled);
  if(!result.length&&values.length)result.push(values);
  return result.sort((a,b)=>order.get(a[0])-order.get(b[0]));
}
function translatedPrimary(command,category) {
  const cat=String(category||'').toLowerCase(),direct=EXACT_ID[command];
  const standalone=new Set(['unduh','cari','putar','hitung','tambah','hapus','atur','buka','tutup','terjemah','ringkas','cek','setujui','tolak','blokir','keluarkan','naikkan','turunkan','gema','cepat','lambat','pecah','pulsasi','distorsi','halus','getaran','tupai','paduansuara','audioekstrem','suaraberat','tinggikanpitch','pesanrahasia','balaspesanrahasia','pesanrahasiaaku','cekpesanrahasia','tarikpesanrahasia','tolakpesanrahasia','blokirpesanrahasia','bukablokirpesanrahasia','laporkanpesanrahasia','anonimkanpesanrahasia','larangpesanrahasia','apakah','bisakah','haruskah','akankah']);
  if(direct===command)return command;
  if(direct)return standalone.has(direct)?direct:(CATEGORY_VERB[cat]||'info')+'-'+direct;
  if(/^(cek|set|add|del|hapus|tambah|atur|buat|cari|daftar|menu|unduh|lacak|baca|ringkas|ingatkan|cuaca|berita|lirik|weton|jodoh|buka|tutup|grup|surat|surah|doa|zodiak|pesanrahasia|balas|tarik|tolak|blokir|lapor|samaran)/.test(command))return command;
  const verb=CATEGORY_VERB[cat]||'info';
  return (verb+'-'+command).replace(/[^a-z0-9_-]/g,'').slice(0,64);
}
function synonymFor(command,primary,category,originals) {
  if(primary!==command)return command;
  const existing=originals.find(v=>v!==command);
  if(existing)return existing;
  if(command.startsWith('cek')&&command.length>3)return command.slice(3)+'cek';
  if(command.startsWith('set')&&command.length>3)return 'atur'+command.slice(3);
  if(command.startsWith('add')&&command.length>3)return 'tambah'+command.slice(3);
  if(command.startsWith('del')&&command.length>3)return 'hapus'+command.slice(3);
  if(command.startsWith('list')&&command.length>4)return 'daftar'+command.slice(4);
  if(command.startsWith('menu')&&command.length>4)return command.slice(4)+'menu';
  const alternatives={cuaca:'weather',berita:'news',lirik:'lyrics',ringkas:'summary',unduh:'download',cari:'search',putar:'play',stiker:'sticker',grup:'group',saluran:'channel',bantuan:'help',hitung:'calc',daftar:'list',tambah:'add',hapus:'delete',atur:'configure',ambil:'get',buka:'open',tutup:'close',mulai:'start',pengingat:'reminder',ingatkan:'remind',lacak:'stalk',periksa:'inspect',kelola:'manage',buat:'create',unggah:'upload'};
  if(alternatives[command])return alternatives[command];
  return (CATEGORY_VERB[category]||'info')+'-'+command;
}
function shortHash(value) {
  let hash=2166136261;
  for(const ch of String(value)){hash^=ch.charCodeAt(0);hash=Math.imul(hash,16777619);}
  return (hash>>>0).toString(36).padStart(7,'0').slice(-4);
}
function abbreviationFor(primary,command,category,originals,fileName) {
  const codes={downloader:'dl',search:'sr',stalk:'lk',maker:'mk',owner:'ow',setup:'st',inspector:'in',primbon:'pr',richgame:'rg',game:'gm',fun:'fn',islami:'is',sticker:'sk',tools:'tl',extras:'ex',ephoto:'ep',audio:'au',group:'gr',clan:'cl',channel:'ch',menu:'mn',broadcast:'bc',am:'am',call:'ca'};
  const prefixes=['unblok','samaran','ingatkan','listingat','delingat','tambah','hapus','balas','tarik','tolak','lapor','blok','ban','cek','set','add','del','list','menu','anti','unduh','cari','buat','baca','kelola','rename','get','top','total'];
  let stem=command.replace(/[-_]/g,''),short='';
  if(stem.startsWith('menfess'))short='mf'+stem.slice(7,9);
  else{
    const prefix=prefixes.find(item=>stem.startsWith(item)&&stem.length>item.length);
    if(prefix){const rest=stem.slice(prefix.length);short=prefix.slice(0,3)+rest.slice(0,2);}
    else short=stem.slice(0,3);
  }
  if(short.length<3)short=stem.slice(0,3);
  return (codes[category]||String(category||'cm').slice(0,2))+'-'+short;
}
function uniqueTriple(primary,synonym,abbreviation,command,category,fileName) {
  const values=[primary,synonym,abbreviation].map(normalize),result=[];
  for(let i=0;i<3;i++){
    let value=values[i];
    if(!value||result.includes(value)){
      const suffix=shortHash(String(fileName||'')+'#'+command+'#'+i);
      value=(i===1?'info-':'cmd-')+command.slice(0,42)+'-'+suffix;
      value=normalize(value);
    }
    let n=2,base=value;
    while(!value||result.includes(value))value=normalize(base.slice(0,58)+n++);
    result.push(value);
  }
  return result;
}
function buildPluginAliasActions(fileName,category,source,commands) {
  return commandGroups(source,commands).map(originals=>{
    const canonical=originals[0],cat=String(category||'').toLowerCase();
    const primary=translatedPrimary(canonical,cat);
    const synonym=synonymFor(canonical,primary,cat,originals);
    const abbreviation=abbreviationFor(primary,canonical,cat,originals,fileName);
    return {file:String(fileName||''),category:cat,canonical,originals,aliases:uniqueTriple(primary,synonym,abbreviation,canonical,cat,fileName)};
  });
}
function expandCommands(actions) {
  return [...new Set((Array.isArray(actions)?actions:[]).flatMap(action=>action.aliases||[]))];
}
module.exports={normalize,extractCommandList,commandGroups,buildPluginAliasActions,expandCommands};
