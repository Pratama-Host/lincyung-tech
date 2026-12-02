import * as baileys from '@whiskeysockets/baileys';

if (typeof baileys.default !== 'function') {
    throw new TypeError('The installed Baileys package does not expose its ESM default socket factory.');
}

globalThis.__LINCYUNG_BAILEYS__ = baileys;

await import('./index.cjs');
