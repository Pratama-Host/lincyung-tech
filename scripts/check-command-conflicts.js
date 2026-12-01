#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');
const {buildPluginAliasActions,extractCommandList}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..'),PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!e.name.startsWith('_'))walk(f,out);}else if(e.isFile()&&e.name.endsWith('.js')&&!e.name.startsWith('_'))out.push(f);}return out;}
const owners=new Map(),conflicts=[];
for(const file of walk(PLUGINS)){
 const source=fs.readFileSync(file,'utf8'),decl=extractCommandList(source);
 if(decl.kind==='none')continue;
 const rel=path.relative(ROOT,file).split(path.sep).join('/'),category=rel.split('/')[3]||'';
 for(const action of buildPluginAliasActions(rel,category,source,decl.commands))for(const alias of action.aliases){
  if(!owners.has(alias))owners.set(alias,new Set());
  owners.get(alias).add(rel+'#'+action.canonical);
 }
}
for(const [alias,items] of owners)if(items.size>1)conflicts.push({alias,items:[...items].sort()});
for(const conflict of conflicts)process.stderr.write('[CONFLICT] '+conflict.alias+': '+conflict.items.join(' <-> ')+'\n');
if(conflicts.length){process.stderr.write('\nFAILED: '+conflicts.length+' alias conflict(s).\n');process.exitCode=1;}
else process.stdout.write('OK: '+owners.size+' unique generated aliases; no static or computed-map conflicts.\n');
