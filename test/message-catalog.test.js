'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { renderMessage } = require('../src/utils/message-catalog');

test('message catalog renders Indonesian success and error templates', () => {
    assert.match(renderMessage('success', { title: 'Selesai', detail: 'Data disimpan.' }), /LINCYUNG TECH \/ SELESAI/);
    assert.match(renderMessage('error', { cause: 'Timeout', hint: 'Coba lagi.' }), /Penyebab: Timeout/);
});

test('message catalog rejects unknown template types', () => {
    assert.throws(() => renderMessage('unknown'), /Tipe pesan tidak dikenal/);
});
