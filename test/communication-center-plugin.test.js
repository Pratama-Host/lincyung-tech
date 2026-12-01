'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const plugin = require('../src/bot/plugins/owner/communication-center');

function makeContext(overrides = {}) {
    const replies = [];
    const writes = [];
    const context = {
        Dinz: { isJadibot: false, sendMessage: async (...args) => writes.push(args) },
        m: { isGroup: false, sender: '628123456789@s.whatsapp.net', chat: '628123456789@s.whatsapp.net' },
        text: '',
        command: 'commstatus',
        isCreator: true,
        isMainOwner: true,
        usedPrefix: '.',
        database: { write: async () => undefined },
        Reply: async (message) => { replies.push(String(message)); return true; },
        ...overrides
    };
    return { context, replies, writes };
}

test('opt-in, template, preview, explicit confirmation and delivery work end-to-end with mocked transport', async () => {
    global.db = { database: {} };
    global.botname = 'Lincyung Tech Test';
    global.namaOwner = 'Owner Test';

    const user = makeContext({ command: 'commsubscribe', isCreator: false, isMainOwner: false });
    await plugin.execute(user.context);
    assert.match(user.replies[0], /Persetujuan dicatat/);

    const owner = makeContext({
        command: 'comtemplate',
        text: 'add info|Halo dari {{bot}}',
        database: { write: async () => undefined }
    });
    await plugin.execute(owner.context);
    assert.match(owner.replies[0], /Template \*info\* dibuat/);

    const draft = makeContext({ command: 'campaign', text: 'prepare info' });
    await plugin.execute(draft.context);
    const id = draft.replies[0].match(/ID: ([a-z0-9]+)/i)?.[1];
    assert.ok(id, 'draft response should contain campaign ID');
    assert.match(draft.replies[0], /Tidak ada pesan yang dikirim/);

    const sent = [];
    const confirm = makeContext({
        command: 'campaign',
        text: `confirm ${id}`,
        Dinz: { isJadibot: false, sendMessage: async (jid, payload) => sent.push({ jid, payload }) }
    });
    await plugin.execute(confirm.context);
    assert.match(confirm.replies[0], /dikonfirmasi/);

    // One recipient completes without the inter-recipient delay.
    for (let i = 0; i < 30; i++) {
        const campaign = global.db.database.communicationCenter.campaigns.find((item) => item.id === id);
        if (campaign && campaign.status === 'completed') break;
        await new Promise((resolve) => setTimeout(resolve, 10));
    }
    const completed = global.db.database.communicationCenter.campaigns.find((item) => item.id === id);
    assert.equal(completed.status, 'completed');
    assert.equal(completed.sent, 1);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].jid, '628123456789@s.whatsapp.net');
    assert.equal(sent[0].payload.text, 'Halo dari Lincyung Tech Test');

    const optout = makeContext({
        command: 'commsunsubscribe',
        isCreator: false,
        isMainOwner: false
    });
    await plugin.execute(optout.context);
    assert.match(optout.replies[0], /berhenti berlangganan/);
    assert.equal(global.db.database.communicationCenter.subscribers['628123456789@s.whatsapp.net'].active, false);
});

test('subscription commands refuse group context', async () => {
    global.db = { database: {} };
    const user = makeContext({
        command: 'commsubscribe',
        m: { isGroup: true, sender: '628123456789@s.whatsapp.net', chat: '120363000000000000@g.us' },
        isCreator: false,
        isMainOwner: false
    });
    await plugin.execute(user.context);
    assert.match(user.replies[0], /chat pribadi/);
    assert.equal(global.db.database.communicationCenter, undefined);
});

test('pause stops the next recipient and explicit resume continues from saved cursor', async () => {
    global.db = { database: { communicationCenter: {
        version: 1,
        templates: { notice: { body: 'Update', createdAt: Date.now(), updatedAt: Date.now() } },
        subscribers: {
            '628111111111@s.whatsapp.net': { active: true },
            '628222222222@s.whatsapp.net': { active: true }
        },
        campaigns: [],
        auditLogs: []
    } } };

    const draft = makeContext({ command: 'campaign', text: 'prepare notice' });
    await plugin.execute(draft.context);
    const id = draft.replies[0].match(/ID: ([a-z0-9]+)/i)?.[1];
    assert.ok(id);

    let releaseFirst;
    let firstStartedResolve;
    const firstStarted = new Promise((resolve) => { firstStartedResolve = resolve; });
    const sent = [];
    const confirm = makeContext({
        command: 'campaign',
        text: `confirm ${id}`,
        Dinz: {
            isJadibot: false,
            sendMessage: async (jid, payload) => {
                sent.push({ jid, payload });
                if (sent.length === 1) {
                    firstStartedResolve();
                    await new Promise((resolve) => { releaseFirst = resolve; });
                }
            }
        }
    });
    await plugin.execute(confirm.context);
    await firstStarted;

    const pause = makeContext({ command: 'campaign', text: `pause ${id}` });
    await plugin.execute(pause.context);
    releaseFirst();

    for (let i = 0; i < 50; i++) {
        const campaign = global.db.database.communicationCenter.campaigns.find((item) => item.id === id);
        if (campaign?.results?.[0]?.status === 'sent') break;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
    let campaign = global.db.database.communicationCenter.campaigns.find((item) => item.id === id);
    assert.equal(campaign.status, 'paused');
    assert.equal(campaign.cursor, 1);
    assert.equal(sent.length, 1);

    const resume = makeContext({
        command: 'campaign',
        text: `resume ${id}`,
        Dinz: { isJadibot: false, sendMessage: async (jid, payload) => sent.push({ jid, payload }) }
    });
    await plugin.execute(resume.context);
    for (let i = 0; i < 50; i++) {
        campaign = global.db.database.communicationCenter.campaigns.find((item) => item.id === id);
        if (campaign?.status === 'completed') break;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    assert.equal(campaign.status, 'completed');
    assert.equal(campaign.sent, 2);
    assert.equal(sent.length, 2);
});

test('stale running campaign is marked interrupted and pending delivery is never auto-sent', async () => {
    const id = 'recovery1';
    global.db = { database: { communicationCenter: {
        version: 1,
        templates: {},
        subscribers: { '628123456789@s.whatsapp.net': { active: true } },
        campaigns: [{
            id,
            templateKey: 'notice',
            message: 'Recovery test',
            status: 'running',
            recipients: ['628123456789@s.whatsapp.net'],
            cursor: 1,
            sent: 0,
            failed: 0,
            uncertain: 0,
            results: [{ jid: '628123456789@s.whatsapp.net', status: 'pending' }]
        }],
        auditLogs: []
    } } };
    const sent = [];
    const status = makeContext({
        command: 'campaign',
        text: `status ${id}`,
        Dinz: { isJadibot: false, sendMessage: async (...args) => sent.push(args) }
    });
    await plugin.execute(status.context);
    const campaign = global.db.database.communicationCenter.campaigns[0];
    assert.equal(campaign.status, 'interrupted');
    assert.equal(campaign.uncertain, 1);
    assert.equal(campaign.results[0].status, 'uncertain');
    assert.match(status.replies[0], /INTERRUPTED/);
    assert.equal(sent.length, 0);
});


test('owner can schedule a prepared campaign with an explicit timezone and cancel it', async () => {
    global.db = { database: {} };
    global.socket = undefined;

    const user = makeContext({ command: 'commsubscribe', isCreator: false, isMainOwner: false });
    await plugin.execute(user.context);

    const template = makeContext({ command: 'comtemplate', text: 'add schedule|Pesan sesuai jadwal' });
    await plugin.execute(template.context);

    const draft = makeContext({ command: 'campaign', text: 'prepare schedule' });
    await plugin.execute(draft.context);
    const id = draft.replies[0].match(/ID: ([a-z0-9]+)/i)?.[1];
    assert.ok(id);

    const future = new Date(Date.now() + 3 * 60 * 60 * 1000);
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(future).filter((part) => part.type !== 'literal').map((part) => [part.type, part.value]));
    const localDate = `${parts.year}-${parts.month}-${parts.day}`;
    const localTime = `${parts.hour}:${parts.minute}`;
    const schedule = makeContext({
        command: 'campaign',
        text: `schedule ${id} ${localDate} ${localTime} Asia/Jakarta`
    });
    await plugin.execute(schedule.context);
    assert.match(schedule.replies[0], /BERHASIL DIJADWALKAN/);
    const center = global.db.database.communicationCenter;
    const campaign = center.campaigns.find((item) => item.id === id);
    assert.equal(campaign.status, 'scheduled');
    assert.equal(campaign.recipients.length, 1);
    assert.equal(center.schedules[0].status, 'scheduled');
    assert.equal(center.schedules[0].timeZone, 'Asia/Jakarta');

    const cancel = makeContext({ command: 'campaign', text: `cancel ${id}` });
    await plugin.execute(cancel.context);
    assert.equal(campaign.status, 'cancelled');
    assert.equal(center.schedules[0].status, 'cancelled');
});
