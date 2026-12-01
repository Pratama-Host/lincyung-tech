const axios = require('axios');
let createCanvas, loadImage;
try { ({ createCanvas, loadImage } = require('canvas')); } catch (e) {}

function isNumber(x) {
    return typeof x === 'number' && !isNaN(x);
}

function rrp(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function petal(ctx, cx, cy, r, angle, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r * 0.5, -r * 0.8, -r * 0.3, -r * 1.5, 0, -r * 1.6);
    ctx.bezierCurveTo(r * 0.3, -r * 1.5, r * 0.5, -r * 0.8, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
}

function sakura(ctx, cx, cy, r, color, alpha = 1) {
    for (let i = 0; i < 5; i++) petal(ctx, cx, cy, r, (Math.PI * 2 / 5) * i, color, alpha);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8f0';
    ctx.fill();
    ctx.restore();
}

function fadeLine(ctx, y, W, color) {
    const g = ctx.createLinearGradient(30, 0, W - 30, 0);
    g.addColorStop(0, 'transparent');
    g.addColorStop(0.12, color);
    g.addColorStop(0.88, color);
    g.addColorStop(1, 'transparent');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.lineTo(W - 30, y);
    ctx.stroke();
}

function cornerL(ctx, x, y, w, h, size, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]
        .forEach(([cx, cy, dx, dy]) => {
            ctx.beginPath();
            ctx.moveTo(cx + dx * size, cy);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx, cy + dy * size);
            ctx.stroke();
        });
}

function drawDefaultAvatar(ctx, cx, cy, r) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const aG = ctx.createRadialGradient(cx - 20, cy - 20, 10, cx, cy, r);
    aG.addColorStop(0, '#fde8f0');
    aG.addColorStop(1, '#f4b8cc');
    ctx.fillStyle = aG;
    ctx.fill();
    ctx.restore();
    ctx.font = 'bold 56px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#c9184a';
    ctx.fillText('~', cx, cy + 4);
}

function getRoleByLevel(level = 0) {
    const roles = [
        [0, 'Beginner'],
        [4, 'Cadet'],
        [8, 'Private'],
        [12, 'Corporal'],
        [16, 'Sergeant'],
        [20, 'Staff Sergeant'],
        [24, 'Master Sergeant'],
        [28, 'Second Lieutenant'],
        [32, 'First Lieutenant'],
        [36, 'Captain'],
        [40, 'Major'],
        [45, 'Lieutenant Colonel'],
        [50, 'Colonel'],
        [55, 'Brigadier General'],
        [60, 'Major General'],
        [65, 'Lieutenant General'],
        [70, 'General'],
        [80, 'Field Marshal'],
        [100, 'Grand Master'],
        [120, 'Legendary Hero'],
        [150, 'Demigod'],
        [200, 'Immortal God']
    ];
    let userRole = 'Beginner';
    for (const [lvl, r] of roles) {
        if (level >= lvl) userRole = r;
    }
    return userRole;
}

function initRpgUser(user) {
    if (!user || typeof user !== 'object') return {};

    if (!isNumber(user.exp)) user.exp = 0;
    if (!isNumber(user.level)) user.level = 0;
    if (!user.role) user.role = 'Beginner';
    if (!user.skill) user.skill = '';
    if (!isNumber(user.health)) user.health = 100;
    if (!isNumber(user.money)) user.money = 1000;
    if (!isNumber(user.bank)) user.bank = 0;
    if (!isNumber(user.atm)) user.atm = 0;

    if (!isNumber(user.potion)) user.potion = 10;
    if (!isNumber(user.trash)) user.trash = 0;
    if (!isNumber(user.wood)) user.wood = 0;
    if (!isNumber(user.rock)) user.rock = 0;
    if (!isNumber(user.string)) user.string = 0;
    if (!isNumber(user.iron)) user.iron = 0;
    if (!isNumber(user.gold)) user.gold = 0;
    if (!isNumber(user.diamond)) user.diamond = 0;
    if (!isNumber(user.emerald)) user.emerald = 0;
    if (!isNumber(user.upgrader)) user.upgrader = 0;

    if (!isNumber(user.common)) user.common = 0;
    if (!isNumber(user.uncommon)) user.uncommon = 0;
    if (!isNumber(user.mythic)) user.mythic = 0;
    if (!isNumber(user.legendary)) user.legendary = 0;
    if (!isNumber(user.pet)) user.pet = 0;

    if (!isNumber(user.sword)) user.sword = 0;
    if (!isNumber(user.sworddurability)) user.sworddurability = 0;
    if (!isNumber(user.armor)) user.armor = 0;
    if (!isNumber(user.armordurability)) user.armordurability = 0;
    if (!isNumber(user.pickaxe)) user.pickaxe = 0;
    if (!isNumber(user.pickaxedurability)) user.pickaxedurability = 0;
    if (!isNumber(user.fishingrod)) user.fishingrod = 0;
    if (!isNumber(user.fishingroddurability)) user.fishingroddurability = 0;

    if (!isNumber(user.petFood)) user.petFood = 0;
    if (!isNumber(user.cat)) user.cat = 0;
    if (!isNumber(user.catexp)) user.catexp = 0;
    if (!isNumber(user.dog)) user.dog = 0;
    if (!isNumber(user.dogexp)) user.dogexp = 0;
    if (!isNumber(user.fox)) user.fox = 0;
    if (!isNumber(user.foxexp)) user.foxexp = 0;
    if (!isNumber(user.horse)) user.horse = 0;
    if (!isNumber(user.horseexp)) user.horseexp = 0;

    if (!isNumber(user.ikan)) user.ikan = 0;
    if (!isNumber(user.lele)) user.lele = 0;
    if (!isNumber(user.nila)) user.nila = 0;
    if (!isNumber(user.bawal)) user.bawal = 0;
    if (!isNumber(user.udang)) user.udang = 0;
    if (!isNumber(user.paus)) user.paus = 0;
    if (!isNumber(user.kepiting)) user.kepiting = 0;
    if (!isNumber(user.gurita)) user.gurita = 0;
    if (!isNumber(user.cumi)) user.cumi = 0;
    if (!isNumber(user.buntal)) user.buntal = 0;
    if (!isNumber(user.dory)) user.dory = 0;
    if (!isNumber(user.lumba)) user.lumba = 0;
    if (!isNumber(user.lobster)) user.lobster = 0;
    if (!isNumber(user.hiu)) user.hiu = 0;

    if (!isNumber(user.banteng)) user.banteng = 0;
    if (!isNumber(user.harimau)) user.harimau = 0;
    if (!isNumber(user.gajah)) user.gajah = 0;
    if (!isNumber(user.kambing)) user.kambing = 0;
    if (!isNumber(user.panda)) user.panda = 0;
    if (!isNumber(user.buaya)) user.buaya = 0;
    if (!isNumber(user.kerbau)) user.kerbau = 0;
    if (!isNumber(user.sapi)) user.sapi = 0;
    if (!isNumber(user.monyet)) user.monyet = 0;
    if (!isNumber(user.babihutan)) user.babihutan = 0;
    if (!isNumber(user.babi)) user.babi = 0;
    if (!isNumber(user.ayam)) user.ayam = 0;

    if (!isNumber(user.botol)) user.botol = 0;
    if (!isNumber(user.kaleng)) user.kaleng = 0;
    if (!isNumber(user.kardus)) user.kardus = 0;
    if (!isNumber(user.gelas)) user.gelas = 0;
    if (!isNumber(user.plastik)) user.plastik = 0;

    if (!isNumber(user.lastclaim)) user.lastclaim = 0;
    if (!isNumber(user.lastweekly)) user.lastweekly = 0;
    if (!isNumber(user.lastmonthly)) user.lastmonthly = 0;
    if (!isNumber(user.lastadventure)) user.lastadventure = 0;
    if (!isNumber(user.lastfishing)) user.lastfishing = 0;
    if (!isNumber(user.lastmining)) user.lastmining = 0;
    if (!isNumber(user.lastparming)) user.lastparming = 0;
    if (!isNumber(user.lastberburu)) user.lastberburu = 0;
    if (!isNumber(user.lastmulung)) user.lastmulung = 0;
    if (!isNumber(user.lastnguli)) user.lastnguli = 0;
    if (!isNumber(user.lastngojek)) user.lastngojek = 0;
    if (!isNumber(user.lastkerja)) user.lastkerja = 0;
    if (!isNumber(user.lastrob)) user.lastrob = 0;
    if (!isNumber(user.lastmaling)) user.lastmaling = 0;
    if (!isNumber(user.lastduel)) user.lastduel = 0;
    if (!isNumber(user.lastdungeon)) user.lastdungeon = 0;

    user.role = getRoleByLevel(user.level);
    return user;
}

const HITORI_RPG = {

xpRange(level) {
        const min = 100 * Math.pow(level, 2);
        const max = 100 * Math.pow(level + 1, 2);
        return { min, max, xp: max - min };
    },

async renderLevelCard(user, pushName, beforeLevel, isLevelUp, avatarUrl, statusIcon = 'MEMBER', userId = 'user', extraOpts = {}) {
        try {
            initRpgUser(user);
            const W = 720, H = 460;
            const canvas = createCanvas(W, H);
            const ctx = canvas.getContext('2d');
            const iconUpper = (statusIcon || 'MEMBER').toUpperCase();
            const tc = isLevelUp ? '#e07098' : (iconUpper === 'OWNER' ? '#e07098' : (iconUpper === 'PREMIUM' ? '#f48fb1' : '#c9956e'));
            const moneyBonus = Math.max(0, Number(extraOpts?.moneyBonus || 0));

            const bgG = ctx.createLinearGradient(0, 0, W, H);
            bgG.addColorStop(0, '#fdf8f0');
            bgG.addColorStop(0.5, '#fef9f2');
            bgG.addColorStop(1, '#faf3e8');
            ctx.fillStyle = bgG;
            ctx.fillRect(0, 0, W, H);

            for (let i = 0; i < 700; i++) {
                ctx.fillStyle = `rgba(180,140,100,${Math.random() * 0.025 + 0.005})`;
                ctx.beginPath();
                ctx.arc(Math.random() * W, Math.random() * H, Math.random() * 0.9, 0, Math.PI * 2);
                ctx.fill();
            }

            const vign = ctx.createRadialGradient(W / 2, H / 2, H * 0.18, W / 2, H / 2, W * 0.78);
            vign.addColorStop(0, 'transparent');
            vign.addColorStop(1, 'rgba(140,90,40,0.14)');
            ctx.fillStyle = vign;
            ctx.fillRect(0, 0, W, H);

            const warmBlob = ctx.createRadialGradient(W * 0.12, H * 0.18, 0, W * 0.12, H * 0.18, 220);
            warmBlob.addColorStop(0, tc + '18');
            warmBlob.addColorStop(1, 'transparent');
            ctx.fillStyle = warmBlob;
            ctx.fillRect(0, 0, W, H);

            const M = 20;
            rrp(ctx, M, M, W - M * 2, H - M * 2, 16);
            ctx.strokeStyle = '#c9956e';
            ctx.lineWidth = 2;
            ctx.stroke();
            rrp(ctx, M + 6, M + 6, W - M * 2 - 12, H - M * 2 - 12, 12);
            ctx.strokeStyle = 'rgba(201,149,110,0.25)';
            ctx.lineWidth = 1;
            ctx.stroke();
            cornerL(ctx, M + 4, M + 4, W - M * 2 - 8, H - M * 2 - 8, 28, '#c9956e');

            const sp = '#f8a4c0', sl = '#fcc8d8', sd = '#e87098';
            sakura(ctx, 46, 46, 32, sl, 0.20);
            sakura(ctx, W - 50, 38, 25, sp, 0.16);
            sakura(ctx, 38, H - 46, 28, sp, 0.18);
            sakura(ctx, W - 44, H - 50, 30, sl, 0.15);
            sakura(ctx, W * 0.5, 30, 16, sd, 0.10);
            [
                [W * 0.82, H * 0.08, 10, 0.3, sp],
                [W * 0.12, H * 0.25, 8, 0.8, sl],
                [W * 0.92, H * 0.52, 9, 1.1, sp],
                [W * 0.08, H * 0.74, 9, 0.2, sd],
                [W * 0.76, H * 0.90, 8, 1.5, sl],
                [W * 0.42, H * 0.96, 7, 0.6, sp],
                [W * 0.95, H * 0.28, 7, 1.8, sd],
            ].forEach(([px, py, pr, pa, pc]) => petal(ctx, px, py, pr, pa, pc, 0.48));

            const AV_R = 72;
            const AV_CX = M + 28 + AV_R;
            const AV_CY = H / 2;

            const ringG = ctx.createLinearGradient(AV_CX - AV_R, AV_CY - AV_R, AV_CX + AV_R, AV_CY + AV_R);
            ringG.addColorStop(0, tc);
            ringG.addColorStop(0.5, tc + 'aa');
            ringG.addColorStop(1, tc);
            ctx.beginPath();
            ctx.arc(AV_CX, AV_CY, AV_R + 6, 0, Math.PI * 2);
            ctx.strokeStyle = ringG;
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.save();
            ctx.setLineDash([4, 5]);
            ctx.beginPath();
            ctx.arc(AV_CX, AV_CY, AV_R + 12, 0, Math.PI * 2);
            ctx.strokeStyle = tc + '55';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            ctx.save();
            ctx.beginPath();
            ctx.arc(AV_CX, AV_CY, AV_R, 0, Math.PI * 2);
            ctx.clip();
            let avatarLoaded = false;
            if (avatarUrl && typeof avatarUrl === 'string' && avatarUrl.startsWith('http')) {
                try {
                    const res = await axios.get(avatarUrl, { responseType: 'arraybuffer', timeout: 5000 });
                    const img = await loadImage(Buffer.from(res.data));
                    ctx.drawImage(img, AV_CX - AV_R, AV_CY - AV_R, AV_R * 2, AV_R * 2);
                    avatarLoaded = true;
                } catch (_) {}
            }
            if (!avatarLoaded) {
                drawDefaultAvatar(ctx, AV_CX, AV_CY, AV_R);
            }
            ctx.restore();

            const roleBadgeW = 86, roleBadgeH = 22;
            const tbx = AV_CX - roleBadgeW / 2;
            const tby = AV_CY + AV_R + 14;
            rrp(ctx, tbx, tby, roleBadgeW, roleBadgeH, 11);
            ctx.fillStyle = tc + 'dd';
            ctx.fill();
            ctx.font = 'bold 9px Arial';
            ctx.fillStyle = '#fff8f0';
            ctx.textAlign = 'center';
            ctx.fillText((user.role || 'Cadet').toUpperCase().slice(0, 14), AV_CX, tby + 15);

            const TX = AV_CX + AV_R + 36;
            const TW = W - TX - M - 14;

            ctx.font = 'bold 9px Arial';
            ctx.fillStyle = '#b07850';
            ctx.textAlign = 'left';
            ctx.fillText(isLevelUp ? '✦  LEVEL UP PROMOTION  ✦' : '✦  LEVEL PROGRESSION  ✦', TX, H / 2 - 138);

            const displayName = (pushName || 'Player').length > 20 ? (pushName || 'Player').slice(0, 20) + '…' : (pushName || 'Player');
            ctx.font = 'bold 30px Arial';
            ctx.fillStyle = '#4a1e0a';
            ctx.shadowColor = 'rgba(201,149,110,0.28)';
            ctx.shadowBlur = 12;
            ctx.fillText(displayName, TX, H / 2 - 112);
            ctx.shadowBlur = 0;

            ctx.font = '11px Arial';
            ctx.fillStyle = '#9b6a43';
            ctx.fillText('@' + (userId || 'user'), TX, H / 2 - 94);

            fadeLine(ctx, H / 2 - 82, W, 'rgba(201,149,110,0.3)');

            const bigLabel = isLevelUp ? `Lv ${beforeLevel} ➔ Lv ${user.level}` : `Lv ${user.level || 0}`;
            const bigFontSize = bigLabel.length >= 13 ? 42 : (bigLabel.length >= 10 ? 50 : 58);
            ctx.font = `bold ${bigFontSize}px Arial`;
            ctx.fillStyle = tc;
            ctx.shadowColor = tc + '66';
            ctx.shadowBlur = 22;
            ctx.fillText(bigLabel, TX, H / 2 - 14);
            ctx.shadowBlur = 0;

            ctx.font = '10px Arial';
            ctx.fillStyle = '#9b6a43';
            ctx.fillText(`Rank: ${user.role || 'Beginner'} · Skill: ${user.skill || 'None'}`, TX, H / 2 + 6);

            const { min, xp, max } = this.xpRange(user.level || 0);
            const pExp = Math.max(0, (user.exp || 0) - min);
            const pct = Math.min(100, Math.round((pExp / Math.max(1, xp)) * 100));

            const barX = TX, barY = H / 2 + 18, barW = TW, barH = 12;
            rrp(ctx, barX, barY, barW, barH, 6);
            ctx.fillStyle = 'rgba(201,149,110,0.15)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(201,149,110,0.28)';
            ctx.lineWidth = 1;
            ctx.stroke();

            const fillW = Math.max(12, (pct / 100) * barW);
            const fG = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
            fG.addColorStop(0, tc + 'bb');
            fG.addColorStop(1, tc);
            rrp(ctx, barX, barY, fillW, barH, 6);
            ctx.fillStyle = fG;
            ctx.fill();

            for (let i = 0; i < 10; i++) {
                ctx.beginPath();
                ctx.arc(barX + i * 7, barY + barH + 10, 2.2, 0, Math.PI * 2);
                ctx.fillStyle = i < Math.round(pct / 10) ? tc : 'rgba(201,149,110,0.18)';
                ctx.fill();
            }

            fadeLine(ctx, H / 2 + 52, W, 'rgba(201,149,110,0.3)');

            ctx.font = '12px Arial';
            ctx.fillStyle = '#7a3e1a';
            ctx.textAlign = 'left';
            if (isLevelUp) {
                ctx.fillText(`Selamat! Kamu naik ke Lv.${user.level} (${user.role}).`, TX, H / 2 + 72);
                ctx.fillText(
                    moneyBonus > 0
                        ? `Hadiah naik level: +Rp ${moneyBonus.toLocaleString('id-ID')} Money!`
                        : 'Terus gunakan bot dan kumpulkan EXP lebih banyak!',
                    TX,
                    H / 2 + 92
                );
            } else {
                ctx.fillText('Pengalaman bertualang terus berkembang.', TX, H / 2 + 72);
                ctx.fillText('Raih level berikutnya untuk membuka gelar baru.', TX, H / 2 + 92);
            }

            const statY = H / 2 + 118;
            const statW = (TW - 16) / 3;
            const stats = (isLevelUp && moneyBonus > 0)
                ? [
                    { label: 'EXP', val: `${pct}%` },
                    { label: 'BONUS MONEY', val: `+${moneyBonus.toLocaleString('id-ID')}` },
                    { label: 'TOTAL MONEY', val: (user.money || 0).toLocaleString('id-ID') }
                ]
                : [
                    { label: 'CURRENT', val: `${pExp.toLocaleString('id-ID')}` },
                    { label: 'TARGET', val: `${xp.toLocaleString('id-ID')}` },
                    { label: 'PROGRESS', val: `${pct}%` }
                ];

            const boxColors = ['#c9184a', '#fb6f92', '#ff8fab'];
            stats.forEach(({ label, val }, i) => {
                const sx = TX + i * (statW + 8);
                rrp(ctx, sx, statY, statW, 52, 10);
                ctx.fillStyle = 'rgba(201,149,110,0.07)';
                ctx.fill();
                ctx.strokeStyle = 'rgba(201,149,110,0.2)';
                ctx.lineWidth = 1;
                ctx.stroke();
                rrp(ctx, sx, statY, statW, 3, 2);
                ctx.fillStyle = boxColors[i % 3] + 'cc';
                ctx.fill();
                ctx.font = 'bold 8px Arial';
                ctx.fillStyle = '#9b6a43';
                ctx.textAlign = 'center';
                ctx.fillText(label, sx + statW / 2, statY + 14);
                ctx.font = 'bold 15px Arial';
                ctx.fillStyle = '#3a1808';
                ctx.fillText(val, sx + statW / 2, statY + 34);
            });

            fadeLine(ctx, H - 36, W, 'rgba(201,149,110,0.28)');
            ctx.font = '9px Arial';
            ctx.fillStyle = 'rgba(154,100,60,0.5)';
            ctx.textAlign = 'center';
            ctx.fillText(`${global.botname || 'Bot'}  ·  Level Progression System`, W / 2, H - 20);

            return canvas.toBuffer('image/png');
        } catch (err) {
            console.error('[Level Card Render Error]', err.message);
            return null;
        }
    },

rollLevelMoneyBonus(newLevel) {
        const base = Math.floor(Math.random() * 3501) + 1500;
        const levelScale = Math.max(0, Number(newLevel || 1)) * 250;
        return base + levelScale;
    },

grantCommandExp(user, opts = {}) {
        initRpgUser(user);
        const userKey = String(opts.userKey || '');
        const cooldownMs = Number(opts.cooldownMs ?? 2000);
        const now = Date.now();

        if (!global._cmdExpCooldown) global._cmdExpCooldown = new Map();
        if (userKey && cooldownMs > 0) {
            const lastTs = global._cmdExpCooldown.get(userKey) || 0;
            if (now - lastTs < cooldownMs) {
                return {
                    awarded: false,
                    expGain: 0,
                    leveledUp: false,
                    beforeLevel: user.level,
                    afterLevel: user.level,
                    levelsGained: 0,
                    moneyBonus: 0,
                    role: user.role
                };
            }
            global._cmdExpCooldown.set(userKey, now);
            if (global._cmdExpCooldown.size > 3000) {
                const firstKey = global._cmdExpCooldown.keys().next().value;
                global._cmdExpCooldown.delete(firstKey);
            }
        }

        const expGain = Math.floor(Math.random() * 26) + 15;
        user.exp += expGain;

        const beforeLevel = user.level * 1;
        let moneyBonus = 0;

        while (user.exp >= Math.floor(Math.pow(user.level + 1, 2) * 100)) {
            user.level += 1;
            const bonus = this.rollLevelMoneyBonus(user.level);
            user.money += bonus;
            moneyBonus += bonus;
        }

        user.role = getRoleByLevel(user.level);
        const leveledUp = user.level > beforeLevel;

        return {
            awarded: true,
            expGain,
            leveledUp,
            beforeLevel,
            afterLevel: user.level,
            levelsGained: user.level - beforeLevel,
            moneyBonus,
            role: user.role,
            totalExp: user.exp,
            totalMoney: user.money
        };
    },

};

module.exports = { HITORI_RPG, initRpgUser };
