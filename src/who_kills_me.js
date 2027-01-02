// Who Kills Me 0.7.0
// Sums up the damage report over the whole match. Loaded from hud_damage_report.xml.
(() => {
    "use strict";

    const ROOT_ID = "WhoKillsMe";
    const MAX_ROWS = 6;
    const LOOP_INTERVAL = 0.1;
    const LOOPS_PER_TICK = 5;
    const MIN_DEATH_TIME = 4;

    // Where the summary can be shown. The button in its corner switches to the next place.
    const PLACES = {
        map: { horizontalAlign: "right", marginTop: "570px", marginRight: "415px" },
        left: { horizontalAlign: "left", marginTop: "345px", marginLeft: "20px" },
        under: null,
    };
    const DEFAULT_PLACE = "map";

    const TEXT = {
        en: {
            title: "Whole match",
            deaths: "Deaths",
            part: "of your deaths",
            kills: "last hits",
            split: "From heroes: weapon {0}% / spirit {1}%",
            gun: "weapon",
            other: "Not heroes and other",
            none: "No deaths yet",
            moreWeapon: "Heroes hurt you mostly with weapons",
            moreSpirit: "Heroes hurt you mostly with abilities",
            even: "Weapon and spirit are about even",
            unread: "Deaths without a report (their damage is not counted)",
            skipped: "Deaths skipped (needs Incoming Damage and Current Life)",
            unknown: "Not recognised",
            items: "Items, owner unknown",
            self: "You to yourself",
        },
        uk: {
            title: "За весь матч",
            deaths: "Смертей",
            part: "у ваших смертях",
            kills: "добив",
            split: "Від героїв: зброя {0}% / здібності {1}%",
            gun: "зброя",
            other: "Не герої та інше",
            none: "Ще жодної смерті",
            moreWeapon: "Герої б'ють вас переважно зброєю",
            moreSpirit: "Герої б'ють вас переважно здібностями",
            even: "Зброя та здібності майже порівну",
            unread: "Смертей без звіту (їхню шкоду не враховано)",
            skipped: "Пропущено смертей (потрібні «Вхідна шкода» й «Поточне життя»)",
            unknown: "Не розпізнано",
            items: "Предмети, невідомо чиї",
            self: "Ви самі собі",
        },
    };

    const HEROES = {
        artist: {
            id: 86,
            en: "Violet",
            uk: "Віолетта",
            image: "artist",
            abilities: [
                "citadel_weapon_artist_set",
                "ability_melee_artist",
                "ability_artist_homingbrush",
                "ability_artist_rollingprojectile",
                "ability_artist_tether",
                "ability_artist_bamboogrove",
            ],
        },
        astro: {
            id: 14,
            en: "Holliday",
            uk: "Голідей",
            image: "astro",
            abilities: [
                "citadel_weapon_astro_set",
                "ability_melee_astro",
                "ability_explosive_barrel",
                "ability_bounce_pad",
                "ability_crackshot",
                "ability_gravity_lasso",
            ],
        },
        atlas: {
            id: 6,
            en: "Abrams",
            uk: "Абрамс",
            image: "bull",
            abilities: [
                "citadel_weapon_bull_set",
                "citadel_ability_melee_bull",
                "citadel_ability_bull_heal",
                "citadel_ability_bull_charge",
                "citadel_ability_passive_beefy",
                "citadel_ability_bull_leap",
            ],
        },
        baba: {
            id: 88,
            en: "Baba",
            uk: "Баба",
            image: "baba",
            abilities: [
                "citadel_weapon_baba_set",
                "ability_melee_baba",
                "ability_baba_bubbling_brew",
                "ability_baba_bench_run",
                "ability_baba_hexing_brew",
                "ability_baba_ultimate_2",
            ],
        },
        bebop: {
            id: 15,
            en: "Bebop",
            uk: "Бібоп",
            image: "bebop",
            abilities: [
                "citadel_weapon_bebop_set",
                "citadel_ability_melee_bebop",
                "citadel_ability_uppercut",
                "citadel_ability_sticky_bomb",
                "citadel_ability_hook",
                "citadel_ability_bebop_laser_beam",
            ],
        },
        bookworm: {
            id: 67,
            en: "Paige",
            uk: "Пейдж",
            image: "bookworm",
            abilities: [
                "citadel_weapon_bookworm_set2",
                "ability_melee_bookworm",
                "ability_bookworm_dragonfire",
                "ability_bookworm_knightbarrier",
                "ability_bookworm_aoemagic",
                "ability_bookworm_knightcharge",
            ],
        },
        chessmaster: {
            id: 85,
            en: "Solomon",
            uk: "Соломон",
            image: "chessmaster",
            abilities: [
                "citadel_weapon_chessmaster_shotgun",
                "ability_melee_chessmaster",
                "ability_chessmaster_throwbishop",
                "ability_chessmaster_knightbuff",
                "ability_chessmaster_forkpiece",
                "ability_chessmaster_queen",
            ],
        },
        chrono: {
            id: 10,
            en: "Paradox",
            uk: "Парадокс",
            image: "chrono",
            abilities: [
                "citadel_weapon_chrono_set",
                "citadel_ability_melee_chrono",
                "citadel_ability_chrono_pulse_grenade",
                "citadel_ability_chrono_time_wall",
                "citadel_ability_chrono_kinetic_carbine",
                "citadel_ability_chrono_swap",
            ],
        },
        deadpack: {
            id: 78,
            en: "Deadman Danny",
            uk: "Дохлий Денні",
            image: "deadpack",
            abilities: [
                "ability_deadpack_primary_weapon_charge",
                "ability_melee_deadpack",
                "ability_deadpack_zip_line",
                "ability_deadpack_chargeblast",
                "ability_deadpack_rocketeer",
                "ability_deadpack_flamethrower",
                "ability_deadpack_ultimate",
            ],
        },
        doorman: {
            id: 69,
            en: "The Doorman",
            uk: "Швейцар",
            image: "doorman",
            abilities: [
                "citadel_weapon_doorman_set",
                "ability_melee_doorman",
                "ability_doorman_bomb",
                "ability_doorman_doorway",
                "ability_doorman_luggage_cart",
                "ability_doorman_hotel",
            ],
        },
        drifter: {
            id: 64,
            en: "Drifter",
            uk: "Блукач",
            image: "drifter",
            abilities: [
                "citadel_weapon_drifter_set",
                "ability_melee_drifter",
                "drifter_blood_blast",
                "drifter_shadow_mark",
                "ability_drifter_hunger",
                "drifter_darkness",
            ],
        },
        dynamo: {
            id: 11,
            en: "Dynamo",
            uk: "Динамо",
            image: "sumo",
            abilities: [
                "citadel_weapon_sumo_set",
                "citadel_ability_melee_sumo",
                "citadel_ability_stomp",
                "citadel_ability_void_sphere",
                "citadel_ability_nikuman",
                "citadel_ability_self_vacuum",
            ],
        },
        familiar: {
            id: 79,
            en: "Rem",
            uk: "Сон",
            image: "familiar",
            abilities: [
                "ability_familiar_primary_weapon_bubblegun",
                "ability_melee_familiar",
                "ability_familiar_ability02",
                "ability_familiar_attach",
                "ability_familiar_helpinghands",
                "ability_familiar_ability01",
            ],
        },
        fencer: {
            id: 77,
            en: "Apollo",
            uk: "Аполлон",
            image: "fencer",
            abilities: [
                "citadel_weapon_fencer_set",
                "ability_melee_fencer",
                "ability_fencer_throwblade",
                "ability_fencer_riposte",
                "ability_fencer_lunge",
                "ability_fencer_ultimate",
            ],
        },
        forge: {
            id: 8,
            en: "McGinnis",
            uk: "Мак-Ґінніс",
            image: "engineer",
            abilities: [
                "citadel_weapon_engineer_set",
                "citadel_ability_melee_engineer",
                "citadel_ability_shieldedsentry",
                "citadel_ability_mobile_resupply",
                "citadel_ability_fissure_wall",
                "citadel_ability_rocket_barrage",
            ],
        },
        frank: {
            id: 66,
            en: "Victor",
            uk: "Віктор",
            image: "frank",
            abilities: [
                "citadel_weapon_frank_set2",
                "ability_melee_frank",
                "ability_frank_shocktarget2",
                "ability_frank_selfzap",
                "ability_frank_painaura",
                "ability_frank_revive",
            ],
        },
        genericperson: {
            id: 46,
            en: "Generic Person",
            uk: "Довільна персона",
            image: "genericperson",
            abilities: [
                "citadel_weapon_genericperson_set",
                "genericperson_ability_1",
                "genericperson_ability_2",
                "genericperson_ability_3",
                "genericperson_ability_4",
            ],
        },
        ghost: {
            id: 4,
            en: "Lady Geist",
            uk: "Леді Ґейст",
            image: "spectre",
            abilities: [
                "citadel_weapon_ghost_set",
                "ability_melee_ghost",
                "ability_blood_bomb",
                "ability_life_drain",
                "ability_blood_shards",
                "ability_health_swap",
            ],
        },
        gigawatt: {
            id: 2,
            en: "Seven",
            uk: "Сьомий",
            image: "gigawatt",
            abilities: [
                "citadel_weapon_gigawatt_set",
                "citadel_ability_melee_gigawatt",
                "citadel_ability_lightning_ball",
                "citadel_ability_static_charge",
                "ability_power_surge",
                "citadel_ability_storm_cloud",
            ],
        },
        haze: {
            id: 13,
            en: "Haze",
            uk: "Імла",
            image: "haze",
            abilities: [
                "citadel_weapon_haze_set",
                "ability_melee_haze",
                "ability_sleep_dagger",
                "ability_smoke_bomb",
                "ability_stacking_damage",
                "ability_bullet_flurry",
            ],
        },
        hornet: {
            id: 3,
            en: "Vindicta",
            uk: "Віндікта",
            image: "hornet",
            abilities: [
                "citadel_weapon_hornet_set",
                "citadel_ability_melee_hornet",
                "citadel_ability_hornet_chain",
                "citadel_ability_hornet_leap",
                "citadel_ability_hornet_sting",
                "citadel_ability_hornet_snipe",
            ],
        },
        inferno: {
            id: 1,
            en: "Infernus",
            uk: "Інфернус",
            image: "inferno",
            abilities: [
                "citadel_weapon_inferno_set",
                "ability_melee_inferno",
                "ability_incendiary_projectile",
                "ability_flame_dash",
                "ability_afterburn",
                "ability_fire_bomb",
            ],
        },
        kelvin: {
            id: 12,
            en: "Kelvin",
            uk: "Кельвін",
            image: "kelvin",
            abilities: [
                "citadel_weapon_kelvin_set",
                "ability_melee_kelvin",
                "ability_ice_grenade",
                "ability_icepath",
                "ability_icebeam",
                "ability_ice_dome",
            ],
        },
        krill: {
            id: 18,
            en: "Mo & Krill",
            uk: "Мо та Криль",
            image: "digger",
            abilities: [
                "citadel_weapon_digger_set",
                "ability_melee_digger",
                "ability_intimidate",
                "ability_burrow",
                "ability_throw_sand",
                "ability_ult_combo",
            ],
        },
        lash: {
            id: 31,
            en: "Lash",
            uk: "Батіг",
            image: "lash",
            abilities: [
                "citadel_weapon_lash_set",
                "ability_melee_lash",
                "citadel_ability_lash_down_strike",
                "citadel_ability_lash",
                "ability_lash_flog",
                "citadel_ability_lash_ultimate",
            ],
        },
        magician: {
            id: 60,
            en: "Sinclair",
            uk: "Сінклер",
            image: "magician",
            abilities: [
                "citadel_weapon_magician_set",
                "ability_melee_magician",
                "ability_magician_magicbolt",
                "ability_magician_cloneturret",
                "ability_magician_animalhexarea",
                "ability_magician_copyult",
            ],
        },
        mirage: {
            id: 52,
            en: "Mirage",
            uk: "Міраж",
            image: "mirage",
            abilities: [
                "citadel_weapon_mirage_set",
                "ability_melee_mirage",
                "mirage_fire_beetles",
                "mirage_tornado",
                "mirage_sand_phantom",
                "mirage_teleport",
            ],
        },
        nano: {
            id: 16,
            en: "Calico",
            uk: "Каліко",
            image: "nano",
            abilities: [
                "citadel_weapon_nano_set",
                "ability_melee_nano",
                "ability_nano_clustergrenade",
                "ability_nano_dash",
                "ability_nano_catform",
                "ability_nano_shadow_pulse",
            ],
        },
        necro: {
            id: 76,
            en: "Graves",
            uk: "Ґрейвз",
            image: "necro",
            abilities: [
                "citadel_weapon_necro_set",
                "ability_melee_necro",
                "ability_necro_hauntingskull",
                "ability_necro_zombiewall",
                "ability_necro_fear",
                "ability_necro_gravestone",
            ],
        },
        nurse: {
            id: 87,
            en: "Nurse Harrow",
            uk: "Медсестра Герроу",
            image: "nurse",
            abilities: [
                "citadel_weapon_nurse_set",
                "ability_melee_nurse",
                "ability_nurse_leech_therapy",
                "ability_nurse_adrenaline_rush",
                "ability_nurse_healing_needles",
                "ability_nurse_fear",
            ],
        },
        orion: {
            id: 17,
            en: "Grey Talon",
            uk: "Сивий Кіготь",
            image: "archer",
            abilities: [
                "citadel_weapon_archer_set",
                "ability_melee_archer",
                "ability_charged_shot",
                "ability_power_jump",
                "ability_immobilize_trap",
                "ability_guided_arrow",
            ],
        },
        priest: {
            id: 65,
            en: "Venator",
            uk: "Венатор",
            image: "priest",
            abilities: [
                "citadel_weapon_priest_set",
                "ability_melee_priest",
                "ability_priest_flashbang",
                "ability_priest_knockback",
                "ability_priest_beartrap",
                "ability_priest_weaponswap",
            ],
        },
        punkgoat: {
            id: 72,
            en: "Billy",
            uk: "Біллі",
            image: "punkgoat",
            abilities: [
                "citadel_weapon_punkgoat_set",
                "ability_melee_punkgoat",
                "ability_punkgoat_slide",
                "ability_punkgoat_ult",
                "ability_punkgoat_goatflip",
                "ability_punkgoat_blasted",
                "ability_punkgoat_tether",
            ],
        },
        ratking: {
            id: 84,
            en: "Rat King",
            uk: "Щурячий Король",
            image: "ratking",
            abilities: [
                "citadel_weapon_ratking_set",
                "ability_melee_ratking",
                "citadel_ability_jump_ratking",
                "ability_ratking_scrap_grenade",
                "ability_ratking_ratnibble",
                "ability_ratking_ratarmor",
                "ability_ratking_standard_bearer",
            ],
        },
        shiv: {
            id: 19,
            en: "Shiv",
            uk: "Лезо",
            image: "shiv",
            abilities: [
                "citadel_weapon_shiv_set",
                "citadel_ability_melee_shiv",
                "citadel_weapon_shiv_alt",
                "citadel_ability_shiv_dagger",
                "citadel_ability_shiv_dash",
                "citadel_ability_shiv_defer_damage",
                "citadel_ability_shiv_killing_blow",
            ],
        },
        synth: {
            id: 50,
            en: "Pocket",
            uk: "Кишеня",
            image: "synth",
            abilities: [
                "citadel_weapon_synth_set",
                "synth_barrage",
                "synth_plasma_flux",
                "synth_pulse",
                "synth_affliction",
            ],
        },
        targetdummy: {
            id: 55,
            en: "TargetDummy",
            uk: "Манекен-мішень",
            image: "targetdummy",
            abilities: [
                "citadel_weapon_targetdummy_set",
                "citadel_ability_melee_targetdummy",
                "targetdummy_ability_1",
                "targetdummy_ability_2",
                "targetdummy_ability_3",
                "targetdummy_ability_4",
            ],
        },
        tengu: {
            id: 20,
            en: "Ivy",
            uk: "Плющ",
            image: "tengu",
            abilities: [
                "citadel_weapon_tengu_set",
                "citadel_ability_melee_tengu",
                "citadel_ability_tengu_urn",
                "citadel_ability_tangotether",
                "citadel_ability_tengu_stone_form",
                "citadel_ability_tengu_airlift",
            ],
        },
        unicorn: {
            id: 81,
            en: "Celeste",
            uk: "Селеста",
            image: "unicorn",
            abilities: [
                "citadel_weapon_unicorn_set",
                "ability_melee_unicorn",
                "ability_unicorn_radiantblast",
                "ability_unicorn_prismaticguard",
                "ability_unicorn_luminousstrike",
                "ability_unicorn_dazzlingorb",
            ],
        },
        vampirebat: {
            id: 63,
            en: "Mina",
            uk: "Міна",
            image: "vampirebat",
            abilities: [
                "citadel_weapon_vampirebat_set",
                "ability_melee_vampirebat",
                "ability_vampirebat_steallife",
                "ability_vampirebat_batblink",
                "ability_vampirebat_lovebites",
                "ability_vampirebat_batswarm",
            ],
        },
        viper: {
            id: 58,
            en: "Vyper",
            uk: "Гадюка",
            image: "kali",
            abilities: [
                "citadel_weapon_viper_set",
                "ability_melee_viper",
                "ability_viper_debuffdagger",
                "ability_viper_venom",
                "ability_viper_snakedash",
                "ability_viper_petrifybola",
            ],
        },
        viscous: {
            id: 35,
            en: "Viscous",
            uk: "В’язкий",
            image: "viscous",
            abilities: [
                "citadel_weapon_viscous_set",
                "ability_melee_viscous",
                "viscous_goo_grenade",
                "viscous_restorative_goo",
                "viscous_telepunch",
                "viscous_goo_bowling_ball",
                "citadel_weapon_viscous_set_2",
            ],
        },
        warden: {
            id: 25,
            en: "Warden",
            uk: "Постовий",
            image: "warden",
            abilities: [
                "citadel_weapon_warden_set",
                "citadel_ability_melee_warden",
                "ability_warden_crowd_control",
                "ability_warden_high_alert",
                "ability_warden_lock_down",
                "ability_warden_riot_protocol",
            ],
        },
        werewolf: {
            id: 80,
            en: "Silver",
            uk: "Сільвер",
            image: "werewolf",
            abilities: [
                "citadel_weapon_werewolf_rifle",
                "ability_melee_werewolf",
                "ability_werewolf_unloadgun",
                "ability_werewolf_kickflip",
                "ability_werewolf_netshot",
                "ability_werewolf_transformation",
            ],
        },
        wraith: {
            id: 7,
            en: "Wraith",
            uk: "Мара",
            image: "wraith",
            abilities: [
                "citadel_weapon_wraith_set",
                "citadel_ability_melee_wraith",
                "citadel_ability_card_toss",
                "citadel_ability_projectmind",
                "citadel_ability_wraith_rapidfire",
                "citadel_ability_psychic_lift",
            ],
        },
        yamato: {
            id: 27,
            en: "Yamato",
            uk: "Ямато",
            image: "yamato",
            abilities: [
                "citadel_weapon_yamato_set",
                "ability_melee_yamato",
                "citadel_weapon_yamato_alt",
                "citadel_ability_power_slash",
                "citadel_ability_flying_strike",
                "citadel_ability_healing_slash",
                "citadel_ability_infinity_slash",
            ],
        },
    };

    // Effects that the report shows by their translated name instead of the ability id.
    const NAMED_EFFECTS = {
        citadel_ability_shiv_dagger_dot: "shiv",
        ability_vampirebat_lovebites_flatdamage: "vampirebat",
        ability_priest_flashbang_pure: "priest",
        ability_chessmaster_throwbishop_dot: "chessmaster",
        ability_blood_bomb_bloodspill: "ghost",
        citadel_ability_storm_cloud_lightning_strike: "gigawatt",
        ability_familiar_primary_weapon_bubblegun_crit: "familiar",
    };

    const abilityOwner = new Map();
    const heroById = new Map();
    for (const hero in HEROES) {
        heroById.set(HEROES[hero].id, hero);
        for (const ability of HEROES[hero].abilities) abilityOwner.set(ability, hero);
    }

    let match = newMatch();
    let currentReport = null;
    let wrongViewSeen = false;
    let isDying = false;
    let isPlaying = false;
    let wasDead = false;
    let inHideout = false;
    let deathStart = 0;

    let place = DEFAULT_PLACE;
    let loopCount = 0;
    let ui = null;
    let lastDrawn = "";
    let myEntry = null;
    let heroNames = null;
    let failures = 0;

    function newMatch() {
        return { list: [], unread: 0, skipped: 0, me: "", real: null };
    }

    function log(message) {
        try {
            $.Msg("[WhoKillsMe] " + message + "\n");
        } catch (_) {}
    }

    function now() {
        return Date.now() / 1000;
    }

    function sumBy(items, value) {
        return items.reduce((total, item) => total + value(item), 0);
    }

    function isAlive(panel) {
        try {
            return !!panel && (typeof panel.IsValid !== "function" || panel.IsValid());
        } catch (_) {
            return false;
        }
    }

    function hasClass(panel, name) {
        try {
            return !!panel.BHasClass(name);
        } catch (_) {
            return false;
        }
    }

    function getChildren(panel) {
        const children = [];
        const count = panel.GetChildCount();
        for (let i = 0; i < count; i++) {
            const child = panel.GetChild(i);
            if (isAlive(child)) children.push(child);
        }
        return children;
    }

    function findDown(panel, test, depth = 0) {
        for (const child of getChildren(panel)) {
            if (test(child)) return child;
            const found = depth < 12 ? findDown(child, test, depth + 1) : null;
            if (found) return found;
        }
        return null;
    }

    function findByClass(panel, name) {
        return panel ? findDown(panel, p => hasClass(p, name)) : null;
    }

    function findUp(panel, test) {
        for (let i = 0; i < 40 && isAlive(panel); i++) {
            if (test(panel)) return panel;
            try {
                panel = panel.GetParent();
            } catch (_) {
                return null;
            }
        }
        return null;
    }

    function isInside(panel, className) {
        return !!findUp(panel, p => hasClass(p, className));
    }

    function stripTags(s) {
        return s.replace(/<[^>]*>/g, "").trim();
    }

    function getText(panel) {
        return isAlive(panel) && typeof panel.text === "string" ? stripTags(panel.text) : "";
    }

    function getNumber(panel) {
        const text = getText(panel);
        if (/[{}#]/.test(text)) return null; // "{d:total_damage}" or "#Token", not filled in yet
        const digits = text.replace(/[^\d]/g, "");
        return digits ? parseInt(digits, 10) : null;
    }

    function idAfter(panel, prefix) {
        const id = panel.id || "";
        return id.startsWith(prefix) ? id.slice(prefix.length) : "";
    }

    function heroByAbility(ability) {
        for (let end = ability.length; end > 0; end = ability.lastIndexOf("_", end - 1)) {
            const hero = abilityOwner.get(ability.slice(0, end));
            if (hero) return hero;
        }
        return "";
    }

    function loadHeroNames() {
        const names = new Map();
        const add = (id, hero) => {
            const name = stripTags(String($.Localize("#" + id) || "")).toLowerCase();
            if (!name || name.startsWith("#") || name === id) return;
            const shared = names.has(name) && names.get(name) !== hero;
            names.set(name, shared ? "" : hero);
        };
        abilityOwner.forEach((hero, id) => add(id, hero));
        for (const id in NAMED_EFFECTS) add(id, NAMED_EFFECTS[id]);
        return names;
    }

    function heroByName(name) {
        if (!heroNames) heroNames = loadHeroNames();
        return heroNames.get(name.toLowerCase()) || "";
    }

    function displayName(hero, uk) {
        if (uk) return HEROES[hero].uk;
        const name = String($.Localize("#hero_" + hero) || "").replace(/^#\|\w\|#/, "");
        const translated = name && !name.startsWith("#") && name !== "hero_" + hero;
        return translated ? name : HEROES[hero].en;
    }

    function findMyEntry(report) {
        if (isAlive(myEntry) && hasClass(myEntry, "LocalPlayer")) return myEntry;
        myEntry = null;
        const hud = findUp(report, p => p.id === "Hud" || p.paneltype === "CitadelHud");
        try {
            const team = hud && hud.FindChildTraverse("TeamFriendly");
            if (isAlive(team)) {
                myEntry = findDown(team, p => p.paneltype === "CitadelHudTopBarPlayer" && hasClass(p, "LocalPlayer"));
            }
        } catch (_) {}
        return myEntry;
    }

    function readDeathCount(report) {
        const entry = findMyEntry(report);
        return entry ? getNumber(findDown(entry, p => p.paneltype === "Label" && hasClass(p, "deaths"))) : null;
    }

    function readHeroImage(panel, imageId) {
        try {
            const image = panel && panel.FindChildTraverse(imageId);
            return (isAlive(image) && heroById.get(Number(image.heroid))) || "";
        } catch (_) {
            return "";
        }
    }

    function findMyHero(report) {
        return readHeroImage(findMyEntry(report), "HeroBadge") || readHeroImage(report, "ViewingHeroImage");
    }

    // Bars show damage before resistances: up to lowervalue it's weapon, from there to uppervalue abilities.
    function readBar(panel) {
        const bar = panel.FindChildTraverse("DamageRatioProgressBar");
        let low = 0;
        let high = 0;
        try {
            low = Number(bar.lowervalue) || 0;
            high = Number(bar.uppervalue) || 0;
        } catch (_) {}
        return { raw: Math.max(low, high), gun: low };
    }

    function readRows(report) {
        const list = report.FindChildTraverse("DamageByAbility");
        const data = list && list.FindChildTraverse("Data");
        const rows = [];
        if (!isAlive(data)) return rows;

        for (const panel of getChildren(data)) {
            if (!hasClass(panel, "AbilityDamageContainer") || panel.visible === false) continue;
            const damage = getNumber(findByClass(panel, "DamageValue"));
            if (damage === null) continue;

            const id = idAfter(panel, "AbilityDamage_");
            const coded = /^[a-z][a-z0-9]*(_[a-z0-9]+)+$/.test(id);
            const bar = readBar(panel);
            rows.push({
                id,
                name: getText(findByClass(panel, "AbilityName")),
                hero: heroByAbility(id) || (coded ? "" : heroByName(id)),
                coded,
                damage,
                raw: bar.raw,
                gun: bar.gun,
                last: hasClass(panel, "isKillingBlow"),
            });
        }
        return rows;
    }

    function readColumns(report) {
        const columns = {};
        const panel = report.FindChildTraverse("DamageByHero");
        if (!isAlive(panel)) return columns;
        for (const column of getChildren(panel)) {
            const hero = idAfter(column, "DamageBy_").replace(/^hero_/, "");
            if (hero) columns[hero] = readBar(column);
        }
        return columns;
    }

    // Every enemy has a column, even with no damage. A hero without one is the player.
    function guessMyHero(rows, columns) {
        const missing = new Set(rows.map(r => r.hero).filter(hero => hero && !columns[hero]));
        const enemies = Object.keys(columns).filter(hero => HEROES[hero]);
        return missing.size === 1 && enemies.length >= 3 ? [...missing][0] : "";
    }

    function readReport(report) {
        const rows = readRows(report);
        const columns = readColumns(report);
        const cols = {};
        for (const hero in columns) {
            if (columns[hero].raw > 0) cols[hero] = columns[hero];
        }

        const sum = sumBy(rows, r => r.damage);
        const total = getNumber(findByClass(findByClass(report, "DamageTotal"), "DamageValue")) || 0;
        const data = {
            rows,
            cols,
            sum,
            total: Math.max(total, sum),
            weapon: getNumber(findByClass(report, "weaponDmg")),
            spirit: getNumber(findByClass(report, "spiritDmg")),
        };

        if (!match.me) match.me = findMyHero(report);
        data.me = match.me || guessMyHero(rows, columns);
        for (const row of rows) {
            if (data.me && row.hero === data.me) row.self = true;
        }

        data.extra = [];
        assignOwners(data);
        return data;
    }

    // Items don't say who used them and the report only lists the biggest rows.
    // Whatever is left in the enemy columns after the known rows helps with both.
    function assignOwners(data) {
        const left = {};
        for (const hero in data.cols) {
            if (hero !== data.me) left[hero] = data.cols[hero].raw;
        }
        if (!Object.keys(left).some(hero => HEROES[hero])) return;

        for (const row of data.rows) {
            if (row.hero && !row.self) left[row.hero] = (left[row.hero] || 0) - row.raw;
        }
        if (Object.keys(left).some(hero => HEROES[hero] && left[hero] < -2)) return;

        assignItems(data.rows, left);
        if (data.total > data.sum) data.extra = estimateHidden(data, left);
    }

    function assignItems(rows, left) {
        let found;
        do {
            found = false;
            for (const row of rows) {
                if (row.hero || !row.coded || row.raw <= 0) continue;
                const owner = findItemOwner(row, left);
                if (!owner) continue;
                row.hero = owner;
                left[owner] -= row.raw;
                found = true;
            }
        } while (found);
    }

    function findItemOwner(item, left) {
        const possible = Object.keys(left).filter(hero => HEROES[hero] && left[hero] >= item.raw - 1.5);
        if (possible.length === 1) return possible[0];
        const exact = possible.filter(hero => left[hero] <= item.raw + 1.5);
        return exact.length === 1 ? exact[0] : "";
    }

    function damageRatio(rows) {
        const raw = sumBy(rows, r => r.raw);
        return raw > 0 ? sumBy(rows, r => r.damage) / raw : 0;
    }

    function estimateHidden(data, left) {
        const heroes = Object.keys(left).filter(hero => HEROES[hero] && left[hero] > 1);
        const averageRatio = damageRatio(data.rows.filter(r => r.hero && !r.self)) || 1;
        const expected = {};
        for (const hero of heroes) {
            const ratio = damageRatio(data.rows.filter(r => r.hero === hero)) || averageRatio;
            expected[hero] = left[hero] * ratio;
        }

        const npcRows = data.rows.filter(r => !r.coded && !r.hero);
        const npcRatios = npcRows.filter(r => r.raw > 0).map(r => r.damage / r.raw);
        const npcRatio = npcRatios.length ? Math.min(...npcRatios) : 1;
        const npcColumns = sumBy(Object.keys(left).filter(key => !HEROES[key]), key => left[key]);
        const npcLeft = Math.max(0, npcColumns - sumBy(npcRows, r => r.raw));

        const explained = sumBy(heroes, hero => expected[hero]) + npcLeft * npcRatio;
        if (explained <= 0) return [];

        // If far more is hidden than the columns explain, the rest isn't from enemies, so don't scale up.
        const hidden = data.total - data.sum;
        const scale = hidden / explained > 1.25 ? 1 : hidden / explained;
        return heroes.map(hero => {
            const gun = data.cols[hero].gun - sumBy(data.rows.filter(r => r.hero === hero), r => r.gun);
            return {
                hero,
                damage: expected[hero] * scale,
                gun: Math.max(0, Math.min(1, gun / left[hero])),
            };
        });
    }

    function isWrongView(report) {
        if (isInside(report, "Outgoing")) return true;
        if (isInside(report, "ShowingLastLife")) return false;
        try {
            const dropDown = report.FindChildTraverse("TimeControlDropDown");
            const option = dropDown && dropDown.GetSelected && dropDown.GetSelected();
            return !!option && /^TimeOption\d+$/.test(option.id || "");
        } catch (_) {
            return false;
        }
    }

    // For a while after a new death the report may still show the previous one.
    function isStale(data) {
        const previous = match.list[match.list.length - 1];
        if (!previous || data.total !== previous.total) return false;
        if (!data.rows.length) return true;

        const before = new Map(previous.rows.map(r => [r.id, r.damage]));
        const changed = data.rows.some(r => before.has(r.id) && before.get(r.id) !== r.damage);
        return !changed && data.rows.some(r => before.has(r.id));
    }

    // The killing blow is no longer marked once the report is expanded.
    function keepKillingBlow(data, previous) {
        if (data.rows.some(r => r.last)) return;
        for (const old of previous.rows.filter(r => r.last)) {
            const row = data.rows.find(r => r.id === old.id);
            if (row) row.last = true;
        }
    }

    function updateCurrent(report) {
        if (isWrongView(report)) {
            wrongViewSeen = true;
            return;
        }
        const data = readReport(report);
        if (!data.sum || isStale(data)) return;
        if (currentReport && data.total === currentReport.total) {
            if (data.sum < currentReport.sum) return;
            keepKillingBlow(data, currentReport);
        }
        currentReport = data;
    }

    function addLateReport(report) {
        const missing = match.real === null ? match.unread : match.real - match.list.length;
        if (missing <= 0 || !isInside(report, "ShowingLastLife") || isInside(report, "Outgoing")) return;
        const data = readReport(report);
        if (!data.sum || isStale(data)) return;
        match.list.push(data);
        if (match.unread) match.unread--;
    }

    function expandLastReport(report) {
        const last = match.list.length - 1;
        const previous = match.list[last];
        if (!previous || previous.sum >= previous.total || isInside(report, "Outgoing")) return;

        const data = readReport(report);
        if (data.total !== previous.total || data.sum <= previous.sum) return;
        const sameDeath = previous.rows.every(old => data.rows.some(r => r.id === old.id && r.damage === old.damage));
        if (!sameDeath) return;

        keepKillingBlow(data, previous);
        match.list[last] = data;
    }

    function startDeath() {
        isDying = true;
        deathStart = now();
        currentReport = null;
        wrongViewSeen = false;
    }

    function finishDeath() {
        const duration = now() - deathStart;
        if (currentReport) {
            match.list.push(currentReport);
        } else if (wrongViewSeen) {
            match.skipped++;
        } else if (duration >= MIN_DEATH_TIME) {
            match.unread++;
        }
        log("death " + match.list.length + " " + Math.round(duration) + "s " + JSON.stringify(currentReport) +
            (wrongViewSeen ? " wrong view" : ""));
        currentReport = null;
        wrongViewSeen = false;
        isDying = false;
    }

    function addTo(map, key, value) {
        map.set(key, (map.get(key) || 0) + value);
    }

    function addHeroDamage(summary, hero, damage, weapon) {
        let source = summary.sources.get(hero);
        if (!source) {
            source = { hero, damage: 0, gun: 0, known: 0, deaths: 0, last: 0 };
            summary.sources.set(hero, source);
        }
        source.damage += damage;
        if (weapon !== null) {
            source.known += damage;
            source.gun += weapon;
            summary.heroDamage += damage;
            summary.gun += weapon;
        }
        return source;
    }

    function addOtherDamage(summary, row) {
        if (row.id.startsWith("upgrade_")) {
            addTo(summary.items, row.name || row.id, row.damage);
        } else if (row.coded) {
            summary.unknown.add(row.id);
        } else {
            const name = row.id.replace(/\s*\(.*\)$/, "");
            if (name) addTo(summary.npcs, name, row.damage);
        }
    }

    function addReport(summary, data) {
        const attackers = new Set();
        summary.total += data.total;

        for (const row of data.rows) {
            if (row.self || (match.me && row.hero === match.me)) {
                summary.self += row.damage;
            } else if (!row.hero) {
                addOtherDamage(summary, row);
            } else {
                const weapon = row.raw > 0 ? row.damage * row.gun / row.raw : null;
                const source = addHeroDamage(summary, row.hero, row.damage, weapon);
                if (row.last) source.last++;
                attackers.add(row.hero);
            }
        }
        for (const extra of data.extra) {
            addHeroDamage(summary, extra.hero, extra.damage, extra.damage * extra.gun);
            attackers.add(extra.hero);
        }
        for (const hero of attackers) summary.sources.get(hero).deaths++;
    }

    function summarize() {
        const reports = currentReport ? match.list.concat(currentReport) : match.list;
        const read = reports.length;
        const waiting = isDying && !currentReport ? 1 : 0;
        const deaths = match.real === null
            ? read + match.unread + match.skipped
            : Math.max(read, match.real - waiting);
        const skipped = Math.min(match.skipped, deaths - read);

        const summary = {
            deaths,
            read,
            skipped,
            unread: deaths - read - skipped,
            total: 0,
            self: 0,
            heroDamage: 0,
            gun: 0,
            sources: new Map(),
            npcs: new Map(),
            items: new Map(),
            unknown: new Set(),
        };
        for (const data of reports) addReport(summary, data);
        return summary;
    }

    const FONT = { color: "#ffefd7", fontSize: "15px", verticalAlign: "center" };
    const SMALL_FONT = { ...FONT, fontSize: "12px", color: "#ffefd799" };
    const BLOCK = {
        width: "100%",
        flowChildren: "down",
        padding: "6px 8px 8px 8px",
        backgroundColor: "#00000066",
        borderTop: "1px solid #ffefd733",
    };
    const SEPARATE_BLOCK = {
        ...BLOCK,
        width: "310px",
        verticalAlign: "top",
        backgroundColor: "#10130df5",
        borderRadius: "5px",
    };

    function createPanel(type, parent, style, id = "") {
        const panel = $.CreatePanel(type, parent, id);
        panel.hittest = false;
        for (const key in style) {
            try {
                panel.style[key] = style[key];
            } catch (e) {
                log("style " + key + ": " + e);
            }
        }
        return panel;
    }

    function createRow(root) {
        const row = createPanel("Panel", root, { width: "100%", flowChildren: "right", marginTop: "5px" });
        const icon = createPanel("Image", row, { width: "34px", height: "34px", verticalAlign: "center" });
        const body = createPanel("Panel", row, {
            width: "fill-parent-flow(1.0)",
            flowChildren: "down",
            marginLeft: "8px",
            verticalAlign: "center",
        });
        const line = createPanel("Label", body, FONT);
        const track = createPanel("Panel", body, {
            width: "100%",
            height: "4px",
            backgroundColor: "#ffffff1a",
            marginTop: "2px",
        });
        const fill = createPanel("Panel", track, { height: "4px", width: "0%", backgroundColor: "#c8553d" });
        const note = createPanel("Label", body, SMALL_FONT);
        return { row, icon, line, fill, note, hero: "" };
    }

    function addMoveButton(parent) {
        const button = createPanel("Panel", parent, { width: "24px", height: "24px", verticalAlign: "center" });
        const icon = createPanel("Image", button, {
            width: "16px",
            height: "16px",
            horizontalAlign: "center",
            verticalAlign: "center",
            opacity: "0.7",
        });
        icon.SetImage("s2r://panorama/images/icons/icon_refresh.vsvg");
        button.hittest = true;
        button.SetPanelEvent("onactivate", moveToNextPlace);
    }

    function moveToNextPlace() {
        const names = Object.keys(PLACES);
        place = names[(names.indexOf(place) + 1) % names.length];
        log("place: " + place);
        draw($.GetContextPanel());
    }

    function removeUI(parent) {
        const old = parent && parent.FindChild(ROOT_ID);
        if (isAlive(old)) old.DeleteAsync(0);
    }

    function createUI(report, contents) {
        const hud = report.GetParent();
        removeUI(contents);
        removeUI(hud);

        const position = PLACES[place];
        const root = position
            ? createPanel("Panel", hud, { ...SEPARATE_BLOCK, ...position }, ROOT_ID)
            : createPanel("Panel", contents, BLOCK, ROOT_ID);
        const head = createPanel("Panel", root, { width: "100%", flowChildren: "right" });
        const title = createPanel("Label", head, {
            ...FONT,
            fontSize: "16px",
            fontWeight: "bold",
            width: "fill-parent-flow(1.0)",
        });
        addMoveButton(head);
        const rows = [];
        for (let i = 0; i < MAX_ROWS; i++) rows.push(createRow(root));
        const other = createPanel("Label", root, {
            ...SMALL_FONT,
            marginTop: "5px",
            width: "100%",
            whiteSpace: "normal",
        });
        const split = createPanel("Label", root, { ...FONT, marginTop: "6px" });
        const hint = createPanel("Label", root, { ...FONT, fontSize: "13px", color: "#ffd38a" });
        const warning = createPanel("Label", root, {
            ...FONT,
            fontSize: "12px",
            color: "#ff9d85",
            width: "100%",
            whiteSpace: "normal",
        });
        return { contents, place, root, title, rows, other, split, hint, warning };
    }

    function setText(label, text) {
        label.text = text;
        label.visible = !!text;
    }

    function formatNumber(n) {
        return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    }

    function percent(part, total) {
        return Math.round(100 * part / total);
    }

    function formatShare(damage, total) {
        if (!total) return "0%";
        return (damage / total < 0.005 ? "<1" : percent(damage, total)) + "%";
    }

    function formatTop(map) {
        return [...map]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([name, damage]) => name + " " + formatNumber(damage))
            .join(", ");
    }

    function drawRow(row, source, topDamage, summary, uk) {
        row.row.visible = !!source;
        if (!source) return;

        const text = uk ? TEXT.uk : TEXT.en;
        if (row.hero !== source.hero) {
            row.icon.SetImage("s2r://panorama/images/heroes/" + HEROES[source.hero].image + "_mm_psd.vtex");
            row.hero = source.hero;
        }
        row.line.text = displayName(source.hero, uk) + "  " + formatNumber(source.damage) +
            " (" + formatShare(source.damage, summary.total) + ")";
        row.fill.style.width = Math.max(1, Math.min(100, 100 * source.damage / topDamage)).toFixed(1) + "%";

        let note = source.deaths + "/" + summary.read + " " + text.part;
        if (source.last) note += ", " + text.kills + ": " + source.last;
        if (source.known) note += ", " + text.gun + " " + percent(source.gun, source.known) + "%";
        row.note.text = note;
    }

    function otherText(summary, sources, text) {
        const { total, self } = summary;
        const lines = [];
        if (self) {
            lines.push(text.self + ": " + formatNumber(self) + " (" + percent(self, total) + "%)");
        }
        const rest = total - self - sumBy(sources.slice(0, MAX_ROWS), s => s.damage);
        if (total && rest / total > 0.01) {
            lines.push(text.other + ": " + formatNumber(rest) + " (" + percent(rest, total) + "%)");
            if (summary.npcs.size) lines.push(formatTop(summary.npcs));
            if (summary.items.size) lines.push(text.items + ": " + formatTop(summary.items));
        }
        return lines.join("\n");
    }

    function warningText(summary, text) {
        const warnings = [];
        if (summary.unread) warnings.push(text.unread + ": " + summary.unread);
        if (summary.skipped) warnings.push(text.skipped + ": " + summary.skipped);
        if (summary.unknown.size) {
            warnings.push(text.unknown + ": " + [...summary.unknown].slice(0, 4).join(", "));
        }
        return warnings.join(". ");
    }

    function drawSplit(summary, text) {
        if (!summary.heroDamage) {
            setText(ui.split, summary.deaths ? "" : text.none);
            setText(ui.hint, "");
            return;
        }
        const weapon = percent(summary.gun, summary.heroDamage);
        setText(ui.split, text.split.replace("{0}", weapon).replace("{1}", 100 - weapon));
        if (weapon >= 60) setText(ui.hint, text.moreWeapon);
        else if (weapon <= 40) setText(ui.hint, text.moreSpirit);
        else setText(ui.hint, text.even);
    }

    function isUkrainian(report) {
        return isInside(report, "Language_ukrainian") ||
            $.Localize("#Citadel_HUD_DamageReport_CurrentLife") === "Поточне життя";
    }

    // Outside the report the summary has to follow the game's own rules for showing it.
    // disable_damage_report_active is set by QOL Lock.
    function isReportShown(report) {
        if (hasClass(report, "Hidden") || hasClass(report, "gShopOpen")) return false;
        if (isInside(report, "disable_damage_report_active")) return false;
        if (hasClass(report, "gScoreboardOpen")) return !isInside(report, "InHideout");
        return hasClass(report, "ShowAlways") || isInside(report, "dead") || isInside(report, "spec_mode");
    }

    function updateVisibility(report) {
        if (!ui || !isAlive(ui.root)) return;
        const visible = !hasClass(report, "Tab") && !hasClass(report, "Outgoing") &&
            (!PLACES[ui.place] || isReportShown(report));
        if (ui.root.visible !== visible) ui.root.visible = visible;
    }

    function draw(report) {
        const contents = report.FindChildTraverse("ReportContents");
        if (!isAlive(contents)) return;
        if (!ui || !isAlive(ui.root) || ui.contents !== contents || ui.place !== place) {
            ui = createUI(report, contents);
            lastDrawn = "";
        }
        updateVisibility(report);

        const uk = isUkrainian(report);
        const text = uk ? TEXT.uk : TEXT.en;
        const summary = summarize();
        const sources = [...summary.sources.values()].sort((a, b) => b.damage - a.damage);

        const { deaths, total, self, unread, skipped, npcs, items, unknown } = summary;
        const state = JSON.stringify([
            uk, deaths, total, self, unread, skipped, sources, [...npcs], [...items], [...unknown],
        ]);
        if (state === lastDrawn) return;
        lastDrawn = state;

        ui.title.text = text.title + (deaths ? "  ·  " + text.deaths + ": " + deaths : "");
        const topDamage = sources.length ? sources[0].damage : 0;
        ui.rows.forEach((row, i) => drawRow(row, sources[i], topDamage, summary, uk));
        setText(ui.other, otherText(summary, sources, text));
        drawSplit(summary, text);
        setText(ui.warning, warningText(summary, text));
    }

    function tick() {
        const report = $.GetContextPanel();
        if (!isAlive(report) || !report.FindChildTraverse("DamageByAbility")) return;

        const hideout = isInside(report, "InHideout") || isInside(report, "connectedToHideout");
        if (inHideout && !hideout) {
            match = newMatch();
            currentReport = null;
            wrongViewSeen = false;
            isDying = false;
            wasDead = false;
        }
        inHideout = hideout;

        const dead = !hideout && isInside(report, "dead");
        if (!dead) {
            if (isDying) finishDeath();
            isPlaying = !hideout && !isInside(report, "spec_mode");
        } else if (!wasDead && isPlaying) {
            startDeath();
        }

        if (!hideout) {
            const count = readDeathCount(report);
            if (count !== null) match.real = count;
        }
        if (isDying) {
            updateCurrent(report);
        } else if (!hideout) {
            addLateReport(report);
            expandLastReport(report);
        }
        wasDead = dead;
        draw(report);
    }

    function loop() {
        try {
            if (loopCount++ % LOOPS_PER_TICK === 0) {
                tick();
                failures = 0;
            } else {
                updateVisibility($.GetContextPanel());
            }
        } catch (e) {
            if (failures++ < 3) log("error " + e + " " + ((e && e.stack) || ""));
        }
        if (failures < 20) $.Schedule(LOOP_INTERVAL, loop);
        else log("stopped after repeated errors");
    }

    log("0.7.0 loaded");
    $.Schedule(1, loop);
})();
