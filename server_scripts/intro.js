// Интро при самом первом входе игрока на сервер (~43 секунды). Только сервер, без клиентского мода.
//  1) Ждём, пока игрок реально загрузился: он сам двинулся или повернул камеру (сервер не видит экрана загрузки).
//  2) Игрок переходит в режим НАБЛЮДАТЕЛЯ (невидим, неуязвим), сразу музыка (music.creative).
//     Три статичных кадра Цитадели: 6 с, 6 с, 4 с (позиции и углы в SHOTS).
//  3) Тёмный экран 2,5 с, потом игрок медленно идёт и оглядывается.
//  4) Через 7 с: "Крушение Цитадели", ещё через 5 с: "Локация - Неизвестно".
//  5) К концу игрок опускает взгляд, всё темнеет, отдышка - резко приходит в себя, темнота уходит. Режим возвращается.
// Присесть (Shift) после 1 секунды - пропустить (только операторы уровня 2+). Оператор: /intro - повторить на себе.
// Игрока ведёт команда tp раз в STEP тиков, пока идёт интро (нагрузка ~нулевая).
// Интро показывается, пока в данных игрока нет флага 's1_intro_done' (ставится по завершению или пропуску) и игрока нет в KNOWN
// (те, кто играл до скрипта). Вылетел посреди интро - флага нет, при следующем входе интро запустится заново.
// 's1_joins' - просто счётчик входов (для лога).
//
// ВАЖНО - игрок не должен остаться в наблюдателе. Режим возвращается (restoreMode) в шести местах:
//   finish (конец/пропуск), ошибка в шаге сценария, loggedOut (вышел посреди интро - ДО сохранения данных игрока),
//   loggedIn (на случай вылета сервера: в данных остался флаг s1_intro_started), сторож раз в секунду
//   (флаг есть, а сценария в памяти нет - например после /reload), и команда /introfix <ник> вручную.
// Прежний режим игры сохраняется в 's1_intro_gm' (для /intro у оператора в креативе); наблюдатель никогда не "возвращается".

var BASE_DELAY = 40        // минимум тиков после входа до проверки "двинулся" (даём клиенту начать грузиться)
var WALK_END = 380         // конец ходьбы
var TITLE1_AT = 140        // "Крушение Цитадели" (7 с)
var TITLE2_AT = 240        // "Локация - Неизвестно" (ещё +5 с)
var DARK_AT = 400          // опускает взгляд, темнеет
var RECOVER_AT = 505       // резко отдышался, темнота уходит
var INTRO_LEN = 545        // длина основной части (ходьба), тиков от её начала
var STEP = 2               // позицию/камеру обновляем раз в STEP тиков (2 = 10 раз/с): меньше пакетов, картинка чуть менее плавная
var WALK_DIST = 8          // максимум блоков вперёд (меньше, если путь перегорожен)
// Вступительные кадры: позиция, yaw (0 = юг, + вправо/на запад, - влево/на восток), pitch, длительность в тиках
var SHOTS = [
    { x: -58.40,  y: 172.64, z: -2.80, yaw: 45,   pitch: 0, len: 120 },    // 45 вправо от юга, 6 с
    { x: -128.46, y: 192.00, z: 2.36,  yaw: -135, pitch: 0, len: 120 },    // 90 + 45 влево от юга, 6 с
    { x: -38.14,  y: 161.65, z: 59.71, yaw: 135,  pitch: 0, len: 80 }      // 90 + 45 вправо от юга, 4 с
]
var CINE_LEN = 0
for (var si = 0; si < SHOTS.length; si++) CINE_LEN += SHOTS[si].len
// Музыка: playsound позиционный (дальность 16 * громкость), поэтому ставим в центр кадров с большой громкостью - слышно везде
var MUSIC_CMD = 'minecraft:music.creative music %n -80 175 20 20 1'
// UUID игроков, которые уже играли до появления скрипта (были файлы playerdata): им интро не показываем
var KNOWN = [
    '5fa6bf4e-920f-3407-b060-e9fa1566b6a5', '8e661a63-b0e5-3130-9595-843f5350796d', '97673e44-73a9-3495-8bf0-ec8c8f4aa782',
    'a4559e81-b53d-3a34-a0eb-0123138ed3af', 'af35520c-c851-3f11-a1bb-dbfd42b55158'
]
// Точка начала ходьбы: блок -109 167 16 (центр блока), взгляд на восток (yaw -90 = 90 градусов налево от южного направления)
var START_X = -108.5, START_Y = 167, START_Z = 16.5, START_YAW = -90, START_PITCH = 0
var waiting = {}           // uuid -> {age, x, z, yaw, pitch}  ждём, пока игрок сам двинется
var intros = {}            // uuid -> {t, x, y, z, yaw, dist}
var watchdogTick = 0
var waitTick = 0
var WAIT_EVERY = 5         // ждущих игроков проверяем раз в 5 тиков (одним проходом по списку онлайна)

function freeDistance(level, x, y, z, yawDeg, want) {
    var dx = -Math.sin(yawDeg * Math.PI / 180), dz = Math.cos(yawDeg * Math.PI / 180)
    var d = 0
    for (var i = 1; i <= want; i++) {
        var p1 = BlockPos.containing(x + dx * i, y, z + dz * i)
        var p2 = BlockPos.containing(x + dx * i, y + 1, z + dz * i)
        var below = BlockPos.containing(x + dx * i, y - 1, z + dz * i)
        // проходимо = у блоков на уровне ног и головы нет коллизии (трава, цветы), под ногами есть опора
        if (!level.getBlockState(p1).getCollisionShape(level, p1).isEmpty() || !level.getBlockState(p2).getCollisionShape(level, p2).isEmpty() ||
            level.getBlockState(below).getCollisionShape(level, below).isEmpty()) break
        d = i
    }
    return d
}

function currentMode(player) {
    try {
        var m = String(player.gameMode.getGameModeForPlayer().getName())
        if (m == 'survival' || m == 'creative' || m == 'adventure') return m
    } catch (e) { /* ниже запасной вариант */ }
    return 'survival'
}

// Вернуть игрока из наблюдателя в прежний режим (никогда не оставляет наблюдателя) и снять эффекты интро
function restoreMode(server, player) {
    var d = player.persistentData
    var gm = String(d.getString('s1_intro_gm'))
    if (gm != 'creative' && gm != 'adventure') gm = 'survival'
    var n = player.username
    var spec = true
    try { spec = player.isSpectator() } catch (e) { /* не смогли проверить - считаем, что наблюдатель, и возвращаем */ }
    if (spec) server.runCommandSilent('gamemode ' + gm + ' ' + n)     // не наблюдатель (устаревший флаг) - режим не трогаем
    server.runCommandSilent('effect clear ' + n + ' minecraft:blindness')
    server.runCommandSilent('effect clear ' + n + ' minecraft:invisibility')
    server.runCommandSilent('effect clear ' + n + ' minecraft:resistance')
    d.putBoolean('s1_intro_started', false)
}

function startIntro(player) {
    var server = player.server
    var n = player.username
    var d = player.persistentData
    if (!d.getBoolean('s1_intro_started')) d.putString('s1_intro_gm', currentMode(player))   // не затираем уже сохранённый режим
    d.putBoolean('s1_intro_started', true)                                                     // флаг ДО смены режима: сторож и вход подстрахуют
    player.potionEffects.add('minecraft:blindness', 20, 0, false, false)                    // мягкое появление из темноты
    server.runCommandSilent('gamemode spectator ' + n)
    server.runCommandSilent('stopsound ' + n + ' music')                                       // глушим фоновую музыку игры, чтобы не накладывалась
    server.runCommandSilent('playsound ' + MUSIC_CMD.replace('%n', n))
    intros[String(player.uuid)] = { t: 0, dist: 0, x: START_X, y: START_Y, z: START_Z, yaw: START_YAW }
    console.info('[intro] ' + n + ' started (' + SHOTS.length + ' shots, ' + CINE_LEN + ' ticks of cinematic), mode was ' + d.getString('s1_intro_gm'))
}

function finish(server, player, key, stopMusic) {
    delete intros[key]
    player.persistentData.putBoolean('s1_intro_done', true)
    player.persistentData.putBoolean('s1_intro_replay', false)
    restoreMode(server, player)
    server.runCommandSilent('title ' + player.username + ' clear')
    if (stopMusic) server.runCommandSilent('stopsound ' + player.username + ' music minecraft:music.creative')
}

function isOp(player) {
    try { return player.hasPermissions(2) } catch (e) { return false }
}

function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) }

function findPlayer(server, key) {
    for (var i = 0; i < server.players.length; i++) if (String(server.players[i].uuid) == key) return server.players[i]
    return null
}

PlayerEvents.loggedIn(function (event) {
    var p = event.player
    var d = p.persistentData
    var joins = d.getInt('s1_joins')
    d.putInt('s1_joins', joins + 1)
    console.info('[intro] ' + p.username + ' login #' + (joins + 1) + (KNOWN.indexOf(String(p.uuid)) >= 0 ? ' (known)' : '') + (d.getBoolean('s1_intro_done') ? ' (done)' : ''))
    var interrupted = d.getBoolean('s1_intro_replay')
    if (d.getBoolean('s1_intro_started')) {
        // вылетел посреди интро (или сервер упал): в данных остались наблюдатель и эффекты - возвращаем всё как было
        restoreMode(p.server, p)
        interrupted = true
        console.info('[intro] ' + p.username + ' was mid-intro, mode restored')
    }
    if (interrupted) {
        // прерванное интро проигрываем заново при любом флаге (и для /intro оператора, и для KNOWN)
        d.putBoolean('s1_intro_replay', false)
        console.info('[intro] ' + p.username + ' will replay the interrupted intro')
    } else if (d.getBoolean('s1_intro_done') || (KNOWN.indexOf(String(p.uuid)) >= 0 && !d.getBoolean('s1_intro_reset'))) {
        return
    }
    waiting[String(p.uuid)] = { age: 0, base: false, seen: true, x: 0, z: 0, yaw: 0, pitch: 0 }
})

// Игрок вышел посреди интро: возвращаем режим ДО того, как данные игрока запишутся на диск
PlayerEvents.loggedOut(function (event) {
    var p = event.player
    var key = String(p.uuid)
    delete waiting[key]
    if (intros[key] || p.persistentData.getBoolean('s1_intro_started')) {
        delete intros[key]
        restoreMode(p.server, p)
        p.persistentData.putBoolean('s1_intro_replay', true)
        console.info('[intro] ' + p.username + ' left during the intro, mode restored, will replay')
    }
})

// Один шаг сценария для одного игрока
function stepIntro(server, key, p) {
    var s = intros[key]
    var n = p.username
    s.t++
    if (s.t > 20 && p.isShiftKeyDown() && isOp(p)) { finish(server, p, key, true); return }   // пропуск Shift - только операторы

    // вступительные статичные кадры (камера стоит на месте, игрок пришпилен командой tp)
    if (s.t <= CINE_LEN) {
        var acc = 0, shot = SHOTS[SHOTS.length - 1], first = false
        for (var k = 0; k < SHOTS.length; k++) {
            if (s.t <= acc + SHOTS[k].len) { shot = SHOTS[k]; first = (s.t == acc + 1); break }
            acc += SHOTS[k].len
        }
        if (first || s.t % STEP == 0) server.runCommandSilent('execute in minecraft:overworld run tp ' + n + ' ' + shot.x + ' ' + shot.y + ' ' + shot.z + ' ' + shot.yaw + ' ' + shot.pitch)
        return
    }

    // основная часть: t считаем от её начала
    var t = s.t - CINE_LEN
    if (t == 1) {
        p.potionEffects.add('minecraft:blindness', 70, 0, false, false)       // тёмный экран, в конце плавно светлеет
        server.runCommandSilent('execute in minecraft:overworld run tp ' + n + ' ' + START_X + ' ' + START_Y + ' ' + START_Z + ' ' + START_YAW + ' ' + START_PITCH)
        s.dist = freeDistance(p.level, START_X, START_Y, START_Z, START_YAW, WALK_DIST)
        console.info('[intro] ' + n + ' walk distance=' + s.dist)
    }
    if (t == TITLE1_AT) {
        server.runCommandSilent('title ' + n + ' times 25 80 25')
        server.runCommandSilent('title ' + n + ' title {"text":"Крушение Цитадели","color":"gold","bold":true}')
    }
    if (t == TITLE2_AT) {
        server.runCommandSilent('title ' + n + ' times 25 80 25')
        server.runCommandSilent('title ' + n + ' subtitle {"text":"Локация - Неизвестно","color":"gray"}')
        server.runCommandSilent('title ' + n + ' title {"text":""}')
    }
    if (t == DARK_AT) p.potionEffects.add('minecraft:blindness', 400, 0, false, false)   // темнеет (снимем вручную)
    if (t == RECOVER_AT) {
        server.runCommandSilent('effect clear ' + n + ' minecraft:blindness')              // резко отдышался
        server.runCommandSilent('playsound minecraft:entity.player.breath player ' + n + ' ~ ~ ~ 1.5 0.8')
    }

    // ходьба: плавный старт и остановка
    var progress = smooth(t / WALK_END)
    var dx = -Math.sin(s.yaw * Math.PI / 180) * s.dist * progress
    var dz = Math.cos(s.yaw * Math.PI / 180) * s.dist * progress

    // камера
    var look = Math.min(1, t / 80)
    var yaw = s.yaw + Math.sin(t / 30) * 45 * look
    var pitch
    if (t < DARK_AT) pitch = (t < 100 ? 28 - t * 0.2 : 8) + Math.sin(t / 19) * 6
    else if (t < RECOVER_AT) pitch = 8 + 57 * smooth((t - DARK_AT) / 45) + Math.sin(t / 7) * 2     // опускает взгляд, дышит
    else pitch = 65 - 65 * smooth((t - RECOVER_AT) / 8)                                           // резко поднял голову
    if (t >= DARK_AT) yaw = s.yaw + Math.sin(DARK_AT / 30) * 45
    if (t % STEP == 0) server.runCommandSilent('execute in minecraft:overworld run tp ' + n + ' ' + (s.x + dx).toFixed(3) + ' ' + s.y.toFixed(3) + ' ' + (s.z + dz).toFixed(3) + ' ' + yaw.toFixed(2) + ' ' + pitch.toFixed(2))

    // звуки
    if (t < WALK_END && t > 30 && t % 16 == 0) server.runCommandSilent('playsound minecraft:block.gravel.step player ' + n + ' ~ ~ ~ 0.7')
    if (t >= DARK_AT + 15 && t < RECOVER_AT - 5 && t % 28 == 0) server.runCommandSilent('playsound minecraft:entity.player.breath player ' + n + ' ~ ~ ~ 1 0.7')

    if (t >= INTRO_LEN) finish(server, p, key, false)
}

ServerEvents.tick(function (event) {
    var server = event.server

    // 1) ждём, пока игрок сам двинется (значит, мир у него загрузился). Проверяем раз в WAIT_EVERY тиков одним проходом по игрокам
    waitTick++
    if (waitTick >= WAIT_EVERY) {
        waitTick = 0
        var anyWaiting = false
        for (var wk0 in waiting) { anyWaiting = true; waiting[wk0].seen = false }
        if (anyWaiting) {
            for (var wi = 0; wi < server.players.length; wi++) {
                var wp = server.players[wi]
                var w = waiting[String(wp.uuid)]
                if (!w) continue
                w.seen = true
                w.age += WAIT_EVERY
                if (!w.base) {
                    if (w.age >= BASE_DELAY) { w.base = true; w.x = wp.x; w.z = wp.z; w.yaw = wp.yaw; w.pitch = wp.pitch }
                    continue
                }
                var moved = Math.abs(wp.x - w.x) + Math.abs(wp.z - w.z) > 0.3 ||
                    Math.abs(wp.yaw - w.yaw) > 3 || Math.abs(wp.pitch - w.pitch) > 3
                if (moved) { delete waiting[String(wp.uuid)]; startIntro(wp) }
            }
            for (var wk1 in waiting) if (!waiting[wk1].seen) delete waiting[wk1]     // игрок ушёл, не двигаясь
        }
    }

    // 2) сам сценарий; любая ошибка - немедленный возврат режима
    for (var key in intros) {
        var p = findPlayer(server, key)
        if (p == null) { delete intros[key]; continue }
        try {
            stepIntro(server, key, p)
        } catch (e) {
            console.error('[intro] step failed, aborting and restoring the player: ' + e)
            delete intros[key]
            restoreMode(server, p)
        }
    }

    // 3) сторож раз в секунду: флаг "в интро" есть, а сценария в памяти нет (после /reload, ошибки и т.п.) - возвращаем режим
    watchdogTick++
    if (watchdogTick >= 20) {
        watchdogTick = 0
        for (var i = 0; i < server.players.length; i++) {
            var q = server.players[i]
            if (q.persistentData.getBoolean('s1_intro_started') && !intros[String(q.uuid)]) {
                restoreMode(server, q)
                q.persistentData.putBoolean('s1_intro_replay', true)
                console.warn('[intro] watchdog restored ' + q.username + ' (intro state was lost)')
            }
        }
    }
})

ServerEvents.commandRegistry(function (event) {
    var Commands = event.commands
    var Arguments = event.arguments
    function need2(src) { return src.hasPermission(2) }
    event.register(Commands.literal('intro').requires(need2).executes(function (ctx) {
        var p = ctx.source.player
        if (p == null) return 0
        startIntro(p)
        return 1
    }))
    // сбросить флаги интро: /introreset <ник> (игрок должен быть онлайн). Интро снова сработает при его следующем входе
    // (даже если он в KNOWN) или сразу по /intro.
    event.register(Commands.literal('introreset').requires(need2)
        .then(Commands.argument('name', Arguments.GREEDY_STRING.create(event)).executes(function (ctx) {
            var name = String(Arguments.GREEDY_STRING.getResult(ctx, 'name')).trim()
            var server = ctx.source.server
            var target = null
            for (var i = 0; i < server.players.length; i++) if (String(server.players[i].username).toLowerCase() == name.toLowerCase()) target = server.players[i]
            if (target == null) { ctx.source.sendFailure(Text.red('Игрок не найден или не онлайн: ' + name)); return 0 }
            delete intros[String(target.uuid)]
            delete waiting[String(target.uuid)]
            restoreMode(server, target)
            var d = target.persistentData
            d.putBoolean('s1_intro_done', false)
            d.putBoolean('s1_intro_reset', true)
            d.putInt('s1_joins', 0)
            ctx.source.sendSuccess(Text.green('Флаги интро игрока ' + target.username + ' сброшены: интро сыграет при следующем входе или по /intro.'), true)
            return 1
        })))
    // аварийно вернуть игрока из наблюдателя/интро вручную: /introfix <ник>
    event.register(Commands.literal('introfix').requires(need2)
        .then(Commands.argument('name', Arguments.GREEDY_STRING.create(event)).executes(function (ctx) {
            var name = String(Arguments.GREEDY_STRING.getResult(ctx, 'name')).trim()
            var server = ctx.source.server
            var target = null
            for (var i = 0; i < server.players.length; i++) if (String(server.players[i].username).toLowerCase() == name.toLowerCase()) target = server.players[i]
            if (target == null) { ctx.source.sendFailure(Text.red('Игрок не найден: ' + name)); return 0 }
            delete intros[String(target.uuid)]
            restoreMode(server, target)
            ctx.source.sendSuccess(Text.green('Режим игрока ' + target.username + ' возвращён.'), true)
            return 1
        })))
})
