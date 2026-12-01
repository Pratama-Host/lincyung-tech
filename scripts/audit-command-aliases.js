#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const {buildPluginAliasActions}=require('../src/utils/command-aliases');
const ROOT=path.resolve(__dirname,'..');
const PLUGINS=path.join(ROOT,'src','bot','plugins');
function walk(dir,out=[]){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory()){if(!entry.name.startsWith('_'))walk(full,out);}else if(entry.isFile()&&entry.name.endsWith('.js')&&!entry.name.startsWith('_'))out.push(full);}return out;}
const seen=new Map(),issues=[],computed=[];
let files=0,actions=0,aliases=0;
for(const file of walk(PLUGINS)){
 files++;
 const source=fs.readFileSync(file,'utf8');
 const declaration=source.match(/\bcommands\s*:\s*\[([\s\S]*?)\]/);
 if(!declaration){if(/\bcommands\s*:/.test(source))computed.push(path.relative(ROOT,file));continue;}
 const commands=[...declaration[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1]);
 const rel=path.relative(ROOT,file).split(path.sep).join('/');
 const category=rel.split('/')[2]||'';
 const groups=buildPluginAliasActions(rel,category,source,commands);
 for(const action of groups){
  actions++;
  if(action.aliases.length!==3||new Set(action.aliases).size!==3)issues.push(`[COUNT] ${rel} :: ${action.canonical} => ${action.aliases.join(', ')}`);
  for(const alias of action.aliases){
   aliases++;
   if(alias!==alias.toLowerCase()||/\s/.test(alias)||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(alias))issues.push(`[FORMAT] ${rel} :: ${alias}`);
   if(seen.has(alias)&&seen.get(alias)!==`${rel}#${action.canonical}`)issues.push(`[CONFLICT] ${alias}: ${seen.get(alias)} <-> ${rel}#${action.canonical}`);
   else seen.set(alias,`${rel}#${action.canonical}`);
  }
 }
}
process.stdout.write(`LOGICAL ACTION ALIAS AUDIT: ${files} plugin files; ${actions} actions; ${aliases} aliases; ${computed.length} computed declaration(s).\\n`);
for(const item of computed)process.stdout.write(`[COMPUTED] ${item}\\n`);
for(const issue of issues)process.stderr.write(issue+'\\n');
if(issues.length){process.stderr.write(`\\nFAILED: ${issues.length} alias issue(s).\\n`);process.exitCode=1;}
else process.stdout.write('OK: every statically declared logical action has exactly three unique aliases.\\n');
