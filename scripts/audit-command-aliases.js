#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');
const {buildAliasPlan,extractCommandList}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..'),PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!e.name.startsWith('_'))walk(f,out);}else if(e.isFile()&&e.name.endsWith('.js')&&!e.name.startsWith('_'))out.push(f);}return out;}
const seen=new Map(),issues=[],computed=[],unregistered=[];
let files=0,actions=0,aliases=0;
// Single global plan mirrors the runtime loader, so the audited alias set is exactly what ships.
const entries=[];
for(const file of walk(PLUGINS)){
 files++;const source=fs.readFileSync(file,'utf8'),decl=extractCommandList(source);
 const rel=path.relative(ROOT,file).split(path.sep).join('/'),category=rel.split('/')[3]||'';
 if(decl.kind==='none'){unregistered.push(rel);continue;}
 if(decl.kind!=='literal')computed.push(rel+' ('+decl.kind+')');
 entries.push({fileName:rel,category,source,commands:decl.commands});
}
const plan=buildAliasPlan(entries);
for(const [rel,groups] of plan){
 for(const action of groups){
  actions++;
  if(action.aliases.length!==3||new Set(action.aliases).size!==3)issues.push('[COUNT] '+rel+' :: '+action.canonical+' => '+action.aliases.join(', '));
  for(const alias of action.aliases){
   aliases++;
   if(alias!==alias.toLowerCase()||/\s/.test(alias)||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(alias))issues.push('[FORMAT] '+rel+' :: '+alias);
   const owner=rel+'#'+action.canonical;
   if(seen.has(alias)&&seen.get(alias)!==owner)issues.push('[CONFLICT] '+alias+': '+seen.get(alias)+' <-> '+owner);
   else seen.set(alias,owner);
  }
 }
}
process.stdout.write('LOGICAL ACTION ALIAS AUDIT: '+files+' plugin files; '+actions+' actions; '+aliases+' aliases; '+computed.length+' computed declarations; '+unregistered.length+' files without command declarations.\n');
for(const item of computed)process.stdout.write('[COMPUTED] '+item+'\n');
for(const item of unregistered)process.stdout.write('[NO COMMANDS] '+item+'\n');
for(const issue of issues)process.stderr.write(issue+'\n');
if(issues.length){process.stderr.write('\nFAILED: '+issues.length+' alias issue(s).\n');process.exitCode=1;}
else process.stdout.write('OK: every extracted logical action has exactly three unique aliases.\n');
