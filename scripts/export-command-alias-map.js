#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const {buildPluginAliasActions}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..');
const PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory()){if(!entry.name.startsWith('_'))walk(full,out);}else if(entry.isFile()&&entry.name.endsWith('.js')&&!entry.name.startsWith('_'))out.push(full);}return out;}
const rows=[],computed=[];
for(const file of walk(PLUGINS)){
 const source=fs.readFileSync(file,'utf8');
 const declaration=source.match(/\bcommands\s*:\s*\[([\s\S]*?)\]/);
 const rel=path.relative(ROOT,file).split(path.sep).join('/');
 const category=rel.split('/')[3]||'';
 if(!declaration){if(/\bcommands\s*:/.test(source))computed.push(rel);continue;}
 const commands=[...declaration[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1]);
 for(const action of buildPluginAliasActions(rel,category,source,commands))rows.push(action);
}
rows.sort((a,b)=>a.category.localeCompare(b.category)||a.file.localeCompare(b.file)||a.canonical.localeCompare(b.canonical));
const lines=['# Peta Alias Command Lincyung Tech','','> Dibangkitkan dari deklarasi plugin oleh npm run aliases:export. Jangan mengedit tabel ini secara manual.','','## Kontrak','',
'- Setiap aksi logis memiliki tepat tiga alias unik: alias utama bahasa Indonesia, sinonim yang dikenali, dan singkatan.',
'- Semua alias huruf kecil, tanpa spasi, dan terdaftar pada handler yang sama.',
'- Alias lama yang dipertahankan tetap menuju aksi/handler asli; argumen, izin, cooldown, dan efek samping tidak diubah.',
'- Operasi berbeda di dalam satu plugin tetap menjadi aksi berbeda.','','## Pemetaan lengkap','',
'| Kategori | Plugin | Aksi kanonis | Alias utama | Sinonim | Singkatan |',
'|---|---|---|---|---|---|'];
for(const row of rows)lines.push('| '+row.category+' | '+row.file+' | '+row.canonical+' | '+row.aliases[0]+' | '+row.aliases[1]+' | '+row.aliases[2]+' |');
lines.push('','## Deklarasi dinamis yang memerlukan pemeriksaan runtime','');
if(computed.length)for(const file of computed)lines.push('- '+file);else lines.push('- Tidak ada.');
lines.push('','## Regenerasi','','    npm run aliases:export','');
const output=lines.join('\n');
if(process.argv.includes('--write'))fs.writeFileSync(path.join(ROOT,'docs','reference','command-aliases.md'),output);
else process.stdout.write(output);
