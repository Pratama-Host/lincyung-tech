#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const {buildAliasPlan,extractCommandList}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..'),PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!e.name.startsWith('_'))walk(f,out);}else if(e.isFile()&&e.name.endsWith('.js')&&!e.name.startsWith('_'))out.push(f);}return out;}
const rows=[],computed=[],unregistered=[],originalSet=new Set(),files=walk(PLUGINS),entries=[];
for(const file of files){
 const source=fs.readFileSync(file,'utf8'),decl=extractCommandList(source);
 const rel=path.relative(ROOT,file).split(path.sep).join('/'),category=rel.split('/')[3]||'';
 // The planner must be fed the same name the runtime loader uses (`toRelativeName`), so a
 // hash-suffix fallback alias in the published map is identical to the one that ships.
 const planName=path.relative(PLUGINS,file).split(path.sep).join('/');
 if(decl.kind==='none'){unregistered.push(rel);continue;}
 if(decl.kind!=='literal')computed.push(rel+' ('+decl.kind+')');
 for(const command of decl.commands)originalSet.add(command);
 entries.push({fileName:planName,category,source,commands:decl.commands});
}
// Derive the whole alias map from the same global plan the runtime loader uses.
for(const actions of buildAliasPlan(entries).values())for(const action of actions)rows.push(action);
rows.sort((a,b)=>a.category.localeCompare(b.category)||a.file.localeCompare(b.file)||a.canonical.localeCompare(b.canonical));
const aliasSet=new Set(rows.flatMap(r=>r.aliases));
const aliases=aliasSet.size,commit=process.env.GITHUB_SHA||cp.execSync('git rev-parse HEAD').toString().trim();
const activeCommands=new Set([...originalSet,...aliasSet]).size;
const lines=[
 '# Peta Alias Command Lincyung Tech','',
 '> Dibangkitkan otomatis dari seluruh deklarasi command plugin aktif. Jangan mengedit tabel ini secara manual.','',
 '## Kontrak','',
 '- Tepat tiga alias unik per aksi logis: alias utama bahasa Indonesia, sinonim yang dikenali, dan singkatan pendek.',
 '- Semua alias huruf kecil tanpa spasi.',
 '- Alias diarahkan ke handler kanonis yang sama; argumen, izin, cooldown, dan efek samping handler tidak diubah.',
 '- Operasi berbeda dalam satu plugin suite tetap dipisahkan.',
 '- Command yang dipetakan ke game/effect yang sama dikelompokkan sebagai alias; target berbeda tetap menjadi aksi berbeda.','',
 '## Ringkasan','',
 '- Berkas plugin: '+files.length,
 '- Aksi logis: '+rows.length,
 '- Alias terdaftar: '+aliases,
 '- Deklarasi dinamis yang berhasil diekstrak: '+computed.length,
 '- Berkas tanpa deklarasi command: '+unregistered.length,
 '- Implementation commit: '+commit,'',
 '## Pemetaan lengkap','',
 '| Kategori | Plugin | Aksi kanonis | Alias utama | Sinonim | Singkatan |',
 '|---|---|---|---|---|---|'
];
for(const r of rows)lines.push('| '+r.category+' | src/bot/plugins/'+r.file+' | '+r.canonical+' | '+r.aliases[0]+' | '+r.aliases[1]+' | '+r.aliases[2]+' |');
lines.push('','## Deklarasi dinamis','');
if(computed.length)for(const f of computed)lines.push('- '+f);else lines.push('- Tidak ada.');
lines.push('','## Berkas tanpa command','');
if(unregistered.length)for(const f of unregistered)lines.push('- '+f);else lines.push('- Tidak ada.');
lines.push('','## Regenerasi','','    node scripts/export-command-alias-map.js --write','');
const output=lines.join('\n');
if(process.argv.includes('--write')){
 fs.writeFileSync(path.join(ROOT,'docs','reference','command-aliases.md'),output);
 const runId=process.env.GITHUB_RUN_ID||'';
 // Execute the project's own dependency-free checks so the report records what was actually run
 // (locally or in CI) instead of asserting a hard-coded PASS.
 function runStep(cmd){
  const res=cp.spawnSync(cmd,{cwd:ROOT,encoding:'utf8',shell:true});
  const out=((res.stdout||'')+(res.stderr||'')).trim();
  return {ok:res.status===0,out};
 }
 function evidence(step){
  const lines=step.out.split('\n').map(line=>line.trim()).filter(Boolean);
  return lines.find(line=>/(^|[^A-Za-z])(PASS|OK|FAILED|FAIL)([^A-Za-z]|$)/.test(line))||lines[lines.length-1]||'';
 }
 const staticChecks=[
  ['JavaScript syntax check','node scripts/check-syntax.js'],
  ['Command conflict global (alias↔alias & alias↔original)','node scripts/check-command-conflicts.js'],
  ['Three-alias audit','node scripts/audit-command-aliases.js'],
  ['Plugin inventory','node scripts/analyze-plugin-inventory.js'],
  ['Connection invariants','node scripts/verify-connection-invariants.js']
 ].map(entry=>{const step=runStep(entry[1]);return {label:entry[0],ok:step.ok,evidence:evidence(step)};});
 const conflictOk=staticChecks[1].ok;
 const unitStep=runStep('node --test test/*.test.js');
 const unitPass=(unitStep.out.match(/pass (\d+)/)||[])[1]||'?';
 const unitFail=(unitStep.out.match(/fail (\d+)/)||[])[1]||'?';
 const staticLines=staticChecks.map(item=>'- '+item.label+': '+(item.ok?'PASS':'FAIL')+' — '+item.evidence);
 const report=[
  '# Lincyung-Tech Migration Report — Stage 4','',
  '## Scope','',
  '- Repository: Pratama-Host/lincyung-tech',
  '- Branch: main',
  '- Baseline commit (sebelum Stage 4): c1b70b48c8a45b356c594679d2dfd89646fd68ae',
  '- Implementation commit: '+commit,
  '- Contract: tepat tiga alias unik huruf kecil tanpa spasi per aksi logis.','',
  '## Ringkasan perubahan','',
  '- Generator alias terpusat (tepat tiga alias per aksi logis) pada `src/utils/command-aliases.js` (`commandGroups`, `buildAliasPlan`, `expandCommands`).',
  '- Perencana alias global `buildAliasPlan()` memakai pengetahuan seluruh nama command asli + seluruh alias yang telah dibagikan sehingga setiap alias dijamin unik dan tidak menimpa command asli aksi lain (anti-shadow).',
  '- Alias didaftarkan sebagai command yang dapat di-dispatch pada `src/core/plugins.js` (`validCommandsSet`, `commandMap`, `activeResolveMap`) tanpa menghapus fungsi bersama; nama command asli tetap terdaftar sebagai nama kompatibilitas.',
  '- `resolveCommandAlias()` dipakai di `src/bot/handlers/command.js` sehingga alias dipetakan ke command kanonis sebelum pemeriksaan limit/permission/disabled/cooldown/custom-react.',
  '- `scripts/check-command-conflicts.js` memakai perencana global yang sama dan mendeteksi benturan alias↔alias maupun alias↔command-asli aksi lain (shadow).',
  '- `scripts/audit-command-aliases.js` dan `scripts/export-command-alias-map.js` memakai perencana global yang sama agar peta alias identik dengan yang didaftarkan runtime.',
  '- Unit test prekondisi global `test/command-alias-global.test.js` memakai perencana global yang sama.',
  '- `docs/reference/command-aliases.md` dan laporan ini dibangkitkan ulang.','',
  '## File yang dimodifikasi','',
  '- src/utils/command-aliases.js',
  '- src/core/plugins.js',
  '- src/bot/handlers/command.js',
  '- scripts/check-command-conflicts.js',
  '- scripts/audit-command-aliases.js',
  '- scripts/export-command-alias-map.js',
  '- test/command-alias-global.test.js',
  '- docs/reference/command-aliases.md (generated)',
  '- Lincyung-Tech-Migration-Report.md (generated)','',
  '## Perbandingan baseline vs hasil akhir','',
  '| Metrik | Baseline (c1b70b4) | Hasil akhir |',
  '|---|---|---|',
  '| Berkas plugin | 570 | '+files.length+' |',
  '| Aksi logis | tidak dilacak | '+rows.length+' |',
  '| Command aktif (asli ∪ alias) | '+originalSet.size+' (asli) | '+activeCommands+' |',
  '| Alias terstandar | 0 | '+aliases+' |',
  '| Benturan command global | 0 | '+(conflictOk?'0':'TIDAK NOL')+' |','',
  '## Dispatch/command yang dipertahankan apa adanya',
  '',
  'Perilaku dispatch tidak diubah; catatan transparansi untuk berkas non-literal:',
  '',
  '- Berkas tanpa deklarasi command statis ('+unregistered.length+'): '+ (unregistered.length?unregistered.join(', '):'-') + ' — tidak dibuatkan alias baru; dispatch tetap seperti semula.',
  '- Berkas dengan deklarasi dinamis ('+computed.length+'): '+ (computed.length?computed.join(', '):'-') + ' — alias hanya diturunkan dari key yang berhasil diekstrak; sisa key dinamis dibiarkan apa adanya.',
  '- Nama command asli (legacy) seluruh plugin tetap terdaftar sebagai nama kompatibilitas dan men-dispatch ke handler yang sama persis.',
  '- Plugin dengan banyak aksi berbeda (mis. suite group/clan/channel/fun/richgame) tetap dipisah per aksi; tidak dipaksa menjadi satu kelompok tiga alias.',
  '- Contoh pada brief kerja — `fun/sound.js` (`sound1`..`sound200`) dan `roleplay/roleplay.js` — sudah tidak ada di repositori karena dihapus pada Pekerjaan 1/2, sehingga tidak muncul pada inventaris ini. Suite multi-aksi yang masih ada (`clan/clan-expansion.js`, `fun/menfess-suite.js`, `channel/channel-tools.js`) tetap dipisah per aksi.',
  '- Daftar menu/teks bantuan yang di-hardcode (`src/bot/handlers/menu.js`, plugin `menu/*`) dan `knownGeneralCommands` pada `src/services/game.js` sengaja DIPERTAHANKAN APA ADANYA: keduanya menyebut nama command asli yang tetap valid dan men-dispatch identik, sehingga tidak ada referensi rusak. Menulis ulang teks ini menjadi alias standar berisiko mengubah tampilan menu dan heuristik pencocokan jawaban game (semantic drift), jadi tidak diubah dan dilaporkan di sini. Nama standar baru tetap tersedia melalui `getValidCommands()`/`getValidCommandsSet()` dan terdokumentasi di `docs/reference/command-aliases.md`.','',
  '## Verifikasi','',
  '### Pemeriksaan statis (dijalankan)','',
  ...staticLines,'',
  '### Unit test (dijalankan)','',
  '- `node --test test/*.test.js`: '+(unitStep.ok?'PASS':'FAIL')+' ('+unitPass+' lulus, '+unitFail+' gagal).',
  '### Runtime test (TIDAK dijalankan)','',
  '- Dispatch alias runtime dan koneksi Baileys tidak dijalankan pada pipeline ini: dependency runtime belum terpasang dan bukan pengujian pairing live.',
  '- Karena itu pemetaan alias→handler divalidasi secara statis (generator deterministik + conflict scan + audit tiga alias + unit test), bukan melalui eksekusi runtime penuh.','',
  '## Batas validasi','',
  '- Tidak ada klaim zero semantic drift yang hanya bersandar pada syntax check / unit test; hasil runtime penuh tidak diklaim.',
  '- Status di atas dihasilkan dengan menjalankan perintah check yang sama seperti pada workflow GitHub Actions; kegagalan salah satu check akan tampil sebagai FAIL dan membuat job CI gagal.',
  '- GitHub Actions run ID: '+(runId||'tidak dijalankan di CI (dibangkitkan lokal)'),
  '- Full mapping is in docs/reference/command-aliases.md.',
  '- ZIP package is produced as a GitHub Actions artifact after all quality steps pass.',''
 ].join('\n');
 fs.writeFileSync(path.join(ROOT,'Lincyung-Tech-Migration-Report.md'),report);
}else process.stdout.write(output);
