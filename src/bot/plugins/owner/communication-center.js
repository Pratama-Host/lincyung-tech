'use strict';

const {
    ensureCommunicationCenter,
    normalizeJid,
    getActiveSubscribers,
    subscribe,
    unsubscribe,
    upsertTemplate,
    deleteTemplate,
    createCampaignDraft,
    findCampaign,
    addAuditLog
} = require('../../../utils/communication-center');
function createRuntimeDatabase() {
    const DataBase = require('../../../core/database');
    return new DataBase();
}
const {
    DEFAULT_TIME_ZONE,
    createScheduledCampaign,
    getScheduleForCampaign,
    cancelScheduledCampaign,
    markScheduleStatus,
    markCampaignWorkerActive,
    markCampaignWorkerFinished,
    isCampaignWorkerActive,
    installPersistentScheduler
} = require('../../../utils/persistent-scheduler');

const MAX_CAMPAIGN_RECIPIENTS = 100;
const SEND_DELAY_MS = 2500;
const BATCH_SIZE = 10;
const BATCH_BREAK_MS = 15000;
const activeCampaignRuns = new Map();

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCenter() {
    return ensureCommunicationCenter(global.db);
}

async function persist(database) {
    if (!database || typeof database.write !== 'function') throw new Error('Database writer tidak tersedia.');
    await database.write(global.db, true);
}

function renderMessage(message) {
    return String(message || '')
        .replace(/\{\{bot\}\}/gi, String(global.botname || 'Lincyung Tech'))
        .replace(/\{\{owner\}\}/gi, String(global.namaOwner || 'Owner'));
}

function getCampaignSummary(campaign) {
    const total = Array.isArray(campaign.recipients) ? campaign.recipients.length : 0;
    return [
        `ID: ${campaign.id}`,
        `Template: ${campaign.templateKey}`,
        `Status: ${String(campaign.status || 'unknown').toUpperCase()}`,
        `Target: ${total}`,
        `Terkirim: ${campaign.sent || 0}`,
        `Gagal: ${campaign.failed || 0}`,
        `Belum pasti: ${campaign.uncertain || 0}`,
        `Progres: ${campaign.cursor || 0}/${total}`,
        ...(campaign.scheduledAt ? [`Jadwal: ${campaign.scheduledLocalDateTime || new Date(campaign.scheduledAt).toISOString()} (${campaign.timeZone || DEFAULT_TIME_ZONE})`] : [])
    ].join('\n');
}

function reconcileInterruptedCampaigns(center) {
    let changed = false;
    for (const campaign of center.campaigns) {
        if (campaign.status !== 'running' || activeCampaignRuns.has(campaign.id) || isCampaignWorkerActive(campaign.id)) continue;
        campaign.status = 'interrupted';
        campaign.updatedAt = Date.now();
        markScheduleStatus(center, campaign.id, 'interrupted', campaign.updatedAt, 'Worker kampanye tidak aktif setelah restart.');
        for (const result of campaign.results || []) {
            if (result.status === 'pending') {
                result.status = 'uncertain';
                result.resolvedAt = Date.now();
                campaign.uncertain = (campaign.uncertain || 0) + 1;
            }
        }
        addAuditLog(center, 'campaign-interrupted', '', { campaignId: campaign.id, note: 'Worker tidak aktif; tidak ada pengiriman otomatis setelah restart.' });
        changed = true;
    }
    return changed;
}

async function runCampaign(Dinz, database, campaignId) {
    const control = { startedAt: Date.now() };
    activeCampaignRuns.set(campaignId, control);
    markCampaignWorkerActive(campaignId);
    try {
        let center = getCenter();
        let campaign = findCampaign(center, campaignId);
        if (!campaign || campaign.status !== 'running') return;

        const recipients = Array.isArray(campaign.recipients) ? campaign.recipients.slice() : [];
        while (campaign.cursor < recipients.length) {
            center = getCenter();
            campaign = findCampaign(center, campaignId);
            if (!campaign || campaign.status !== 'running') break;

            const index = campaign.cursor;
            const jid = normalizeJid(recipients[index]);
            if (!jid) {
                campaign.cursor = index + 1;
                campaign.failed = (campaign.failed || 0) + 1;
                campaign.results.push({ jid: String(recipients[index] || ''), status: 'invalid', attemptedAt: Date.now() });
                campaign.updatedAt = Date.now();
                await persist(database);
                continue;
            }
            if (center.subscribers[jid]?.active !== true) {
                campaign.cursor = index + 1;
                campaign.results.push({ jid, status: 'skipped-opt-out', attemptedAt: Date.now(), finishedAt: Date.now() });
                campaign.updatedAt = Date.now();
                addAuditLog(center, 'campaign-recipient-skipped-opt-out', '', { campaignId, recipient: jid });
                await persist(database);
                continue;
            }

            // Advance and persist before the network call. An interrupted attempt becomes
            // "uncertain" and is never resent automatically, avoiding duplicate delivery.
            campaign.cursor = index + 1;
            const result = { jid, status: 'pending', attemptedAt: Date.now() };
            campaign.results.push(result);
            campaign.updatedAt = Date.now();
            await persist(database);

            try {
                await Dinz.sendMessage(jid, { text: renderMessage(campaign.message) });
                result.status = 'sent';
                result.finishedAt = Date.now();
                campaign.sent = (campaign.sent || 0) + 1;
                addAuditLog(center, 'campaign-delivered', '', { campaignId, recipient: jid });
            } catch (error) {
                result.status = 'failed';
                result.finishedAt = Date.now();
                result.error = String(error && error.message || 'send-failed').slice(0, 160);
                campaign.failed = (campaign.failed || 0) + 1;
                addAuditLog(center, 'campaign-delivery-failed', '', { campaignId, recipient: jid, error: result.error });
            }
            campaign.updatedAt = Date.now();
            // The next recipient's pre-send checkpoint also saves this result. Persist
            // immediately only when pausing/cancelling or after the final recipient.
            if (campaign.status !== 'running' || campaign.cursor >= recipients.length) {
                await persist(database);
            }

            if (campaign.cursor < recipients.length && campaign.status === 'running') {
                await sleep(SEND_DELAY_MS);
                if (campaign.cursor > 0 && campaign.cursor % BATCH_SIZE === 0) await sleep(BATCH_BREAK_MS);
            }
        }

        center = getCenter();
        campaign = findCampaign(center, campaignId);
        if (campaign && campaign.status === 'running' && campaign.cursor >= (campaign.recipients || []).length) {
            campaign.status = 'completed';
            campaign.updatedAt = Date.now();
            markScheduleStatus(center, campaign.id, 'completed', campaign.updatedAt);
            addAuditLog(center, 'campaign-completed', '', { campaignId, sent: campaign.sent || 0, failed: campaign.failed || 0, uncertain: campaign.uncertain || 0 });
            await persist(database);
        }
    } catch (error) {
        try {
            const center = getCenter();
            const campaign = findCampaign(center, campaignId);
            if (campaign && campaign.status === 'running') {
                campaign.status = 'interrupted';
                campaign.lastError = String(error && error.message || 'worker-error').slice(0, 160);
                campaign.updatedAt = Date.now();
                markScheduleStatus(center, campaign.id, 'interrupted', campaign.updatedAt, campaign.lastError);
                for (const result of campaign.results || []) {
                    if (result.status === 'pending') {
                        result.status = 'uncertain';
                        result.resolvedAt = Date.now();
                        campaign.uncertain = (campaign.uncertain || 0) + 1;
                    }
                }
                addAuditLog(center, 'campaign-worker-error', '', { campaignId, error: campaign.lastError });
                await persist(database);
            }
        } catch (persistError) {
            console.error('[Communication Center] Gagal menyimpan status interupsi:', persistError.message);
        }
        console.error('[Communication Center] Campaign worker error:', error.message);
    } finally {
        activeCampaignRuns.delete(campaignId);
        markCampaignWorkerFinished(campaignId);
    }
}

function isPrivateDirectMessage(m) {
    const sender = normalizeJid(m && m.sender);
    const chat = normalizeJid(m && m.chat);
    return Boolean(m && !m.isGroup && sender && chat && sender === chat);
}

function splitCommandText(value) {
    const raw = String(value || '').trim();
    const space = raw.indexOf(' ');
    return space < 0 ? { action: raw.toLowerCase(), rest: '' } : {
        action: raw.slice(0, space).toLowerCase(),
        rest: raw.slice(space + 1).trim()
    };
}

// Persistent scheduler uses the existing main socket only; it never changes socket lifecycle.
// The singleton timer survives plugin hot-reload and always calls the latest worker callback.
installPersistentScheduler({
    getDatabase: createRuntimeDatabase,
    getDb: () => global.db,
    getSocket: () => global.socket,
    intervalMs: 15000,
    onDue: (campaignId, socket, database) => runCampaign(socket, database, campaignId)
});

module.exports = {
    name: 'communication-center',
    category: 'owner',
    commands: ['commsubscribe', 'commsunsubscribe', 'commstatus', 'comtemplate', 'campaign', 'kelola-commsubscribe', 'ow-combibe', 'kelola-commsunsubscribe', 'ow-comuibe', 'kelola-commstatus', 'ow-comttus', 'kelola-comtemplate', 'ow-commate', 'kelola-campaign', 'ow-camaign'],
    commandAliases: { 'kelola-commsubscribe': 'commsubscribe', 'ow-combibe': 'commsubscribe', 'kelola-commsunsubscribe': 'commsunsubscribe', 'ow-comuibe': 'commsunsubscribe', 'kelola-commstatus': 'commstatus', 'ow-comttus': 'commstatus', 'kelola-comtemplate': 'comtemplate', 'ow-commate': 'comtemplate', 'kelola-campaign': 'campaign', 'ow-camaign': 'campaign' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, isMainOwner, Reply, database, usedPrefix } = ctx;
        if (Dinz?.isJadibot) return Reply('Communication Center hanya tersedia pada bot utama.');

        const sender = normalizeJid(m && m.sender);
        if (ctx.command === 'commsubscribe' || ctx.command === 'commsunsubscribe') {
            if (!isPrivateDirectMessage(m) || !sender) return Reply('Perintah persetujuan hanya dapat digunakan melalui chat pribadi dengan bot.');
            const center = getCenter();
            const result = ctx.command === 'commsubscribe'
                ? subscribe(center, sender)
                : unsubscribe(center, sender);
            if (!result.ok) return Reply('Identitas WhatsApp tidak dapat divalidasi.');
            if (result.changed) {
                addAuditLog(center, ctx.command === 'commsubscribe' ? 'subscriber-opt-in' : 'subscriber-opt-out', sender);
                await persist(database);
            }
            return Reply(ctx.command === 'commsubscribe'
                ? (result.changed
                    ? '✅ Persetujuan dicatat. Kamu masuk daftar penerima pesan informasi Lincyung Tech. Gunakan .commsunsubscribe kapan saja untuk berhenti.'
                    : 'Kamu sudah terdaftar sebagai penerima informasi. Gunakan .commsunsubscribe untuk berhenti.')
                : (result.changed
                    ? '✅ Kamu sudah berhenti berlangganan. Nomormu tidak akan dipilih untuk kampanye berikutnya.'
                    : 'Kamu tidak sedang terdaftar sebagai penerima aktif.'));
        }

        if (!isCreator || !isMainOwner) return Reply(global.mess.owner || 'Khusus owner utama.');
        const center = getCenter();
        const wasReconciled = reconcileInterruptedCampaigns(center);
        if (wasReconciled) await persist(database);

        if (ctx.command === 'commstatus') {
            const activeCount = getActiveSubscribers(center).length;
            const drafts = center.campaigns.filter((item) => item.status === 'draft').length;
            const running = center.campaigns.filter((item) => item.status === 'running').length;
            const scheduled = center.schedules.filter((item) => item.status === 'scheduled').length;
            const interrupted = center.campaigns.filter((item) => item.status === 'interrupted').length;
            return Reply([
                'LINCYUNG TECH / COMMUNICATION CENTER',
                `Template: ${Object.keys(center.templates).length}`,
                `Penerima aktif (opt-in): ${activeCount}`,
                `Draft kampanye: ${drafts}`,
                `Kampanye berjalan: ${running}`,
                `Jadwal menunggu: ${scheduled}`,
                `Kampanye interrupted: ${interrupted}`,
                `Log audit tersimpan: ${center.auditLogs.length}`,
                '',
                `Panduan: ${usedPrefix}comtemplate | ${usedPrefix}campaign | ${usedPrefix}commstatus`
            ].join('\n'));
        }

        if (ctx.command === 'comtemplate') {
            const parsed = splitCommandText(text);
            if (parsed.action === 'list' || !parsed.action) {
                const items = Object.entries(center.templates).sort(([a], [b]) => a.localeCompare(b));
                return Reply(items.length
                    ? `TEMPLATE KOMUNIKASI\n${items.map(([key, item]) => `• ${key} (${String(item.body || '').length} karakter)`).join('\n')}\n\nTambah: ${usedPrefix}comtemplate add key|isi pesan\nPreview: ${usedPrefix}comtemplate preview key\nHapus: ${usedPrefix}comtemplate delete key`
                    : `Belum ada template.\nFormat: ${usedPrefix}comtemplate add key|isi pesan`);
            }
            if (parsed.action === 'add') {
                const separator = parsed.rest.indexOf('|');
                if (separator < 0) return Reply(`Format: ${usedPrefix}comtemplate add key|isi pesan`);
                const key = parsed.rest.slice(0, separator).trim();
                const body = parsed.rest.slice(separator + 1).trim();
                const result = upsertTemplate(center, key, body);
                if (!result.ok) {
                    const errors = {
                        'invalid-key': 'Key harus 2–24 karakter: huruf, angka, garis bawah, atau tanda hubung.',
                        'empty-body': 'Isi template tidak boleh kosong.',
                        'too-long': 'Isi template maksimal 3.500 karakter.'
                    };
                    return Reply(errors[result.reason] || 'Template tidak valid.');
                }
                addAuditLog(center, result.updated ? 'template-updated' : 'template-created', sender, { key: result.key });
                await persist(database);
                return Reply(`✅ Template *${result.key}* ${result.updated ? 'diperbarui' : 'dibuat'} dan tersimpan.`);
            }
            if (parsed.action === 'delete' || parsed.action === 'hapus') {
                const key = parsed.rest.toLowerCase();
                if (!deleteTemplate(center, key)) return Reply(`Template *${key || '-'}* tidak ditemukan.`);
                addAuditLog(center, 'template-deleted', sender, { key });
                await persist(database);
                return Reply(`✅ Template *${key}* dihapus. Draft/kampanye lama tetap memakai salinan pesan saat dibuat.`);
            }
            if (parsed.action === 'preview') {
                const key = parsed.rest.toLowerCase();
                const template = center.templates[key];
                if (!template) return Reply(`Template *${key || '-'}* tidak ditemukan.`);
                return Reply(`PREVIEW TEMPLATE: ${key}\n\n${renderMessage(template.body)}\n\nPenerima aktif saat ini: ${getActiveSubscribers(center).length}`);
            }
            return Reply(`Perintah template tidak dikenal.\n${usedPrefix}comtemplate list|add|preview|delete`);
        }

        if (ctx.command === 'campaign') {
            const parsed = splitCommandText(text);
            if (parsed.action === 'prepare' || parsed.action === 'buat') {
                const key = parsed.rest.toLowerCase();
                const result = createCampaignDraft(center, key);
                if (!result.ok) {
                    return Reply(result.reason === 'campaign-limit'
                        ? 'Riwayat campaign penuh. Selesaikan atau batalkan campaign lama terlebih dahulu; campaign aktif/interrupted tidak akan dihapus otomatis.'
                        : `Template *${key || '-'}* tidak ditemukan.`);
                }
                const recipients = getActiveSubscribers(center);
                const campaign = result.campaign;
                campaign.previewRecipientCount = recipients.length;
                addAuditLog(center, 'campaign-prepared', sender, { campaignId: campaign.id, templateKey: key });
                await persist(database);
                return Reply([
                    'CAMPAIGN DRAFT / PREVIEW',
                    `ID: ${campaign.id}`,
                    `Template: ${key}`,
                    `Target aktif saat ini: ${recipients.length}`,
                    '',
                    renderMessage(campaign.message),
                    '',
                    `Tidak ada pesan yang dikirim. Periksa isi dan target, lalu konfirmasi:`,
                    `${usedPrefix}campaign confirm ${campaign.id}`,
                    `Atau jadwalkan: ${usedPrefix}campaign schedule ${campaign.id} YYYY-MM-DD HH:mm Asia/Jakarta`
                ].join('\n'));
            }

            if (parsed.action === 'schedule' || parsed.action === 'jadwalkan') {
                const match = parsed.rest.match(/^(\S+)\s+(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2})\s+(\S+)$/);
                if (!match) {
                    return Reply(`Format: ${usedPrefix}campaign schedule <id> YYYY-MM-DD HH:mm <IANA-Timezone>\nContoh: ${usedPrefix}campaign schedule abc123 2026-12-05 18:30 Asia/Jakarta\nZona waktu wajib ditulis eksplisit. Jadwal minimal 1 menit dan maksimal 30 hari dari sekarang.`);
                }
                const [, campaignId, date, clock, timeZone] = match;
                const result = createScheduledCampaign(center, campaignId, `${date} ${clock}`, timeZone);
                if (!result.ok) {
                    const errors = {
                        'draft-not-found': 'Draft tidak ditemukan atau sudah diproses. Siapkan draft baru.',
                        'invalid-format': 'Format tanggal/waktu harus YYYY-MM-DD HH:mm.',
                        'invalid-date': 'Tanggal atau jam tidak valid.',
                        'invalid-timezone': 'Zona waktu IANA tidak dikenal. Contoh: Asia/Jakarta, Asia/Singapore, UTC.',
                        'nonexistent-local-time': 'Waktu lokal itu tidak ada karena perubahan jam zona waktu (DST). Pilih waktu lain.',
                        'too-soon': 'Jadwal harus setidaknya 1 menit dari sekarang.',
                        'too-far': 'Jadwal maksimal 30 hari dari sekarang.',
                        'no-recipients': 'Tidak ada penerima aktif. Mereka harus opt-in melalui chat pribadi terlebih dahulu.',
                        'recipient-limit': `Penerima aktif ${result.count} melebihi batas 100.`,
                        'schedule-limit': 'Daftar jadwal penuh. Selesaikan atau batalkan jadwal lama terlebih dahulu.'
                    };
                    return Reply(errors[result.reason] || 'Jadwal tidak dapat dibuat.');
                }
                result.schedule.createdBy = sender;
                addAuditLog(center, 'campaign-scheduled', sender, {
                    campaignId: result.campaign.id,
                    scheduleId: result.schedule.id,
                    recipientCount: result.campaign.recipients.length,
                    scheduledAt: result.schedule.scheduledAt,
                    timeZone: result.schedule.timeZone
                });
                await persist(database);
                const localLabel = `${result.schedule.localDateTime} ${result.schedule.timeZone}`;
                return Reply([
                    '✅ CAMPAIGN BERHASIL DIJADWALKAN',
                    `Campaign: ${result.campaign.id}`,
                    `Schedule: ${result.schedule.id}`,
                    `Waktu: ${localLabel}`,
                    `Penerima snapshot: ${result.campaign.recipients.length}`,
                    '',
                    'Pesan belum dikirim. Scheduler akan menjalankan kampanye setelah waktunya tiba dan bot utama tersambung.',
                    `Periksa: ${usedPrefix}campaign schedules`,
                    `Batalkan: ${usedPrefix}campaign cancel ${result.campaign.id}`,
                    result.ambiguous ? 'Catatan: waktu lokal ambigu karena DST; dipilih kemunculan yang lebih awal.' : ''
                ].filter(Boolean).join('\n'));
            }

            const idOrAction = parsed.rest.split(/\s+/, 1)[0] || '';
            const remainder = parsed.rest.slice(idOrAction.length).trim();
            if (parsed.action === 'list' || !parsed.action) {
                const items = center.campaigns.slice(0, 10);
                return Reply(items.length
                    ? `CAMPAIGN TERBARU\n${items.map((item) => `${item.id} — ${item.templateKey} — ${String(item.status).toUpperCase()} — ${item.sent || 0}/${(item.recipients || []).length}`).join('\n')}`
                    : 'Belum ada kampanye. Gunakan .campaign prepare <template>.');
            }
            if (parsed.action === 'schedules' || parsed.action === 'jadwal') {
                const items = center.schedules.slice(0, 20);
                return Reply(items.length
                    ? `JADWAL CAMPAIGN\n${items.map((item) => {
                        const campaign = findCampaign(center, item.campaignId);
                        return `${item.id} — ${item.campaignId} — ${String(item.status).toUpperCase()}\n${item.localDateTime} ${item.timeZone}\nTarget: ${(campaign?.recipients || []).length}`;
                    }).join('\n\n')}`
                    : 'Belum ada jadwal kampanye. Gunakan .campaign schedule setelah membuat draft.');
            }
            if (parsed.action === 'status') {
                const campaign = idOrAction ? findCampaign(center, idOrAction) : center.campaigns[0];
                if (!campaign) return Reply('Kampanye tidak ditemukan.');
                const schedule = getScheduleForCampaign(center, campaign.id);
                return Reply(`CAMPAIGN STATUS\n${getCampaignSummary(campaign)}${schedule ? `\nSchedule ID: ${schedule.id}\nSchedule status: ${String(schedule.status).toUpperCase()}` : ''}${campaign.lastError ? `\nError terakhir: ${campaign.lastError}` : ''}`);
            }
            if (parsed.action === 'confirm' || parsed.action === 'konfirmasi') {
                const campaign = findCampaign(center, idOrAction);
                if (!campaign || campaign.status !== 'draft') return Reply('Draft tidak ditemukan atau sudah pernah dikonfirmasi. Buat draft baru untuk pengiriman baru.');
                const running = center.campaigns.find((item) => item.status === 'running' && item.id !== campaign.id);
                if (running || activeCampaignRuns.size > 0) return Reply('Masih ada kampanye yang berjalan. Selesaikan, jeda, atau batalkan terlebih dahulu.');
                const recipients = getActiveSubscribers(center);
                if (!recipients.length) return Reply('Tidak ada penerima aktif. Pengguna harus menjalankan .commsubscribe melalui chat pribadi terlebih dahulu.');
                if (recipients.length > MAX_CAMPAIGN_RECIPIENTS) {
                    return Reply(`Target ${recipients.length} melebihi batas ${MAX_CAMPAIGN_RECIPIENTS} penerima per kampanye. Kurangi daftar aktif sebelum membuat konfirmasi baru.`);
                }
                campaign.recipients = recipients;
                campaign.cursor = 0;
                campaign.sent = 0;
                campaign.failed = 0;
                campaign.uncertain = 0;
                campaign.results = [];
                campaign.status = 'running';
                campaign.confirmedAt = Date.now();
                campaign.updatedAt = Date.now();
                addAuditLog(center, 'campaign-confirmed', sender, { campaignId: campaign.id, recipientCount: recipients.length });
                await persist(database);
                void runCampaign(Dinz, database, campaign.id);
                return Reply(`✅ Kampanye *${campaign.id}* dikonfirmasi.\nTarget tetap: ${recipients.length} penerima yang sudah opt-in.\nJeda: 2,5 detik per pesan + 15 detik setiap 10 pesan.\nKontrol: ${usedPrefix}campaign pause ${campaign.id} | status | cancel`);
            }
            if (parsed.action === 'pause' || parsed.action === 'jeda') {
                const campaign = findCampaign(center, idOrAction);
                if (!campaign || campaign.status !== 'running') return Reply('Kampanye tidak sedang berjalan.');
                campaign.status = 'paused';
                campaign.updatedAt = Date.now();
                markScheduleStatus(center, campaign.id, 'paused', campaign.updatedAt);
                addAuditLog(center, 'campaign-paused', sender, { campaignId: campaign.id });
                await persist(database);
                return Reply(`⏸️ Kampanye ${campaign.id} dijeda. Pesan yang sedang dikirim mungkin selesai; penerima berikutnya tidak akan diproses.`);
            }
            if (parsed.action === 'resume' || parsed.action === 'lanjut') {
                const campaign = findCampaign(center, idOrAction);
                if (!campaign || !['paused', 'interrupted'].includes(campaign.status)) return Reply('Kampanye tidak dapat dilanjutkan. Status harus PAUSED atau INTERRUPTED.');
                if (activeCampaignRuns.has(campaign.id) || activeCampaignRuns.size > 0) return Reply('Worker kampanye masih aktif. Coba lagi setelah status berhenti diperbarui.');
                const running = center.campaigns.find((item) => item.status === 'running' && item.id !== campaign.id);
                if (running) return Reply(`Kampanye lain (${running.id}) masih berjalan.`);
                campaign.status = 'running';
                campaign.updatedAt = Date.now();
                markScheduleStatus(center, campaign.id, 'running', campaign.updatedAt);
                addAuditLog(center, 'campaign-resumed', sender, { campaignId: campaign.id, fromCursor: campaign.cursor });
                await persist(database);
                void runCampaign(Dinz, database, campaign.id);
                return Reply(`▶️ Kampanye ${campaign.id} dilanjutkan dari progres ${campaign.cursor}/${(campaign.recipients || []).length}. Penerima dengan status belum pasti tidak dikirim ulang.`);
            }
            if (parsed.action === 'cancel' || parsed.action === 'stop' || parsed.action === 'batal') {
                const campaign = findCampaign(center, idOrAction);
                if (!campaign || !['draft', 'scheduled', 'running', 'paused', 'interrupted'].includes(campaign.status)) return Reply('Kampanye tidak ditemukan atau sudah final.');
                cancelScheduledCampaign(center, campaign.id);
                addAuditLog(center, 'campaign-cancelled', sender, { campaignId: campaign.id });
                await persist(database);
                return Reply(`🛑 Kampanye ${campaign.id} dibatalkan. Jadwal terkait juga dinonaktifkan; pesan yang sudah terkirim tidak dapat ditarik kembali.`);
            }
            return Reply(`Perintah kampanye:\n${usedPrefix}campaign prepare <template>\n${usedPrefix}campaign confirm <id>\n${usedPrefix}campaign schedule <id> YYYY-MM-DD HH:mm <timezone>\n${usedPrefix}campaign schedules\n${usedPrefix}campaign status [id]\n${usedPrefix}campaign pause <id>\n${usedPrefix}campaign resume <id>\n${usedPrefix}campaign cancel <id>\n${usedPrefix}campaign list`);
        }

        return false;
    }
};
