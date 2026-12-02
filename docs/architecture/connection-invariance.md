# ESM, Baileys, and Connection Compatibility

## Runtime target

The repository root is ESM (`package.json` uses `"type": "module"`) and requires Node.js 20 or newer. The root entrypoint `index.js` imports the official `@whiskeysockets/baileys` v7 namespace, then loads `index.cjs` as an explicit compatibility adapter.

## CommonJS compatibility boundary

This is an ESM-first bootstrap, not yet a blanket conversion of every module. The existing core runtime and dynamic plugin registry still depend on `require()`, `module.exports`, and CommonJS plugin loading. They are isolated through `src/package.json`; maintenance scripts and tests have their own CommonJS package scopes. This preserves the current plugin execution contract while the outer application entrypoint and Baileys integration use ESM.

## Baileys v7 changes

- The dependency is the official `@whiskeysockets/baileys@7.0.0` package.
- Node.js 20+ is required.
- Socket and message modules receive Baileys exports through the ESM namespace initialized by `index.js`.
- The old `makeInMemoryStore` export is replaced by `src/core/memory-store.js`, preserving the message buckets used by the bot and handling v7 history/delete events.
- Protobuf `WebMessageInfo.fromObject()` and `toObject()` calls are replaced by `WebMessageInfo.create()`.
- LID/phone-number pairs are read from v7 metadata and the `lid-mapping.update` event.
- The large patch set in `index.cjs` was written for a v6 fork. It is guarded so it is skipped on v7 rather than applying regex mutations to incompatible internal files.

## Secrets and database

The MongoDB URI is no longer embedded in source code. Set `MONGO_URI` in the runtime environment. An empty value keeps the local JSON database path. The old URI was already present in the public Git history, so it must be rotated separately; deleting it from the current file does not erase past commits.

## Install and verify

After pulling `main`, run `npm install` to regenerate the stale lockfile for Baileys v7, then run:

```bash
node scripts/check-syntax.js
node scripts/verify-connection-invariants.js
node --test test/*.test.js
```

Do not use `npm ci` until `package-lock.json` has been regenerated. Static checks do not establish that WhatsApp pairing, reconnect, media, group operations, or every plugin work at runtime; those still require a real bot session after installation.

## Scope of the contract

This file documents the current compatibility boundary and expected connection bootstrap. It does not claim that all 600+ JavaScript files have been converted to ESM or that the live WhatsApp flow has been runtime-tested.
