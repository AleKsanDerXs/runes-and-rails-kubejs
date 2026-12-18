/* DISABLED 2026-10-07 (наблюдатель падающих блоков свою задачу выполнил: гравий/песок падает при быстрой подгрузке чанков, безвредно). Загруженная копия работает до рестарта, затем скрипт не выполняется.
// Временный наблюдатель: кто и где роняет массу падающих блоков (песок, гравий, обломки).
// Раз в 2 секунды (40 тиков) смотрит сущности "falling_block"; если в одном чанке их >= 20, пишет в лог
// "[fallwatch] x z n=.. block=.. nearest=<игрок> dist=..". Не чаще раза в 20 секунд на чанк. Удалить после выяснения причины.
var FW_EVERY = 40
var FW_MIN = 20
var fwTick = 0
var fwSeen = {}
ServerEvents.tick(function (event) {
    fwTick++
    if (fwTick < FW_EVERY) return
    fwTick = 0
    try {
        var server = event.server
        var it = server.allLevels.iterator()
        while (it.hasNext()) {
            var level = it.next()
            var ents = level.entities
            var chunks = {}
            for (var i = 0; i < ents.length; i++) {
                var e = ents[i]
                if (String(e.type) != 'minecraft:falling_block') continue
                var k = Math.floor(e.x / 16) + ',' + Math.floor(e.z / 16)
                var c = chunks[k]
                if (!c) { c = { n: 0, e: e }; chunks[k] = c }
                c.n++
            }
            for (var key in chunks) {
                var ch = chunks[key]
                if (ch.n < FW_MIN) continue
                var now = Date.now()
                var tag = String(level.dimension) + key
                if (fwSeen[tag] && now - fwSeen[tag] < 20000) continue
                fwSeen[tag] = now
                var blk = '?'
                try { blk = String(ch.e.nbt.BlockState.Name) } catch (x) { }
                var near = null, nd = 1e18
                var ps = server.players
                for (var p = 0; p < ps.length; p++) {
                    var dx = ps[p].x - ch.e.x, dz = ps[p].z - ch.e.z
                    var d = dx * dx + dz * dz
                    if (d < nd) { nd = d; near = ps[p].username }
                }
                console.info('[fallwatch] ' + level.dimension + ' chunk ' + key + ' n=' + ch.n + ' block=' + blk + ' at ' +
                    Math.round(ch.e.x) + ' ' + Math.round(ch.e.y) + ' ' + Math.round(ch.e.z) + ' nearest=' + near + ' dist=' + Math.round(Math.sqrt(nd)))
            }
        }
    } catch (e2) { console.error('[fallwatch] ' + e2) }
})

*/
