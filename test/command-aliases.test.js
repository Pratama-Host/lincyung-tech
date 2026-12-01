'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {buildPluginAliasActions,expandCommands}=require('../src/utils/command-aliases');
test('true synonyms are grouped; distinct actions remain separate',()=>{
 const source=["if (cmd === 'cekcuaca' || cmd === 'weather') return runWeather();","if (cmd === 'mulaiabsen') return startAttendance();","if (cmd === 'hapusabsen') return stopAttendance();"].join('\n');
 const actions=buildPluginAliasActions('group/attendance.js','group',source,['cekcuaca','weather','mulaiabsen','hapusabsen']);
 assert.equal(actions.length,3);
 assert.deepEqual(actions[0].originals,['cekcuaca','weather']);
 assert.deepEqual(actions[1].originals,['mulaiabsen']);
 assert.deepEqual(actions[2].originals,['hapusabsen']);
});
test('every logical action receives exactly three valid aliases including its canonical command',()=>{
 const actions=buildPluginAliasActions('tools/sample.js','tools',"if(cmd==='calc'||cmd==='kalkulator'){}; if(cmd==='base64'){}",['calc','kalkulator','base64']);
 for(const action of actions){assert.equal(action.aliases.length,3);assert.equal(new Set(action.aliases).size,3);assert.ok(action.aliases.includes(action.canonical));for(const alias of action.aliases)assert.match(alias,/^[a-z0-9][a-z0-9_-]{0,63}$/);}
 assert.deepEqual(expandCommands(actions),[...new Set(actions.flatMap(a=>a.aliases))]);
});
test('plugin command alias mapping is deterministic',()=>{
 const args=['tools/demo.js','tools',"if(cmd==='cekapi'||cmd==='healthcheck'){}",['cekapi','healthcheck']];
 assert.deepEqual(buildPluginAliasActions(...args),buildPluginAliasActions(...args));
});
