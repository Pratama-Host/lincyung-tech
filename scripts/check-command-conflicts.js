#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const {buildPluginAliasActions}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..');
const PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory()){if(!entry.name.startsWith('_'))walk(full,out);}else if(entry.isFile()&&entry.name.endsWith('.js')&&!entry.name.startsWith('_'))out.push(full);}return out;}
const owners=new Map(),conflicts=[],computed=[];
for(const file of walk(PLUGINS)){
 const source=fs.readFileSync(file,'utf8');
 const declaration=source.match(/\bcommands\s*:\s*\[([\s\S]*?)\]/);
 if(!declaration){if(/\bcommands\s*:/.test(source))computed.push(path.relative(ROOT,file));continue;}
 const commands=[...declaration[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1]);
 const rel=path.relative(ROOT,file).split(path.sep).join('/');
 const category=rel.split('/')[2]||'';
 for(const action of buildPluginAliasActions(rel,category,source,commands))for(const alias of action.aliases){
  if(!owners.has(alias))owners.set(alias,new Set());
  owners.get(alias).add(`${rel}#${action.canonical}`);
 }
}
for(const [alias,items] of owners)if(items.size>1)conflicts.push({alias,items:[...items].sort()});
for(const conflict of conflicts)process.stderr.write(`[CONFLICT] ${conflict.alias}: ${conflict.items.join(' <-> ')}\\n`);
for(const file of computed)process.stdout.write(`[COMPUTED] ${file}\\n`);
if(conflicts.length){process.stderr.write(`\\nFAILED: ${conflicts.length} alias conflict(s).\\n`);process.exitCode=1;}
else process.stdout.write(`OK: ${owners.size} unique generated aliases; no static conflicts.\\n`);
