var CLAIMS_BUY = {
    "f15cf19f-469e-39a0-a9f9-6e035b673804": [142, 5], // Twixxik
    "bd4303f0-a56c-35ee-bfad-53deba364891": [80, null], // zelkhere
    "31bf01a0-dee3-3259-bf60-46515d32d80b": [57, null], // VitaScallete_
    "a69bf454-3c80-3918-a754-690dad15a4d8": [34, null], // kotik121
    "5fa6bf4e-920f-3407-b060-e9fa1566b6a5": [23, null], // Dolban
    "348001e8-b237-311a-8629-141e264e93c9": [7, null], // Liminakko
    "af35520c-c851-3f11-a1bb-dbfd42b55158": [2, null], // AleKsAnDerXs
    "6cc36c8d-ed2c-3481-a669-da8b22e3cbb1": [1, null], // hOB_1Ch
    "59f4da4e-314d-3144-9fc0-d05ea1af6b1c": [1, null], // Atlas_AGA
}

// Выставляет бонусные чанки привата по таблице покупок сезона 1 (значение = сколько куплено).
// /claimsbuy audit - только показать; /claimsbuy apply - выставить. Другие игроки не затрагиваются.
var OPACAPI2 = Java.loadClass('xaero.pac.common.server.api.OpenPACServerAPI')
var OPT2 = Java.loadClass('xaero.pac.common.server.player.config.api.PlayerConfigOptions')
var JUUID2 = Java.loadClass('java.util.UUID')
var JInt2 = Java.loadClass('java.lang.Integer')

function claimsbuyRun(server, apply) {
    var mgr = OPACAPI2.get(server).getPlayerConfigs()
    var res = { checked: 0, changed: 0, same: 0, failed: 0, missing: 0 }
    for (var u in CLAIMS_BUY) {
        res.checked++
        var cfg = mgr.getLoadedConfig(JUUID2.fromString(u))
        if (cfg == null) { res.missing++; console.info('[claimsbuy] ' + u + ' config not loaded'); continue }
        var want = CLAIMS_BUY[u]
        var curC = Number(cfg.getRaw(OPT2.BONUS_CHUNK_CLAIMS))
        var curF = Number(cfg.getRaw(OPT2.BONUS_CHUNK_FORCELOADS))
        var line = u + ' claims ' + curC + ' -> ' + want[0]
        var needC = curC != want[0]
        var needF = want[1] != null && curF != want[1]
        if (want[1] != null) line += ', forceloads ' + curF + ' -> ' + want[1]
        if (!needC && !needF) { res.same++; console.info('[claimsbuy] ' + line + ' (already)'); continue }
        if (apply) {
            var ok = true
            if (needC) ok = String(cfg.tryToSet(OPT2.BONUS_CHUNK_CLAIMS, JInt2.valueOf(want[0]))) == 'SUCCESS'
            if (needF) ok = ok && String(cfg.tryToSet(OPT2.BONUS_CHUNK_FORCELOADS, JInt2.valueOf(want[1]))) == 'SUCCESS'
            if (ok) res.changed++; else { res.failed++; line += ' FAILED' }
        }
        console.info('[claimsbuy] ' + line)
    }
    console.info('[claimsbuy] ' + (apply ? 'APPLY' : 'AUDIT') + ' ' + JSON.stringify(res))
    return res
}

ServerEvents.commandRegistry(function (event) {
    var Commands = event.commands
    event.register(Commands.literal('claimsbuy').requires(function (src) { return src.hasPermission(4) })
        .then(Commands.literal('audit').executes(function (ctx) {
            ctx.source.sendSuccess(Text.of('claimsbuy audit: ' + JSON.stringify(claimsbuyRun(ctx.source.server, false))), false); return 1
        }))
        .then(Commands.literal('apply').executes(function (ctx) {
            ctx.source.sendSuccess(Text.of('claimsbuy apply: ' + JSON.stringify(claimsbuyRun(ctx.source.server, true))), false); return 1
        })))
})
