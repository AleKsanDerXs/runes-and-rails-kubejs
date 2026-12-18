// Перепись сущностей для наблюдения за нагрузкой (раз в 5 минут и по команде /census, оператор).
// Пишет в лог сервера строки "[census] ..." - их читает наш монитор (/srv/wipe/watch_once.py):
//   [census] <мир> total=N | types: id=N ... | hot chunks: (x,z)=N{тип:N,...} ...
// Нагрузка: один проход по загруженным сущностям мира раз в 5 минут (единицы миллисекунд).
// Скопления считаются по чанкам (16x16): сюда попадают мобофермы, кучи предметов, много сущностей Create.

var CENSUS_EVERY_TICKS = 6000
var censusTick = 0
var TOP_TYPES = 8
var TOP_CHUNKS = 5
var MIN_CHUNK_REPORT = 25      // чанки с меньшим числом сущностей в лог не попадают

function censusLevel(level) {
    var ents
    try { ents = level.entities } catch (e) { return null }
    var types = {}, chunks = {}, total = 0
    for (var i = 0; i < ents.length; i++) {
        var en = ents[i]
        var t = String(en.type)
        if (t == 'minecraft:player') continue
        total++
        types[t] = (types[t] || 0) + 1
        var cx = Math.floor(en.x / 16), cz = Math.floor(en.z / 16)
        var ck = cx + ',' + cz
        var c = chunks[ck]
        if (!c) { c = { n: 0, t: {} }; chunks[ck] = c }
        c.n++
        c.t[t] = (c.t[t] || 0) + 1
    }
    if (total == 0) return null
    var tl = []
    for (var k in types) tl.push([k, types[k]])
    tl.sort(function (a, b) { return b[1] - a[1] })
    var cl = []
    for (var k2 in chunks) if (chunks[k2].n >= MIN_CHUNK_REPORT) cl.push([k2, chunks[k2]])
    cl.sort(function (a, b) { return b[1].n - a[1].n })
    var s = '[census] ' + String(level.dimension) + ' total=' + total + ' | types:'
    for (var a = 0; a < Math.min(TOP_TYPES, tl.length); a++) s += ' ' + tl[a][0].replace('minecraft:', '') + '=' + tl[a][1]
    if (cl.length) {
        s += ' | hot chunks (block x,z):'
        for (var b = 0; b < Math.min(TOP_CHUNKS, cl.length); b++) {
            var parts = cl[b][0].split(',')
            var tt = []
            for (var kk in cl[b][1].t) tt.push([kk, cl[b][1].t[kk]])
            tt.sort(function (p, q) { return q[1] - p[1] })
            var tstr = ''
            for (var u = 0; u < Math.min(3, tt.length); u++) tstr += (u ? ',' : '') + tt[u][0].replace('minecraft:', '') + ':' + tt[u][1]
            s += ' (' + (parseInt(parts[0]) * 16 + 8) + ',' + (parseInt(parts[1]) * 16 + 8) + ')=' + cl[b][1].n + '{' + tstr + '}'
        }
    }
    return s
}

function runCensus(server) {
    var lines = []
    var it = server.allLevels.iterator()
    while (it.hasNext()) {
        var s = censusLevel(it.next())
        if (s) { console.info(s); lines.push(s) }
    }
    return lines
}

ServerEvents.tick(function (event) {
    censusTick++
    if (censusTick < CENSUS_EVERY_TICKS) return
    censusTick = 0
    try { runCensus(event.server) } catch (e) { console.error('[census] failed: ' + e) }
})

ServerEvents.commandRegistry(function (event) {
    var Commands = event.commands
    event.register(Commands.literal('census').requires(function (src) { return src.hasPermission(2) }).executes(function (ctx) {
        var lines = runCensus(ctx.source.server)
        for (var i = 0; i < lines.length; i++) ctx.source.sendSuccess(Text.of(lines[i].replace('[census] ', '')), false)
        return lines.length
    }))
})
