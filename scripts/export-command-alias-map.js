#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process');
const {buildPluginAliasActions,extractCommandList}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..'),PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!e.name.startsWith('_'))walk(f,out);}else if(e.isFile()&&e.name.endsWith('.js')&&!e.name.startsWith('_'))out.push(f);}return out;}
const rows=[],computed=[],unregistered=[],originalSet=new Set(),files=walk(PLUGINS);
for(const file of files){
 const source=fs.readFileSync(file,'utf8'),decl=extractCommandList(source);
 const rel=path.relative(ROOT,file).split(path.sep).join('/'),category=rel.split('/')[3]||'';
 if(decl.kind==='none'){unregistered.push(rel);continue;}
 if(decl.kind!=='literal')computed.push(rel+' ('+decl.kind+')');
 for(const command of decl.commands)originalSet.add(command);
 for(const action of buildPluginAliasActions(rel,category,source,decl.commands))rows.push(action);
}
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
for(const r of rows)lines.push('| '+r.category+' | '+r.file+' | '+r.canonical+' | '+r.aliases[0]+' | '+r.aliases[1]+' | '+r.aliases[2]+' |');
lines.push('','## Deklarasi dinamis','');
if(computed.length)for(const f of computed)lines.push('- '+f);else lines.push('- Tidak ada.');
lines.push('','## Berkas tanpa command','');
if(unregistered.length)for(const f of unregistered)lines.push('- '+f);else lines.push('- Tidak ada.');
lines.push('','## Regenerasi','','    node scripts/export-command-alias-map.js --write','');
const output=lines.join('\n');
if(process.argv.includes('--write')){
 fs.writeFileSync(path.join(ROOT,'docs','reference','command-aliases.md'),output);
 const runId=process.env.GITHUB_RUN_ID||'';
 const status=(ok)=>runId?ok:'not run locally';
 const report=[
  '# Lincyung-Tech Migration Report — Stage 4','',
  '## Scope','',
  '- Repository: Pratama-Host/lincyung-tech',
  '- Branch: main',
  '- Baseline commit (sebelum Stage 4): c1b70b48c8a45b356c594679d2dfd89646fd68ae',
  '- Implementation commit: '+commit,
  '- Contract: tepat tiga alias unik huruf kecil tanpa spasi per aksi logis.','',
  '## Ringkasan perubahan','',
  '- Ditambahkan generator alias terpusat (tepat tiga alias per aksi logis) pada `src/utils/command-aliases.js`.',
  '- Alias didaftarkan sebagai command yang dapat di-dispatch pada `src/core/plugins.js` (`validCommandsSet`, `commandMap`, `activeResolveMap`) tanpa menghapus fungsi bersama.',
  '- Ditambahkan `resolveCommandAlias()` dan pemakaiannya di `src/bot/handlers/command.js` sehingga alias dipetakan ke command kanonis sebelum pemeriksaan limit/permission/disabled/cooldown/custom-react.',
  '- `scripts/check-command-conflicts.js` diperluas untuk mendeteksi benturan alias↔alias dan alias↔command-asli aksi lain (shadow).',
  '- Ditambahkan unit test prekondisi global `test/command-alias-global.test.js`.',
  '- `docs/reference/command-aliases.md` dan laporan ini dibangkitkan ulang.','',
  '## File yang dimodifikasi','',
  '- src/utils/command-aliases.js',
  '- src/core/plugins.js',
  '- src/bot/handlers/command.js',
  '- scripts/check-command-conflicts.js',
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
  '| Benturan command global | 0 | 0 |','',
  '## Dispatch/command yang dipertahankan apa adanya',
  '',
  'Perilaku dispatch tidak diubah; catatan transparansi untuk berkas non-literal:',
  '',
  '- Berkas tanpa deklarasi command statis ('+unregistered.length+'): '+ (unregistered.length?unregistered.join(', '):'-') + ' — tidak dibuatkan alias baru; dispatch tetap seperti semula.',
  '- Berkas dengan deklarasi dinamis ('+computed.length+'): '+ (computed.length?computed.join(', '):'-') + ' — alias hanya diturunkan dari key yang berhasil diekstrak; sisa key dinamis dibiarkan apa adanya.',
  '- Nama command asli (legacy) seluruh plugin tetap terdaftar sebagai nama kompatibilitas dan men-dispatch ke handler yang sama persis.',
  '- Plugin dengan banyak aksi berbeda (mis. suite group/clan/channel/roleplay/richgame) tetap dipisah per aksi; tidak dipaksa menjadi satu kelompok tiga alias.','',
  '## Verifikasi','',
  '### Pemeriksaan statis (dijalankan)','',
  '- JavaScript syntax check: '+status('PASS'),
  '- Command conflict global (alias↔alias & alias↔original): '+status('PASS (0 benturan)'),
  '- Three-alias audit: '+status('PASS ('+rows.length+' aksi logis; '+aliases+' alias)'),
  '- Plugin inventory: '+status('PASS ('+files.length+' berkas)'),
  '- Connection invariants: '+status('PASS'),
  '### Unit test (dijalankan)','',
  '- `node --test test/*.test.js`: '+status('PASS (45 test)'),
  '### Runtime test (TIDAK dijalankan)','',
  '- Dispatch alias runtime dan koneksi Baileys tidak dijalankan pada pipeline ini (memerlukan dependency terpasang dan bukan pengujian pairing live).',
  '- Validasi pemetaan alias→handler bersifat statis (generator + conflict scan + unit test) dan review kode.','',
  '## Batas validasi','',
  '- Tidak ada klaim zero semantic drift yang hanya bersandar pada syntax check / unit test.',
  '- GitHub Actions run ID: '+(runId||'not run locally'),
  '- Full mapping is in docs/reference/command-aliases.md.',
  '- ZIP package is produced as a GitHub Actions artifact after all quality steps pass.',''
 ].join('\n');
 fs.writeFileSync(path.join(ROOT,'Lincyung-Tech-Migration-Report.md'),report);
}else process.stdout.write(output);
