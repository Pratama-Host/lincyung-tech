'use strict';

// Compatibility facade retained for frozen connection bootstrap imports.
// Cloner/Jadibot is intentionally disabled; no sockets, sessions or pairing
// flows are created by this module.
const DISABLED_MESSAGE = 'Fitur Cloner/Jadibot telah dihentikan.';

function unavailable() {
    return { ok: false, disabled: true, message: DISABLED_MESSAGE };
}

module.exports = {
    getRunningJadibotSockets: () => [],
    resumeAllJadibot: async () => ({ ok: true, disabled: true, resumed: 0 }),
    getJadibotOwners: () => [],
    isSensitiveBlocked: () => false,
    getSensitiveBlockMessage: () => DISABLED_MESSAGE,
    checkClonerBroadcastCooldown: () => ({ blocked: false }),
    getPendingJadibotPrompt: () => null,
    claimCommandExecution: () => true,
    clearPendingJadibotPrompt: () => {},
    autoConfigureClone: unavailable
};
