#!/usr/bin/env node

import assert from 'node:assert/strict';
import makeWASocket, * as baileys from '@whiskeysockets/baileys';

const requiredExports = [
    'useMultiFileAuthState',
    'DisconnectReason',
    'fetchLatestBaileysVersion',
    'generateMessageID',
    'delay',
    'Browsers',
    'jidNormalizedUser',
    'proto',
    'getBinaryNodeChildren',
    'getBinaryNodeChild',
    'generateWAMessageContent',
    'generateForwardMessageContent',
    'prepareWAMessageMedia',
    'areJidsSameUser',
    'extractMessageContent',
    'downloadContentFromMessage',
    'generateWAMessageFromContent',
    'jidDecode',
    'generateWAMessage',
    'toBuffer',
    'getContentType',
    'getDevice'
];

assert.equal(typeof makeWASocket, 'function', 'Baileys default export must be the socket factory.');

for (const name of requiredExports) {
    assert.ok(name in baileys, 'Missing Baileys v7 export: ' + name);
    assert.notEqual(baileys[name], undefined, 'Baileys v7 export is undefined: ' + name);
}

assert.equal(typeof baileys.Browsers.ubuntu, 'function', 'Browsers.ubuntu preset must be available.');
assert.equal(typeof baileys.proto.WebMessageInfo.create, 'function', 'WebMessageInfo.create must be available.');
assert.equal(typeof baileys.useMultiFileAuthState, 'function', 'useMultiFileAuthState must be available.');

console.log('Baileys v7 ESM import smoke check: PASS');
console.log('Verified ' + (requiredExports.length + 1) + ' named/default API exports.');
