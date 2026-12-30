// Who Kills Me 0.5 - adds up the native Damage Report over the whole match.
// Runs in the context of hud_damage_report.xml. It only reads what the report already shows you.
(() => {
    "use strict";
    const TAG = "[WhoKillsMe] ", ROOT = "WhoKillsMe", MAX_ROWS = 6;
    const POLL = 0.5, REAL_DEATH = 4;      // seconds; a shorter "death" without any new data is a HUD flicker
    const TEXT = {
        uk: { title: "За весь матч", deaths: "Смертей", part: "у ваших смертях", kills: "добив", split: "Від героїв: зброя {0}% / здібності {1}%", gun: "зброя", other: "Не герої та інше", none: "Ще жодної смерті",
            moreWeapon: "Герої б'ють вас переважно зброєю", moreSpirit: "Герої б'ють вас переважно здібностями", even: "Зброя та здібності майже порівну",
            unread: "Не вдалося прочитати смертей", skipped: "Пропущено смертей (потрібні «Вхідна шкода» й «Поточне життя»)", unknown: "Не розпізнано", items: "Предмети, невідомо чиї" },
        en: { title: "Whole match", deaths: "Deaths", part: "of your deaths", kills: "last hits", split: "From heroes: weapon {0}% / spirit {1}%", gun: "weapon", other: "Not heroes and other", none: "No deaths yet",
            moreWeapon: "Heroes hurt you mostly with weapons", moreSpirit: "Heroes hurt you mostly with abilities", even: "Weapon and spirit are about even",
            unread: "Deaths that could not be read", skipped: "Deaths skipped (needs Incoming Damage and Current Life)", unknown: "Not recognised", items: "Items, owner unknown" }
    };
    // Generated from the game's heroes.vdata: English name, Ukrainian name, portrait, abilities only this hero has.
    // "w:" stands for citadel_weapon_ and "a:" for citadel_ability_.
    const HEROES = {
        artist: ["Violet","Віолетта","heroes/artist_mm_psd","w:artist_set ability_melee_artist ability_artist_homingbrush ability_artist_rollingprojectile ability_artist_tether ability_artist_bamboogrove"],
        astro: ["Holliday","Голідей","heroes/astro_mm_psd","w:astro_set ability_melee_astro ability_explosive_barrel ability_bounce_pad ability_crackshot ability_gravity_lasso"],
        atlas: ["Abrams","Абрамс","heroes/bull_mm_psd","w:bull_set a:melee_bull a:bull_heal a:bull_charge a:passive_beefy a:bull_leap"],
        baba: ["Baba","Баба","heroes/baba_mm_psd","w:baba_set ability_melee_baba ability_baba_bubbling_brew ability_baba_bench_run ability_baba_hexing_brew ability_baba_ultimate_2"],
        bebop: ["Bebop","Бібоп","heroes/bebop_mm_psd","w:bebop_set a:melee_bebop a:uppercut a:sticky_bomb a:hook a:bebop_laser_beam"],
        bookworm: ["Paige","Пейдж","heroes/bookworm_mm_psd","w:bookworm_set2 ability_melee_bookworm ability_bookworm_dragonfire ability_bookworm_knightbarrier ability_bookworm_aoemagic ability_bookworm_knightcharge"],
        chessmaster: ["Solomon","Соломон","heroes/chessmaster_mm_psd","w:chessmaster_shotgun ability_melee_chessmaster ability_chessmaster_throwbishop ability_chessmaster_knightbuff ability_chessmaster_forkpiece ability_chessmaster_queen"],
        chrono: ["Paradox","Парадокс","heroes/chrono_mm_psd","w:chrono_set a:melee_chrono a:chrono_pulse_grenade a:chrono_time_wall a:chrono_kinetic_carbine a:chrono_swap"],
        deadpack: ["Deadman Danny","Дохлий Денні","heroes/deadpack_mm_psd","ability_deadpack_primary_weapon_charge ability_melee_deadpack ability_deadpack_zip_line ability_deadpack_chargeblast ability_deadpack_rocketeer ability_deadpack_flamethrower ability_deadpack_ultimate"],
        doorman: ["The Doorman","Швейцар","heroes/doorman_mm_psd","w:doorman_set ability_melee_doorman ability_doorman_bomb ability_doorman_doorway ability_doorman_luggage_cart ability_doorman_hotel"],
        drifter: ["Drifter","Блукач","heroes/drifter_mm_psd","w:drifter_set ability_melee_drifter drifter_blood_blast drifter_shadow_mark ability_drifter_hunger drifter_darkness"],
        dynamo: ["Dynamo","Динамо","heroes/sumo_mm_psd","w:sumo_set a:melee_sumo a:stomp a:void_sphere a:nikuman a:self_vacuum"],
        familiar: ["Rem","Сон","heroes/familiar_mm_psd","ability_familiar_primary_weapon_bubblegun ability_melee_familiar ability_familiar_ability02 ability_familiar_attach ability_familiar_helpinghands ability_familiar_ability01"],
        fencer: ["Apollo","Аполлон","heroes/fencer_mm_psd","w:fencer_set ability_melee_fencer ability_fencer_throwblade ability_fencer_riposte ability_fencer_lunge ability_fencer_ultimate"],
        forge: ["McGinnis","Мак-Ґінніс","heroes/engineer_mm_psd","w:engineer_set a:melee_engineer a:shieldedsentry a:mobile_resupply a:fissure_wall a:rocket_barrage"],
        frank: ["Victor","Віктор","heroes/frank_mm_psd","w:frank_set2 ability_melee_frank ability_frank_shocktarget2 ability_frank_selfzap ability_frank_painaura ability_frank_revive"],
        genericperson: ["Generic Person","Довільна персона","heroes/genericperson_mm_psd","w:genericperson_set genericperson_ability_1 genericperson_ability_2 genericperson_ability_3 genericperson_ability_4"],
        ghost: ["Lady Geist","Леді Ґейст","heroes/spectre_mm_psd","w:ghost_set ability_melee_ghost ability_blood_bomb ability_life_drain ability_blood_shards ability_health_swap"],
        gigawatt: ["Seven","Сьомий","heroes/gigawatt_mm_psd","w:gigawatt_set a:melee_gigawatt a:lightning_ball a:static_charge ability_power_surge a:storm_cloud"],
        haze: ["Haze","Імла","heroes/haze_mm_psd","w:haze_set ability_melee_haze ability_sleep_dagger ability_smoke_bomb ability_stacking_damage ability_bullet_flurry"],
        hornet: ["Vindicta","Віндікта","heroes/hornet_mm_psd","w:hornet_set a:melee_hornet a:hornet_chain a:hornet_leap a:hornet_sting a:hornet_snipe"],
        inferno: ["Infernus","Інфернус","heroes/inferno_mm_psd","w:inferno_set ability_melee_inferno ability_incendiary_projectile ability_flame_dash ability_afterburn ability_fire_bomb"],
        kelvin: ["Kelvin","Кельвін","heroes/kelvin_mm_psd","w:kelvin_set ability_melee_kelvin ability_ice_grenade ability_icepath ability_icebeam ability_ice_dome"],
        krill: ["Mo & Krill","Мо та Криль","heroes/digger_mm_psd","w:digger_set ability_melee_digger ability_intimidate ability_burrow ability_throw_sand ability_ult_combo"],
        lash: ["Lash","Батіг","heroes/lash_mm_psd","w:lash_set ability_melee_lash a:lash_down_strike a:lash ability_lash_flog a:lash_ultimate"],
        magician: ["Sinclair","Сінклер","heroes/magician_mm_psd","w:magician_set ability_melee_magician ability_magician_magicbolt ability_magician_cloneturret ability_magician_animalhexarea ability_magician_copyult"],
        mirage: ["Mirage","Міраж","heroes/mirage_mm_psd","w:mirage_set ability_melee_mirage mirage_fire_beetles mirage_tornado mirage_sand_phantom mirage_teleport"],
        nano: ["Calico","Каліко","heroes/nano_mm_psd","w:nano_set ability_melee_nano ability_nano_clustergrenade ability_nano_dash ability_nano_catform ability_nano_shadow_pulse"],
        necro: ["Graves","Ґрейвз","heroes/necro_mm_psd","w:necro_set ability_melee_necro ability_necro_hauntingskull ability_necro_zombiewall ability_necro_fear ability_necro_gravestone"],
        nurse: ["Nurse Harrow","Медсестра Герроу","heroes/nurse_mm_psd","w:nurse_set ability_melee_nurse ability_nurse_leech_therapy ability_nurse_adrenaline_rush ability_nurse_healing_needles ability_nurse_fear"],
        orion: ["Grey Talon","Сивий Кіготь","heroes/archer_mm_psd","w:archer_set ability_melee_archer ability_charged_shot ability_power_jump ability_immobilize_trap ability_guided_arrow"],
        priest: ["Venator","Венатор","heroes/priest_mm_psd","w:priest_set ability_melee_priest ability_priest_flashbang ability_priest_knockback ability_priest_beartrap ability_priest_weaponswap"],
        punkgoat: ["Billy","Біллі","heroes/punkgoat_mm_psd","w:punkgoat_set ability_melee_punkgoat ability_punkgoat_slide ability_punkgoat_ult ability_punkgoat_goatflip ability_punkgoat_blasted ability_punkgoat_tether"],
        ratking: ["Rat King","Щурячий Король","heroes/ratking_mm_psd","w:ratking_set ability_melee_ratking a:jump_ratking ability_ratking_scrap_grenade ability_ratking_ratnibble ability_ratking_ratarmor ability_ratking_standard_bearer"],
        shiv: ["Shiv","Лезо","heroes/shiv_mm_psd","w:shiv_set a:melee_shiv w:shiv_alt a:shiv_dagger a:shiv_dash a:shiv_defer_damage a:shiv_killing_blow"],
        synth: ["Pocket","Кишеня","heroes/synth_mm_psd","w:synth_set synth_barrage synth_plasma_flux synth_pulse synth_affliction"],
        targetdummy: ["TargetDummy","Манекен-мішень","heroes/targetdummy_mm_psd","w:targetdummy_set a:melee_targetdummy targetdummy_ability_1 targetdummy_ability_2 targetdummy_ability_3 targetdummy_ability_4"],
        tengu: ["Ivy","Плющ","heroes/tengu_mm_psd","w:tengu_set a:melee_tengu a:tengu_urn a:tangotether a:tengu_stone_form a:tengu_airlift"],
        unicorn: ["Celeste","Селеста","heroes/unicorn_mm_psd","w:unicorn_set ability_melee_unicorn ability_unicorn_radiantblast ability_unicorn_prismaticguard ability_unicorn_luminousstrike ability_unicorn_dazzlingorb"],
        vampirebat: ["Mina","Міна","heroes/vampirebat_mm_psd","w:vampirebat_set ability_melee_vampirebat ability_vampirebat_steallife ability_vampirebat_batblink ability_vampirebat_lovebites ability_vampirebat_batswarm"],
        viper: ["Vyper","Гадюка","heroes/kali_mm_psd","w:viper_set ability_melee_viper ability_viper_debuffdagger ability_viper_venom ability_viper_snakedash ability_viper_petrifybola"],
        viscous: ["Viscous","В’язкий","heroes/viscous_mm_psd","w:viscous_set ability_melee_viscous viscous_goo_grenade viscous_restorative_goo viscous_telepunch viscous_goo_bowling_ball w:viscous_set_2"],
        warden: ["Warden","Постовий","heroes/warden_mm_psd","w:warden_set a:melee_warden ability_warden_crowd_control ability_warden_high_alert ability_warden_lock_down ability_warden_riot_protocol"],
        werewolf: ["Silver","Сільвер","heroes/werewolf_mm_psd","w:werewolf_rifle ability_melee_werewolf ability_werewolf_unloadgun ability_werewolf_kickflip ability_werewolf_netshot ability_werewolf_transformation"],
        wraith: ["Wraith","Мара","heroes/wraith_mm_psd","w:wraith_set a:melee_wraith a:card_toss a:projectmind a:wraith_rapidfire a:psychic_lift"],
        yamato: ["Yamato","Ямато","heroes/yamato_mm_psd","w:yamato_set ability_melee_yamato w:yamato_alt a:power_slash a:flying_strike a:healing_slash a:infinity_slash"]
    };
    const OWNER = Object.create(null);
    for (const hero in HEROES) for (const a of HEROES[hero][3].split(" ")) OWNER[a.replace(/^w:/, "citadel_weapon_").replace(/^a:/, "citadel_ability_")] = hero;

    const fresh = () => ({ list: [], unread: 0, skipped: 0 });       // list: one reading per death
    let match = fresh(), wasDead = false, playing = false, dying = false, inHideout = false, deadAt = 0, now = null, blocked = false, ui = null, shown = "", failures = 0;

    const msg = s => { try { $.Msg(TAG + s + "\n"); } catch (_) {} };
    const alive = p => { try { return !!p && (typeof p.IsValid !== "function" || p.IsValid()); } catch (_) { return false; } };
    const has = (p, c) => { try { return !!p.BHasClass(c); } catch (_) { return false; } };
    const seconds = () => Date.now() / 1000;
    function kids(p) { const r = []; const n = p.GetChildCount(); for (let i = 0; i < n; i++) { const c = p.GetChild(i); if (alive(c)) r.push(c); } return r; }
    function find(p, test, depth = 0) { for (const c of kids(p)) { if (test(c)) return c; const r = depth < 12 ? find(c, test, depth + 1) : null; if (r) return r; } return null; }
    const byClass = (p, c) => p && find(p, q => has(q, c));
    function above(p, test) { for (let i = 0; i < 40 && alive(p); i++) { if (test(p)) return true; try { p = p.GetParent(); } catch (_) { return false; } } return false; }
    const text = p => alive(p) && typeof p.text === "string" ? p.text.replace(/<[^>]*>/g, "").trim() : "";
    // An unresolved "{d:total_damage}" or "#Token" must not be mistaken for a number.
    function number(s) { if (!s || /[{}#]/.test(s)) return null; const d = s.replace(/[^\d]/g, ""); return d ? parseInt(d, 10) : null; }
    const after = (p, prefix) => { const id = p.id || ""; return id.startsWith(prefix) ? id.slice(prefix.length) : ""; };
    // Bars hold damage before resistances: weapon damage is the lower value, abilities fill the gap up to the upper one.
    function bar(p) {
        const b = p.FindChildTraverse("DamageRatioProgressBar"); let low = 0, high = 0;
        try { low = Number(b.lowervalue) || 0; high = Number(b.uppervalue) || 0; } catch (_) {}
        return { raw: Math.max(low, high), gun: Math.min(low, Math.max(low, high)) };
    }
    function heroOf(ability) {
        if (OWNER[ability]) return OWNER[ability];
        for (let i = ability.lastIndexOf("_"); i > 0; i = ability.lastIndexOf("_", i - 1)) if (OWNER[ability.slice(0, i)]) return OWNER[ability.slice(0, i)];   // e.g. <ability>_explosion
        return "";
    }

    function read(report) {
        const list = report.FindChildTraverse("DamageByAbility"), data = list && list.FindChildTraverse("Data"), rows = [], cols = {};
        if (alive(data)) for (const row of kids(data)) {
            if (!has(row, "AbilityDamageContainer") || row.visible === false) continue;
            const damage = number(text(byClass(row, "DamageValue"))); if (damage === null) continue;
            const id = after(row, "AbilityDamage_"), b = bar(row);
            // Heroes' rows carry an ability or item id; troopers and objectives carry their displayed name.
            rows.push({ id, name: text(byClass(row, "AbilityName")), hero: heroOf(id), coded: /^[a-z][a-z0-9]*(_[a-z0-9]+)+$/.test(id), damage, raw: b.raw, gun: b.gun, last: has(row, "isKillingBlow") });
        }
        const by = report.FindChildTraverse("DamageByHero");
        if (alive(by)) for (const c of kids(by)) { const key = after(c, "DamageBy_"), b = bar(c); if (key && b.raw > 0) cols[key.replace(/^hero_/, "")] = b; }
        const footer = byClass(report, "DamageTotal"), sum = rows.reduce((a, r) => a + r.damage, 0), total = Math.max(number(text(byClass(footer, "DamageValue"))) || 0, sum);
        const d = { rows, cols, sum, total, weapon: number(text(byClass(report, "weaponDmg"))), spirit: number(text(byClass(report, "spiritDmg"))) };
        assign(d); return d;
    }
    // Item damage has no owner in its id, and only the biggest rows are listed. The per-enemy columns settle both, when the game fills them.
    function assign(d) {
        d.extra = []; const left = {}; let usable = false;
        for (const h in d.cols) { left[h] = d.cols[h].raw; if (HEROES[h]) usable = true; }
        for (const r of d.rows) if (r.hero) left[r.hero] = (left[r.hero] || 0) - r.raw;
        if (!usable || Object.keys(left).some(h => HEROES[h] && left[h] < -2)) return;                       // columns are empty or mean something else
        for (const r of d.rows) if (!r.hero && r.coded) { const fit = Object.keys(left).filter(h => HEROES[h] && left[h] >= r.raw - 1.5); if (fit.length === 1) { r.hero = fit[0]; left[fit[0]] -= r.raw; } }
        const hidden = d.total - d.sum; if (hidden <= 0 || d.rows.some(r => r.coded && !r.hero)) return;
        // Columns are before resistances, damage is after: scale what is left by the resistance seen in the listed rows.
        const ratio = rows => { const raw = rows.reduce((a, r) => a + r.raw, 0); return raw > 0 ? rows.reduce((a, r) => a + r.damage, 0) / raw : 0; };
        const usual = ratio(d.rows.filter(r => r.hero)) || 1, npcRows = d.rows.filter(r => !r.coded && r.raw > 0), npcRatio = npcRows.length ? Math.min(...npcRows.map(r => r.damage / r.raw)) : 1;
        const npc = d.rows.filter(r => !r.coded).reduce((a, r) => a + r.raw, 0), others = Object.keys(left).filter(h => !HEROES[h]).reduce((a, h) => a + left[h], 0);
        const heroes = Object.keys(left).filter(h => HEROES[h] && left[h] > 1), part = {};
        for (const h of heroes) part[h] = left[h] * (ratio(d.rows.filter(r => r.hero === h)) || usual);
        const all = heroes.reduce((a, h) => a + part[h], 0) + Math.max(0, others - npc) * npcRatio;
        if (all > 0) for (const h of heroes) {
            const gun = d.cols[h].gun - d.rows.filter(r => r.hero === h).reduce((a, r) => a + r.gun, 0);
            d.extra.push({ hero: h, damage: hidden * part[h] / all, gun: Math.max(0, Math.min(1, gun / left[h])) });
        }
    }
    // The report can be switched to outgoing damage or to a fixed time span; neither is "this life".
    function wrongView(report) {
        if (above(report, p => has(p, "Outgoing"))) return true;
        if (above(report, p => has(p, "ShowingLastLife"))) return false;
        try { const d = report.FindChildTraverse("TimeControlDropDown"), o = d && d.GetSelected && d.GetSelected(); return !!o && /^TimeOption\d+$/.test(o.id || ""); } catch (_) { return false; }
    }

    // After a new death the report can still show the previous one for a while: old total, no rows or the same rows.
    function stale(d, before) {
        if (!before || d.total !== before.total) return false;
        const was = {}; for (const r of before.rows) was[r.id] = r.damage;
        return d.rows.every(r => was[r.id] === undefined || was[r.id] === r.damage) && (!d.rows.length || d.rows.some(r => was[r.id] === r.damage));
    }
    // The expanded report no longer marks the killing blow.
    function keepKill(d, before) { if (!d.rows.some(r => r.last)) for (const r of before.rows) if (r.last) { const same = d.rows.find(x => x.id === r.id); if (same) same.last = true; } }
    // The full list may be opened only after respawning: same total, all the known rows and more of them.
    function refine(report) {
        const i = match.list.length - 1, was = match.list[i]; if (!was || was.sum >= was.total || above(report, p => has(p, "Outgoing"))) return;
        const d = read(report); if (d.total !== was.total || d.sum <= was.sum || !was.rows.every(r => d.rows.some(x => x.id === r.id && x.damage === r.damage))) return;
        keepKill(d, was); match.list[i] = d;
    }
    function observe(report) {
        if (wrongView(report)) { blocked = true; return; }
        const d = read(report);
        if (!d.sum || stale(d, match.list[match.list.length - 1])) return;
        if (now && d.total === now.total) { if (d.sum < now.sum) return; keepKill(d, now); }             // newest data wins; a shortened list of the same death does not
        now = d;
    }
    function finish() {
        const lasted = seconds() - deadAt;
        if (now) match.list.push(now); else if (blocked) match.skipped++; else if (lasted >= REAL_DEATH) match.unread++;
        msg("death " + match.list.length + " " + Math.round(lasted) + "s " + JSON.stringify(now) + (blocked ? " wrong view" : "")); now = null; blocked = false; dying = false;
    }
    function sumUp() {
        const s = { deaths: match.unread + match.skipped, total: 0, heroDamage: 0, gun: 0, sources: new Map(), npcs: new Map(), items: new Map(), unknown: new Set() };
        for (const d of now ? match.list.concat(now) : match.list) {
            s.deaths++; s.total += d.total; const seen = new Set();
            const entry = hero => { let e = s.sources.get(hero); if (!e) s.sources.set(hero, e = { hero, damage: 0, gun: 0, known: 0, deaths: 0, last: 0 }); if (!seen.has(hero)) { seen.add(hero); e.deaths++; } return e; };
            for (const r of d.rows) {
                if (!r.hero) { if (/^upgrade_/.test(r.id)) s.items.set(r.name || r.id, (s.items.get(r.name || r.id) || 0) + r.damage); else if (r.coded) s.unknown.add(r.id); else { const name = r.id.replace(/\s*\(.*\)$/, ""); if (name) s.npcs.set(name, (s.npcs.get(name) || 0) + r.damage); } continue; }
                const e = entry(r.hero); e.damage += r.damage; if (r.last) e.last++;
                if (r.raw > 0) { const g = r.damage * r.gun / r.raw; e.known += r.damage; e.gun += g; s.heroDamage += r.damage; s.gun += g; }
            }
            for (const x of d.extra) { const e = entry(x.hero); e.damage += x.damage; e.known += x.damage; e.gun += x.damage * x.gun; s.heroDamage += x.damage; s.gun += x.damage * x.gun; }
        }
        return s;
    }

    function make(type, parent, style, id = "") {
        const p = $.CreatePanel(type, parent, id); p.hittest = false;
        for (const k in style) { try { p.style[k] = style[k]; } catch (e) { msg("style " + k + ": " + e); } }
        return p;
    }
    const FONT = { color: "#ffefd7", fontSize: "15px", verticalAlign: "center" }, SMALL = { ...FONT, fontSize: "12px", color: "#ffefd799" };
    function build(contents) {
        const old = contents.FindChild(ROOT); if (alive(old)) old.DeleteAsync(0);
        const root = make("Panel", contents, { width: "100%", flowChildren: "down", padding: "6px 8px 8px 8px", backgroundColor: "#00000066", borderTop: "1px solid #ffefd733" }, ROOT);
        const title = make("Label", root, { ...FONT, fontSize: "16px", fontWeight: "bold" });
        const rows = [];
        for (let i = 0; i < MAX_ROWS; i++) {
            const row = make("Panel", root, { width: "100%", flowChildren: "right", marginTop: "5px" });
            const icon = make("Image", row, { width: "34px", height: "34px", verticalAlign: "center" });
            const body = make("Panel", row, { width: "fill-parent-flow(1.0)", flowChildren: "down", marginLeft: "8px", verticalAlign: "center" });
            const line = make("Label", body, FONT), track = make("Panel", body, { width: "100%", height: "4px", backgroundColor: "#ffffff1a", marginTop: "2px" });
            const fill = make("Panel", track, { height: "4px", width: "0%", backgroundColor: "#c8553d" }), note = make("Label", body, SMALL);
            rows.push({ row, icon, line, fill, note, hero: "" });
        }
        const other = make("Label", root, { ...SMALL, marginTop: "5px", width: "100%", whiteSpace: "normal" }), split = make("Label", root, { ...FONT, marginTop: "6px" });
        const hint = make("Label", root, { ...FONT, fontSize: "13px", color: "#ffd38a" }), warn = make("Label", root, { ...FONT, fontSize: "12px", color: "#ff9d85", width: "100%", whiteSpace: "normal" });
        shown = ""; return { contents, root, title, rows, other, split, hint, warn };
    }
    const set = (label, value) => { label.text = value; label.visible = !!value; };
    const nice = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    function nameOf(hero, uk) {
        if (uk) return HEROES[hero][1];
        const token = "#hero_" + hero, s = String($.Localize(token) || "").replace(/^#\|\w\|#/, "");
        return s && !s.startsWith("#") && s !== "hero_" + hero ? s : HEROES[hero][0];
    }
    function draw(report) {
        const contents = report.FindChildTraverse("ReportContents"); if (!alive(contents)) return;
        if (!ui || !alive(ui.root) || ui.contents !== contents) ui = build(contents);
        const visible = !has(report, "Tab") && !has(report, "Outgoing"); if (ui.root.visible !== visible) ui.root.visible = visible;
        const uk = above(report, p => has(p, "Language_ukrainian")) || $.Localize("#Citadel_HUD_DamageReport_CurrentLife") === "Поточне життя", L = uk ? TEXT.uk : TEXT.en;
        const s = sumUp(), top = [...s.sources.values()].sort((a, b) => b.damage - a.damage), key = JSON.stringify([uk, s.deaths, s.total, match.unread, match.skipped, top]);
        if (key === shown) return; shown = key;
        ui.title.text = L.title + (s.deaths ? "  ·  " + L.deaths + ": " + s.deaths : "");
        ui.rows.forEach((r, i) => {
            const e = top[i]; r.row.visible = !!e; if (!e) return;
            if (r.hero !== e.hero) { r.icon.SetImage("s2r://panorama/images/" + HEROES[e.hero][2] + ".vtex"); r.hero = e.hero; }
            r.line.text = nameOf(e.hero, uk) + "  " + nice(e.damage) + " (" + (s.total && e.damage / s.total < 0.005 ? "<1" : Math.round(s.total ? 100 * e.damage / s.total : 0)) + "%)";
            r.fill.style.width = Math.max(1, Math.min(100, 100 * e.damage / top[0].damage)).toFixed(1) + "%";
            r.note.text = e.deaths + "/" + s.deaths + " " + L.part + (e.last ? ", " + L.kills + ": " + e.last : "") + (e.known ? ", " + L.gun + " " + Math.round(100 * e.gun / e.known) + "%" : "");
        });
        const rest = s.total - top.slice(0, MAX_ROWS).reduce((a, e) => a + e.damage, 0), npcs = [...s.npcs].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + " " + nice(v)).join(", "),
            items = [...s.items].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + " " + nice(v)).join(", ");
        set(ui.other, s.total && rest / s.total > 0.01 ? L.other + ": " + nice(rest) + " (" + Math.round(100 * rest / s.total) + "%)" + (npcs ? "\n" + npcs : "") + (items ? "\n" + L.items + ": " + items : "") : "");
        const w = s.heroDamage ? Math.round(100 * s.gun / s.heroDamage) : null;
        set(ui.split, w === null ? (s.deaths ? "" : L.none) : L.split.replace("{0}", w).replace("{1}", 100 - w));
        set(ui.hint, w === null ? "" : w >= 60 ? L.moreWeapon : w <= 40 ? L.moreSpirit : L.even);
        set(ui.warn, [match.unread && L.unread + ": " + match.unread, match.skipped && L.skipped + ": " + match.skipped, s.unknown.size && L.unknown + ": " + [...s.unknown].slice(0, 4).join(", ")].filter(Boolean).join(". "));
    }

    function tick() {
        const report = $.GetContextPanel(); if (!alive(report) || !report.FindChildTraverse("DamageByAbility")) return;
        const hideout = above(report, p => has(p, "InHideout") || has(p, "connectedToHideout"));
        if (inHideout && !hideout) { match = fresh(); now = null; blocked = dying = wasDead = false; }              // a new match begins
        inHideout = hideout;
        const dead = !hideout && above(report, p => has(p, "dead"));
        if (!dead) { if (dying) finish(); playing = !hideout && !above(report, p => has(p, "spec_mode")); }         // watching others is not playing
        else if (!wasDead && playing) { dying = true; deadAt = seconds(); now = null; blocked = false; }
        if (dying) observe(report); else if (!hideout) refine(report);
        wasDead = dead;
        draw(report);
    }
    function loop() {
        try { tick(); failures = 0; } catch (e) { if (failures++ < 3) msg("error " + e + " " + ((e && e.stack) || "")); }
        if (failures < 20) $.Schedule(POLL, loop); else msg("stopped after repeated errors");
    }
    msg("0.5 loaded"); $.Schedule(1, loop);
})();
