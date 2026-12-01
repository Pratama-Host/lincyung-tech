#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');
const {buildAliasPlan,extractCommandList}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..'),PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!e.name.startsWith('_'))walk(f,out);}else if(e.isFile()&&e.name.endsWith('.js')&&!e.name.startsWith('_'))out.push(f);}return out;}

// Aliases are derived from one global plan (same planner the runtime loader uses) so the check runs
// against the exact set of aliases that would actually be registered.
const entries=[];
for(const file of walk(PLUGINS)){
 const source=fs.readFileSync(file,'utf8'),decl=extractCommandList(source);
 if(decl.kind==='none')continue;
 // Names mirror the runtime loader's `toRelativeName` so the deterministic hash-suffix fallback
 // alias matches the one that actually ships at runtime.
 const rel=path.relative(PLUGINS,file).split(path.sep).join('/'),category=rel.split('/')[0]||'';
 entries.push({fileName:rel,category,source,commands:decl.commands});
}
const plan=buildAliasPlan(entries);
const actions=[...plan.values()].flat();

// 1) alias <-> alias collisions across distinct logical actions
const aliasOwners=new Map();
for(const action of actions){
 const key=action.file+'#'+action.canonical;
 for(const alias of action.aliases){
  if(!aliasOwners.has(alias))aliasOwners.set(alias,new Set());
  aliasOwners.get(alias).add(key);
 }
}
const aliasConflicts=[...aliasOwners].filter(([,items])=>items.size>1);

// 2) alias colliding with a DIFFERENT logical action's original command.
//    This would let a generated alias shadow a real command when both are dispatchable,
//    which is exactly the drift the standardized layer must avoid.
const originalOwners=new Map();
for(const action of actions){
 const key=action.file+'#'+action.canonical;
 for(const original of action.originals)if(!originalOwners.has(original))originalOwners.set(original,key);
}
const aliasVsOriginal=[];
for(const action of actions){
 const key=action.file+'#'+action.canonical;
 for(const alias of action.aliases){
  const owner=originalOwners.get(alias);
  if(owner&&owner!==key)aliasVsOriginal.push({alias,aliasOf:key,originalOf:owner});
 }
}

for(const conflict of aliasConflicts)process.stderr.write('[CONFLICT] alias '+conflict[0]+': '+[...conflict[1]].sort().join(' <-> ')+'\n');
for(const conflict of aliasVsOriginal)process.stderr.write('[SHADOW] alias '+conflict.alias+' of '+conflict.aliasOf+' shadows original of '+conflict.originalOf+'\n');

const total=aliasConflicts.length+aliasVsOriginal.length;
if(total){process.stderr.write('\nFAILED: '+total+' alias conflict(s).\n');process.exitCode=1;}
else process.stdout.write('OK: '+aliasOwners.size+' unique generated aliases; no alias/alias or alias/original conflicts.\n');
