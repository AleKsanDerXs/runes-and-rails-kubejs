var CLAIMSFIX_NEG = {
    "f52ed8c7-8ece-348e-a1ec-29b6567b371a": -4, // 3NORD
    "276409aa-0a64-3433-a5bb-4f21f172af74": -1, // _ZIG_
    "4fe44f9e-942c-3c96-baa0-16470a802f9a": -9, // aARBUZ
    "1add9b72-4c44-3a15-a377-628882842a8b": -2, // Alexmax0212
    "a85843ca-cbd9-3ad2-99c9-edc3365b57e1": -1, // Artem050
    "a4559e81-b53d-3a34-a0eb-0123138ed3af": -2, // beepatient
    "7a3aec6b-b962-3396-9b10-5c4c21985892": -3, // Bobriks
    "da0f5ffa-6564-3fcb-8bd9-fd241b4f75a4": -2, // deltarune_fan12
    "a8787a4b-c115-36ed-8836-c61151aa839d": -10, // DEtvoin
    "76a695cf-8755-37e1-b80d-64358ef380f7": -1, // discelin
    "05227abe-3c8d-3f90-b844-1c9c81ca86fb": -2, // Goshasigma228
    "9f8add86-3050-39f3-a515-fed3df0dad5b": -1, // homelender
    "157266d8-676f-39e2-930f-d7b5dd6b4564": -60, // ImMasterm1nd
    "8e661a63-b0e5-3130-9595-843f5350796d": -7, // Inter_Kot
    "26391cbf-7975-304e-9180-455a11065240": -3, // Jlch0lka
    "873e51ce-55b8-3827-8d5a-efee907dc174": -10, // KAPTOFEJIb
    "212092cb-e88f-301a-b380-3fac3519e173": -1, // kazzuall
    "16d1bb71-58c2-35fb-8226-6fec3a461516": -4, // KosmoS
    "074d6582-f8a1-32e8-8812-9251e71c11b3": -3, // Kyco4ekCaJla
    "d8ded863-e666-3744-900d-daa76f13cf5b": -8, // Locompot
    "123c2e70-3ca0-3137-b151-242bda632492": -10, // MakisimO
    "2433fd14-13dd-3605-a34c-fe1e5ef57466": -15, // maraggg99
    "238999b4-e7dc-33cd-adf0-66c338524dc6": -1, // marar_2014
    "d3f60788-1b07-3d69-9c7a-6f7b18c35d2a": -1, // matveichikk120
    "068bba4b-4c8a-374b-a72c-e90dcf707a84": -27, // MCNaOtlichnoYT
    "c686c8e5-9b25-3357-9efe-3cf9325393ca": -2, // McSumeru
    "b16dec3b-a2f8-38a0-82f9-ddb921baadf2": -4, // mean
    "4398fc04-4e09-30b7-93da-48dffa2f61a4": -1, // MerZosTb
    "f3dc6ec9-9f79-3674-afb1-41a4e0416999": -3, // MirAn___
    "6ea4c353-efc0-3ec4-b6ee-6b0f6f7adc13": -16, // Morozov
    "89a503cd-1d82-3e90-b30d-acf41d259b63": -4, // Mr_costacoffee
    "6779ca32-ca93-3bda-bdf4-bdf76d48e0a3": -3, // nefor123
    "1db446ca-2ffe-318c-8ad0-02e5cba47ab8": -1, // PotatoGamer12
    "f366af17-6c97-3c43-8e35-08cd832721e7": -2, // qFudyShEIDp
    "b50b4ec2-77ab-3cb3-8661-63a1719e2fd5": -1, // RavenPjeza
    "d7e69780-ee7b-3492-a17f-d9eb2676a411": -1, // REPORT
    "2e46c4fe-dcb4-301f-8516-894f33bde4f4": -1, // rizen_ioi
    "ba77a6e0-ad9e-3e1d-b36e-4ae375740e31": -1, // skrappi0
    "d64185ef-e116-3b5f-a5ee-74ea4ca6637e": -7, // slavic
    "7926c9f6-8ced-330c-8f12-118978d91580": -1, // Tanzel
    "3370dc1d-c405-3c56-9448-57db16269775": -2, // vfrk
    "ef73b2df-9f54-3c93-8929-9a150e89a717": -5, // Xypic
    "a9262673-d061-366d-aa64-0802dd14024d": -16, // zibka
}

// Разовое исправление приватов: у игроков из прошлого сезона в настройках OPAC остался отрицательный
// bonusChunkClaims (Aeroclaims забирал слоты у OPAC под корабли, которых в новом мире нет), из-за чего лимит привата
// уходил ниже базового. /claimsfix audit - только показать; /claimsfix restore - обнулить отрицательные значения.
// Значения до исправления сохранены на VDS: /srv/wipe/claims_negative_snapshot.json
var OPACAPI = Java.loadClass('xaero.pac.common.server.api.OpenPACServerAPI')
var OPT = Java.loadClass('xaero.pac.common.server.player.config.api.PlayerConfigOptions')
var JUUID = Java.loadClass('java.util.UUID')
var JInt = Java.loadClass('java.lang.Integer')

function claimsfixRun(server, apply) {
    var mgr = OPACAPI.get(server).getPlayerConfigs()
    var res = { checked: 0, missing: 0, negative: 0, fixed: 0, failed: 0, sum: 0 }
    var lines = []
    for (var u in CLAIMSFIX_NEG) {
        res.checked++
        var cfg = mgr.getLoadedConfig(JUUID.fromString(u))
        if (cfg == null) { res.missing++; lines.push(u + ' config not loaded'); continue }
        var cur = Number(cfg.getRaw(OPT.BONUS_CHUNK_CLAIMS))
        if (cur >= 0) continue
        res.negative++; res.sum += cur
        var line = u + ' bonus ' + cur
        if (apply) {
            var r = String(cfg.tryToSet(OPT.BONUS_CHUNK_CLAIMS, JInt.valueOf(0)))
            if (r == 'SUCCESS') { res.fixed++; line += ' -> 0' } else { res.failed++; line += ' FAILED ' + r }
        }
        lines.push(line)
    }
    for (var i = 0; i < lines.length; i++) console.info('[claimsfix] ' + lines[i])
    console.info('[claimsfix] ' + (apply ? 'RESTORE' : 'AUDIT') + ' ' + JSON.stringify(res))
    return res
}

ServerEvents.commandRegistry(function (event) {
    var Commands = event.commands
    function need4(src) { return src.hasPermission(4) }
    event.register(Commands.literal('claimsfix').requires(need4)
        .then(Commands.literal('audit').executes(function (ctx) {
            var r = claimsfixRun(ctx.source.server, false)
            ctx.source.sendSuccess(Text.of('claimsfix audit: ' + JSON.stringify(r)), false)
            return 1
        }))
        .then(Commands.literal('restore').executes(function (ctx) {
            var r = claimsfixRun(ctx.source.server, true)
            ctx.source.sendSuccess(Text.of('claimsfix restore: ' + JSON.stringify(r)), false)
            return 1
        })))
})
