(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) s(i);
  new MutationObserver((i) => {
    for (const o of i)
      if (o.type === "childList")
        for (const a of o.addedNodes)
          a.tagName === "LINK" && a.rel === "modulepreload" && s(a);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(i) {
    const o = {};
    return (
      i.integrity && (o.integrity = i.integrity),
      i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function s(i) {
    if (i.ep) return;
    i.ep = !0;
    const o = e(i);
    fetch(i.href, o);
  }
})();
const J = {
    version: "4.0.0",
    world: { width: 960, height: 528, tile: 48, cols: 20, rows: 11 },
    loop: { fixedStep: 1 / 60, maxFrameDelta: 0.1 },
    player: {
      radius: 14,
      speed: 235,
      accel: 2600,
      friction: 3200,
      hurtInvuln: 0.7,
      attackMoveMul: 0.55,
      hurtKnock: 260,
      startWeapon: "vinyl_cutter",
      deathDelay: 1,
      idleThreshold: 0.2,
    },
    dodge: {
      duration: 0.2,
      speed: 650,
      iframes: 0.26,
      cooldown: 0.65,
      perfectWindow: 0.16,
      slowmo: { scale: 0.35, duration: 0.35 },
    },
    ability: {
      id: "bass_drop",
      name: "Bass Drop",
      cooldown: 8,
      radius: 150,
      damage: 26,
      stagger: 3,
      knockback: 380,
      flowGain: 6,
      clearsProjectiles: !0,
    },
    aim: {
      defaultMode: "assist",
      coneDeg: 55,
      range: 340,
      fallbackRange: 240,
      stickiness: 0.35,
      distanceWeight: 0.0025,
    },
    combat: {
      vulnerableMul: 1.5,
      critBase: 1.5,
      staggerTime: 0.9,
      hitStop: 0.04,
      hitStopHeavy: 0.08,
      knockbackDamping: 9,
      executeThreshold: 0.18,
      spawnTime: 0.7,
      enemyHpPerLayer: 0.07,
      enemyDmgPerLayer: 0.04,
      maxProjectiles: 160,
      pickupMagnet: 90,
      pickupSpeed: 420,
      healDropChance: 0.06,
      healDropAmount: 8,
      waveClearThreshold: 1,
      clearDelay: 1.1,
      bossPhaseInvuln: 1.2,
      damageNumberLife: 0.7,
    },
    flow: {
      max: 100,
      decayIdleDelay: 3,
      decayPerSec: 7,
      damageLoss: 25,
      comboWindow: 1.1,
      comboCap: 10,
      gains: {
        hit: 1.2,
        hitVulnerable: 3.5,
        comboStep: 0.35,
        perfectDodge: 14,
        kill: 3,
        execution: 10,
        stageInteraction: 6,
        ability: 1.5,
      },
      tiers: [
        { at: 0, damageMul: 1, name: "COLD" },
        { at: 25, damageMul: 1.05, name: "WARM" },
        { at: 50, damageMul: 1.12, name: "HOT" },
        { at: 75, damageMul: 1.2, name: "BLAZING" },
      ],
    },
    shift: {
      threshold: 50,
      cost: 50,
      duration: 12,
      cooldown: 2,
      startModifier: "gravity_shift",
      maxFlowSpend: 100,
    },
    platform: {
      quality: {
        high: { renderScale: 1, particleCap: 400, glow: !0 },
        medium: { renderScale: 0.85, particleCap: 200, glow: !1 },
        low: { renderScale: 0.7, particleCap: 80, glow: !1 },
      },
      downgradeFps: 45,
      upgradeFps: 58,
      sampleSeconds: 2,
      upgradeHoldSeconds: 8,
    },
    save: { prefix: "deadbeat_disco_4", slots: 3 },
    defaults: {
      settings: {
        aimMode: "assist",
        controlScale: 1,
        controlOpacity: 0.8,
        leftHanded: !1,
        musicVolume: 0.5,
        sfxVolume: 0.7,
        quality: "auto",
        hapticFeedback: !0,
      },
    },
  },
  Z = {
    rot_shambler: {
      id: "rot_shambler",
      name: "Rotbeat Shambler",
      tier: "basic",
      hp: 42,
      speed: 92,
      radius: 15,
      cost: 2,
      minLayer: 1,
      poise: 1,
      color: "#E5DCCB",
      accent: "#F02D91",
      shape: "shambler",
      chips: [2, 4],
      preferred: 0,
      attacks: [
        {
          id: "lunge",
          type: "lunge",
          windup: 0.55,
          active: 0.22,
          recover: 0.7,
          minRange: 0,
          maxRange: 140,
          speed: 430,
          damage: 10,
          cooldown: 1.1,
        },
      ],
    },
    vinyl_slinger: {
      id: "vinyl_slinger",
      name: "Vinyl Slinger",
      tier: "basic",
      hp: 30,
      speed: 80,
      radius: 13,
      cost: 3,
      minLayer: 1,
      poise: 1,
      color: "#35D5D0",
      accent: "#111116",
      shape: "disc",
      chips: [3, 5],
      preferred: 230,
      attacks: [
        {
          id: "throw",
          type: "shoot",
          windup: 0.6,
          active: 0.05,
          recover: 0.9,
          minRange: 80,
          maxRange: 420,
          count: 1,
          spread: 0,
          speed: 260,
          damage: 8,
          projRadius: 7,
          cooldown: 1.6,
        },
      ],
    },
    bass_brute: {
      id: "bass_brute",
      name: "Bass Brute",
      tier: "basic",
      hp: 120,
      speed: 55,
      radius: 22,
      cost: 5,
      minLayer: 2,
      poise: 3,
      color: "#792BCE",
      accent: "#E5DCCB",
      shape: "brute",
      chips: [5, 8],
      preferred: 0,
      attacks: [
        {
          id: "stomp",
          type: "slam",
          windup: 0.95,
          active: 0.12,
          recover: 1.1,
          minRange: 0,
          maxRange: 110,
          radius: 85,
          offset: 50,
          damage: 20,
          cooldown: 1.6,
        },
      ],
    },
    strobe_wraith: {
      id: "strobe_wraith",
      name: "Strobe Wraith",
      tier: "basic",
      hp: 36,
      speed: 120,
      radius: 13,
      cost: 4,
      minLayer: 3,
      poise: 1,
      color: "#F02D91",
      accent: "#E5DCCB",
      shape: "wraith",
      chips: [4, 6],
      preferred: 180,
      attacks: [
        {
          id: "blink_dash",
          type: "dash",
          windup: 0.5,
          active: 0.28,
          recover: 0.8,
          minRange: 120,
          maxRange: 380,
          speed: 760,
          damage: 12,
          cooldown: 1.4,
          repeats: 0,
        },
      ],
    },
    speaker_bloat: {
      id: "speaker_bloat",
      name: "Speaker Bloat",
      tier: "basic",
      hp: 34,
      speed: 105,
      radius: 16,
      cost: 3,
      minLayer: 2,
      poise: 0,
      color: "#E94B4B",
      accent: "#111116",
      shape: "bloat",
      chips: [3, 5],
      preferred: 0,
      attacks: [
        {
          id: "detonate",
          type: "explode",
          windup: 0.8,
          active: 0.1,
          recover: 0.01,
          minRange: 0,
          maxRange: 60,
          radius: 78,
          damage: 18,
          cooldown: 0.5,
        },
      ],
    },
  },
  Q = {
    mosh_warden: {
      id: "mosh_warden",
      name: "Mosh Warden",
      base: "bass_brute",
      tier: "elite",
      hpMul: 2.4,
      damageMul: 1.3,
      scale: 1.25,
      color: "#F02D91",
      cost: 14,
      minLayer: 3,
      extraAttacks: [
        {
          id: "shock_ring",
          type: "ring",
          windup: 0.9,
          active: 0.05,
          recover: 1.2,
          minRange: 0,
          maxRange: 600,
          count: 10,
          speed: 210,
          damage: 9,
          projRadius: 7,
          cooldown: 3,
        },
      ],
    },
    strobe_reaper: {
      id: "strobe_reaper",
      name: "Strobe Reaper",
      base: "strobe_wraith",
      tier: "elite",
      hpMul: 3,
      damageMul: 1.2,
      scale: 1.2,
      color: "#E94B4B",
      cost: 12,
      minLayer: 3,
      extraAttacks: [
        {
          id: "triple_blink",
          type: "dash",
          windup: 0.55,
          active: 0.24,
          recover: 1,
          minRange: 100,
          maxRange: 400,
          speed: 780,
          damage: 13,
          cooldown: 2.5,
          repeats: 2,
          repeatWindup: 0.3,
        },
      ],
    },
  },
  tt = {
    dj_maggot: {
      id: "dj_maggot",
      name: "DJ Maggot, Resident Horror",
      tier: "boss",
      hp: 900,
      speed: 62,
      radius: 34,
      poise: 99,
      color: "#792BCE",
      accent: "#F02D91",
      shape: "boss",
      chips: [30, 40],
      preferred: 180,
      vinyl: 60,
      attacks: [
        {
          id: "record_fan",
          type: "shoot",
          windup: 0.8,
          active: 0.05,
          recover: 1.1,
          minRange: 0,
          maxRange: 700,
          count: 5,
          spread: 50,
          speed: 270,
          damage: 9,
          projRadius: 8,
          cooldown: 1.2,
        },
        {
          id: "stomp",
          type: "slam",
          windup: 1,
          active: 0.12,
          recover: 1.3,
          minRange: 0,
          maxRange: 200,
          radius: 130,
          offset: 0,
          damage: 22,
          cooldown: 1,
        },
        {
          id: "summon_ghouls",
          type: "summon",
          windup: 0.9,
          active: 0.1,
          recover: 1,
          minRange: 0,
          maxRange: 900,
          enemyId: "rot_shambler",
          count: 2,
          damage: 0,
          cooldown: 6,
        },
        {
          id: "ring_burst",
          type: "ring",
          windup: 0.9,
          active: 0.05,
          recover: 1.1,
          minRange: 0,
          maxRange: 900,
          count: 14,
          speed: 200,
          damage: 9,
          projRadius: 7,
          cooldown: 2,
        },
        {
          id: "spiral_burst",
          type: "spiral",
          windup: 0.8,
          active: 2,
          recover: 1.4,
          minRange: 0,
          maxRange: 900,
          interval: 0.12,
          arms: 2,
          speed: 220,
          damage: 8,
          projRadius: 6,
          spin: 2.4,
          cooldown: 2.5,
        },
        {
          id: "dash_scratch",
          type: "dash",
          windup: 0.7,
          active: 0.35,
          recover: 1.1,
          minRange: 100,
          maxRange: 600,
          speed: 700,
          damage: 16,
          cooldown: 2,
          repeats: 1,
          repeatWindup: 0.4,
        },
      ],
      phases: [
        { at: 1, attacks: ["record_fan", "stomp"], speedMul: 1 },
        {
          at: 0.66,
          attacks: ["record_fan", "stomp", "summon_ghouls", "ring_burst"],
          speedMul: 1.1,
        },
        {
          at: 0.33,
          attacks: ["spiral_burst", "stomp", "dash_scratch", "ring_burst"],
          speedMul: 1.25,
        },
      ],
    },
  },
  et = {
    vinyl_cutter: {
      id: "vinyl_cutter",
      family: "blade",
      name: "Vinyl Cutter",
      desc: "Fast 3-hit combo. The finisher is a wide, heavy sweep.",
      damage: 12,
      comboReset: 0.45,
      unlockCost: 0,
      steps: [
        {
          kind: "arc",
          windup: 0.06,
          recover: 0.16,
          damageMul: 1,
          range: 68,
          arc: 110,
          lunge: 70,
          stagger: 1,
          knock: 120,
        },
        {
          kind: "arc",
          windup: 0.06,
          recover: 0.16,
          damageMul: 1,
          range: 68,
          arc: 110,
          lunge: 70,
          stagger: 1,
          knock: 120,
        },
        {
          kind: "arc",
          windup: 0.1,
          recover: 0.36,
          damageMul: 1.8,
          range: 84,
          arc: 170,
          lunge: 110,
          stagger: 2,
          knock: 260,
        },
      ],
    },
    bass_cannon: {
      id: "bass_cannon",
      family: "gun",
      name: "Bass Cannon",
      desc: "Ranged. Every 4th shot is a piercing triple burst.",
      damage: 9,
      comboReset: 0.5,
      unlockCost: 120,
      steps: [
        {
          kind: "proj",
          windup: 0.02,
          recover: 0.2,
          damageMul: 1,
          count: 1,
          spread: 0,
          speed: 640,
          life: 0.7,
          radius: 6,
          pierce: 0,
          stagger: 0.5,
          knock: 60,
          recoil: 20,
        },
        {
          kind: "proj",
          windup: 0.02,
          recover: 0.2,
          damageMul: 1,
          count: 1,
          spread: 0,
          speed: 640,
          life: 0.7,
          radius: 6,
          pierce: 0,
          stagger: 0.5,
          knock: 60,
          recoil: 20,
        },
        {
          kind: "proj",
          windup: 0.02,
          recover: 0.2,
          damageMul: 1,
          count: 1,
          spread: 0,
          speed: 640,
          life: 0.7,
          radius: 6,
          pierce: 0,
          stagger: 0.5,
          knock: 60,
          recoil: 20,
        },
        {
          kind: "proj",
          windup: 0.04,
          recover: 0.32,
          damageMul: 1.3,
          count: 3,
          spread: 18,
          speed: 600,
          life: 0.8,
          radius: 8,
          pierce: 2,
          stagger: 1,
          knock: 140,
          recoil: 60,
        },
      ],
    },
    amp_smasher: {
      id: "amp_smasher",
      family: "heavy",
      name: "Amp Smasher",
      desc: "Slow two-hit slams. Interrupts almost everything.",
      damage: 30,
      comboReset: 0.7,
      unlockCost: 220,
      steps: [
        {
          kind: "slam",
          windup: 0.26,
          recover: 0.34,
          damageMul: 1,
          offset: 58,
          radius: 74,
          stagger: 3,
          knock: 360,
        },
        {
          kind: "slam",
          windup: 0.32,
          recover: 0.5,
          damageMul: 1.5,
          offset: 64,
          radius: 100,
          stagger: 3,
          knock: 480,
        },
      ],
    },
  },
  st = {
    gravity_shift: {
      id: "gravity_shift",
      name: "Gravity Shift",
      color: "#792BCE",
      desc: "A gravity well drags enemies and their projectiles to the centre. Cluster them, then smash.",
      params: {
        pullEnemy: 900,
        pullPlayer: 110,
        pullProjectile: 260,
        coreRadius: 46,
        coreDps: 22,
        wellRadius: 320,
      },
      visual: { tint: "#792BCE", tintAlpha: 0.16, vignette: 0.35 },
      music: { key: "gravity", filter: 700, bpmMul: 0.9 },
    },
    enemy_sync: {
      id: "enemy_sync",
      name: "Enemy Sync",
      color: "#35D5D0",
      desc: "Enemies only attack on the bar, all together. Safe gaps, then a shared vulnerability phase.",
      params: {
        bpm: 120,
        barBeats: 4,
        windup: 0.9,
        releaseWindow: 0.3,
        recoverMul: 1.6,
        flowMul: 1.5,
      },
      visual: { tint: "#35D5D0", tintAlpha: 0.12, vignette: 0.25 },
      music: { key: "sync", filter: 2400, bpmMul: 1 },
    },
    destructible_stage: {
      id: "destructible_stage",
      name: "Destructible Stage",
      color: "#E5DCCB",
      desc: "Pillars become breakable. Smashing one buries nearby enemies in debris.",
      flags: { destructible: !0 },
      params: {
        obstacleHp: 30,
        debrisRadius: 95,
        debrisDamage: 30,
        debrisStagger: 2,
      },
      visual: { tint: "#E5DCCB", tintAlpha: 0.1, vignette: 0.3 },
      music: { key: "rubble", filter: 1200, bpmMul: 1.05 },
    },
    chain_reaction: {
      id: "chain_reaction",
      name: "Chain Reaction",
      color: "#F02D91",
      desc: "Dead enemies detonate. Explosions chain to neighbours with a visible delay.",
      params: {
        radius: 90,
        damage: 26,
        delay: 0.15,
        maxDepth: 6,
        flowPerLink: 2,
      },
      visual: { tint: "#F02D91", tintAlpha: 0.14, vignette: 0.3 },
      music: { key: "chain", filter: 3200, bpmMul: 1.1 },
    },
    moving_danger_zones: {
      id: "moving_danger_zones",
      name: "Moving Danger Zones",
      color: "#E94B4B",
      desc: "Red zones sweep the floor. They hurt enemies a lot, you a little. Herd them in.",
      params: {
        count: 3,
        radius: 52,
        speed: 110,
        telegraph: 0.9,
        enemyDps: 46,
        playerDamage: 10,
        tick: 0.6,
      },
      visual: { tint: "#E94B4B", tintAlpha: 0.1, vignette: 0.28 },
      music: { key: "danger", filter: 1800, bpmMul: 1 },
    },
  },
  it = [
    "gravity_shift",
    "enemy_sync",
    "destructible_stage",
    "chain_reaction",
    "moving_danger_zones",
  ],
  M = (h) => h.map((t) => t.replace(/ /g, "")),
  at = [
    {
      id: "combat_cold_storage",
      name: "Cold Storage",
      type: "combat",
      theme: "basement",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        ".S... ..... ..... ...S.",
        "..... ..... ..... .....",
        "..##. ..... ..... .##..",
        "..##. ....S .S... .##..",
        "..... ..... ..... .....",
        ".S... ..#.. ..#.. ...S.",
        "..... ..... ..... .....",
        "..##. ..S.. ..... .##..",
        "..##. ..... ..... .##..",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "combat_catwalk_cross",
      name: "Catwalk Cross",
      type: "combat",
      theme: "catwalk",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        "S.... ..... ..... ....S",
        "..... ..#.. ..#.. .....",
        "..... ..#.. ..#.. .....",
        "..... ..... ..... .....",
        ".S... ##... ...## ...S.",
        "..... ..... ..... .....",
        ".S... ##... ...## ...S.",
        "..... ..... ..... .....",
        "..... ..#.. ..#.. .....",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "combat_dance_pit",
      name: "Dance Pit",
      type: "combat",
      theme: "club",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        ".S... ..... ..... ...S.",
        "..... ..... ..... .....",
        "..... ...## ##... .....",
        "S.... ...#. .#... ....S",
        "..... ..... ..... .....",
        "S.... ...#. .#... ....S",
        "..... ...## ##... .....",
        "..... ..... ..... .....",
        ".S... ..... P.... ...S.",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "combat_speaker_stacks",
      name: "Speaker Stacks",
      type: "combat",
      theme: "club",
      minLayer: 2,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        ".S..S ..... ..... S..S.",
        "..... ###.. ..### .....",
        "..... ..... ..... .....",
        "..... ..S.. .S... .....",
        "##... ..... ..... ...##",
        "..... ..S.. .S... .....",
        "..... ..... ..... .....",
        "..... ###.. ..### .....",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "combat_boiler_room",
      name: "Boiler Room",
      type: "combat",
      theme: "boiler",
      minLayer: 2,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        ".S... ..#.. ..... ..S..",
        "..... ..#.. ..... .....",
        "..... ..... ..#.. .....",
        "....S ..... ..#.. S....",
        "..... .##.. ..... .....",
        ".S... ..... ..... ..S..",
        "..... ..... .##.. .....",
        "..#.. ..... ..... .....",
        "..#.. ..... P.... ..#..",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "combat_mixing_desk",
      name: "Mixing Desk",
      type: "combat",
      theme: "catwalk",
      minLayer: 3,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        "S.... ..... ..... ....S",
        ".S... ..... ..... ...S.",
        "..... ..... ..... .....",
        "..... ####. .#### .....",
        "..... ..... ..... .....",
        ".S... ..... ..... ...S.",
        "..... ####. .#### .....",
        "..... ..... ..... .....",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "elite_wardens_pit",
      name: "Warden's Pit",
      type: "elite",
      theme: "boiler",
      minLayer: 3,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        ".##.. ..... ..... ..##.",
        ".##.. ..S.. .S... ..##.",
        "..... ..... ..... .....",
        ".S... ..... ..... ...S.",
        "..... ..S.. .S... .....",
        ".S... ..... ..... ...S.",
        "..... ..... ..... .....",
        ".##.. ..... ..... ..##.",
        ".##.. ..... P.... ..##.",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "elite_strobe_gallery",
      name: "Strobe Gallery",
      type: "elite",
      theme: "club",
      minLayer: 3,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        ".S..# ..... ..... #..S.",
        "..... ..#.. ..#.. .....",
        "..... ..... ..... .....",
        "#.... ...S. .S... ....#",
        "..... ..... ..... .....",
        "#.... ...S. .S... ....#",
        "..... ..... ..... .....",
        "..... ..#.. ..#.. .....",
        ".S..# ..... P.... #..S.",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "boss_the_booth",
      name: "The Booth",
      type: "boss",
      theme: "club",
      minLayer: 7,
      maxLayer: 7,
      layout: M([
        "S.... ..... ..... ....S",
        "..... ..... ..... .....",
        "..#.. ....B ..... ..#..",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..#.. ..... ..... ..#..",
        "..... ..... ..... .....",
        "S.... ..... P.... ....S",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "shop_back_alley",
      name: "Back-Alley Vendor",
      type: "shop",
      theme: "catwalk",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..#.. ..... ..... ..#..",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..#.. ..... ..... ..#..",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "rest_green_room",
      name: "The Green Room",
      type: "rest",
      theme: "basement",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        ".##.. ..... ..... ..##.",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        ".##.. ..... ..... ..##.",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
    {
      id: "event_broken_booth",
      name: "Broken Booth",
      type: "event",
      theme: "club",
      minLayer: 1,
      maxLayer: 7,
      layout: M([
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... .###. ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... ..... .....",
        "..... ..... P.... .....",
        "..... ..... ..... .....",
      ]),
    },
  ],
  ot = {
    id: "subsonic_basement",
    name: "Subsonic Basement",
    maxAttempts: 60,
    layers: [
      { width: [1, 1], pool: { entrance: 1 } },
      { width: [2, 3], pool: { combat: 1 } },
      { width: [2, 3], pool: { combat: 3, event: 1 } },
      { width: [2, 3], pool: { combat: 3, elite: 1, shop: 1 } },
      { width: [2, 3], pool: { combat: 3, event: 1, elite: 1 } },
      { width: [2, 3], pool: { combat: 3, elite: 1, event: 1 } },
      { width: [2, 2], fixed: ["rest", "shop"] },
      { width: [1, 1], pool: { boss: 1 } },
    ],
    constraints: {
      minElites: 1,
      maxElites: 4,
      minShops: 1,
      minRests: 1,
      minEvents: 2,
      minCombatPerPath: 3,
      extraEdgeChance: 0.45,
    },
    encounter: {
      baseBudget: 5,
      perLayer: 2.2,
      eliteBudget: 0,
      waves: [0.45, 0.55],
      maxAlive: 8,
      minEnemies: 2,
      bossSummonBudget: 0,
    },
  },
  nt = {
    maxHp: 100,
    damage: 1,
    attackSpeed: 1,
    moveSpeed: 1,
    critChance: 0.05,
    critDamage: 1.5,
    dodgeCooldown: 1,
    dodgeIFrames: 0,
    perfectWindow: 0,
    flowGain: 1,
    flowDecay: 1,
    flowOnKill: 0,
    shiftDuration: 1,
    shiftCost: 1,
    abilityCooldown: 1,
    abilityDamage: 1,
    pierce: 0,
    knockback: 1,
    healOnKill: 0,
    pickupRange: 1,
    chipGain: 1,
    armor: 0,
    vulnerableBonus: 0,
    executeThreshold: 0,
    explosionPower: 1,
    retaliate: 0,
  },
  rt = {
    armor: [0, 0.6],
    critChance: [0, 0.85],
    dodgeCooldown: [0.35, 3],
    abilityCooldown: [0.3, 3],
    shiftCost: [0.4, 2],
  },
  lt = [
    {
      id: "thick_skin",
      name: "Thick Skin",
      desc: "+20 max HP.",
      tags: ["body"],
      maxStacks: 3,
      weight: 10,
      effects: [{ stat: "maxHp", add: 20 }],
    },
    {
      id: "quick_feet",
      name: "Quick Feet",
      desc: "+8% move speed.",
      tags: ["speed"],
      maxStacks: 3,
      weight: 10,
      effects: [{ stat: "moveSpeed", mul: 1.08 }],
    },
    {
      id: "sharpened_tempo",
      name: "Sharpened Tempo",
      desc: "+10% damage.",
      tags: ["attack"],
      maxStacks: 4,
      weight: 10,
      effects: [{ stat: "damage", mul: 1.1 }],
    },
    {
      id: "double_time",
      name: "Double-Time",
      desc: "+10% attack speed.",
      tags: ["attack"],
      maxStacks: 3,
      weight: 9,
      effects: [{ stat: "attackSpeed", mul: 1.1 }],
    },
    {
      id: "lucky_cut",
      name: "Lucky Cut",
      desc: "+8% crit chance.",
      tags: ["attack"],
      maxStacks: 3,
      weight: 8,
      effects: [{ stat: "critChance", add: 0.08 }],
    },
    {
      id: "slick_soles",
      name: "Slick Soles",
      desc: "Dodge cooldown -12%.",
      tags: ["speed"],
      maxStacks: 3,
      weight: 9,
      effects: [{ stat: "dodgeCooldown", mul: 0.88 }],
    },
    {
      id: "phase_step",
      name: "Phase Step",
      desc: "+0.04s dodge invulnerability.",
      tags: ["speed"],
      maxStacks: 2,
      weight: 7,
      effects: [{ stat: "dodgeIFrames", add: 0.04 }],
    },
    {
      id: "metronome",
      name: "Metronome",
      desc: "Perfect-dodge window +0.03s.",
      tags: ["flow"],
      maxStacks: 2,
      weight: 7,
      effects: [{ stat: "perfectWindow", add: 0.03 }],
    },
    {
      id: "groove_magnet",
      name: "Groove Magnet",
      desc: "+15% FLOW gain.",
      tags: ["flow"],
      maxStacks: 3,
      weight: 9,
      effects: [{ stat: "flowGain", mul: 1.15 }],
    },
    {
      id: "afterglow",
      name: "Afterglow",
      desc: "FLOW decays 20% slower.",
      tags: ["flow"],
      maxStacks: 2,
      weight: 7,
      effects: [{ stat: "flowDecay", mul: 0.8 }],
    },
    {
      id: "bass_appetite",
      name: "Bass Appetite",
      desc: "+3 FLOW per kill.",
      tags: ["flow"],
      maxStacks: 2,
      weight: 7,
      effects: [{ stat: "flowOnKill", add: 3 }],
    },
    {
      id: "encore",
      name: "Encore",
      desc: "DISCO SHIFT lasts 20% longer.",
      tags: ["shift"],
      maxStacks: 2,
      weight: 8,
      effects: [{ stat: "shiftDuration", mul: 1.2 }],
    },
    {
      id: "cheap_cover",
      name: "Cheap Cover",
      desc: "DISCO SHIFT costs 15% less FLOW.",
      tags: ["shift"],
      maxStacks: 2,
      weight: 8,
      effects: [{ stat: "shiftCost", mul: 0.85 }],
    },
    {
      id: "drop_mixer",
      name: "Drop Mixer",
      desc: "Bass Drop: -15% cooldown, +15% damage.",
      tags: ["bass"],
      maxStacks: 3,
      weight: 8,
      effects: [
        { stat: "abilityCooldown", mul: 0.85 },
        { stat: "abilityDamage", mul: 1.15 },
      ],
    },
    {
      id: "scrap_collector",
      name: "Scrap Collector",
      desc: "+25% chips, +30% pickup range.",
      tags: ["economy"],
      maxStacks: 2,
      weight: 7,
      effects: [
        { stat: "chipGain", mul: 1.25 },
        { stat: "pickupRange", mul: 1.3 },
      ],
    },
    {
      id: "serrated_grooves",
      name: "Serrated Grooves",
      desc: "Blade mod: +20% damage, +5% crit.",
      tags: ["attack"],
      family: "blade",
      maxStacks: 2,
      weight: 9,
      effects: [
        { stat: "damage", mul: 1.2 },
        { stat: "critChance", add: 0.05 },
      ],
    },
    {
      id: "overclocked_coil",
      name: "Overclocked Coil",
      desc: "Gun mod: +15% attack speed, +1 pierce.",
      tags: ["attack"],
      family: "gun",
      maxStacks: 2,
      weight: 9,
      effects: [
        { stat: "attackSpeed", mul: 1.15 },
        { stat: "pierce", add: 1 },
      ],
    },
    {
      id: "subsonic_heads",
      name: "Subsonic Heads",
      desc: "Heavy mod: +40% knockback, +15% damage.",
      tags: ["attack"],
      family: "heavy",
      maxStacks: 2,
      weight: 9,
      effects: [
        { stat: "knockback", mul: 1.4 },
        { stat: "damage", mul: 1.15 },
      ],
    },
  ],
  ht = [
    {
      id: "cracked_mirrorball",
      name: "Cracked Mirrorball",
      desc: "DISCO SHIFT +30% duration.",
      tags: ["shift"],
      effects: [{ stat: "shiftDuration", mul: 1.3 }],
    },
    {
      id: "rusted_metronome",
      name: "Rusted Metronome",
      desc: "Perfect window +0.05s, +10% FLOW.",
      tags: ["flow"],
      effects: [
        { stat: "perfectWindow", add: 0.05 },
        { stat: "flowGain", mul: 1.1 },
      ],
    },
    {
      id: "neon_heart",
      name: "Neon Heart",
      desc: "+30 max HP, heal 1 per kill.",
      tags: ["body"],
      effects: [
        { stat: "maxHp", add: 30 },
        { stat: "healOnKill", add: 1 },
      ],
    },
    {
      id: "subwoofer_core",
      name: "Subwoofer Core",
      desc: "Bass Drop +50% damage, -20% cooldown.",
      tags: ["bass"],
      effects: [
        { stat: "abilityDamage", mul: 1.5 },
        { stat: "abilityCooldown", mul: 0.8 },
      ],
    },
    {
      id: "glitter_shroud",
      name: "Glitter Shroud",
      desc: "+0.06s dodge i-frames, -10% dodge cooldown.",
      tags: ["speed"],
      effects: [
        { stat: "dodgeIFrames", add: 0.06 },
        { stat: "dodgeCooldown", mul: 0.9 },
      ],
    },
    {
      id: "vinyl_tooth",
      name: "Vinyl Tooth",
      desc: "+15% damage, +8% crit.",
      tags: ["attack"],
      effects: [
        { stat: "damage", mul: 1.15 },
        { stat: "critChance", add: 0.08 },
      ],
    },
    {
      id: "bouncers_badge",
      name: "Bouncer's Badge",
      desc: "15% damage reduction; hits retaliate for 12.",
      tags: ["body"],
      effects: [
        { stat: "armor", add: 0.15 },
        { stat: "retaliate", add: 12 },
      ],
    },
    {
      id: "cassette_ghost",
      name: "Cassette Ghost",
      desc: "+5 FLOW per kill, FLOW decays 40% slower.",
      tags: ["flow"],
      effects: [
        { stat: "flowOnKill", add: 5 },
        { stat: "flowDecay", mul: 0.6 },
      ],
    },
    {
      id: "strobe_lens",
      name: "Strobe Lens",
      desc: "Vulnerable bonus +0.5, executes at +10% HP.",
      tags: ["attack"],
      effects: [
        { stat: "vulnerableBonus", add: 0.5 },
        { stat: "executeThreshold", add: 0.1 },
      ],
    },
    {
      id: "hazard_tape",
      name: "Hazard Tape",
      desc: "Explosions +50%, SHIFT costs 10% less.",
      tags: ["shift"],
      effects: [
        { stat: "explosionPower", mul: 1.5 },
        { stat: "shiftCost", mul: 0.9 },
      ],
    },
    {
      id: "golden_ticket",
      name: "Golden Ticket",
      desc: "+50% chips.",
      tags: ["economy"],
      effects: [{ stat: "chipGain", mul: 1.5 }],
    },
    {
      id: "afterparty_pass",
      name: "Afterparty Pass",
      desc: "+10% move speed, attack speed, +20% knockback.",
      tags: ["speed"],
      effects: [
        { stat: "moveSpeed", mul: 1.1 },
        { stat: "attackSpeed", mul: 1.1 },
        { stat: "knockback", mul: 1.2 },
      ],
    },
  ],
  ct = [
    {
      id: "resonance",
      tag: "flow",
      count: 3,
      name: "Resonance",
      desc: "3 FLOW items: +20% FLOW gain.",
      effects: [{ stat: "flowGain", mul: 1.2 }],
    },
    {
      id: "overdrive",
      tag: "attack",
      count: 4,
      name: "Overdrive",
      desc: "4 ATTACK items: +10% damage.",
      effects: [{ stat: "damage", mul: 1.1 }],
    },
    {
      id: "fleet",
      tag: "speed",
      count: 3,
      name: "Fleet Foot",
      desc: "3 SPEED items: +5% speed, -10% dodge cooldown.",
      effects: [
        { stat: "moveSpeed", mul: 1.05 },
        { stat: "dodgeCooldown", mul: 0.9 },
      ],
    },
    {
      id: "afterhours",
      tag: "shift",
      count: 3,
      name: "After Hours",
      desc: "3 SHIFT items: +25% SHIFT duration.",
      effects: [{ stat: "shiftDuration", mul: 1.25 }],
    },
    {
      id: "low_end",
      tag: "bass",
      count: 2,
      name: "Low End Theory",
      desc: "2 BASS items: Bass Drop -20% cooldown.",
      effects: [{ stat: "abilityCooldown", mul: 0.8 }],
    },
    {
      id: "bulwark",
      tag: "body",
      count: 3,
      name: "Bulwark",
      desc: "3 BODY items: +10% armor, +20 HP.",
      effects: [
        { stat: "armor", add: 0.1 },
        { stat: "maxHp", add: 20 },
      ],
    },
  ],
  dt = {
    bartender: {
      id: "bartender",
      name: "The Unlicensed Bartender",
      text: "A bartender with too many elbows slides a glowing drink across a rusted counter.",
      options: [
        {
          id: "drink",
          label: "Drink it (heal 30% HP)",
          outcomes: [
            {
              p: 1,
              text: "Tastes like static. You feel better.",
              effects: [{ type: "healPct", value: 0.3 }],
            },
          ],
        },
        {
          id: "round",
          label: "Buy a round (-30 chips): free upgrade",
          cost: { chips: 30 },
          outcomes: [
            {
              p: 1,
              text: "The crowd cheers. Someone hands you something useful.",
              effects: [{ type: "upgrade" }],
            },
          ],
        },
        {
          id: "leave",
          label: "Leave",
          outcomes: [{ p: 1, text: "You walk on.", effects: [] }],
        },
      ],
    },
    jukebox: {
      id: "jukebox",
      name: "Cursed Jukebox",
      text: "A jukebox hums a track you have never heard but somehow know.",
      options: [
        {
          id: "play",
          label: "Play the track (50%: relic / 50%: -20% HP)",
          outcomes: [
            {
              p: 0.5,
              text: "The bass bows to you. A relic drops from the coin slot.",
              effects: [{ type: "relic" }],
            },
            {
              p: 0.5,
              text: "The speakers scream. Your ears bleed.",
              effects: [{ type: "hpPct", value: -0.2 }],
            },
          ],
        },
        {
          id: "kick",
          label: "Kick it (+25 chips)",
          outcomes: [
            {
              p: 1,
              text: "Coins rattle out.",
              effects: [{ type: "chips", value: 25 }],
            },
          ],
        },
        {
          id: "leave",
          label: "Leave",
          outcomes: [{ p: 1, text: "You walk on.", effects: [] }],
        },
      ],
    },
    mosh_offering: {
      id: "mosh_offering",
      name: "Mosh Pit Offering",
      text: "The pit parts. A hooded crowd points at your blood and at your pockets.",
      options: [
        {
          id: "blood",
          label: "Give blood (-25% HP): upgrade + 20 FLOW",
          outcomes: [
            {
              p: 1,
              text: "They chant your name.",
              effects: [
                { type: "hpPct", value: -0.25 },
                { type: "upgrade" },
                { type: "flow", value: 20 },
              ],
            },
          ],
        },
        {
          id: "chips",
          label: "Give chips (-40): heal 40% HP",
          cost: { chips: 40 },
          outcomes: [
            {
              p: 1,
              text: "Rough hands patch you up.",
              effects: [{ type: "healPct", value: 0.4 }],
            },
          ],
        },
        {
          id: "leave",
          label: "Leave",
          outcomes: [{ p: 1, text: "You walk on.", effects: [] }],
        },
      ],
    },
  },
  ut = {
    startChips: 0,
    roomChipBonus: { base: 12, perLayer: 3, elite: 25, boss: 60 },
    rewardChoices: 3,
    shop: {
      upgradeSlots: 2,
      relicSlots: 1,
      upgradePrice: 45,
      relicPrice: 110,
      priceVariance: 0.15,
      healPrice: 30,
      healPct: 0.35,
      rerollPrice: 20,
      priceInflationPerLayer: 0.04,
    },
    rest: { healPct: 0.35, focusFlow: 40 },
    vinyl: {
      perRoomCleared: 3,
      perElite: 6,
      perKill: 0.4,
      bossKill: 60,
      victoryBonus: 40,
      perfectDodge: 0.25,
      maxPerfectDodgeBonus: 15,
      minOnDefeat: 2,
    },
    relicWeightElite: 1,
    rarity: { relicChanceOnCombat: 0.06 },
  },
  ft = {
    shelter: {
      bar: {
        id: "bar",
        name: "The Bar",
        desc: "+10 max HP at run start per level.",
        max: 3,
        costs: [40, 90, 160],
        effect: { maxHp: 10 },
      },
      locker: {
        id: "locker",
        name: "The Locker",
        desc: "+15 starting chips per level.",
        max: 3,
        costs: [30, 70, 130],
        effect: { chips: 15 },
      },
      booth: {
        id: "booth",
        name: "The DJ Booth",
        desc: "+10 starting FLOW per level.",
        max: 3,
        costs: [50, 110, 190],
        effect: { flow: 10 },
      },
    },
    cosmetics: {
      neon_original: {
        id: "neon_original",
        name: "Neon Original",
        cost: 0,
        colors: { body: "#792BCE", accent: "#F02D91", glow: "#35D5D0" },
      },
      toxic_acid: {
        id: "toxic_acid",
        name: "Toxic Acid",
        cost: 60,
        colors: { body: "#1E7A4A", accent: "#C8F02D", glow: "#35D5D0" },
      },
      ember_riot: {
        id: "ember_riot",
        name: "Ember Riot",
        cost: 60,
        colors: { body: "#8A2B2B", accent: "#F0A02D", glow: "#E94B4B" },
      },
      bone_chrome: {
        id: "bone_chrome",
        name: "Bone Chrome",
        cost: 80,
        colors: { body: "#8C867A", accent: "#E5DCCB", glow: "#F02D91" },
      },
    },
    lore: [
      {
        id: "lore_1",
        title: "Last Call",
        text: "The city above forgot the music. The city below never stopped dancing — it just stopped being alive.",
        requires: { runs: 1 },
      },
      {
        id: "lore_2",
        title: "The Resident",
        text: "DJ Maggot has held the booth for forty years. Nobody remembers a set that ended.",
        requires: { bossKills: 1 },
      },
      {
        id: "lore_3",
        title: "Vinyl Economy",
        text: "In the Subsonic Basement, worn records are currency. The worse the scratches, the higher the price.",
        requires: { runs: 3 },
      },
      {
        id: "lore_4",
        title: "Deadbeat",
        text: "Not dead. Not alive. Perfectly on time to a rhythm nobody else can hear.",
        requires: { deaths: 3 },
      },
      {
        id: "lore_5",
        title: "DISCO SHIFT",
        text: "The floor remembers every step. Hit the beat hard enough and it rewrites itself for a few seconds.",
        requires: { shifts: 5 },
      },
      {
        id: "lore_6",
        title: "Further Down",
        text: "Beneath the booth, the tunnels flood with something that hums. It is the speakers' echo, feeding the dark. Silence the Resident, and the hum dies with the set.",
        requires: { wins: 1 },
      },
      {
        id: "lore_7",
        title: "The Last Track",
        text: "When the needle lifts, the basement exhales. The dead keep dancing — slower now, like they mean it. Somewhere above, a city learns the song again.",
        requires: { wins: 1 },
      },
    ],
    zones: [
      {
        id: "subsonic_basement",
        name: "Subsonic Basement",
        status: "playable",
        note: "Eight layers down to the booth. One set. One Resident. One ending.",
      },
      {
        id: "flooded_tunnels",
        name: "Flooded Tunnels",
        status: "sealed",
        note: "The story ends at the booth. The tunnels stay flooded, and that is fine. Good, even.",
      },
    ],
    challenges: [
      {
        id: "deadbeat",
        name: "DEADBEAT",
        desc: "Enemies +30% HP, +20% damage. Vinyl payout +25%.",
        vinylMul: 1.25,
      },
      {
        id: "glass_groove",
        name: "GLASS GROOVE",
        desc: "+40% damage, -40 max HP. Vinyl payout +25%.",
        vinylMul: 1.25,
      },
      {
        id: "silence",
        name: "SILENCE",
        desc: "DISCO SHIFT disabled. Vinyl payout +50%.",
        vinylMul: 1.5,
      },
    ],
    ngPlus: {
      max: 5,
      hpPerLevel: 0.12,
      dmgPerLevel: 0.08,
      vinylPerLevel: 0.15,
    },
    bar: {
      intro:
        "The safehouse is a back room behind a bar that appears on no map. The bartender has too many elbows and exactly enough answers. Downstairs, the Subsonic Basement keeps dancing. Somebody has to end the set.",
      topics: [
        {
          id: "city",
          label: "Ask about the city",
          reply:
            '"The city above forgot the music," the bartender says, polishing a glass that has never been clean. "The city below never stopped dancing — it just stopped being alive. You\'re the only one here with a pulse and a plan."',
          grants: "lore_1",
        },
        {
          id: "vinyl",
          label: "Ask about the Vinyl",
          reply:
            '"Worn records are currency down there. The worse the scratches, the higher the price." A wink. "Bring me back a scratched one and I\'ll pretend I didn\'t see you."',
          grants: "lore_3",
        },
        {
          id: "deadbeat",
          label: "Ask what a deadbeat is",
          reply:
            '"Not dead. Not alive. Perfectly on time to a rhythm nobody else can hear." The bartender slides you a drink. "That\'s you, friend. That\'s all of us. The difference is you brought a weapon."',
          grants: "lore_4",
        },
        {
          id: "resident",
          label: "Ask about the Resident",
          reply:
            '"DJ Maggot has held the booth for forty years. Nobody remembers a set that ended." The bartender lowers their voice. "Watch the red telegraphs. When the big one recovers, that\'s your window. And whatever you do — don\'t stand still when the spiral starts."',
          grants: null,
        },
        {
          id: "descent",
          label: "Ask about the descent",
          reply:
            '"Eight layers. Cold storage at the top, the booth at the bottom. Elites guard the deep rooms, vendors and green rooms hide in the middle." A shrug with three elbows. "Pick your route. The basement respects a plan."',
          grants: null,
        },
      ],
    },
    ending: [
      "The needle lifts. Forty years of bass end in one held breath, and the basement — for the first time in living memory — is quiet.",
      "The Resident finally takes a break. Permanently. The booth smells of dust, ozone, and forty years of bad decisions. Somewhere in the dark, a crowd of the not-quite-alive applauds in slow, sincere rhythm.",
      "The dead keep dancing, but slower now, like they mean it. The speakers cool. The tunnels stop humming. Even the bartender's elbows rest.",
      "You climb toward the city above, humming the last track under your breath. The city forgot the music once. It will have to learn it again. Nobody can hear you. Perfectly on time.",
    ],
  },
  K = {
    config: J,
    enemies: Z,
    elites: Q,
    bosses: tt,
    weapons: et,
    modifiers: st,
    shiftOrder: it,
    rooms: at,
    dungeon: ot,
    statDefaults: nt,
    statCaps: rt,
    upgrades: lt,
    relics: ht,
    synergies: ct,
    events: dt,
    economy: ut,
    meta: ft,
  };
class pt {
  constructor({ recordHistory: t = 0 } = {}) {
    ((this._listeners = new Map()),
      (this._history = []),
      (this._maxHistory = t),
      (this.errors = []));
  }
  on(t, e) {
    if (typeof e != "function")
      throw new TypeError(`EventBus.on("${t}"): listener must be a function`);
    let s = this._listeners.get(t);
    return (
      s || ((s = new Set()), this._listeners.set(t, s)),
      s.add(e),
      () => this.off(t, e)
    );
  }
  once(t, e) {
    const s = this.on(t, (i, o) => {
      (s(), e(i, o));
    });
    return s;
  }
  off(t, e) {
    const s = this._listeners.get(t);
    s && s.delete(e);
  }
  emit(t, e) {
    (this._maxHistory &&
      (this._history.push({ evt: t, payload: e }),
      this._history.length > this._maxHistory && this._history.shift()),
      this._dispatch(this._listeners.get(t), e, t),
      t !== "*" && this._dispatch(this._listeners.get("*"), e, t));
  }
  _dispatch(t, e, s) {
    if (t)
      for (const i of Array.from(t))
        try {
          i(e, s);
        } catch (o) {
          (this.errors.push({ evt: s, error: o }),
            this.errors.length > 50 && this.errors.shift());
        }
  }
  history(t) {
    return t ? this._history.filter((e) => e.evt === t) : this._history.slice();
  }
  clear() {
    (this._listeners.clear(), (this._history.length = 0));
  }
}
function mt(h) {
  const t = [],
    {
      config: e,
      rooms: s,
      enemies: i,
      elites: o,
      bosses: a,
      weapons: n,
      modifiers: r,
      upgrades: l,
      relics: c,
      statDefaults: d,
      events: f,
      shiftOrder: p,
    } = h;
  e?.world || t.push("config.world missing");
  for (const u of s)
    (u.layout.length !== e.world.rows &&
      t.push(
        `room ${u.id}: expected ${e.world.rows} rows, got ${u.layout.length}`,
      ),
      u.layout.forEach((m, y) => {
        m.length !== e.world.cols &&
          t.push(`room ${u.id}: row ${y} has ${m.length} cols`);
      }),
      u.layout.some((m) => m.includes("P")) ||
        t.push(`room ${u.id}: missing player start`),
      u.type === "boss" &&
        !u.layout.some((m) => m.includes("B")) &&
        t.push(`room ${u.id}: missing boss spawn`),
      (u.type === "combat" || u.type === "elite") &&
        u.layout.join("").split("S").length - 1 < 4 &&
        t.push(`room ${u.id}: needs >= 4 enemy spawns`));
  for (const [u, m] of Object.entries(o))
    i[m.base] || t.push(`elite ${u}: unknown base ${m.base}`);
  for (const [u, m] of Object.entries(a))
    for (const y of m.phases)
      for (const b of y.attacks)
        m.attacks.find((S) => S.id === b) ||
          t.push(`boss ${u}: unknown attack ${b}`);
  for (const u of [...l, ...c])
    for (const m of u.effects)
      m.stat in d || t.push(`item ${u.id}: unknown stat ${m.stat}`);
  for (const u of p) r[u] || t.push(`unknown shift modifier ${u}`);
  n[e.player.startWeapon] || t.push("unknown start weapon");
  for (const u of Object.values(f))
    for (const m of u.options) {
      const y = m.outcomes.reduce((b, S) => b + S.p, 0);
      Math.abs(y - 1) > 1e-6 &&
        t.push(`event ${u.id}/${m.id}: probabilities sum to ${y}`);
    }
  return t;
}
class gt {
  constructor(t = K, { validate: e = !0 } = {}) {
    if (((this.data = t), (this._enemyCache = new Map()), e)) {
      const s = mt(t);
      if (s.length)
        throw new Error(`Invalid game data:
 - ${s.join(`
 - `)}`);
    }
  }
  get(t, e) {
    let s = this.data;
    for (const i of String(t).split(".")) {
      if (s == null || !(i in s)) return e;
      s = s[i];
    }
    return s;
  }
  get cfg() {
    return this.data.config;
  }
  weapon(t) {
    return this.data.weapons[t];
  }
  room(t) {
    return this.data.rooms.find((e) => e.id === t);
  }
  modifier(t) {
    return this.data.modifiers[t];
  }
  upgrade(t) {
    return this.data.upgrades.find((e) => e.id === t);
  }
  relic(t) {
    return this.data.relics.find((e) => e.id === t);
  }
  enemyDef(t) {
    if (this._enemyCache.has(t)) return this._enemyCache.get(t);
    const { enemies: e, elites: s, bosses: i } = this.data;
    let o;
    if (e[t]) o = e[t];
    else if (i[t]) o = i[t];
    else if (s[t]) {
      const a = s[t],
        n = e[a.base];
      o = {
        ...n,
        ...a,
        hp: Math.round(n.hp * a.hpMul),
        radius: Math.round(n.radius * a.scale),
        poise: n.poise + 1,
        chips: [n.chips[0] * 3, n.chips[1] * 3],
        accent: n.accent,
        attacks: [...n.attacks, ...a.extraAttacks].map((r) => ({
          ...r,
          damage: Math.round(r.damage * a.damageMul),
        })),
      };
    }
    if (!o) throw new Error(`Unknown enemy id: ${t}`);
    return (this._enemyCache.set(t, o), o);
  }
}
const yt = [
    "boot",
    "menu",
    "slots",
    "safehouse",
    "map",
    "room",
    "reward",
    "shop",
    "rest",
    "event",
    "results",
    "ending",
  ],
  bt = {
    boot: ["menu"],
    menu: ["slots", "safehouse"],
    slots: ["menu", "safehouse", "map"],
    safehouse: ["menu", "map", "slots"],
    map: ["room", "shop", "rest", "event", "results", "safehouse", "menu"],
    room: ["reward", "results", "map"],
    reward: ["map", "results"],
    shop: ["map"],
    rest: ["map"],
    event: ["map", "results"],
    results: ["safehouse", "menu", "ending"],
    ending: ["safehouse", "menu"],
  };
class vt {
  constructor(t) {
    ((this.bus = t),
      (this.phase = "boot"),
      (this.paused = !1),
      (this.slot = null),
      (this.run = null));
  }
  canGo(t) {
    return !!bt[this.phase]?.includes(t) || t === this.phase;
  }
  setPhase(t, e = {}) {
    if (!yt.includes(t)) throw new Error(`Unknown phase: ${t}`);
    if (!this.canGo(t))
      throw new Error(`Illegal phase transition ${this.phase} -> ${t}`);
    const s = this.phase;
    ((this.phase = t),
      (this.paused = !1),
      this.bus.emit("phase:changed", { phase: t, prev: s, ...e }));
  }
  setPaused(t) {
    return this.phase !== "room"
      ? !1
      : ((this.paused = !!t),
        this.bus.emit("game:paused", { paused: this.paused }),
        !0);
  }
  newRunStats() {
    return {
      kills: 0,
      roomsCleared: 0,
      elitesKilled: 0,
      perfectDodges: 0,
      maxCombo: 0,
      shiftsUsed: 0,
      damageTaken: 0,
      time: 0,
      bossKilled: !1,
    };
  }
}
function L(h) {
  const t = String(h);
  let e = 2166136261;
  for (let s = 0; s < t.length; s++)
    ((e ^= t.charCodeAt(s)), (e = Math.imul(e, 16777619) >>> 0));
  return e >>> 0;
}
class A {
  constructor(t = 1) {
    ((this.seed = typeof t == "number" ? t >>> 0 : L(t)),
      (this.state = this.seed || 1));
  }
  next() {
    this.state = (this.state + 1831565813) >>> 0;
    let t = this.state;
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  }
  float(t = 0, e = 1) {
    return t + this.next() * (e - t);
  }
  int(t, e) {
    return Math.floor(this.float(t, e + 1));
  }
  chance(t) {
    return this.next() < t;
  }
  pick(t) {
    if (!(!t || t.length === 0)) return t[Math.floor(this.next() * t.length)];
  }
  shuffle(t) {
    const e = t.slice();
    for (let s = e.length - 1; s > 0; s--) {
      const i = Math.floor(this.next() * (s + 1));
      [e[s], e[i]] = [e[i], e[s]];
    }
    return e;
  }
  weighted(t, e = (s) => s.weight ?? 1) {
    let s = 0;
    for (const o of t) s += Math.max(0, e(o));
    if (s <= 0) return;
    let i = this.next() * s;
    for (const o of t) if (((i -= Math.max(0, e(o))), i <= 0)) return o;
    return t[t.length - 1];
  }
  fork(t) {
    return new A(L(`${this.seed}:${t}`));
  }
  getState() {
    return this.state;
  }
  setState(t) {
    this.state = t >>> 0;
  }
}
const O = Math.PI * 2,
  _ = (h, t, e) => (h < t ? t : h > e ? e : h),
  w = (h, t) => Math.hypot(t.x - h.x, t.y - h.y),
  I = (h, t = 1) => ({ x: Math.cos(h) * t, y: Math.sin(h) * t }),
  V = (h) => (h * Math.PI) / 180;
function T(h, t) {
  const e = Math.hypot(h, t);
  return e > 1e-9 ? { x: h / e, y: t / e } : { x: 0, y: 0 };
}
function U(h, t) {
  let e = (t - h) % O;
  return (e > Math.PI && (e -= O), e < -Math.PI && (e += O), e);
}
function W(h, t, e, s, i, o) {
  const a = o.r ?? o.radius ?? 0,
    n = o.x - h,
    r = o.y - t,
    l = Math.hypot(n, r);
  if (l > s + a) return !1;
  if (l <= a) return !0;
  const c = Math.atan2(r, n),
    d = Math.asin(Math.min(1, a / l));
  return Math.abs(U(e, c)) <= i + d;
}
function kt(h, t, e, s) {
  const i = _(h, s.x, s.x + s.w),
    o = _(t, s.y, s.y + s.h);
  return (h - i) ** 2 + (t - o) ** 2 < e * e;
}
function Y(h, t) {
  const e = h.radius ?? h.r;
  let s = !1;
  for (let i = 0; i < 2; i++)
    for (const o of t) {
      if (o.destroyed) continue;
      const a = _(h.x, o.x, o.x + o.w),
        n = _(h.y, o.y, o.y + o.h);
      let r = h.x - a,
        l = h.y - n;
      const c = r * r + l * l;
      if (!(c >= e * e))
        if (((s = !0), c > 1e-9)) {
          const d = Math.sqrt(c);
          ((h.x += (r / d) * (e - d)), (h.y += (l / d) * (e - d)));
        } else {
          const d = h.x - o.x,
            f = o.x + o.w - h.x,
            p = h.y - o.y,
            u = o.y + o.h - h.y,
            m = Math.min(d, f, p, u);
          m === d
            ? (h.x = o.x - e)
            : m === f
              ? (h.x = o.x + o.w + e)
              : m === p
                ? (h.y = o.y - e)
                : (h.y = o.y + o.h + e);
        }
    }
  return s;
}
function z(h, t, e) {
  const s = h.radius ?? h.r;
  ((h.x = _(h.x, s, t - s)), (h.y = _(h.y, s, e - s)));
}
class wt {
  constructor({ bus: t, config: e, stats: s = () => 1 }) {
    ((this.bus = t),
      (this.cfg = e.flow),
      (this.stats = s),
      (this.value = 0),
      (this.combo = 0),
      (this.comboTimer = 0),
      (this.idle = 0),
      (this.peakCombo = 0));
  }
  reset(t = 0) {
    ((this.value = _(t, 0, this.cfg.max)),
      (this.combo = 0),
      (this.comboTimer = 0),
      (this.idle = 0),
      (this.peakCombo = 0),
      this._emit(0, "reset"));
  }
  _emit(t, e) {
    this.bus?.emit("flow:changed", {
      value: this.value,
      delta: t,
      reason: e,
      tier: this.tier().name,
    });
  }
  tier() {
    let t = this.cfg.tiers[0];
    for (const e of this.cfg.tiers) this.value >= e.at && (t = e);
    return t;
  }
  damageMul() {
    return this.tier().damageMul;
  }
  add(t, e = "misc", s = 1) {
    if (t <= 0) return 0;
    const i = t * this.stats("flowGain") * s,
      o = this.value;
    return (
      (this.value = _(this.value + i, 0, this.cfg.max)),
      (this.idle = 0),
      this.value !== o && this._emit(this.value - o, e),
      this.value - o
    );
  }
  lose(t, e = "damage") {
    const s = this.value;
    ((this.value = _(this.value - t, 0, this.cfg.max)),
      this.value !== s && this._emit(this.value - s, e));
  }
  _bumpCombo() {
    (this.combo++,
      (this.comboTimer = this.cfg.comboWindow),
      this.combo > this.peakCombo && (this.peakCombo = this.combo),
      this.bus?.emit("flow:combo", { combo: this.combo }));
  }
  onHit({ vulnerable: t = !1, scale: e = 1 } = {}) {
    this._bumpCombo();
    const s = this.cfg.gains,
      i =
        (t ? s.hitVulnerable : s.hit) +
        s.comboStep * Math.min(this.combo, this.cfg.comboCap);
    return this.add(i, t ? "vulnerable-hit" : "hit", e);
  }
  onKill() {
    return this.add(this.cfg.gains.kill + this.stats("flowOnKill"), "kill");
  }
  onPerfectDodge() {
    return this.add(this.cfg.gains.perfectDodge, "perfect-dodge");
  }
  onExecution() {
    return this.add(this.cfg.gains.execution, "execution");
  }
  onStageInteraction() {
    return this.add(this.cfg.gains.stageInteraction, "stage");
  }
  onAbility() {
    return this.add(this.cfg.gains.ability, "ability");
  }
  onDamaged() {
    (this.lose(this.cfg.damageLoss, "damage"),
      this.combo && this.bus?.emit("flow:combo", { combo: 0, broken: !0 }),
      (this.combo = 0),
      (this.comboTimer = 0));
  }
  canShift(t) {
    return this.value >= t;
  }
  consume(t) {
    return this.value < t
      ? !1
      : ((this.value -= t), this._emit(-t, "shift-cost"), !0);
  }
  update(t) {
    if (
      (this.comboTimer > 0 &&
        ((this.comboTimer -= t),
        this.comboTimer <= 0 &&
          this.combo > 0 &&
          ((this.combo = 0), this.bus?.emit("flow:combo", { combo: 0 }))),
      (this.idle += t),
      this.idle > this.cfg.decayIdleDelay && this.value > 0)
    ) {
      const e = this.cfg.decayPerSec * this.stats("flowDecay") * t;
      ((this.value = Math.max(0, this.value - e)),
        this._emit(-e, "idle-decay"));
    }
  }
}
class xt {
  constructor({ bus: t, config: e, stats: s = () => 1 }) {
    ((this.bus = t), (this.cfg = e.dodge), (this.stats = s), this.reset());
  }
  reset() {
    ((this.active = !1),
      (this.t = 0),
      (this.dirX = 0),
      (this.dirY = 0),
      (this.cooldownT = 0),
      (this.lastPerfectKey = null));
  }
  get iframes() {
    return this.cfg.iframes + this.stats("dodgeIFrames");
  }
  get perfectWindow() {
    return this.cfg.perfectWindow + this.stats("perfectWindow");
  }
  get moving() {
    return this.active && this.t < this.cfg.duration;
  }
  get cooldownFraction() {
    const t = this.cfg.cooldown * this.stats("dodgeCooldown");
    return t > 0 ? Math.max(0, this.cooldownT / t) : 0;
  }
  canDodge() {
    return !this.active && this.cooldownT <= 0;
  }
  start(t, e) {
    if (!this.canDodge()) return !1;
    const s = Math.hypot(t, e) || 1;
    return (
      (this.dirX = t / s),
      (this.dirY = e / s),
      (this.active = !0),
      (this.t = 0),
      (this.cooldownT = this.cfg.cooldown * this.stats("dodgeCooldown")),
      this.bus?.emit("dodge:start", { dirX: this.dirX, dirY: this.dirY }),
      !0
    );
  }
  isInvulnerable() {
    return this.active && this.t < this.iframes;
  }
  isPerfect() {
    return this.active && this.t <= this.perfectWindow;
  }
  tryNegate(t = null) {
    if (!this.isInvulnerable()) return { negated: !1, perfect: !1 };
    const e = t !== null && this.isPerfect() && t !== this.lastPerfectKey;
    return (e && (this.lastPerfectKey = t), { negated: !0, perfect: e });
  }
  update(t) {
    (this.cooldownT > 0 && (this.cooldownT -= t),
      this.active &&
        ((this.t += t),
        this.t >= Math.max(this.cfg.duration, this.iframes) &&
          ((this.active = !1), this.bus?.emit("dodge:end", {}))));
  }
}
class St {
  constructor({ bus: t, data: e, stats: s = () => 1 }) {
    ((this.bus = t),
      (this.weapons = e.weapons),
      (this.stats = s),
      (this.weapon = null),
      this.reset());
  }
  reset() {
    ((this.phase = "idle"),
      (this.t = 0),
      (this.step = 0),
      (this.lastStep = -1),
      (this.comboTimer = 0),
      (this.aim = 0),
      (this.fired = !1));
  }
  equip(t) {
    const e = this.weapons[t];
    if (!e) throw new Error(`Unknown weapon: ${t}`);
    ((this.weapon = e),
      this.reset(),
      this.bus?.emit("weapon:equipped", { id: t, family: e.family }));
  }
  get attacking() {
    return this.phase !== "idle";
  }
  get currentStep() {
    return this.weapon?.steps[this.step];
  }
  tryAttack(t) {
    if (!this.weapon || this.phase !== "idle") return !1;
    const e = this.weapon.steps.length;
    return (
      (this.step =
        this.comboTimer > 0 && this.lastStep + 1 < e ? this.lastStep + 1 : 0),
      (this.phase = "windup"),
      (this.t = 0),
      (this.aim = t),
      this.bus?.emit("attack:start", {
        step: this.step,
        kind: this.currentStep.kind,
        family: this.weapon.family,
        angle: t,
      }),
      !0
    );
  }
  update(t, e) {
    if (!this.weapon) return null;
    if (this.phase === "idle")
      return (
        this.comboTimer > 0 &&
          ((this.comboTimer -= t),
          this.comboTimer <= 0 && (this.lastStep = -1)),
        null
      );
    const s = this.currentStep;
    if (((this.t += t * this.stats("attackSpeed")), this.phase === "windup")) {
      if (((this.aim = e), this.t >= s.windup))
        return ((this.phase = "recover"), (this.t = 0), this._descriptor(s));
    } else
      this.phase === "recover" &&
        this.t >= s.recover &&
        ((this.phase = "idle"),
        (this.t = 0),
        (this.lastStep = this.step),
        (this.comboTimer = this.weapon.comboReset),
        this.lastStep + 1 >= this.weapon.steps.length &&
          ((this.lastStep = -1), (this.comboTimer = 0)));
    return null;
  }
  _descriptor(t) {
    return {
      ...t,
      stepIndex: this.step,
      finisher: this.step === this.weapon.steps.length - 1,
      angle: this.aim,
      family: this.weapon.family,
      damage: this.weapon.damage * t.damageMul,
    };
  }
}
function _t(h) {
  const t = h.params;
  return {
    onUpdate(e, s) {
      const i = e.arena,
        o = i.width / 2,
        a = i.height / 2;
      i.gravityWell = { x: o, y: a, r: t.wellRadius, core: t.coreRadius };
      for (const l of i.enemies) {
        if (!l.alive || l.state === "spawn") continue;
        const c = w(l, { x: o, y: a });
        if (c < 4 || c > t.wellRadius * 1.6) continue;
        const d = T(o - l.x, a - l.y),
          f = l.def.tier === "boss" ? 0.15 : 1;
        ((l.kx += d.x * t.pullEnemy * f * s),
          (l.ky += d.y * t.pullEnemy * f * s),
          c < t.coreRadius + l.radius && e.hazardDamage(l, t.coreDps * s));
      }
      for (const l of i.projectiles) {
        if (l.team !== "enemy") continue;
        const c = T(o - l.x, a - l.y);
        ((l.vx += c.x * t.pullProjectile * s),
          (l.vy += c.y * t.pullProjectile * s));
      }
      const n = i.player,
        r = T(o - n.x, a - n.y);
      ((n.x += r.x * t.pullPlayer * s), (n.y += r.y * t.pullPlayer * s));
    },
    onEnd(e) {
      e.arena.gravityWell = null;
    },
  };
}
function Mt(h) {
  const t = h.params,
    e = 60 / t.bpm,
    s = e * t.barBeats;
  let i = 0,
    o = 0,
    a = 0,
    n = 0;
  return {
    onStart(r) {
      ((i = 0),
        (o = 0),
        (a = 0),
        (n = t.releaseWindow),
        (r.arena.sync = { beat: 0, release: !0, barLen: s, beatLen: e }));
    },
    onUpdate(r, l) {
      ((i += l),
        (o += l),
        (n -= l),
        o >= e &&
          ((o -= e),
          (a = (a + 1) % t.barBeats),
          r.bus.emit("shift:beat", { beat: a, downbeat: a === 0 })),
        i >= s && ((i -= s), (n = t.releaseWindow)),
        (r.arena.sync = {
          beat: a,
          release: n > 0,
          barLen: s,
          beatLen: e,
          barProgress: i / s,
        }));
    },
    onEnd(r) {
      r.arena.sync = null;
    },
    allowAttack() {
      return n > 0;
    },
    onEnemyAttackStart() {
      return { windup: t.windup + Math.max(0, n), recoverMul: t.recoverMul };
    },
    flowScale(r, l) {
      return l.vulnerable ? t.flowMul : 1;
    },
  };
}
function Tt(h) {
  const t = h.params;
  return {
    onStart(e) {
      for (const s of e.arena.obstacles)
        s.destroyed ||
          ((s.hp = t.obstacleHp), (s.maxHp = t.obstacleHp), (s.fragile = !0));
    },
    onEnd(e) {
      for (const s of e.arena.obstacles) ((s.fragile = !1), (s.hp = null));
    },
    onObstacleDestroyed(e, s) {
      const i = s.x + s.w / 2,
        o = s.y + s.h / 2;
      e.bus.emit("fx:debris", { x: i, y: o, r: t.debrisRadius });
      for (const a of e.arena.enemies)
        !a.alive ||
          w(a, { x: i, y: o }) > t.debrisRadius + a.radius ||
          e.applyDamage(a, t.debrisDamage, {
            source: "debris",
            stagger: t.debrisStagger,
            knock: 160,
            fromX: i,
            fromY: o,
          });
    },
  };
}
function $t(h) {
  const t = h.params;
  let e = [];
  return {
    onStart() {
      e = [];
    },
    onEnemyKilled(s, i) {
      const o = (i.deathChainDepth ?? 0) + 1;
      o > t.maxDepth ||
        (e.push({ x: i.x, y: i.y, t: t.delay, depth: o }),
        s.bus.emit("fx:chain-fuse", {
          x: i.x,
          y: i.y,
          r: t.radius,
          delay: t.delay,
        }));
    },
    onUpdate(s, i) {
      if (!e.length) return;
      const o = [];
      e = e.filter((a) => ((a.t -= i), a.t <= 0 ? (o.push(a), !1) : !0));
      for (const a of o) {
        const n = t.radius;
        (s.bus.emit("fx:explosion", {
          x: a.x,
          y: a.y,
          r: n,
          color: h.color,
          chain: a.depth,
        }),
          s.flow.add(t.flowPerLink, "chain"));
        const r = t.damage * s.stats("explosionPower");
        for (const l of s.arena.enemies)
          !l.alive ||
            l.state === "spawn" ||
            w(l, a) > n + l.radius ||
            s.applyDamage(l, r, {
              source: "chain",
              chainDepth: a.depth,
              stagger: 2,
              knock: 220,
              fromX: a.x,
              fromY: a.y,
            });
      }
    },
    onEnd() {
      e = [];
    },
  };
}
function Ct(h) {
  const t = h.params;
  return {
    onStart(e) {
      const s = e.arena,
        i = e.rng.fork("zones" + Math.floor(s.time * 100));
      s.dangerZones = [];
      for (let o = 0; o < t.count; o++) {
        let a,
          n,
          r = 0;
        do
          ((a = i.float(t.radius, s.width - t.radius)),
            (n = i.float(t.radius, s.height - t.radius)),
            r++);
        while (r < 20 && w({ x: a, y: n }, s.player) < 150);
        const l = i.float(0, Math.PI * 2);
        s.dangerZones.push({
          x: a,
          y: n,
          r: t.radius,
          vx: Math.cos(l) * t.speed,
          vy: Math.sin(l) * t.speed,
          age: 0,
          tickT: 0,
          id: o,
        });
      }
    },
    onUpdate(e, s) {
      const i = e.arena;
      for (const o of i.dangerZones ?? [])
        if (
          ((o.age += s),
          (o.active = o.age >= t.telegraph),
          (o.x += o.vx * s),
          (o.y += o.vy * s),
          (o.x < o.r || o.x > i.width - o.r) &&
            ((o.vx *= -1), (o.x = Math.min(i.width - o.r, Math.max(o.r, o.x)))),
          (o.y < o.r || o.y > i.height - o.r) &&
            ((o.vy *= -1),
            (o.y = Math.min(i.height - o.r, Math.max(o.r, o.y)))),
          !!o.active)
        ) {
          for (const a of i.enemies)
            a.alive &&
              a.state !== "spawn" &&
              w(a, o) < o.r + a.radius * 0.5 &&
              e.hazardDamage(a, t.enemyDps * s);
          ((o.tickT -= s),
            w(i.player, o) < o.r + i.player.radius * 0.5 &&
              o.tickT <= 0 &&
              ((o.tickT = t.tick),
              e.damagePlayer(t.playerDamage, {
                kind: "hazard",
                telegraphed: !1,
                x: o.x,
                y: o.y,
              })));
        }
    },
    onEnd(e) {
      e.arena.dangerZones = [];
    },
  };
}
const Pt = {
  gravity_shift: _t,
  enemy_sync: Mt,
  destructible_stage: Tt,
  chain_reaction: $t,
  moving_danger_zones: Ct,
};
class At {
  constructor({ bus: t, config: e, data: s, flow: i, stats: o = () => 1 }) {
    ((this.bus = t),
      (this.cfg = e.shift),
      (this.defs = s.modifiers),
      (this.order = s.shiftOrder.slice()),
      (this.flow = i),
      (this.stats = o),
      this.reset());
  }
  reset() {
    ((this.active = !1),
      (this.id = null),
      (this.def = null),
      (this.impl = null),
      (this.timeLeft = 0),
      (this.duration = 0),
      (this.cooldownT = 0),
      (this.selected = this.cfg.startModifier),
      (this.activations = 0),
      (this.disabled = !1));
  }
  select(t) {
    return this.defs[t]
      ? ((this.selected = t), this.bus?.emit("shift:selected", { id: t }), !0)
      : !1;
  }
  cycle(t = 1) {
    const e = this.order.indexOf(this.selected);
    return (
      this.select(this.order[(e + t + this.order.length) % this.order.length]),
      this.selected
    );
  }
  cost() {
    return Math.round(this.cfg.cost * this.stats("shiftCost"));
  }
  get fraction() {
    return this.active && this.duration > 0 ? this.timeLeft / this.duration : 0;
  }
  canActivate() {
    return (
      !this.disabled &&
      !this.active &&
      this.cooldownT <= 0 &&
      this.flow.value >=
        Math.max(this.cfg.threshold * this.stats("shiftCost"), this.cost())
    );
  }
  activate(t) {
    if (this.active) return { ok: !1, reason: "already-active" };
    if (this.cooldownT > 0) return { ok: !1, reason: "cooldown" };
    if (!this.canActivate()) return { ok: !1, reason: "not-enough-flow" };
    if (!this.flow.consume(this.cost()))
      return { ok: !1, reason: "not-enough-flow" };
    const e = this.defs[this.selected],
      s = Pt[e.id];
    if (!s) throw new Error(`No implementation for modifier ${e.id}`);
    return (
      (this.def = e),
      (this.id = e.id),
      (this.impl = s(e)),
      (this.active = !0),
      (this.duration = this.timeLeft =
        this.cfg.duration * this.stats("shiftDuration")),
      this.activations++,
      this.impl.onStart?.(t),
      this.bus?.emit("shift:start", {
        id: e.id,
        name: e.name,
        duration: this.duration,
        visual: e.visual,
        music: e.music,
        color: e.color,
      }),
      { ok: !0, id: e.id }
    );
  }
  update(t, e) {
    if (!this.active) {
      this.cooldownT > 0 && (this.cooldownT -= t);
      return;
    }
    (this.impl.onUpdate?.(e, t),
      (this.timeLeft -= t),
      this.timeLeft <= 0 && this.end(e));
  }
  end(t) {
    if (!this.active) return;
    this.impl.onEnd?.(t);
    const e = this.id;
    ((this.active = !1),
      (this.impl = null),
      (this.def = null),
      (this.id = null),
      (this.timeLeft = 0),
      (this.cooldownT = this.cfg.cooldown),
      this.bus?.emit("shift:end", { id: e }));
  }
  hook(t, e, s) {
    return this.active && this.impl?.[t] ? this.impl[t](e, s) : void 0;
  }
  flag(t) {
    return this.active && !!this.def?.flags?.[t];
  }
}
class Et {
  constructor(t, e = () => {}, s = 512) {
    ((this._factory = t),
      (this._reset = e),
      (this._free = []),
      (this.max = s),
      (this.created = 0),
      (this.reused = 0));
  }
  acquire(t) {
    let e = this._free.pop();
    return (
      e ? this.reused++ : ((e = this._factory()), this.created++),
      this._reset(e),
      t && Object.assign(e, t),
      e
    );
  }
  release(t) {
    this._free.length < this.max && this._free.push(t);
  }
  get freeCount() {
    return this._free.length;
  }
}
class Dt {
  constructor(t) {
    this.c = t;
  }
  spawn(t, e, s, { layer: i = this.c.arena.layer } = {}) {
    const o = this.c,
      a = o.gc.enemyDef(t),
      n = o.cfg.combat,
      r = a.tier === "boss",
      l = (r ? 1 : 1 + n.enemyHpPerLayer * i) * (o.difficultyHp ?? 1),
      c = Math.round(a.hp * l),
      d = {
        id: o.nextId++,
        defId: t,
        def: a,
        x: e,
        y: s,
        radius: a.radius,
        hp: c,
        maxHp: c,
        alive: !0,
        state: "spawn",
        stateT: 0,
        kx: 0,
        ky: 0,
        flash: 0,
        vulnerable: !1,
        dirX: 1,
        dirY: 0,
        face: 0,
        attack: null,
        attackSeq: 0,
        cds: {},
        gcd: 0.6,
        blockedT: 0,
        detour: o.rng.chance(0.5) ? 1 : -1,
        strafe: o.rng.chance(0.5) ? 1 : -1,
        strafeT: o.rng.float(1, 3),
        holding: !1,
        tele: null,
        dot: 0,
        invulnT: 0,
        phase: 0,
        dmgMul: (r ? 1 : 1 + n.enemyDmgPerLayer * i) * (o.difficultyDmg ?? 1),
        hitDone: !1,
        spiralT: 0,
        spiralAngle: 0,
        dashesLeft: 0,
        recoverMul: 1,
        windupT: 0,
        recoverT: 0,
        activeInit: !1,
        deathChainDepth: 0,
      };
    return (
      o.arena.enemies.push(d),
      o.bus.emit("enemy:spawned", {
        id: d.id,
        defId: t,
        x: e,
        y: s,
        tier: a.tier,
      }),
      d
    );
  }
  aliveCount() {
    return this.c.arena.enemies.reduce((t, e) => t + (e.alive ? 1 : 0), 0);
  }
  stagger(t) {
    !t.alive ||
      t.state === "spawn" ||
      ((t.state = "stagger"),
      (t.stateT = 0),
      (t.tele = null),
      (t.holding = !1),
      (t.activeInit = !1),
      this.c.bus.emit("enemy:staggered", { id: t.id, x: t.x, y: t.y }));
  }
  update(t) {
    const e = this.c.arena;
    for (const i of e.enemies) i.alive && this._tick(i, t);
    const s = e.enemies.filter((i) => i.alive);
    for (let i = 0; i < s.length; i++)
      for (let o = i + 1; o < s.length; o++) {
        const a = s[i],
          n = s[o],
          r = w(a, n),
          l = a.radius + n.radius;
        if (r > 0.01 && r < l) {
          const c = T(n.x - a.x, n.y - a.y),
            d = (l - r) / 2;
          ((a.x -= c.x * d),
            (a.y -= c.y * d),
            (n.x += c.x * d),
            (n.y += c.y * d));
        }
      }
    e.enemies = e.enemies.filter((i) => i.alive);
  }
  _tick(t, e) {
    const s = this.c,
      i = s.arena,
      o = s.cfg.combat;
    ((t.flash = Math.max(0, t.flash - e)),
      (t.invulnT = Math.max(0, t.invulnT - e)),
      (t.gcd -= e));
    for (const a in t.cds) t.cds[a] > 0 && (t.cds[a] -= e);
    if (Math.abs(t.kx) + Math.abs(t.ky) > 1) {
      ((t.x += t.kx * e), (t.y += t.ky * e));
      const a = Math.exp(-o.knockbackDamping * e);
      ((t.kx *= a), (t.ky *= a));
    }
    switch ((t.def.tier === "boss" && this._bossPhase(t), t.state)) {
      case "spawn":
        ((t.stateT += e),
          t.stateT >= o.spawnTime && ((t.state = "chase"), (t.stateT = 0)));
        break;
      case "chase":
        this._chase(t, e);
        break;
      case "windup":
        this._windup(t, e);
        break;
      case "active":
        this._active(t, e);
        break;
      case "recover":
        ((t.stateT += e),
          t.stateT >= t.recoverT &&
            ((t.state = "chase"), (t.stateT = 0), (t.gcd = 0.25)));
        break;
      case "stagger":
        ((t.stateT += e),
          t.stateT >= o.staggerTime &&
            ((t.state = "chase"), (t.stateT = 0), (t.gcd = 0.4)));
        break;
    }
    ((t.vulnerable = t.state === "recover" || t.state === "stagger"),
      Y(t, i.obstacles) &&
        t.state === "chase" &&
        (t.blockedT <= 0 && (t.detour *= -1), (t.blockedT = 0.6)),
      z(t, i.width, i.height));
  }
  _bossPhase(t) {
    const e = t.def.phases,
      s = t.hp / t.maxHp;
    if (t.phase + 1 < e.length && s <= e[t.phase + 1].at) {
      (t.phase++,
        (t.invulnT = this.c.cfg.combat.bossPhaseInvuln),
        (t.state = "chase"),
        (t.stateT = 0),
        (t.tele = null),
        (t.gcd = 1.2),
        (t.activeInit = !1));
      for (const i of this.c.arena.projectiles)
        i.team === "enemy" && (i.dead = !0);
      this.c.bus.emit("boss:phase", { phase: t.phase + 1, id: t.defId });
    }
  }
  _attacksFor(t) {
    if (t.def.tier !== "boss") return t.def.attacks;
    const e = t.def.phases[t.phase].attacks;
    return t.def.attacks.filter((s) => e.includes(s.id));
  }
  _aimAt(t) {
    const e = this.c.arena.player,
      s = T(e.x - t.x, e.y - t.y);
    (s.x !== 0 || s.y !== 0) &&
      ((t.dirX = s.x), (t.dirY = s.y), (t.face = Math.atan2(s.y, s.x)));
  }
  _chase(t, e) {
    const s = this.c,
      i = s.arena,
      o = i.player;
    this._aimAt(t);
    const a = w(t, o),
      n = { x: t.dirX, y: t.dirY },
      r =
        t.def.speed *
        (t.def.tier === "boss" ? t.def.phases[t.phase].speedMul : 1) *
        (t.holding ? 0.5 : 1);
    ((t.strafeT -= e),
      t.strafeT <= 0 &&
        ((t.strafe *= -1), (t.strafeT = s.rng.float(1.5, 3.5))));
    let l, c;
    const d = t.def.preferred;
    if (
      (d > 0
        ? a < d - 40
          ? ((l = -n.x), (c = -n.y))
          : a > d + 40
            ? ((l = n.x), (c = n.y))
            : ((l = -n.y * t.strafe), (c = n.x * t.strafe))
        : ((l = n.x), (c = n.y)),
      t.blockedT > 0)
    ) {
      t.blockedT -= e;
      const u = Math.cos(1.2 * t.detour),
        m = Math.sin(1.2 * t.detour);
      [l, c] = [l * u - c * m, l * m + c * u];
    }
    if (
      (o.dead || ((t.x += l * r * e), (t.y += c * r * e)), t.gcd > 0 || o.dead)
    )
      return;
    const f = this._attacksFor(t).filter(
      (u) => (t.cds[u.id] ?? 0) <= 0 && a >= u.minRange && a <= u.maxRange,
    );
    if (!f.length) {
      t.holding = !1;
      return;
    }
    const p = s.rng.pick(f);
    if (s.shift.hook("allowAttack", s, t) === !1) {
      t.holding = !0;
      return;
    }
    ((t.holding = !1), this._begin(t, p));
  }
  _begin(t, e) {
    const s = this.c;
    ((t.attack = e),
      t.attackSeq++,
      (t.hitDone = !1),
      (t.state = "windup"),
      (t.stateT = 0),
      (t.activeInit = !1),
      (t.cds[e.id] = e.cooldown),
      (t.dashesLeft = e.repeats ?? 0));
    const i = s.shift.hook("onEnemyAttackStart", s, t);
    ((t.windupT = i?.windup ?? e.windup),
      (t.recoverMul = i?.recoverMul ?? 1),
      this._aimAt(t),
      this._tele(t),
      s.bus.emit("enemy:windup", {
        id: t.id,
        type: e.type,
        windup: t.windupT,
        x: t.x,
        y: t.y,
      }));
  }
  _tele(t) {
    const e = t.attack;
    if (!e) {
      t.tele = null;
      return;
    }
    const s = Math.min(1, t.stateT / Math.max(0.01, t.windupT));
    switch (e.type) {
      case "lunge":
      case "dash":
        t.tele = {
          kind: "line",
          x: t.x,
          y: t.y,
          dx: t.dirX,
          dy: t.dirY,
          len: e.speed * e.active,
          w: t.radius * 2,
          t: s,
        };
        break;
      case "slam":
        t.tele = {
          kind: "circle",
          x: t.x + t.dirX * (e.offset ?? 0),
          y: t.y + t.dirY * (e.offset ?? 0),
          r: e.radius,
          t: s,
        };
        break;
      case "explode":
        t.tele = { kind: "circle", x: t.x, y: t.y, r: e.radius, t: s };
        break;
      case "shoot":
        t.tele = {
          kind: "fan",
          x: t.x,
          y: t.y,
          angle: t.face,
          spread: e.spread ?? 0,
          len: 300,
          t: s,
        };
        break;
      case "ring":
      case "spiral":
        t.tele = { kind: "ring", x: t.x, y: t.y, r: t.radius + 46, t: s };
        break;
      default:
        t.tele = { kind: "ring", x: t.x, y: t.y, r: t.radius + 30, t: s };
    }
  }
  _windup(t, e) {
    ((t.stateT += e),
      t.stateT / t.windupT < 0.6 && this._aimAt(t),
      this._tele(t),
      t.stateT >= t.windupT &&
        ((t.state = "active"), (t.stateT = 0), (t.activeInit = !1)));
  }
  _toRecover(t) {
    ((t.state = "recover"),
      (t.stateT = 0),
      (t.tele = null),
      (t.recoverT = Math.max(0.01, t.attack.recover * t.recoverMul)),
      this.c.bus.emit("enemy:recover", {
        id: t.id,
        x: t.x,
        y: t.y,
        duration: t.recoverT,
      }));
  }
  _fire(t, e, s) {
    this.c.spawnProjectile({
      team: "enemy",
      x: t.x + Math.cos(s) * t.radius,
      y: t.y + Math.sin(s) * t.radius,
      angle: s,
      speed: e.speed,
      damage: e.damage * t.dmgMul,
      radius: e.projRadius,
      life: 4.5,
      color: t.def.color,
    });
  }
  _active(t, e) {
    const s = this.c,
      i = t.attack,
      o = s.arena.player;
    t.stateT += e;
    const a = !t.activeInit;
    t.activeInit = !0;
    const n = `${t.id}:${t.attackSeq}`;
    switch (
      (a &&
        s.bus.emit("enemy:attack", { id: t.id, type: i.type, x: t.x, y: t.y }),
      i.type)
    ) {
      case "lunge":
      case "dash":
        ((t.x += t.dirX * i.speed * e),
          (t.y += t.dirY * i.speed * e),
          !t.hitDone &&
            w(t, o) < t.radius + o.radius &&
            ((t.hitDone = !0),
            s.damagePlayer(i.damage * t.dmgMul, {
              kind: "melee",
              telegraphed: !0,
              key: n,
              x: t.x,
              y: t.y,
            })),
          t.stateT >= i.active &&
            (t.dashesLeft > 0
              ? (t.dashesLeft--,
                (t.state = "windup"),
                (t.stateT = 0),
                (t.windupT = i.repeatWindup ?? 0.3),
                (t.hitDone = !1),
                t.attackSeq++,
                this._aimAt(t),
                this._tele(t))
              : this._toRecover(t)));
        break;
      case "shoot":
        if (a) {
          const r = i.count,
            l = V(i.spread ?? 0);
          for (let c = 0; c < r; c++)
            this._fire(t, i, t.face + (r === 1 ? 0 : (c / (r - 1) - 0.5) * l));
        }
        t.stateT >= i.active && this._toRecover(t);
        break;
      case "ring":
        if (a) {
          const r = s.rng.float(0, Math.PI * 2);
          for (let l = 0; l < i.count; l++)
            this._fire(t, i, r + (l / i.count) * Math.PI * 2);
        }
        t.stateT >= i.active && this._toRecover(t);
        break;
      case "spiral":
        for (
          t.spiralT += e,
            a &&
              ((t.spiralT = i.interval),
              (t.spiralAngle = s.rng.float(0, Math.PI * 2)));
          t.spiralT >= i.interval;
        ) {
          t.spiralT -= i.interval;
          for (let r = 0; r < i.arms; r++)
            this._fire(t, i, t.spiralAngle + (r / i.arms) * Math.PI * 2);
          t.spiralAngle += i.spin * i.interval;
        }
        t.stateT >= i.active && this._toRecover(t);
        break;
      case "slam":
      case "explode": {
        if (a) {
          const r = i.type === "slam" ? t.x + t.dirX * (i.offset ?? 0) : t.x,
            l = i.type === "slam" ? t.y + t.dirY * (i.offset ?? 0) : t.y;
          if (
            (s.bus.emit("fx:explosion", {
              x: r,
              y: l,
              r: i.radius,
              color: t.def.color,
              enemy: !0,
            }),
            w({ x: r, y: l }, o) <= i.radius + o.radius * 0.5 &&
              s.damagePlayer(i.damage * t.dmgMul, {
                kind: i.type,
                telegraphed: !0,
                key: n,
                x: r,
                y: l,
              }),
            i.type === "explode")
          ) {
            for (const c of s.arena.enemies)
              c !== t &&
                c.alive &&
                w(c, { x: r, y: l }) <= i.radius + c.radius &&
                s.applyDamage(c, i.damage, {
                  source: "blast",
                  stagger: 2,
                  knock: 200,
                  fromX: r,
                  fromY: l,
                });
            ((t.alive = !1),
              (t.state = "dead"),
              (t.tele = null),
              s.bus.emit("enemy:exploded", { id: t.id, x: r, y: l }));
            return;
          }
        }
        t.stateT >= i.active && this._toRecover(t);
        break;
      }
      case "summon":
        if (a)
          for (
            let r = 0;
            r < i.count &&
            this.aliveCount() < s.gc.get("dungeon.encounter.maxAlive", 8);
            r++
          ) {
            const l = I(s.rng.float(0, Math.PI * 2), 90);
            this.spawn(
              i.enemyId,
              Math.min(s.arena.width - 20, Math.max(20, t.x + l.x)),
              Math.min(s.arena.height - 20, Math.max(20, t.y + l.y)),
            );
          }
        t.stateT >= i.active && this._toRecover(t);
        break;
      default:
        this._toRecover(t);
    }
  }
}
class Rt {
  constructor({
    bus: t,
    gameConfig: e,
    rng: s,
    stats: i,
    flow: o,
    dodge: a,
    weapons: n,
    shift: r,
    aim: l,
  }) {
    ((this.bus = t),
      (this.gc = e),
      (this.cfg = e.cfg),
      (this.rng = s),
      (this.stats = i),
      (this.flow = o),
      (this.dodge = a),
      (this.weapons = n),
      (this.shift = r),
      (this.aim = l),
      (this.projPool = new Et(
        () => ({ hits: [] }),
        (c) => {
          ((c.hits.length = 0), (c.negated = !1), (c.dead = !1));
        },
        320,
      )),
      (this.runStats = {
        kills: 0,
        elitesKilled: 0,
        perfectDodges: 0,
        maxCombo: 0,
        damageTaken: 0,
        bossKilled: !1,
      }),
      (this.enemySystem = new Dt(this)),
      (this.nextId = 1),
      (this.timeScale = 1),
      (this.slowmoT = 0),
      (this.hitStopT = 0),
      (this.arena = this._blankArena()),
      this.resetPlayer(this.stats("maxHp")));
  }
  _blankArena() {
    const t = this.cfg.world;
    return {
      time: 0,
      width: t.width,
      height: t.height,
      layer: 0,
      obstacles: [],
      enemies: [],
      projectiles: [],
      pickups: [],
      dangerZones: [],
      gravityWell: null,
      sync: null,
      player: this.arena?.player ?? null,
      aimTarget: null,
    };
  }
  resetPlayer(t) {
    const e = this.cfg.player,
      s = this.stats("maxHp");
    return (
      (this.arena.player = {
        x: 0,
        y: 0,
        radius: e.radius,
        vx: 0,
        vy: 0,
        kx: 0,
        ky: 0,
        lungeX: 0,
        lungeY: 0,
        lungeT: 0,
        facing: -Math.PI / 2,
        hp: Math.min(t ?? s, s),
        maxHp: s,
        hurtT: 0,
        abilityCd: 0,
        dead: !1,
        state: "idle",
        stateT: 0,
      }),
      this.arena.player
    );
  }
  get player() {
    return this.arena.player;
  }
  loadRoom(t, { layer: e = 0 } = {}) {
    const s = this.arena;
    ((s.obstacles = t.obstacles.map((o) => ({
      ...o,
      destroyed: !1,
      hp: null,
      fragile: !1,
    }))),
      (s.width = t.width),
      (s.height = t.height),
      (s.layer = e),
      (s.enemies = []),
      (s.pickups = []),
      (s.dangerZones = []),
      (s.gravityWell = null),
      (s.sync = null),
      (s.time = 0));
    for (const o of s.projectiles) this.projPool.release(o);
    s.projectiles = [];
    const i = s.player;
    ((i.x = t.playerStart.x),
      (i.y = t.playerStart.y),
      (i.vx = i.vy = i.kx = i.ky = 0),
      (i.hurtT = 0.5),
      (i.dead = !1),
      (i.state = "idle"),
      (i.maxHp = this.stats("maxHp")),
      (i.hp = Math.min(i.hp, i.maxHp)),
      this.dodge.reset(),
      this.weapons.reset(),
      (this.timeScale = 1),
      (this.slowmoT = 0),
      (this.hitStopT = 0),
      this.shift.end(this),
      this.bus.emit("combat:room-loaded", { roomId: t.id }));
  }
  spawnEnemy(t, e, s, i) {
    return this.enemySystem.spawn(t, e, s, i);
  }
  update(t, e = {}) {
    const s = this.arena,
      i = s.player,
      o = this.cfg.player;
    if (
      (this.slowmoT > 0 &&
        ((this.slowmoT -= t), this.slowmoT <= 0 && (this.timeScale = 1)),
      this.hitStopT > 0)
    ) {
      this.hitStopT -= t;
      return;
    }
    const a = t * this.timeScale;
    if (((s.time += a), i.dead)) {
      this._updateProjectiles(a);
      return;
    }
    (this.flow.update(a),
      this.dodge.update(a),
      i.abilityCd > 0 && (i.abilityCd -= a),
      i.hurtT > 0 && (i.hurtT -= a));
    const n = { x: e.moveX || 0, y: e.moveY || 0 },
      r = Math.min(1, Math.hypot(n.x, n.y)),
      l = T(n.x, n.y),
      c = this.aim.resolve({
        origin: i,
        raw: { x: e.aimX || 0, y: e.aimY || 0 },
        moveDir: l,
        facing: i.facing,
        enemies: s.enemies,
        dt: a,
      });
    if (
      ((s.aimTarget = c.target),
      (!this.weapons.attacking || this.weapons.phase === "windup") &&
        (i.facing = c.angle),
      e.cycle && this.shift.cycle(),
      e.shift)
    ) {
      const b = this.shift.activate(this);
      b.ok
        ? (this.runStats.shiftsUsed = (this.runStats.shiftsUsed ?? 0) + 1)
        : this.bus.emit("shift:denied", b);
    }
    if ((e.ability && this.useAbility(), e.dodge && this.dodge.canDodge())) {
      const b = r > 0.1 ? l : I(i.facing + Math.PI);
      this.dodge.start(b.x, b.y) &&
        ((this.weapons.phase = "idle"), (this.weapons.t = 0));
    }
    (e.attack && !this.dodge.active && this.weapons.tryAttack(i.facing),
      this.shift.update(a, this));
    let d = o.speed * this.stats("moveSpeed");
    if ((this.weapons.attacking && (d *= o.attackMoveMul), this.dodge.moving))
      ((i.vx = this.dodge.dirX * this.cfg.dodge.speed),
        (i.vy = this.dodge.dirY * this.cfg.dodge.speed),
        (i.state = "dodge"));
    else {
      const b = l.x * d * r,
        S = l.y * d * r,
        v = (r > 0 ? o.accel : o.friction) * a;
      ((i.vx += _(b - i.vx, -v, v)),
        (i.vy += _(S - i.vy, -v, v)),
        (i.state = this.weapons.attacking
          ? "attack"
          : r > 0.05
            ? "run"
            : "idle"));
    }
    let f = i.vx + i.kx,
      p = i.vy + i.ky;
    i.lungeT > 0 && ((f += i.lungeX), (p += i.lungeY), (i.lungeT -= a));
    const u = Math.exp(-this.cfg.combat.knockbackDamping * a);
    ((i.kx *= u), (i.ky *= u));
    const m = _(Math.ceil((Math.hypot(f, p) * a) / 10), 1, 5);
    for (let b = 0; b < m; b++)
      ((i.x += (f * a) / m),
        (i.y += (p * a) / m),
        Y(i, s.obstacles),
        z(i, s.width, s.height));
    const y = this.weapons.update(a, i.facing);
    (y && this.resolvePlayerAttack(y),
      this.enemySystem.update(a),
      this._updateProjectiles(a),
      this._updatePickups(a));
  }
  resolvePlayerAttack(t) {
    const e = this.arena,
      s = e.player,
      i = I(t.angle);
    if (
      (this.bus.emit("fx:attack", {
        kind: t.kind,
        x: s.x,
        y: s.y,
        angle: t.angle,
        range: t.range,
        arc: t.arc,
        radius: t.radius,
        offset: t.offset,
        step: t.stepIndex,
        family: t.family,
        finisher: t.finisher,
      }),
      t.kind === "arc")
    ) {
      t.lunge &&
        ((s.lungeX = (i.x * t.lunge) / 0.12),
        (s.lungeY = (i.y * t.lunge) / 0.12),
        (s.lungeT = 0.12));
      const o = (t.arc * Math.PI) / 360;
      let a = !1;
      for (const n of e.enemies.slice())
        !n.alive ||
          !W(s.x, s.y, t.angle, t.range, o, n) ||
          (this.playerHit(n, t.damage, {
            stagger: t.stagger,
            knock: t.knock,
            fromX: s.x,
            fromY: s.y,
            source: "melee",
            heavy: t.finisher,
          }),
          (a = !0));
      for (const n of e.projectiles)
        n.team === "enemy" &&
          W(s.x, s.y, t.angle, t.range, o, { x: n.x, y: n.y, r: n.r }) &&
          (this._killProjectile(n),
          this.bus.emit("fx:deflect", { x: n.x, y: n.y }));
      for (const n of e.obstacles)
        !n.destroyed &&
          W(s.x, s.y, t.angle, t.range, o, {
            x: n.x + n.w / 2,
            y: n.y + n.h / 2,
            r: n.w / 2,
          }) &&
          this.damageObstacle(n, t.damage * this.stats("damage"));
      a && this.bus.emit("combat:player-connect", { kind: "melee" });
    } else if (t.kind === "proj") {
      const o = t.count;
      for (let a = 0; a < o; a++) {
        const n = o === 1 ? 0 : (a / (o - 1) - 0.5) * t.spread * 2;
        this.spawnProjectile({
          team: "player",
          x: s.x + i.x * 18,
          y: s.y + i.y * 18,
          angle: t.angle + (n * Math.PI) / 180,
          speed: t.speed,
          damage: t.damage,
          radius: t.radius,
          life: t.life,
          pierce: t.pierce + this.stats("pierce"),
          stagger: t.stagger,
          knock: t.knock,
          color: "#35D5D0",
        });
      }
      t.recoil && ((s.kx -= i.x * t.recoil), (s.ky -= i.y * t.recoil));
    } else if (t.kind === "slam") {
      const o = s.x + i.x * t.offset,
        a = s.y + i.y * t.offset;
      for (const n of e.enemies.slice())
        !n.alive ||
          w(n, { x: o, y: a }) > t.radius + n.radius ||
          this.playerHit(n, t.damage, {
            stagger: t.stagger,
            knock: t.knock,
            fromX: o,
            fromY: a,
            source: "slam",
            heavy: !0,
          });
      for (const n of e.projectiles)
        n.team === "enemy" &&
          w(n, { x: o, y: a }) < t.radius &&
          this._killProjectile(n);
      for (const n of e.obstacles)
        !n.destroyed &&
          w({ x: n.x + n.w / 2, y: n.y + n.h / 2 }, { x: o, y: a }) <
            t.radius + n.w / 2 &&
          this.damageObstacle(n, t.damage * this.stats("damage") * 1.5);
      this.hitStopT = Math.max(this.hitStopT, this.cfg.combat.hitStop);
    }
  }
  useAbility() {
    const t = this.arena.player,
      e = this.cfg.ability;
    if (t.abilityCd > 0 || t.dead) return !1;
    ((t.abilityCd = e.cooldown * this.stats("abilityCooldown")),
      this.bus.emit("fx:bassdrop", { x: t.x, y: t.y, r: e.radius }));
    for (const s of this.arena.enemies.slice())
      !s.alive ||
        w(s, t) > e.radius + s.radius ||
        this.playerHit(s, e.damage * this.stats("abilityDamage"), {
          stagger: e.stagger,
          knock: e.knockback,
          fromX: t.x,
          fromY: t.y,
          source: "ability",
          canCrit: !1,
          heavy: !0,
        });
    for (const s of this.arena.projectiles)
      s.team === "enemy" && w(s, t) < e.radius && this._killProjectile(s);
    for (const s of this.arena.obstacles)
      !s.destroyed &&
        w({ x: s.x + s.w / 2, y: s.y + s.h / 2 }, t) < e.radius &&
        this.damageObstacle(s, 60);
    return (
      this.flow.onAbility(),
      (this.hitStopT = Math.max(this.hitStopT, this.cfg.combat.hitStopHeavy)),
      this.bus.emit("ability:used", { id: e.id }),
      !0
    );
  }
  playerHit(t, e, s = {}) {
    if (!t.alive || t.state === "spawn" || t.invulnT > 0) return null;
    const i = t.vulnerable;
    let o = e * this.stats("damage") * this.flow.damageMul();
    i && (o *= this.cfg.combat.vulnerableMul + this.stats("vulnerableBonus"));
    let a = !1;
    return (
      s.canCrit !== !1 &&
        this.rng.chance(this.stats("critChance")) &&
        ((a = !0), (o *= this.stats("critDamage"))),
      this.applyDamage(t, o, { ...s, vuln: i, crit: a, player: !0 })
    );
  }
  applyDamage(t, e, s = {}) {
    if (!t.alive || t.state === "spawn" || t.invulnT > 0) return null;
    const i = Math.max(1, Math.round(e));
    if (((t.hp -= i), (t.flash = 0.12), s.knock && s.fromX !== void 0)) {
      const r = T(t.x - s.fromX, t.y - s.fromY),
        l =
          s.knock *
          (s.player ? this.stats("knockback") : 1) *
          (t.def.tier === "boss" ? 0.1 : t.def.poise >= 3 ? 0.6 : 1);
      ((t.kx += r.x * l), (t.ky += r.y * l));
    }
    let o = !1;
    (t.hp > 0 &&
      s.stagger !== void 0 &&
      s.stagger >= t.def.poise &&
      t.def.tier !== "boss" &&
      (this.enemySystem.stagger(t), (o = !0)),
      this.bus.emit("enemy:hit", {
        id: t.id,
        x: t.x,
        y: t.y,
        amount: i,
        crit: !!s.crit,
        vulnerable: !!s.vuln,
        source: s.source ?? "unknown",
        staggered: o,
      }),
      s.player &&
        (this.flow.onHit({
          vulnerable: s.vuln,
          scale:
            this.shift.hook("flowScale", this, { vulnerable: s.vuln }) ?? 1,
        }),
        (this.runStats.maxCombo = Math.max(
          this.runStats.maxCombo,
          this.flow.combo,
        )),
        s.heavy
          ? (this.hitStopT = Math.max(
              this.hitStopT,
              this.cfg.combat.hitStopHeavy,
            ))
          : s.crit &&
            (this.hitStopT = Math.max(
              this.hitStopT,
              this.cfg.combat.hitStop,
            ))));
    let a = !1;
    t.hp > 0 &&
      s.player &&
      s.vuln &&
      t.def.tier !== "boss" &&
      t.hp / t.maxHp <=
        this.cfg.combat.executeThreshold + this.stats("executeThreshold") &&
      ((t.hp = 0), (a = !0));
    const n = t.hp <= 0;
    return (
      n && this.killEnemy(t, { ...s, execution: a }),
      {
        amount: i,
        crit: !!s.crit,
        vulnerable: !!s.vuln,
        killed: n,
        execution: a,
        staggered: o,
      }
    );
  }
  hazardDamage(t, e) {
    if (((t.dot += e), t.dot >= 3)) {
      const s = Math.floor(t.dot);
      ((t.dot -= s), this.applyDamage(t, s, { source: "hazard" }));
    }
  }
  killEnemy(t, e = {}) {
    if (!t.alive) return;
    ((t.alive = !1),
      (t.state = "dead"),
      (t.tele = null),
      e.chainDepth && (t.deathChainDepth = e.chainDepth),
      this.runStats.kills++,
      t.def.tier === "elite" && this.runStats.elitesKilled++,
      this.flow.onKill(),
      e.execution
        ? this.flow.onExecution()
        : e.player || this.flow.onStageInteraction());
    const s = this.stats("healOnKill");
    s > 0 && this.healPlayer(s);
    const [i, o] = t.def.chips ?? [1, 2];
    if (
      (this.spawnPickup(
        "chips",
        t.x,
        t.y,
        Math.max(1, Math.round(this.rng.int(i, o) * this.stats("chipGain"))),
      ),
      t.def.tier !== "boss" &&
        this.rng.chance(this.cfg.combat.healDropChance) &&
        this.spawnPickup("heal", t.x, t.y, this.cfg.combat.healDropAmount),
      this.bus.emit("enemy:killed", {
        id: t.id,
        defId: t.defId,
        x: t.x,
        y: t.y,
        execution: !!e.execution,
        tier: t.def.tier,
        color: t.def.color,
        radius: t.radius,
      }),
      (this.hitStopT = Math.max(this.hitStopT, this.cfg.combat.hitStop)),
      this.shift.hook("onEnemyKilled", this, t),
      t.def.tier === "boss")
    ) {
      this.runStats.bossKilled = !0;
      for (const a of this.arena.enemies)
        a.alive &&
          a !== t &&
          ((a.alive = !1),
          (a.state = "dead"),
          this.bus.emit("enemy:killed", {
            id: a.id,
            defId: a.defId,
            x: a.x,
            y: a.y,
            tier: a.def.tier,
            color: a.def.color,
            radius: a.radius,
            silent: !0,
          }));
      for (const a of this.arena.projectiles)
        a.team === "enemy" && this._killProjectile(a);
      this.bus.emit("boss:defeated", { id: t.defId });
    }
  }
  damagePlayer(t, e = {}) {
    const s = this.arena.player;
    if (s.dead) return { hit: !1 };
    const i = this.dodge.tryNegate(e.telegraphed ? (e.key ?? null) : null);
    if (i.negated)
      return (
        i.perfect && this._perfectDodge(e),
        { hit: !1, negated: !0, perfect: i.perfect }
      );
    if (s.hurtT > 0) return { hit: !1, grace: !0 };
    const o = Math.max(1, Math.round(t * (1 - this.stats("armor"))));
    if (
      ((s.hp -= o),
      (s.hurtT = this.cfg.player.hurtInvuln),
      (this.runStats.damageTaken += o),
      this.flow.onDamaged(),
      e.x !== void 0)
    ) {
      const n = T(s.x - e.x, s.y - e.y);
      ((s.kx += n.x * this.cfg.player.hurtKnock),
        (s.ky += n.y * this.cfg.player.hurtKnock));
    }
    ((this.hitStopT = Math.max(this.hitStopT, this.cfg.combat.hitStop)),
      this.bus.emit("player:hit", {
        amount: o,
        hp: Math.max(0, s.hp),
        x: s.x,
        y: s.y,
        kind: e.kind,
      }));
    const a = this.stats("retaliate");
    if (a > 0)
      for (const n of this.arena.enemies.slice())
        n.alive &&
          w(n, s) < 100 &&
          this.applyDamage(n, a, {
            source: "retaliate",
            knock: 200,
            fromX: s.x,
            fromY: s.y,
          });
    return (s.hp <= 0 && this._die(), { hit: !0, amount: o });
  }
  _perfectDodge(t) {
    (this.runStats.perfectDodges++, this.flow.onPerfectDodge());
    const e = this.cfg.dodge.slowmo;
    ((this.timeScale = e.scale),
      (this.slowmoT = e.duration),
      this.bus.emit("dodge:perfect", {
        x: this.arena.player.x,
        y: this.arena.player.y,
        kind: t.kind,
      }));
  }
  _die() {
    const t = this.arena.player;
    ((t.hp = 0),
      (t.dead = !0),
      (t.state = "dead"),
      this.shift.end(this),
      this.bus.emit("player:died", { x: t.x, y: t.y }));
  }
  healPlayer(t) {
    const e = this.arena.player,
      s = e.hp;
    ((e.hp = Math.min(e.maxHp, e.hp + t)),
      e.hp !== s &&
        this.bus.emit("player:healed", { amount: e.hp - s, hp: e.hp }));
  }
  damageObstacle(t, e) {
    return !this.shift.flag("destructible") || t.destroyed
      ? !1
      : ((t.hp = (t.hp ?? this.shift.def.params.obstacleHp) - e),
        this.bus.emit("stage:hit", { x: t.x + t.w / 2, y: t.y + t.h / 2 }),
        t.hp <= 0 &&
          ((t.destroyed = !0),
          this.bus.emit("stage:destroyed", {
            x: t.x + t.w / 2,
            y: t.y + t.h / 2,
          }),
          this.flow.onStageInteraction(),
          this.shift.hook("onObstacleDestroyed", this, t)),
        !0);
  }
  spawnProjectile(t) {
    const e = this.arena;
    if (e.projectiles.length >= this.cfg.combat.maxProjectiles) return null;
    const s = I(t.angle, t.speed),
      i = this.projPool.acquire();
    return (
      Object.assign(i, {
        id: this.nextId++,
        team: t.team,
        x: t.x,
        y: t.y,
        vx: s.x,
        vy: s.y,
        r: t.radius,
        damage: t.damage,
        life: t.life ?? 4,
        pierce: t.pierce ?? 0,
        stagger: t.stagger ?? 0,
        knock: t.knock ?? 0,
        color: t.color ?? "#fff",
        angle: t.angle,
        kind: t.kind ?? "bolt",
      }),
      e.projectiles.push(i),
      i
    );
  }
  _killProjectile(t) {
    t.dead = !0;
  }
  _updateProjectiles(t) {
    const e = this.arena,
      s = e.player;
    for (const i of e.projectiles) {
      if (i.dead) continue;
      if (
        ((i.x += i.vx * t),
        (i.y += i.vy * t),
        (i.life -= t),
        (i.angle = Math.atan2(i.vy, i.vx)),
        i.life <= 0 ||
          i.x < -20 ||
          i.y < -20 ||
          i.x > e.width + 20 ||
          i.y > e.height + 20)
      ) {
        i.dead = !0;
        continue;
      }
      let o = !1;
      for (const a of e.obstacles)
        if (!(a.destroyed || !kt(i.x, i.y, i.r, a))) {
          (i.team === "player" &&
            this.damageObstacle(a, i.damage * this.stats("damage")),
            (o = !0));
          break;
        }
      if (o) {
        ((i.dead = !0),
          this.bus.emit("fx:spark", { x: i.x, y: i.y, color: i.color }));
        continue;
      }
      if (i.team === "player") {
        for (const a of e.enemies)
          if (
            !(
              !a.alive ||
              a.state === "spawn" ||
              i.hits.includes(a.id) ||
              w(i, a) > i.r + a.radius
            ) &&
            (i.hits.push(a.id),
            this.playerHit(a, i.damage, {
              stagger: i.stagger,
              knock: i.knock,
              fromX: i.x - i.vx * 0.05,
              fromY: i.y - i.vy * 0.05,
              source: "projectile",
            }),
            i.pierce-- <= 0)
          ) {
            i.dead = !0;
            break;
          }
      } else if (!i.negated && w(i, s) < i.r + s.radius) {
        const a = this.damagePlayer(i.damage, {
          kind: "projectile",
          telegraphed: !0,
          key: `p${i.id}`,
          x: i.x,
          y: i.y,
        });
        a.negated ? (i.negated = !0) : a.hit && (i.dead = !0);
      }
    }
    if (e.projectiles.some((i) => i.dead)) {
      const i = [];
      for (const o of e.projectiles)
        o.dead ? this.projPool.release(o) : i.push(o);
      e.projectiles = i;
    }
  }
  spawnPickup(t, e, s, i) {
    const o = this.rng.float(0, Math.PI * 2),
      a = this.rng.float(40, 120);
    this.arena.pickups.push({
      id: this.nextId++,
      kind: t,
      x: e,
      y: s,
      value: i,
      vx: Math.cos(o) * a,
      vy: Math.sin(o) * a,
      age: 0,
    });
  }
  _updatePickups(t) {
    const e = this.arena,
      s = e.player,
      i = this.cfg.combat,
      o = i.pickupMagnet * this.stats("pickupRange");
    e.pickups = e.pickups.filter((a) => {
      a.age += t;
      const n = w(a, s);
      if (a.age > 0.3 && n < o) {
        const r = T(s.x - a.x, s.y - a.y);
        ((a.x += r.x * i.pickupSpeed * t), (a.y += r.y * i.pickupSpeed * t));
      } else
        ((a.x += a.vx * t),
          (a.y += a.vy * t),
          (a.vx *= 0.92),
          (a.vy *= 0.92),
          (a.x = _(a.x, 8, e.width - 8)),
          (a.y = _(a.y, 8, e.height - 8)));
      return n < s.radius + 12 && a.age > 0.15
        ? (a.kind === "heal" && this.healPlayer(a.value),
          this.bus.emit("pickup:collected", {
            kind: a.kind,
            value: a.value,
            x: a.x,
            y: a.y,
          }),
          !1)
        : !0;
    });
  }
}
class It {
  constructor({ config: t }) {
    ((this.cfg = t.aim),
      (this.mode = this.cfg.defaultMode),
      (this.target = null),
      (this.stickyT = 0));
  }
  setMode(t) {
    return ((t === "assist" || t === "manual") && (this.mode = t), this.mode);
  }
  toggleMode() {
    return this.setMode(this.mode === "assist" ? "manual" : "assist");
  }
  resolve({ origin: t, raw: e, moveDir: s, facing: i, enemies: o, dt: a = 0 }) {
    const n = e && (e.x !== 0 || e.y !== 0),
      r = s && (s.x !== 0 || s.y !== 0),
      l = n ? Math.atan2(e.y, e.x) : r ? Math.atan2(s.y, s.x) : i;
    if (this.mode === "manual")
      return (
        (this.target = null),
        { angle: n ? Math.atan2(e.y, e.x) : i, target: null }
      );
    this.stickyT = Math.max(0, this.stickyT - a);
    const c = V(this.cfg.coneDeg),
      d = o.filter((m) => m.alive && m.state !== "spawn"),
      f = (m, y = 1) => {
        const b = m.x - t.x,
          S = m.y - t.y,
          v = Math.hypot(b, S);
        if (v > this.cfg.range) return null;
        const x = Math.abs(U(l, Math.atan2(S, b)));
        return x > c * y ? null : x + v * this.cfg.distanceWeight;
      };
    if (
      this.target &&
      this.target.alive &&
      this.stickyT > 0 &&
      f(this.target, 1.5) !== null
    )
      return {
        angle: Math.atan2(this.target.y - t.y, this.target.x - t.x),
        target: this.target,
      };
    let p = null,
      u = 1 / 0;
    for (const m of d) {
      const y = f(m);
      y !== null && y < u && ((p = m), (u = y));
    }
    if (!p) {
      let m = this.cfg.fallbackRange;
      for (const y of d) {
        const b = Math.hypot(y.x - t.x, y.y - t.y);
        b < m && ((m = b), (p = y));
      }
    }
    return (
      p !== this.target && (this.stickyT = this.cfg.stickiness),
      (this.target = p),
      p
        ? { angle: Math.atan2(p.y - t.y, p.x - t.x), target: p }
        : { angle: l, target: null }
    );
  }
}
function j(h, t, e = "next") {
  const s = new Set([t]),
    i = [t];
  for (; i.length;) {
    const o = i.shift();
    for (const a of h.nodes[o][e]) s.has(a) || (s.add(a), i.push(a));
  }
  return s;
}
function Lt(h, t) {
  const e = [],
    s = Object.values(h.nodes),
    i = t.dungeon.constraints;
  (j(h, h.entry, "next").size !== s.length && e.push("unreachable rooms exist"),
    j(h, h.boss, "prev").size !== s.length &&
      e.push("rooms that cannot reach the boss exist"),
    h.layers.forEach((n, r) => {
      r > 0 &&
        r < h.layers.length - 1 &&
        n.length < 2 &&
        e.push(`layer ${r} has no alternative route`);
      for (const l of n) {
        const c = h.nodes[l];
        (c.layer !== r && e.push(`${l}: wrong layer`),
          r < h.layers.length - 1 &&
            c.next.length < 1 &&
            e.push(`${l}: dead end`),
          r > 0 && c.prev.length < 1 && e.push(`${l}: orphan`));
        for (const d of c.next)
          h.nodes[d].layer !== r + 1 && e.push(`${l}: edge skips layers`);
        if (c.type !== "entrance") {
          const d = t.rooms.find((f) => f.id === c.roomId);
          (!d || d.type !== c.type) &&
            e.push(`${l}: invalid room for type ${c.type}`);
        }
        c.type === "event" &&
          !t.events[c.eventId] &&
          e.push(`${l}: event missing`);
      }
    }));
  const o = (n) => s.filter((r) => r.type === n).length;
  (o("elite") < i.minElites && e.push("not enough elites"),
    o("elite") > i.maxElites && e.push("too many elites"),
    o("shop") < i.minShops && e.push("no shop"),
    o("rest") < i.minRests && e.push("no rest"),
    o("event") < i.minEvents && e.push("not enough events"),
    o("boss") !== 1 && e.push("boss count != 1"));
  const a = {};
  for (const n of h.layers)
    for (const r of n) {
      const l = h.nodes[r],
        c = l.type === "combat" || l.type === "elite" ? 1 : 0;
      a[r] = c + (l.prev.length ? Math.min(...l.prev.map((d) => a[d])) : 0);
    }
  return (
    a[h.boss] < i.minCombatPerPath &&
      e.push(`a path has only ${a[h.boss]} fights`),
    { ok: e.length === 0, errors: e }
  );
}
class Ht {
  constructor(t) {
    this.data = t;
  }
  generate(t) {
    const e = this.data.dungeon,
      s = new A(t);
    let i = [];
    for (let o = 0; o < e.maxAttempts; o++) {
      const a = this._attempt(t, s.fork(`attempt${o}`)),
        n = Lt(a, this.data);
      if (n.ok) return ((a.attempts = o + 1), a);
      i = n.errors;
    }
    throw new Error(
      `DungeonGenerator: no valid dungeon for seed ${t}: ${i.join("; ")}`,
    );
  }
  _attempt(t, e) {
    const s = this.data.dungeon,
      i = s.constraints,
      o = {},
      a = [];
    let n = 0;
    s.layers.forEach((f, p) => {
      let u;
      if (f.fixed) u = e.shuffle(f.fixed);
      else {
        const y = e.int(f.width[0], f.width[1]),
          b = Object.entries(f.pool).map(([x, $]) => ({ type: x, weight: $ }));
        u = [];
        for (let x = 0; x < y; x++) u.push(e.weighted(b).type);
        p > 0 &&
          p < s.layers.length - 1 &&
          !u.includes("combat") &&
          (u[0] = "combat");
        const v = new Set();
        u = u.map((x) =>
          x !== "combat" && v.has(x) ? "combat" : (v.add(x), x),
        );
      }
      u = u.map((y) => {
        if (y === "elite") {
          if (n >= i.maxElites) return "combat";
          n++;
        }
        return y;
      });
      const m = u.map((y, b) => {
        const S = `L${p}N${b}`;
        return (
          (o[S] = {
            id: S,
            layer: p,
            index: b,
            type: y,
            roomId: null,
            eventId: null,
            next: [],
            prev: [],
          }),
          S
        );
      });
      a.push(m);
    });
    const r = (f, p) => {
      o[f].next.includes(p) || (o[f].next.push(p), o[p].prev.push(f));
    };
    for (let f = 0; f < a.length - 1; f++) {
      const p = a[f],
        u = a[f + 1];
      (p.forEach((m, y) => {
        const b =
          p.length === 1
            ? 0
            : Math.round((y * (u.length - 1)) / (p.length - 1));
        (r(m, u[b]),
          u.length > 1 &&
            e.chance(i.extraEdgeChance) &&
            r(
              m,
              u[
                Math.max(
                  0,
                  Math.min(u.length - 1, b + (e.chance(0.5) ? 1 : -1)),
                )
              ],
            ));
      }),
        u.forEach((m, y) => {
          if (o[m].prev.length) return;
          const b =
            u.length === 1
              ? 0
              : Math.round((y * (p.length - 1)) / (u.length - 1));
          r(p[Math.min(p.length - 1, b)], m);
        }),
        o[u[0]].prev.sort());
    }
    const l = {},
      c = Object.keys(this.data.events);
    let d = [];
    for (const f of a)
      for (const p of f) {
        const u = o[p];
        if (u.type === "entrance") continue;
        const m = this.data.rooms.filter(
          (y) =>
            y.type === u.type && y.minLayer <= u.layer && u.layer <= y.maxLayer,
        );
        m.length &&
          ((l[u.type] = (l[u.type] ?? []).filter((y) => m.includes(y))),
          l[u.type].length || (l[u.type] = e.shuffle(m)),
          (u.roomId = l[u.type].shift().id),
          u.type === "event" &&
            (d.length || (d = e.shuffle(c)), (u.eventId = d.shift())));
      }
    return {
      seed: String(t),
      id: this.data.dungeon.id,
      name: this.data.dungeon.name,
      layers: a,
      nodes: o,
      entry: a[0][0],
      boss: a[a.length - 1][0],
    };
  }
}
class Ot {
  constructor({ data: t, bus: e }) {
    ((this.data = t),
      (this.bus = e),
      (this.world = t.config.world),
      (this.room = null),
      (this.cleared = !1));
  }
  buildRoom(t) {
    const e = this.world.tile,
      s = {
        id: t.id,
        name: t.name,
        type: t.type,
        theme: t.theme,
        width: this.world.width,
        height: this.world.height,
        obstacles: [],
        spawns: [],
        bossSpawn: null,
        playerStart: null,
        layout: t.layout,
      };
    return (
      t.layout.forEach((i, o) => {
        for (let a = 0; a < i.length; a++) {
          const n = i[a],
            r = a * e + e / 2,
            l = o * e + e / 2;
          n === "#"
            ? s.obstacles.push({ x: a * e, y: o * e, w: e, h: e })
            : n === "S"
              ? s.spawns.push({ x: r, y: l })
              : n === "B"
                ? (s.bossSpawn = { x: r, y: l })
                : n === "P" && (s.playerStart = { x: r, y: l });
        }
      }),
      s.playerStart || (s.playerStart = { x: s.width / 2, y: s.height - e }),
      s
    );
  }
  static spawnsReachable(t) {
    const e = t.layout,
      s = e.length,
      i = e[0].length;
    let o = null;
    e.forEach((r, l) => {
      const c = r.indexOf("P");
      c >= 0 && (o = [l, c]);
    });
    const a = new Set([o.join(",")]),
      n = [o];
    for (; n.length;) {
      const [r, l] = n.shift();
      for (const [c, d] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const f = r + c,
          p = l + d;
        f < 0 ||
          p < 0 ||
          f >= s ||
          p >= i ||
          e[f][p] === "#" ||
          a.has(`${f},${p}`) ||
          (a.add(`${f},${p}`), n.push([f, p]));
      }
    }
    for (let r = 0; r < s; r++)
      for (let l = 0; l < i; l++)
        if ("SB".includes(e[r][l]) && !a.has(`${r},${l}`)) return !1;
    return !0;
  }
  begin({ room: t, plan: e, ctrl: s, rng: i }) {
    ((this.room = t),
      (this.plan = e),
      (this.ctrl = s),
      (this.rng = i),
      (this.waveIdx = -1),
      (this.pending = []),
      (this.cleared = e.waves.length === 0),
      (this.clearT = 0),
      (this.spawnCursor = 0),
      (this.t = 0),
      e.waves.length && this._startWave());
  }
  get waveInfo() {
    return this.plan
      ? { index: Math.max(0, this.waveIdx) + 1, total: this.plan.waves.length }
      : { index: 0, total: 0 };
  }
  _startWave() {
    this.waveIdx++;
    const t = this.plan.waves[this.waveIdx];
    this.pending = t.map((i) => ({ ...i, t: i.delay }));
    const e = this.ctrl.arena.player,
      s = this.rng
        .shuffle(this.room.spawns)
        .sort((i, o) => (w(o, e) > 140 ? 1 : 0) - (w(i, e) > 140 ? 1 : 0));
    ((this.slots = s.length ? s : [{ x: this.room.width / 2, y: 80 }]),
      (this.spawnCursor = 0),
      this.bus.emit("wave:started", {
        wave: this.waveIdx + 1,
        total: this.plan.waves.length,
      }));
  }
  update(t) {
    if (!this.room || this.cleared) return;
    this.t += t;
    const e = this.ctrl;
    for (const o of this.pending) o.t -= t;
    const s = this.pending.filter((o) => o.t <= 0);
    if (s.length) {
      this.pending = this.pending.filter((o) => o.t > 0);
      for (const o of s) {
        let a;
        if (o.boss && this.room.bossSpawn) a = this.room.bossSpawn;
        else {
          const n = this.slots[this.spawnCursor++ % this.slots.length],
            r = this.spawnCursor > this.slots.length ? 18 : 0;
          a = {
            x: n.x + this.rng.float(-r, r),
            y: n.y + this.rng.float(-r, r),
          };
        }
        e.spawnEnemy(o.enemyId, a.x, a.y, { layer: e.arena.layer });
      }
    }
    const i = e.enemySystem.aliveCount();
    if (this.pending.length === 0) {
      const o = e.cfg.combat.waveClearThreshold;
      this.waveIdx + 1 < this.plan.waves.length && i <= o
        ? this._startWave()
        : i === 0 && this.waveIdx + 1 >= this.plan.waves.length
          ? ((this.clearT += t),
            this.clearT >= e.cfg.combat.clearDelay &&
              ((this.cleared = !0),
              this.bus.emit("room:cleared", { roomId: this.room.id })))
          : (this.clearT = 0);
    }
  }
}
class Wt {
  constructor({ data: t, gameConfig: e }) {
    ((this.data = t), (this.gc = e), (this.enc = t.dungeon.encounter));
  }
  budgetFor(t) {
    return this.enc.baseBudget + this.enc.perLayer * t;
  }
  _fill(t, e, s, { maxCount: i = this.enc.maxAlive, minCount: o = 1 } = {}) {
    const a = Object.values(this.data.enemies).filter((c) => c.minLayer <= s),
      n = [],
      r = {};
    let l = e;
    for (; n.length < i;) {
      const c = a.filter((f) => f.cost <= l && (r[f.id] ?? 0) < 4);
      if (!c.length) break;
      const d = t.weighted(c, (f) => 1 / (1 + (r[f.id] ?? 0)));
      (n.push(d.id), (r[d.id] = (r[d.id] ?? 0) + 1), (l -= d.cost));
    }
    if (n.length < o) {
      const c = a.reduce((d, f) => (d.cost <= f.cost ? d : f));
      for (; n.length < o;) n.push(c.id);
    }
    return n;
  }
  _cost(t) {
    const e = this.gc.enemyDef(t);
    return e.cost ?? this.data.enemies[e.base]?.cost ?? 1;
  }
  plan(t, e) {
    const s = t.layer;
    if (t.type === "boss")
      return {
        waves: [
          [{ enemyId: Object.keys(this.data.bosses)[0], delay: 0.2, boss: !0 }],
        ],
        budget: 0,
        enemyCount: 1,
        totalCost: 0,
      };
    if (t.type !== "combat" && t.type !== "elite")
      return { waves: [], budget: 0, enemyCount: 0, totalCost: 0 };
    const i = this.budgetFor(s),
      o = this.enc.waves,
      a = [];
    let n = 0,
      r = null;
    if (t.type === "elite") {
      const l = Object.values(this.data.elites).filter((c) => c.minLayer <= s);
      r = e.pick(l).id;
    }
    return (
      o.forEach((l, c) => {
        const d = this._fill(e, i * l * (r ? 0.8 : 1), s, {
          minCount: this.enc.minEnemies > 2 && c === 0 ? 2 : 1,
        });
        (c === 0 && r && d.unshift(r),
          a.push(d.map((f, p) => ({ enemyId: f, delay: p * 0.3 }))));
        for (const f of d) n += this._cost(f);
      }),
      {
        waves: a,
        budget: i,
        enemyCount: a.reduce((l, c) => l + c.length, 0),
        totalCost: n,
      }
    );
  }
}
class Ft {
  constructor({ data: t, bus: e }) {
    ((this.data = t),
      (this.bus = e),
      (this.items = new Map()),
      (this.weaponFamily = "blade"),
      (this.baseEffects = []),
      (this._cache = null));
  }
  setWeaponFamily(t) {
    ((this.weaponFamily = t), this._invalidate());
  }
  setBaseEffects(t) {
    ((this.baseEffects = t.slice()), this._invalidate());
  }
  _invalidate() {
    this._cache = null;
  }
  def(t) {
    const e = this.data.upgrades.find((i) => i.id === t);
    if (e) return { def: e, type: "upgrade" };
    const s = this.data.relics.find((i) => i.id === t);
    return s ? { def: s, type: "relic" } : null;
  }
  canAdd(t) {
    const e = this.def(t);
    if (!e) return { ok: !1, reason: "unknown-item" };
    if (e.def.family && e.def.family !== this.weaponFamily)
      return { ok: !1, reason: "wrong-weapon-family" };
    const s = this.stacks(t),
      i = e.type === "relic" ? 1 : (e.def.maxStacks ?? 1);
    return s >= i ? { ok: !1, reason: "max-stacks" } : { ok: !0 };
  }
  add(t) {
    const e = this.canAdd(t);
    if (!e.ok) return e;
    const s = this.def(t),
      i = this.items.get(t) ?? { id: t, type: s.type, stacks: 0 };
    return (
      i.stacks++,
      this.items.set(t, i),
      this._invalidate(),
      this.bus?.emit("inventory:changed", {
        id: t,
        type: s.type,
        stacks: i.stacks,
      }),
      { ok: !0, stacks: i.stacks, type: s.type }
    );
  }
  has(t) {
    return this.items.has(t);
  }
  stacks(t) {
    return this.items.get(t)?.stacks ?? 0;
  }
  list() {
    return [...this.items.values()].map((t) => ({
      ...t,
      def: this.def(t.id).def,
    }));
  }
  tagCount(t) {
    let e = 0;
    for (const s of this.items.values())
      this.def(s.id).def.tags?.includes(t) && (e += s.stacks);
    return e;
  }
  activeSynergies() {
    return this.data.synergies.filter((t) => this.tagCount(t.tag) >= t.count);
  }
  _computeStats() {
    const t = {},
      e = {},
      s = (o) => {
        for (const a of o)
          (a.add !== void 0 && (t[a.stat] = (t[a.stat] ?? 0) + a.add),
            a.mul !== void 0 && (e[a.stat] = (e[a.stat] ?? 1) * a.mul));
      };
    s(this.baseEffects);
    for (const o of this.items.values()) {
      const a = this.def(o.id).def;
      if (!(a.family && a.family !== this.weaponFamily))
        for (let n = 0; n < o.stacks; n++) s(a.effects);
    }
    for (const o of this.activeSynergies()) s(o.effects);
    const i = {};
    for (const [o, a] of Object.entries(this.data.statDefaults)) {
      let n = (a + (t[o] ?? 0)) * (e[o] ?? 1);
      const r = this.data.statCaps[o];
      (r && (n = Math.min(r[1], Math.max(r[0], n))), (i[o] = n));
    }
    return i;
  }
  getStat(t) {
    if (
      (this._cache || (this._cache = this._computeStats()), !(t in this._cache))
    )
      throw new Error(`Unknown stat: ${t}`);
    return this._cache[t];
  }
  getAllStats() {
    return (
      this._cache || (this._cache = this._computeStats()),
      { ...this._cache }
    );
  }
  serialize() {
    return {
      weaponFamily: this.weaponFamily,
      items: [...this.items.values()].map((t) => ({
        id: t.id,
        stacks: t.stacks,
      })),
    };
  }
  restore(t) {
    if ((this.items.clear(), !t || typeof t != "object")) return !1;
    typeof t.weaponFamily == "string" && (this.weaponFamily = t.weaponFamily);
    for (const e of Array.isArray(t.items) ? t.items : [])
      for (let s = 0; s < Math.max(0, Math.min(10, e.stacks | 0)); s++)
        this.add(e.id);
    return (this._invalidate(), !0);
  }
  clear() {
    (this.items.clear(), this._invalidate());
  }
}
class Bt {
  constructor({ data: t, inventory: e, bus: s }) {
    ((this.data = t), (this.inventory = e), (this.bus = s));
  }
  eligible(t) {
    return (t === "relic" ? this.data.relics : this.data.upgrades).filter(
      (s) => this.inventory.canAdd(s.id).ok,
    );
  }
  toChoice(t, e) {
    return {
      kind: t,
      id: e.id,
      name: e.name,
      desc: e.desc,
      tags: e.tags ?? [],
      family: e.family ?? null,
    };
  }
  rollChoices(
    t,
    { count: e = 3, kind: s = "upgrade", relicChance: i = 0 } = {},
  ) {
    const o = [],
      a = new Set();
    for (let n = 0; n < e; n++) {
      let r = s;
      s === "mixed" && (r = t.chance(i) ? "relic" : "upgrade");
      let l = this.eligible(r).filter((d) => !a.has(d.id));
      l.length ||
        ((r = r === "relic" ? "upgrade" : "relic"),
        (l = this.eligible(r).filter((d) => !a.has(d.id))));
      const c = t.weighted(l, (d) => d.weight ?? 5);
      if (!c) break;
      (a.add(c.id), o.push(this.toChoice(r, c)));
    }
    return (
      o.length ||
        o.push({
          kind: "heal",
          id: "heal",
          name: "Second Wind",
          desc: "Nothing left to offer. Restore 30% HP.",
          tags: [],
        }),
      o
    );
  }
  apply(t) {
    if (t.kind === "heal") return { ok: !0, heal: 0.3 };
    const e = this.inventory.add(t.id);
    return (
      e.ok && this.bus?.emit("item:acquired", { id: t.id, kind: t.kind }),
      e
    );
  }
}
class jt {
  constructor({ data: t, bus: e }) {
    ((this.data = t),
      (this.cfg = t.economy),
      (this.bus = e),
      (this.chips = this.cfg.startChips));
  }
  reset(t = 0) {
    ((this.chips = t),
      this.bus?.emit("economy:chips", { chips: this.chips, delta: 0 }));
  }
  add(t) {
    const e = Math.max(0, Math.round(t));
    return (
      (this.chips += e),
      this.bus?.emit("economy:chips", { chips: this.chips, delta: e }),
      e
    );
  }
  canAfford(t) {
    return this.chips >= t;
  }
  spend(t) {
    return this.canAfford(t)
      ? ((this.chips -= t),
        this.bus?.emit("economy:chips", { chips: this.chips, delta: -t }),
        !0)
      : !1;
  }
  chipDrop(t, e, s = 1) {
    const [i, o] = t.chips ?? [1, 2];
    return Math.max(1, Math.round(e.int(i, o) * s));
  }
  roomClearChips(t, e = 1) {
    const s = this.cfg.roomChipBonus;
    let i = s.base + s.perLayer * t.layer;
    return (
      t.type === "elite" && (i += s.elite),
      t.type === "boss" && (i += s.boss),
      Math.round(i * e)
    );
  }
  price(t, e, s) {
    const i = this.cfg.shop,
      o =
        t === "relic"
          ? i.relicPrice
          : t === "heal"
            ? i.healPrice
            : t === "reroll"
              ? i.rerollPrice
              : i.upgradePrice,
      a = 1 + i.priceInflationPerLayer * e,
      n =
        t === "heal" || t === "reroll"
          ? 1
          : 1 + (s.next() * 2 - 1) * i.priceVariance;
    return Math.max(1, Math.round(o * a * n));
  }
  shopStock(t, e, s) {
    const i = this.cfg.shop,
      o = [],
      a = s
        .rollChoices(t, { count: i.upgradeSlots, kind: "upgrade" })
        .filter((r) => r.kind !== "heal");
    for (const r of a)
      o.push({ ...r, price: this.price("upgrade", e.layer, t), sold: !1 });
    const n = s
      .rollChoices(t, { count: i.relicSlots, kind: "relic" })
      .filter((r) => r.kind === "relic");
    for (const r of n)
      o.push({ ...r, price: this.price("relic", e.layer, t), sold: !1 });
    return (
      o.push({
        kind: "heal",
        id: "heal",
        name: "Back-Alley Remedy",
        desc: `Restore ${Math.round(i.healPct * 100)}% HP.`,
        tags: [],
        price: this.price("heal", e.layer, t),
        sold: !1,
      }),
      o
    );
  }
  vinylPayout({
    roomsCleared: t = 0,
    elitesKilled: e = 0,
    kills: s = 0,
    bossKilled: i = !1,
    victory: o = !1,
    perfectDodges: a = 0,
  }) {
    const n = this.cfg.vinyl;
    let r = t * n.perRoomCleared + e * n.perElite + s * n.perKill;
    return (
      (r += Math.min(n.maxPerfectDodgeBonus, a * n.perfectDodge)),
      i && (r += n.bossKill),
      o && (r += n.victoryBonus),
      (r = Math.floor(r)),
      t > 0 || s > 0 ? Math.max(n.minOnDefeat, r) : r
    );
  }
}
class Nt {
  constructor({ data: t }) {
    this.data = t;
  }
  getEvent(t) {
    const e = this.data.events[t];
    if (!e) throw new Error(`Unknown event: ${t}`);
    return e;
  }
  resolve(t, e, s) {
    const o = this.getEvent(t).options[e];
    if (!o) return { ok: !1, reason: "invalid-option" };
    if (o.cost?.chips && !s.economy.canAfford(o.cost.chips))
      return { ok: !1, reason: "cannot-afford" };
    o.cost?.chips && s.economy.spend(o.cost.chips);
    const a = s.rng.weighted(o.outcomes, (r) => r.p),
      n = [];
    for (const r of a.effects)
      switch (r.type) {
        case "healPct": {
          const l = Math.round(s.player.maxHp * r.value);
          (s.setHp(Math.min(s.player.maxHp, s.player.hp + l)),
            n.push(`+${l} HP`));
          break;
        }
        case "hpPct": {
          const l = Math.round(s.player.maxHp * r.value);
          (s.setHp(Math.max(1, s.player.hp + l)), n.push(`${l} HP`));
          break;
        }
        case "chips":
          (s.economy.add(r.value), n.push(`+${r.value} chips`));
          break;
        case "flow":
          (s.flow?.add(r.value, "event"), n.push(`+${r.value} FLOW`));
          break;
        case "upgrade":
        case "relic": {
          const [l] = s.upgradeSystem.rollChoices(s.rng, {
              count: 1,
              kind: r.type,
            }),
            c = s.upgradeSystem.apply(l);
          l.kind === "heal"
            ? (s.setHp(
                Math.min(
                  s.player.maxHp,
                  s.player.hp + Math.round(s.player.maxHp * 0.3),
                ),
              ),
              n.push("+30% HP"))
            : n.push(c.ok ? `Gained ${l.name}` : "Nothing happened");
          break;
        }
        default:
          throw new Error(`Unknown event effect: ${r.type}`);
      }
    return { ok: !0, text: a.text, log: n };
  }
}
class H {
  static defaultState(t) {
    const e = {};
    for (const s of Object.keys(t.meta.shelter)) e[s] = 0;
    return {
      vinyl: 0,
      unlockedWeapons: ["vinyl_cutter"],
      selectedWeapon: "vinyl_cutter",
      shelter: e,
      cosmetics: { owned: ["neon_original"], equipped: "neon_original" },
      lore: [],
      ngPlus: 0,
      challenges: [],
      barTalked: [],
      stats: {
        runs: 0,
        wins: 0,
        deaths: 0,
        kills: 0,
        bossKills: 0,
        shifts: 0,
        bestRooms: 0,
        bestCombo: 0,
        fastestWin: 0,
      },
    };
  }
  constructor({ data: t, bus: e, state: s }) {
    ((this.data = t), (this.bus = e), (this.state = s ?? H.defaultState(t)));
  }
  serialize() {
    return JSON.parse(JSON.stringify(this.state));
  }
  restore(t) {
    ((this.state = t), this.bus?.emit("meta:changed", {}));
  }
  startBonuses() {
    const t = { maxHp: 0, chips: 0, flow: 0 };
    for (const [e, s] of Object.entries(this.data.meta.shelter)) {
      const i = this.state.shelter[e] ?? 0;
      for (const [o, a] of Object.entries(s.effect)) t[o] = (t[o] ?? 0) + a * i;
    }
    return t;
  }
  shelterCost(t) {
    const e = this.data.meta.shelter[t],
      s = this.state.shelter[t] ?? 0;
    return s >= e.max ? null : e.costs[s];
  }
  buyShelter(t) {
    if (!this.data.meta.shelter[t]) return { ok: !1, reason: "unknown" };
    const s = this.shelterCost(t);
    return s === null
      ? { ok: !1, reason: "max-level" }
      : this.state.vinyl < s
        ? { ok: !1, reason: "cannot-afford" }
        : ((this.state.vinyl -= s),
          (this.state.shelter[t] = (this.state.shelter[t] ?? 0) + 1),
          this.bus?.emit("meta:changed", { shelter: t }),
          { ok: !0 });
  }
  unlockWeapon(t) {
    const e = this.data.weapons[t];
    return e
      ? this.state.unlockedWeapons.includes(t)
        ? { ok: !1, reason: "already-unlocked" }
        : this.state.vinyl < e.unlockCost
          ? { ok: !1, reason: "cannot-afford" }
          : ((this.state.vinyl -= e.unlockCost),
            this.state.unlockedWeapons.push(t),
            this.bus?.emit("meta:changed", { weapon: t }),
            { ok: !0 })
      : { ok: !1, reason: "unknown" };
  }
  selectWeapon(t) {
    return this.state.unlockedWeapons.includes(t)
      ? ((this.state.selectedWeapon = t), !0)
      : !1;
  }
  buyCosmetic(t) {
    const e = this.data.meta.cosmetics[t];
    return e
      ? this.state.cosmetics.owned.includes(t)
        ? { ok: !1, reason: "owned" }
        : this.state.vinyl < e.cost
          ? { ok: !1, reason: "cannot-afford" }
          : ((this.state.vinyl -= e.cost),
            this.state.cosmetics.owned.push(t),
            this.bus?.emit("meta:changed", { cosmetic: t }),
            { ok: !0 })
      : { ok: !1, reason: "unknown" };
  }
  equipCosmetic(t) {
    return this.state.cosmetics.owned.includes(t)
      ? ((this.state.cosmetics.equipped = t), !0)
      : !1;
  }
  cosmeticColors() {
    return (
      this.data.meta.cosmetics[this.state.cosmetics.equipped]?.colors ??
      this.data.meta.cosmetics.neon_original.colors
    );
  }
  ngPlusUnlocked() {
    return (this.state.stats.wins ?? 0) >= 1;
  }
  setNgPlus(t) {
    const e = this.data.meta.ngPlus;
    if (!this.ngPlusUnlocked()) return { ok: !1, reason: "locked" };
    const s = Math.max(0, Math.min(e.max, Math.floor(t) || 0));
    return (
      (this.state.ngPlus = s),
      this.bus?.emit("meta:changed", { ngPlus: s }),
      { ok: !0, ngPlus: s }
    );
  }
  toggleChallenge(t) {
    if (!this.data.meta.challenges.some((e) => e.id === t))
      return { ok: !1, reason: "unknown" };
    const e = this.state.challenges ?? [];
    const s = e.includes(t) ? e.filter((i) => i !== t) : [...e, t];
    return (
      (this.state.challenges = s),
      this.bus?.emit("meta:changed", { challenge: t }),
      { ok: !0, challenges: s }
    );
  }
  talkBar(t) {
    const e = this.data.meta.bar.topics.find((s) => s.id === t);
    if (!e) return { ok: !1, reason: "unknown" };
    const s = this.state.barTalked ?? [];
    if (s.includes(t)) return { ok: !1, reason: "already-talked" };
    this.state.barTalked = [...s, t];
    let i = null;
    if (e.grants && !this.state.lore.includes(e.grants)) {
      this.state.lore.push(e.grants);
      i = this.data.meta.lore.find((o) => o.id === e.grants) ?? null;
    }
    return (
      this.bus?.emit("meta:changed", { bar: t }),
      { ok: !0, reply: e.reply, lore: i }
    );
  }
  recordRun({ vinyl: t, victory: e, stats: s }) {
    const i = this.state.stats;
    ((this.state.vinyl += t),
      i.runs++,
      e ? i.wins++ : i.deaths++,
      (i.kills += s.kills),
      (i.shifts += s.shiftsUsed),
      s.bossKilled && i.bossKills++,
      (i.bestRooms = Math.max(i.bestRooms, s.roomsCleared)),
      (i.bestCombo = Math.max(i.bestCombo ?? 0, s.maxCombo ?? 0)),
      e &&
        (i.fastestWin =
          i.fastestWin > 0
            ? Math.min(i.fastestWin, Math.round(s.time))
            : Math.round(s.time)));
    const o = [];
    for (const a of this.data.meta.lore) {
      if (this.state.lore.includes(a.id)) continue;
      const n = a.requires;
      Object.entries(n).every(([l, c]) => (i[l] ?? 0) >= c) &&
        (this.state.lore.push(a.id), o.push(a));
    }
    return (
      this.bus?.emit("meta:changed", { run: !0 }),
      { vinylGained: t, newLore: o }
    );
  }
}
const E = 1;
function R(h, t = Date.now()) {
  return {
    version: E,
    createdAt: t,
    updatedAt: t,
    meta: H.defaultState(h),
    settings: { ...h.config.defaults.settings },
    run: null,
  };
}
const qt = {
  0: (h, t) => {
    const e = R(t);
    return (
      (e.meta.vinyl = Number.isFinite(h.vinyl) ? h.vinyl : 0),
      Array.isArray(h.unlocks) &&
        (e.meta.unlockedWeapons = Array.from(
          new Set(["vinyl_cutter", ...h.unlocks]),
        )),
      e
    );
  },
};
function Gt(h, t) {
  if (!h || typeof h != "object") return { ok: !1, error: "not-an-object" };
  let e = Number.isInteger(h.version) ? h.version : 0;
  if (e > E) return { ok: !1, error: "newer-version" };
  let s = h,
    i = !1;
  for (; e < E;) {
    const o = qt[e];
    if (!o) return { ok: !1, error: `no-migration-from-${e}` };
    ((s = o(s, t)), (e = s.version), (i = !0));
  }
  return { ok: !0, save: s, migrated: i };
}
const P = (h) => h && typeof h == "object" && !Array.isArray(h);
function N(h, t) {
  const e = [];
  if (!P(h)) return { ok: !1, errors: ["save not an object"] };
  h.version !== E && e.push("bad version");
  const s = h.meta;
  if (!P(s)) e.push("meta missing");
  else {
    if (
      ((!Number.isFinite(s.vinyl) || s.vinyl < 0) &&
        e.push("meta.vinyl invalid"),
      (!Array.isArray(s.unlockedWeapons) ||
        !s.unlockedWeapons.includes("vinyl_cutter")) &&
        e.push("meta.unlockedWeapons invalid"),
      !P(s.shelter))
    )
      e.push("meta.shelter invalid");
    else
      for (const [i, o] of Object.entries(t.meta.shelter)) {
        const a = s.shelter[i];
        (!Number.isInteger(a) || a < 0 || a > o.max) &&
          e.push(`meta.shelter.${i} invalid`);
      }
    ((!P(s.cosmetics) || !Array.isArray(s.cosmetics.owned)) &&
      e.push("meta.cosmetics invalid"),
      P(s.stats) || e.push("meta.stats invalid"));
  }
  if (
    (P(h.settings) || e.push("settings missing"),
    h.run !== null && h.run !== void 0)
  ) {
    const i = h.run;
    P(i)
      ? (typeof i.seed != "string" &&
          !Number.isFinite(i.seed) &&
          e.push("run.seed invalid"),
        typeof i.nodeId != "string" && e.push("run.nodeId invalid"),
        (!Number.isFinite(i.hp) || i.hp <= 0) && e.push("run.hp invalid"),
        Array.isArray(i.visited) || e.push("run.visited invalid"),
        (typeof i.weaponId != "string" || !t.weapons[i.weaponId]) &&
          e.push("run.weaponId invalid"))
      : e.push("run invalid");
  }
  return { ok: e.length === 0, errors: e };
}
function Kt(h, t) {
  const e = R(t, h.createdAt ?? Date.now()),
    s = { ...e, ...h, version: E };
  ((s.meta = { ...e.meta, ...h.meta }),
    (s.meta.stats = { ...e.meta.stats, ...(h.meta?.stats ?? {}) }),
    (s.meta.shelter = { ...e.meta.shelter, ...(h.meta?.shelter ?? {}) }),
    (s.meta.cosmetics = { ...e.meta.cosmetics, ...(h.meta?.cosmetics ?? {}) }),
    (s.meta.vinyl = Math.max(0, Math.floor(s.meta.vinyl || 0))),
    (s.meta.unlockedWeapons = Array.from(
      new Set([
        "vinyl_cutter",
        ...s.meta.unlockedWeapons.filter((i) => t.weapons[i]),
      ]),
    )),
    s.meta.unlockedWeapons.includes(s.meta.selectedWeapon) ||
      (s.meta.selectedWeapon = "vinyl_cutter"));
  for (const [i, o] of Object.entries(t.meta.shelter))
    s.meta.shelter[i] = Math.min(
      o.max,
      Math.max(0, Math.floor(s.meta.shelter[i] || 0)),
    );
  return (
    (s.meta.cosmetics.owned = Array.from(
      new Set([
        "neon_original",
        ...s.meta.cosmetics.owned.filter((i) => t.meta.cosmetics[i]),
      ]),
    )),
    s.meta.cosmetics.owned.includes(s.meta.cosmetics.equipped) ||
      (s.meta.cosmetics.equipped = "neon_original"),
    (s.meta.lore = (s.meta.lore ?? []).filter((i) =>
      t.meta.lore.some((o) => o.id === i),
    )),
    (s.meta.ngPlus = Math.max(
      0,
      Math.min(t.meta.ngPlus?.max ?? 5, Math.floor(s.meta.ngPlus) || 0),
    )),
    (s.meta.challenges = (s.meta.challenges ?? []).filter((i) =>
      t.meta.challenges?.some((o) => o.id === i),
    )),
    (s.meta.barTalked = (s.meta.barTalked ?? []).filter((i) =>
      t.meta.bar?.topics?.some((o) => o.id === i),
    )),
    (s.meta.stats.bestCombo = Math.max(
      0,
      Math.floor(s.meta.stats.bestCombo) || 0,
    )),
    (s.meta.stats.fastestWin = Math.max(
      0,
      Math.floor(s.meta.stats.fastestWin) || 0,
    )),
    (s.settings = { ...e.settings, ...(h.settings ?? {}) }),
    (s.settings.controlScale = Math.min(
      1.6,
      Math.max(0.6, Number(s.settings.controlScale) || 1),
    )),
    (s.settings.controlOpacity = Math.min(
      1,
      Math.max(0.3, Number(s.settings.controlOpacity) || 0.8),
    )),
    ["assist", "manual"].includes(s.settings.aimMode) ||
      (s.settings.aimMode = "assist"),
    s
  );
}
class X {
  constructor() {
    this.map = new Map();
  }
  getItem(t) {
    return this.map.has(t) ? this.map.get(t) : null;
  }
  setItem(t, e) {
    this.map.set(t, String(e));
  }
  removeItem(t) {
    this.map.delete(t);
  }
}
function q(h) {
  let t = 2166136261;
  for (let e = 0; e < h.length; e++)
    ((t ^= h.charCodeAt(e)), (t = Math.imul(t, 16777619) >>> 0));
  return t.toString(16);
}
const Vt = [
  "menu",
  "slots",
  "safehouse",
  "map",
  "reward",
  "shop",
  "rest",
  "event",
  "results",
];
class Ut {
  constructor({
    storage: t,
    data: e,
    bus: s = null,
    now: i = () => Date.now(),
  }) {
    if (!t || typeof t.getItem != "function")
      throw new Error(
        "SaveManager needs a storage with getItem/setItem/removeItem",
      );
    ((this.storage = t),
      (this.data = e),
      (this.bus = s),
      (this.now = i),
      (this.prefix = e.config.save.prefix),
      (this.slots = e.config.save.slots));
  }
  key(t) {
    return `${this.prefix}.slot${t}`;
  }
  _checkSlot(t) {
    if (!Number.isInteger(t) || t < 0 || t >= this.slots)
      throw new RangeError(`Invalid slot ${t}`);
  }
  isSafeMoment(t) {
    return Vt.includes(t);
  }
  _decode(t) {
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      return { ok: !1, error: "envelope-parse" };
    }
    if (!e || typeof e.payload != "string" || typeof e.sum != "string")
      return { ok: !1, error: "envelope-shape" };
    if (q(e.payload) !== e.sum) return { ok: !1, error: "checksum-mismatch" };
    let s;
    try {
      s = JSON.parse(e.payload);
    } catch {
      return { ok: !1, error: "payload-parse" };
    }
    const i = Gt(s, this.data);
    if (!i.ok) return { ok: !1, error: i.error };
    const o = Kt(i.save, this.data),
      a = N(o, this.data);
    return a.ok
      ? { ok: !0, save: o, migrated: i.migrated }
      : { ok: !1, error: `validation: ${a.errors.join(", ")}` };
  }
  load(t) {
    this._checkSlot(t);
    const e = this.key(t),
      s = this.storage.getItem(e);
    if (s === null)
      return {
        ok: !0,
        status: "new",
        save: R(this.data, this.now()),
        errors: [],
      };
    const i = this._decode(s);
    if (i.ok)
      return {
        ok: !0,
        status: i.migrated ? "migrated" : "loaded",
        save: i.save,
        errors: [],
      };
    const o = [`main: ${i.error}`];
    try {
      this.storage.setItem(`${e}.corrupt`, s);
    } catch {}
    const a = this.storage.getItem(`${e}.bak`);
    if (a !== null) {
      const n = this._decode(a);
      if (n.ok)
        return (
          this.bus?.emit("save:recovered", { slot: t, from: "backup" }),
          { ok: !0, status: "recovered_backup", save: n.save, errors: o }
        );
      o.push(`backup: ${n.error}`);
    }
    return (
      this.bus?.emit("save:recovered", { slot: t, from: "default" }),
      {
        ok: !0,
        status: "recovered_default",
        save: R(this.data, this.now()),
        errors: o,
      }
    );
  }
  save(t, e) {
    this._checkSlot(t);
    const s = { ...e, version: E, updatedAt: this.now() },
      i = N(s, this.data);
    if (!i.ok) return { ok: !1, error: i.errors.join(", ") };
    const o = JSON.stringify(s),
      a = JSON.stringify({ v: E, sum: q(o), payload: o }),
      n = this.key(t);
    try {
      const r = this.storage.getItem(n);
      (r !== null && this._decode(r).ok && this.storage.setItem(`${n}.bak`, r),
        this.storage.setItem(n, a));
    } catch (r) {
      return (
        this.bus?.emit("save:error", { slot: t, error: String(r) }),
        { ok: !1, error: String(r) }
      );
    }
    return (this.bus?.emit("save:written", { slot: t }), { ok: !0 });
  }
  delete(t) {
    this._checkSlot(t);
    const e = this.key(t);
    (this.storage.removeItem(e),
      this.storage.removeItem(`${e}.bak`),
      this.storage.removeItem(`${e}.corrupt`));
  }
  listSlots() {
    const t = [];
    for (let e = 0; e < this.slots; e++) {
      if (this.storage.getItem(this.key(e)) === null) {
        t.push({ slot: e, exists: !1 });
        continue;
      }
      const i = this.load(e);
      t.push({
        slot: e,
        exists: !0,
        status: i.status,
        vinyl: i.save.meta.vinyl,
        runs: i.save.meta.stats.runs,
        hasRun: !!i.save.run,
        updatedAt: i.save.updatedAt,
      });
    }
    return t;
  }
}
class Yt {
  constructor({
    storage: t = new X(),
    data: e = K,
    seed: s = null,
    recordHistory: i = 0,
  } = {}) {
    ((this.data = e),
      (this.gc = new gt(e)),
      (this.bus = new pt({ recordHistory: i })),
      (this.state = new vt(this.bus)),
      (this.saves = new Ut({ storage: t, data: e, bus: this.bus })),
      (this.meta = new H({ data: e, bus: this.bus })),
      (this.settings = { ...e.config.defaults.settings }),
      (this.masterRng = new A(s ?? Date.now())),
      (this.saveData = R(e)),
      (this.inventory = new Ft({ data: e, bus: this.bus })));
    const o = (a) => this.inventory.getStat(a);
    ((this.stats = o),
      (this.flow = new wt({ bus: this.bus, config: e.config, stats: o })),
      (this.dodge = new xt({ bus: this.bus, config: e.config, stats: o })),
      (this.weapons = new St({ bus: this.bus, data: e, stats: o })),
      (this.shift = new At({
        bus: this.bus,
        config: e.config,
        data: e,
        flow: this.flow,
        stats: o,
      })),
      (this.aim = new It({ config: e.config })),
      (this.combat = new Rt({
        bus: this.bus,
        gameConfig: this.gc,
        rng: new A(1),
        stats: o,
        flow: this.flow,
        dodge: this.dodge,
        weapons: this.weapons,
        shift: this.shift,
        aim: this.aim,
      })),
      (this.economy = new jt({ data: e, bus: this.bus })),
      (this.upgrades = new Bt({
        data: e,
        inventory: this.inventory,
        bus: this.bus,
      })),
      (this.events = new Nt({ data: e })),
      (this.generator = new Ht(e)),
      (this.rooms = new Ot({ data: e, bus: this.bus })),
      (this.encounters = new Wt({ data: e, gameConfig: this.gc })),
      (this.currentRoom = null),
      (this.shopStock = []),
      (this.eventState = null),
      (this.deathT = 0),
      (this.endHandled = !1),
      this.bus.on("inventory:changed", () => this._syncMaxHp()),
      this.bus.on("pickup:collected", (a) => {
        a.kind === "chips" && this.economy.add(a.value);
      }),
      this.bus.on("shift:start", () => {
        this.state.run &&
          (this.state.run.stats.shiftsUsed = this.shift.activations);
      }),
      this.bus.on("room:cleared", () => {
        this.roomClearedFlag = !0;
      }));
  }
  boot() {
    return (this.state.setPhase("menu"), this);
  }
  listSlots() {
    return this.saves.listSlots();
  }
  selectSlot(t) {
    const e = this.saves.load(t);
    return (
      (this.state.slot = t),
      (this.saveData = e.save),
      this.meta.restore(e.save.meta),
      (this.settings = { ...e.save.settings }),
      this.applySettings(),
      this.state.phase === "menu" && this.state.setPhase("slots"),
      this.state.setPhase("safehouse", { loadStatus: e.status }),
      e
    );
  }
  hasSavedRun() {
    return !!this.saveData.run;
  }
  applySettings() {
    this.aim.setMode(this.settings.aimMode);
  }
  setSettings(t) {
    (Object.assign(this.settings, t),
      this.applySettings(),
      this.bus.emit("settings:changed", this.settings));
  }
  saveNow() {
    if (this.state.slot === null) return { ok: !1, error: "no-slot" };
    if (!this.saves.isSafeMoment(this.state.phase))
      return { ok: !1, error: "unsafe-moment" };
    const t =
      this.state.run &&
      !this.state.run.outcome &&
      this.state.phase !== "results"
        ? this.runSnapshot()
        : null;
    return (
      (this.saveData = {
        ...this.saveData,
        meta: this.meta.serialize(),
        settings: { ...this.settings },
        run: t,
      }),
      this.saves.save(this.state.slot, this.saveData)
    );
  }
  onSuspend() {
    return (this.state.setPaused(!0), this.saveNow());
  }
  difficultyFor(t = {}) {
    const e = this.data.meta.ngPlus,
      s = t.ngPlus ?? this.meta.state.ngPlus ?? 0,
      i = t.challenges ?? this.meta.state.challenges ?? [];
    let o = 1,
      a = 1,
      n = 1;
    ((o *= 1 + (e?.hpPerLevel ?? 0) * s),
      (a *= 1 + (e?.dmgPerLevel ?? 0) * s),
      (n *= 1 + (e?.vinylPerLevel ?? 0) * s),
      i.includes("deadbeat") && ((o *= 1.3), (a *= 1.2), (n *= 1.25)),
      i.includes("glass_groove") && (n *= 1.25),
      i.includes("silence") && (n *= 1.5));
    return { hp: o, dmg: a, vinyl: n };
  }
  _resetSystemsForRun(t) {
    const e = this.data.weapons[t],
      s = this.meta.startBonuses(),
      i = this.meta.state.challenges ?? [],
      o = [];
    (s.maxHp && o.push({ stat: "maxHp", add: s.maxHp }),
      i.includes("glass_groove") &&
        (o.push({ stat: "maxHp", add: -40 }),
        o.push({ stat: "damage", mul: 1.4 })),
      this.inventory.clear(),
      this.inventory.setWeaponFamily(e.family),
      this.inventory.setBaseEffects(o),
      this.weapons.equip(t),
      this.economy.reset(s.chips),
      this.flow.reset(s.flow),
      this.dodge.reset(),
      this.shift.reset(),
      (this.shift.disabled = i.includes("silence")),
      this.combat.resetPlayer(this.stats("maxHp")),
      (this.deathT = 0),
      (this.endHandled = !1),
      (this.roomClearedFlag = !1));
  }
  startRun({ seed: t = null, weaponId: e = null } = {}) {
    if (this.state.phase !== "safehouse")
      throw new Error(
        `startRun requires phase safehouse (is ${this.state.phase})`,
      );
    const s = e ?? this.meta.state.selectedWeapon;
    if (!this.meta.state.unlockedWeapons.includes(s))
      throw new Error(`Weapon not unlocked: ${s}`);
    const i = String(t ?? this.masterRng.int(1e5, 999999)),
      o = this.generator.generate(i);
    this._resetSystemsForRun(s);
    const n = this.meta.state.ngPlus ?? 0,
      r = (this.meta.state.challenges ?? []).slice(),
      l = this.difficultyFor({ ngPlus: n, challenges: r });
    ((this.combat.difficultyHp = l.hp),
      (this.combat.difficultyDmg = l.dmg),
      (this.combat.difficultyVinyl = l.vinyl));
    const a = {
      seed: i,
      dungeon: o,
      nodeId: o.entry,
      visited: [o.entry],
      weaponId: s,
      ngPlus: n,
      challenges: r,
      stats: this.state.newRunStats(),
      reward: null,
      outcome: null,
    };
    return (
      this._bindRun(a),
      (this.state.run = a),
      this.state.setPhase("map"),
      this.bus.emit("run:started", { seed: i, weaponId: s }),
      a
    );
  }
  _bindRun(t) {
    ((this.combat.runStats = t.stats),
      (this.combat.rng = new A(L(`${t.seed}:combat`))));
  }
  runSnapshot() {
    const t = this.state.run;
    return {
      seed: t.seed,
      nodeId: t.nodeId,
      visited: t.visited.slice(),
      weaponId: t.weaponId,
      ngPlus: t.ngPlus ?? 0,
      challenges: (t.challenges ?? []).slice(),
      hp: Math.max(1, Math.round(this.combat.player.hp)),
      flow: Math.round(this.flow.value),
      chips: this.economy.chips,
      inventory: this.inventory.serialize(),
      stats: { ...t.stats },
      shiftSelected: this.shift.selected,
    };
  }
  resumeRun() {
    const t = this.saveData.run;
    if (!t) return { ok: !1, reason: "no-saved-run" };
    if (this.state.phase !== "safehouse")
      return { ok: !1, reason: "wrong-phase" };
    let e;
    try {
      e = this.generator.generate(t.seed);
    } catch (o) {
      return { ok: !1, reason: String(o) };
    }
    if (!e.nodes[t.nodeId]) return { ok: !1, reason: "node-missing" };
    (this._resetSystemsForRun(t.weaponId),
      this.inventory.restore(t.inventory),
      this.inventory.setWeaponFamily(this.data.weapons[t.weaponId].family));
    const s = this.combat.resetPlayer(t.hp);
    ((s.maxHp = this.stats("maxHp")),
      (s.hp = Math.min(t.hp, s.maxHp)),
      this.flow.reset(t.flow),
      this.economy.reset(t.chips),
      t.shiftSelected && this.shift.select(t.shiftSelected));
    const n = t.ngPlus ?? this.meta.state.ngPlus ?? 0,
      r = t.challenges ?? this.meta.state.challenges ?? [],
      l = this.difficultyFor({ ngPlus: n, challenges: r });
    ((this.combat.difficultyHp = l.hp),
      (this.combat.difficultyDmg = l.dmg),
      (this.combat.difficultyVinyl = l.vinyl),
      (this.shift.disabled = r.includes("silence")));
    const i = {
      seed: String(t.seed),
      dungeon: e,
      nodeId: t.nodeId,
      visited: t.visited.slice(),
      weaponId: t.weaponId,
      ngPlus: n,
      challenges: r.slice(),
      stats: { ...this.state.newRunStats(), ...t.stats },
      reward: null,
      outcome: null,
    };
    return (
      this._bindRun(i),
      (this.state.run = i),
      this.state.setPhase("map", { resumed: !0 }),
      { ok: !0 }
    );
  }
  _syncMaxHp() {
    const t = this.combat.player,
      e = this.stats("maxHp");
    if (e === t.maxHp) return;
    const s = e - t.maxHp;
    ((t.maxHp = e), s > 0 && (t.hp += s), (t.hp = Math.min(t.hp, e)));
  }
  nodeRng(t) {
    return new A(L(`${this.state.run.seed}:${t.id}`));
  }
  currentNode() {
    const t = this.state.run;
    return t ? t.dungeon.nodes[t.nodeId] : null;
  }
  routeChoices() {
    const t = this.state.run;
    return !t || this.state.phase !== "map"
      ? []
      : this.currentNode().next.map((e) => {
          const s = t.dungeon.nodes[e],
            i = s.roomId ? this.gc.room(s.roomId) : null;
          return {
            id: e,
            type: s.type,
            layer: s.layer,
            roomName: i?.name ?? "Entrance",
          };
        });
  }
  selectNode(t) {
    const e = this.state.run;
    if (!e || this.state.phase !== "map")
      return { ok: !1, reason: "wrong-phase" };
    if (!this.currentNode().next.includes(t))
      return { ok: !1, reason: "not-adjacent" };
    const s = e.dungeon.nodes[t];
    switch (((e.nodeId = t), e.visited.push(t), s.type)) {
      case "combat":
      case "elite":
      case "boss":
        this._enterCombatRoom(s);
        break;
      case "shop":
        ((this.shopStock = this.economy.shopStock(
          this.nodeRng(s),
          s,
          this.upgrades,
        )),
          this.state.setPhase("shop", { node: s }));
        break;
      case "rest":
        this.state.setPhase("rest", { node: s });
        break;
      case "event":
        ((this.eventState = { id: s.eventId, result: null }),
          this.state.setPhase("event", { node: s }));
        break;
      default:
        return { ok: !1, reason: "bad-node" };
    }
    return (
      this.bus.emit("node:entered", { id: t, type: s.type }),
      { ok: !0, type: s.type }
    );
  }
  _enterCombatRoom(t) {
    const e = this.gc.room(t.roomId),
      s = this.rooms.buildRoom(e);
    ((this.currentRoom = s), this.combat.loadRoom(s, { layer: t.layer }));
    const i = this.nodeRng(t);
    (this.rooms.begin({
      room: s,
      plan: this.encounters.plan(t, i),
      ctrl: this.combat,
      rng: i.fork("spawns"),
    }),
      (this.roomClearedFlag = !1),
      (this.deathT = 0),
      (this.endHandled = !1),
      this.state.setPhase("room", { node: t, room: s }));
  }
  update(t, e = {}) {
    if (this.state.phase !== "room" || this.state.paused || this.endHandled)
      return;
    const s = Math.min(t, this.data.config.loop.maxFrameDelta);
    if (
      (this.combat.update(s, e),
      this.rooms.update(s * this.combat.timeScale),
      (this.state.run.stats.time += s),
      this.combat.player.dead)
    ) {
      ((this.deathT += s),
        this.deathT >= this.data.config.player.deathDelay &&
          ((this.endHandled = !0), this._endRun(!1)));
      return;
    }
    this.roomClearedFlag &&
      !this.endHandled &&
      ((this.roomClearedFlag = !1), this._onRoomCleared());
  }
  _onRoomCleared() {
    const t = this.state.run,
      e = this.currentNode();
    (this.shift.end(this.combat), t.stats.roomsCleared++);
    const s = this.economy.roomClearChips(e, this.stats("chipGain"));
    if ((this.economy.add(s), e.type === "boss")) {
      ((this.endHandled = !0), this._endRun(!0));
      return;
    }
    const i = this.nodeRng(e).fork("reward"),
      o =
        e.type === "elite"
          ? this.upgrades.rollChoices(i, {
              count: this.data.economy.rewardChoices,
              kind: "relic",
            })
          : this.upgrades.rollChoices(i, {
              count: this.data.economy.rewardChoices,
              kind: "mixed",
              relicChance: this.data.economy.rarity.relicChanceOnCombat,
            });
    ((t.reward = { choices: o, chips: s, nodeType: e.type }),
      this.state.setPhase("reward", { choices: o, chips: s }));
  }
  chooseReward(t) {
    const e = this.state.run;
    if (this.state.phase !== "reward" || !e.reward)
      return { ok: !1, reason: "wrong-phase" };
    const s = e.reward.choices[t];
    if (!s) return { ok: !1, reason: "invalid-choice" };
    const i = this.upgrades.apply(s);
    return (
      s.kind === "heal" &&
        this.combat.healPlayer(
          Math.round(this.combat.player.maxHp * (i.heal ?? 0.3)),
        ),
      (e.reward = null),
      this.state.setPhase("map"),
      this.saveNow(),
      { ok: !0, choice: s }
    );
  }
  shopBuy(t) {
    if (this.state.phase !== "shop") return { ok: !1, reason: "wrong-phase" };
    const e = this.shopStock[t];
    if (!e || e.sold) return { ok: !1, reason: "unavailable" };
    if (!this.economy.canAfford(e.price))
      return { ok: !1, reason: "cannot-afford" };
    if (e.kind !== "heal") {
      const s = this.inventory.canAdd(e.id);
      if (!s.ok) return { ok: !1, reason: s.reason };
    }
    return (
      this.economy.spend(e.price),
      e.kind === "heal"
        ? this.combat.healPlayer(
            Math.round(
              this.combat.player.maxHp * this.data.economy.shop.healPct,
            ),
          )
        : this.upgrades.apply(e),
      (e.sold = !0),
      { ok: !0 }
    );
  }
  shopReroll() {
    if (this.state.phase !== "shop") return { ok: !1, reason: "wrong-phase" };
    const t = this.currentNode();
    this.rerolls = (this.rerolls ?? 0) + 1;
    const e = this.economy.price("reroll", t.layer, this.masterRng);
    return this.economy.spend(e)
      ? ((this.shopStock = this.economy.shopStock(
          this.nodeRng(t).fork(`reroll${this.rerolls}`),
          t,
          this.upgrades,
        )),
        { ok: !0, price: e })
      : { ok: !1, reason: "cannot-afford" };
  }
  shopLeave() {
    this.state.phase === "shop" && (this.state.setPhase("map"), this.saveNow());
  }
  rest(t) {
    if (this.state.phase !== "rest") return { ok: !1, reason: "wrong-phase" };
    if (t === "heal")
      this.combat.healPlayer(
        Math.round(this.combat.player.maxHp * this.data.economy.rest.healPct),
      );
    else if (t === "focus")
      this.flow.add(this.data.economy.rest.focusFlow, "rest");
    else return { ok: !1, reason: "invalid-option" };
    return (this.state.setPhase("map"), this.saveNow(), { ok: !0 });
  }
  eventInfo() {
    return this.eventState
      ? {
          ...this.events.getEvent(this.eventState.id),
          result: this.eventState.result,
        }
      : null;
  }
  eventChoose(t) {
    if (
      this.state.phase !== "event" ||
      !this.eventState ||
      this.eventState.result
    )
      return { ok: !1, reason: "wrong-state" };
    const e = this.currentNode(),
      s = this.combat.player,
      i = this.events.resolve(this.eventState.id, t, {
        rng: this.nodeRng(e).fork("event"),
        economy: this.economy,
        upgradeSystem: this.upgrades,
        inventory: this.inventory,
        flow: this.flow,
        player: s,
        setHp: (o) => {
          s.hp = o;
        },
      });
    return (i.ok && (this.eventState.result = i), i);
  }
  eventLeave() {
    return this.state.phase !== "event" || !this.eventState?.result
      ? { ok: !1, reason: "not-resolved" }
      : ((this.eventState = null),
        this.state.setPhase("map"),
        this.saveNow(),
        { ok: !0 });
  }
  abandonRun() {
    ["map", "room"].includes(this.state.phase) &&
      !this.endHandled &&
      ((this.endHandled = !0), this._endRun(!1));
  }
  _endRun(t) {
    const e = this.state.run,
      s = e.stats;
    this.shift.end(this.combat);
    const i = Math.round(
        this.economy.vinylPayout({
          roomsCleared: s.roomsCleared,
          elitesKilled: s.elitesKilled,
          kills: s.kills,
          bossKilled: s.bossKilled,
          victory: t,
          perfectDodges: s.perfectDodges,
        }) * (this.combat.difficultyVinyl ?? 1),
      ),
      o = this.meta.recordRun({ vinyl: i, victory: t, stats: s });
    return (
      (e.outcome = {
        victory: t,
        vinyl: i,
        newLore: o.newLore,
        stats: { ...s },
      }),
      this.state.setPhase("results", { victory: t, vinyl: i }),
      (this.saveData = { ...this.saveData, run: null }),
      this.saveNow(),
      this.bus.emit("run:ended", e.outcome),
      e.outcome
    );
  }
  returnToSafehouse() {
    return !["results", "ending"].includes(this.state.phase)
      ? !1
      : ((this.state.run = null), this.state.setPhase("safehouse"), !0);
  }
  showEnding() {
    const t = this.state.run?.outcome;
    return this.state.phase === "results" && t?.victory
      ? (this.state.setPhase("ending"), !0)
      : !1;
  }
  continueFromMenu() {
    const t = this.listSlots().filter((e) => e.exists && e.hasRun);
    if (t.length === 0) return { ok: !1, reason: "no-run" };
    if (t.length > 1) return { ok: !1, reason: "multiple-runs" };
    (this.selectSlot(t[0].slot), this.resumeRun());
    return { ok: !0, slot: t[0].slot };
  }
  _metaAction(t) {
    return (t.ok && this.saveNow(), t);
  }
  buyShelter(t) {
    return this._metaAction(this.meta.buyShelter(t));
  }
  unlockWeapon(t) {
    return this._metaAction(this.meta.unlockWeapon(t));
  }
  buyCosmetic(t) {
    return this._metaAction(this.meta.buyCosmetic(t));
  }
  equipCosmetic(t) {
    const e = this.meta.equipCosmetic(t);
    return (e && this.saveNow(), e);
  }
  selectWeapon(t) {
    const e = this.meta.selectWeapon(t);
    return (e && this.saveNow(), e);
  }
  getHud() {
    const t = this.combat.player,
      s = this.combat.arena.enemies.find(
        (i) => i.alive && i.def.tier === "boss",
      );
    return {
      hp: Math.max(0, Math.round(t.hp)),
      maxHp: t.maxHp,
      flow: this.flow.value,
      flowTier: this.flow.tier().name,
      combo: this.flow.combo,
      chips: this.economy.chips,
      dodgeCd: this.dodge.cooldownFraction,
      abilityCd:
        t.abilityCd > 0
          ? t.abilityCd /
            (this.data.config.ability.cooldown * this.stats("abilityCooldown"))
          : 0,
      shift: {
        selected: this.shift.selected,
        name: this.data.modifiers[this.shift.selected].name,
        active: this.shift.active,
        fraction: this.shift.fraction,
        canActivate: this.shift.canActivate(),
        cost: this.shift.cost(),
        color:
          this.data.modifiers[
            this.shift.active ? this.shift.id : this.shift.selected
          ].color,
      },
      boss: s
        ? {
            name: s.def.name,
            hp: s.hp,
            maxHp: s.maxHp,
            phase: s.phase + 1,
            invulnerable: s.invulnT > 0,
          }
        : null,
      wave: this.rooms.waveInfo,
      weapon: this.weapons.weapon?.name,
      aimMode: this.aim.mode,
    };
  }
}
const D = {
  move: {
    KeyW: [0, -1],
    ArrowUp: [0, -1],
    KeyS: [0, 1],
    ArrowDown: [0, 1],
    KeyA: [-1, 0],
    ArrowLeft: [-1, 0],
    KeyD: [1, 0],
    ArrowRight: [1, 0],
  },
  dodge: ["Space", "ShiftLeft"],
  ability: ["KeyE", "KeyK"],
  shift: ["KeyF", "KeyL"],
  cycle: ["KeyC", "KeyQ"],
  attack: ["KeyJ"],
  pause: ["Escape", "KeyP"],
  aimToggle: ["KeyM"],
};
class zt {
  constructor() {
    ((this.keys = new Set()),
      (this.touchMove = { x: 0, y: 0 }),
      (this.touchAim = { x: 0, y: 0 }),
      (this.touchAttack = !1),
      (this.mouse = { down: !1, active: !1, wx: 0, wy: 0 }),
      (this.edges = {
        dodge: !1,
        ability: !1,
        shift: !1,
        cycle: !1,
        pause: !1,
        aimToggle: !1,
      }),
      (this.injected = null),
      (this._unbind = []),
      (this.toWorld = null));
  }
  attach({ keyTarget: t, pointerTarget: e, toWorld: s }) {
    this.toWorld = s;
    const i = (o, a, n, r) => {
      o &&
        (o.addEventListener(a, n, r),
        this._unbind.push(() => o.removeEventListener(a, n, r)));
    };
    (i(t, "keydown", (o) => this._key(o, !0)),
      i(t, "keyup", (o) => this._key(o, !1)),
      i(t, "blur", () => {
        (this.keys.clear(), (this.mouse.down = !1));
      }),
      i(e, "mousemove", (o) => this._mouse(o)),
      i(e, "mousedown", (o) => {
        o.button === 0 && ((this.mouse.down = !0), this._mouse(o));
      }),
      i(t, "mouseup", (o) => {
        o.button === 0 && (this.mouse.down = !1);
      }),
      i(e, "contextmenu", (o) => o.preventDefault()));
  }
  detach() {
    for (const t of this._unbind) t();
    this._unbind.length = 0;
  }
  _mouse(t) {
    if (!this.toWorld) return;
    const e = this.toWorld(t.clientX, t.clientY);
    ((this.mouse.wx = e.x), (this.mouse.wy = e.y), (this.mouse.active = !0));
  }
  _key(t, e) {
    const s = t.code;
    if (e) {
      if (t.repeat) {
        (s in D.move || D.attack.includes(s)) && t.preventDefault?.();
        return;
      }
      this.keys.add(s);
      for (const i of [
        "dodge",
        "ability",
        "shift",
        "cycle",
        "pause",
        "aimToggle",
      ])
        D[i].includes(s) && (this.edges[i] = !0);
      (s === "Space" || s in D.move) && t.preventDefault?.();
    } else this.keys.delete(s);
  }
  setTouchMove(t, e) {
    ((this.touchMove.x = t), (this.touchMove.y = e));
  }
  setTouchAim(t, e) {
    ((this.touchAim.x = t), (this.touchAim.y = e));
  }
  setTouchAttack(t) {
    this.touchAttack = !!t;
  }
  trigger(t) {
    t in this.edges && (this.edges[t] = !0);
  }
  inject(t) {
    this.injected = t ? { ...(this.injected ?? {}), ...t } : null;
  }
  poll(t = null) {
    const e = this.injected ?? {};
    let s = 0,
      i = 0;
    for (const d of this.keys) {
      const f = D.move[d];
      f && ((s += f[0]), (i += f[1]));
    }
    const o = Math.hypot(s, i);
    (o > 1 && ((s /= o), (i /= o)),
      (s += this.touchMove.x),
      (i += this.touchMove.y),
      (s += e.moveX ?? 0),
      (i += e.moveY ?? 0));
    const a = Math.hypot(s, i);
    a > 1 && ((s /= a), (i /= a));
    let n = this.touchAim.x + (e.aimX ?? 0),
      r = this.touchAim.y + (e.aimY ?? 0);
    n === 0 &&
      r === 0 &&
      this.mouse.active &&
      t &&
      ((n = this.mouse.wx - t.x), (r = this.mouse.wy - t.y));
    const l =
        this.touchAttack ||
        this.mouse.down ||
        D.attack.some((d) => this.keys.has(d)) ||
        !!e.attack,
      c = {
        moveX: s,
        moveY: i,
        aimX: n,
        aimY: r,
        attack: l,
        dodge: this.edges.dodge || !!e.dodge,
        ability: this.edges.ability || !!e.ability,
        shift: this.edges.shift || !!e.shift,
        cycle: this.edges.cycle || !!e.cycle,
        pause: this.edges.pause,
        aimToggle: this.edges.aimToggle,
      };
    for (const d of Object.keys(this.edges)) this.edges[d] = !1;
    if (this.injected)
      for (const d of ["dodge", "ability", "shift", "cycle"])
        delete this.injected[d];
    return c;
  }
}
class Xt {
  constructor({ root: t, input: e, onHaptic: s = () => {} }) {
    ((this.root = t),
      (this.input = e),
      (this.haptic = s),
      (this.aimMode = "assist"),
      (this.stickId = null),
      (this.base = { x: 0, y: 0 }),
      (this.atkId = null),
      (t.innerHTML = `
      <div class="tc-zone" data-zone></div>
      <div class="tc-stick" hidden><div class="tc-knob"></div></div>
      <div class="tc-buttons">
        <button class="tc-btn tc-attack" data-btn="attack" aria-label="Attack"><span>ATK</span></button>
        <button class="tc-btn tc-dodge" data-btn="dodge" aria-label="Dodge"><span>DODGE</span></button>
        <button class="tc-btn tc-ability" data-btn="ability" aria-label="Bass Drop"><span>DROP</span></button>
        <button class="tc-btn tc-shift" data-btn="shift" aria-label="Disco Shift"><span class="tc-shift-name">SHIFT</span></button>
        <button class="tc-btn tc-cycle" data-btn="cycle" aria-label="Change Disco Shift modifier"><span>⟳</span></button>
      </div>`),
      (this.zone = t.querySelector("[data-zone]")),
      (this.stick = t.querySelector(".tc-stick")),
      (this.knob = t.querySelector(".tc-knob")),
      (this.btn = (i) => t.querySelector(`[data-btn="${i}"]`)),
      this._wire());
  }
  _radius() {
    return this.stick.offsetWidth ? this.stick.offsetWidth / 2 : 56;
  }
  _wire() {
    const t = this.zone;
    (t.addEventListener("pointerdown", (o) => {
      if (this.stickId !== null) return;
      (o.preventDefault(),
        t.setPointerCapture(o.pointerId),
        (this.stickId = o.pointerId));
      const a = this.root.getBoundingClientRect(),
        n = this._radius();
      ((this.base = {
        x: Math.min(Math.max(o.clientX, a.left + n + 8), a.right - n - 8),
        y: Math.min(Math.max(o.clientY, a.top + n + 8), a.bottom - n - 8),
      }),
        (this.stick.hidden = !1),
        (this.stick.style.left = `${this.base.x - a.left}px`),
        (this.stick.style.top = `${this.base.y - a.top}px`),
        this._move(o));
    }),
      t.addEventListener("pointermove", (o) => {
        o.pointerId === this.stickId && this._move(o);
      }));
    const e = (o) => {
      o.pointerId === this.stickId &&
        ((this.stickId = null),
        (this.stick.hidden = !0),
        (this.knob.style.transform = ""),
        this.input.setTouchMove(0, 0));
    };
    (t.addEventListener("pointerup", e),
      t.addEventListener("pointercancel", e));
    for (const o of ["dodge", "ability", "shift", "cycle"]) {
      this.btn(o).addEventListener("pointerdown", (n) => {
        (n.preventDefault(),
          this.input.trigger(o),
          this.haptic(o === "shift" ? 30 : 12),
          this.btn(o).classList.add("down"));
      });
      const a = () => this.btn(o).classList.remove("down");
      (this.btn(o).addEventListener("pointerup", a),
        this.btn(o).addEventListener("pointercancel", a),
        this.btn(o).addEventListener("pointerleave", a));
    }
    const s = this.btn("attack");
    (s.addEventListener("pointerdown", (o) => {
      (o.preventDefault(),
        s.setPointerCapture(o.pointerId),
        (this.atkId = o.pointerId),
        this.input.setTouchAttack(!0),
        s.classList.add("down"),
        this._aim(o));
    }),
      s.addEventListener("pointermove", (o) => {
        o.pointerId === this.atkId && this._aim(o);
      }));
    const i = (o) => {
      o.pointerId === this.atkId &&
        ((this.atkId = null),
        this.input.setTouchAttack(!1),
        this.input.setTouchAim(0, 0),
        s.classList.remove("down"));
    };
    (s.addEventListener("pointerup", i),
      s.addEventListener("pointercancel", i),
      this.root.addEventListener("contextmenu", (o) => o.preventDefault()));
  }
  _move(t) {
    const e = this._radius();
    let s = t.clientX - this.base.x,
      i = t.clientY - this.base.y;
    const o = Math.hypot(s, i);
    (o > e && ((s = (s / o) * e), (i = (i / o) * e)),
      (this.knob.style.transform = `translate(${s}px, ${i}px)`));
    const a = 0.15,
      n = Math.min(1, o / e);
    if (n < a) this.input.setTouchMove(0, 0);
    else {
      const r = (n - a) / (1 - a);
      this.input.setTouchMove((s / (o || 1)) * r, (i / (o || 1)) * r);
    }
  }
  _aim(t) {
    if (this.aimMode !== "manual") {
      this.input.setTouchAim(0, 0);
      return;
    }
    const e = this.btn("attack").getBoundingClientRect(),
      s = t.clientX - (e.left + e.width / 2),
      i = t.clientY - (e.top + e.height / 2);
    Math.hypot(s, i) > 14 && this.input.setTouchAim(s, i);
  }
  setVisible(t) {
    ((this.root.hidden = !t),
      t ||
        (this.input.setTouchMove(0, 0),
        this.input.setTouchAttack(!1),
        this.input.setTouchAim(0, 0),
        (this.stickId = this.atkId = null),
        (this.stick.hidden = !0)));
  }
  applySettings(t) {
    ((this.aimMode = t.aimMode),
      this.root.style.setProperty("--ctl-scale", t.controlScale),
      this.root.style.setProperty("--ctl-opacity", t.controlOpacity),
      this.root.classList.toggle("lefty", !!t.leftHanded),
      this.btn("attack").classList.toggle("manual", t.aimMode === "manual"));
  }
  update(t) {
    (this.btn("dodge").style.setProperty(
      "--cd",
      `${Math.round(t.dodgeCd * 100)}%`,
    ),
      this.btn("ability").style.setProperty(
        "--cd",
        `${Math.round(t.abilityCd * 100)}%`,
      ));
    const e = this.btn("shift");
    (e.style.setProperty("--flow", `${Math.round(t.flow)}%`),
      e.style.setProperty("--shift-color", t.shift.color),
      e.classList.toggle("ready", t.shift.canActivate),
      e.classList.toggle("active", t.shift.active));
    const s = e.querySelector(".tc-shift-name"),
      i = t.shift.active
        ? `${Math.ceil(t.shift.fraction * 100)}%`
        : t.shift.name.split(" ")[0].toUpperCase();
    s.textContent !== i && (s.textContent = i);
  }
}
class Jt {
  constructor(t = {}) {
    ((this.win = t.window ?? null),
      (this.doc = t.document ?? null),
      (this.nav = this.win?.navigator ?? null),
      (this._off = []),
      (this.wakeLock = null));
  }
  isTouchDevice() {
    return (
      !!this.win &&
      ("ontouchstart" in this.win || (this.nav?.maxTouchPoints ?? 0) > 0)
    );
  }
  isPortrait() {
    return !!this.win && this.win.innerHeight > this.win.innerWidth;
  }
  viewport() {
    return this.win
      ? {
          w: this.win.innerWidth,
          h: this.win.innerHeight,
          dpr: Math.min(this.win.devicePixelRatio || 1, 2),
        }
      : { w: 960, h: 528, dpr: 1 };
  }
  _listen(t, e, s, i) {
    if (!t) return () => {};
    t.addEventListener(e, s, i);
    const o = () => t.removeEventListener(e, s, i);
    return (this._off.push(o), o);
  }
  onResize(t) {
    (this._listen(this.win, "resize", t),
      this._listen(this.win, "orientationchange", t));
  }
  onVisibility(t) {
    (this._listen(this.doc, "visibilitychange", () =>
      t(this.doc.visibilityState === "hidden"),
    ),
      this._listen(this.win, "pagehide", () => t(!0)),
      this._listen(this.win, "pageshow", () => t(!1)));
  }
  async lockLandscape() {
    try {
      return (await this.win?.screen?.orientation?.lock?.("landscape"), !0);
    } catch {
      return !1;
    }
  }
  async requestFullscreen(t) {
    try {
      return (
        await (t ?? this.doc?.documentElement)?.requestFullscreen?.({
          navigationUI: "hide",
        }),
        !0
      );
    } catch {
      return !1;
    }
  }
  vibrate(t = 15) {
    try {
      return !!this.nav?.vibrate?.(t);
    } catch {
      return !1;
    }
  }
  async requestWakeLock() {
    try {
      return (
        (this.wakeLock =
          (await this.nav?.wakeLock?.request?.("screen")) ?? null),
        !!this.wakeLock
      );
    } catch {
      return !1;
    }
  }
  releaseWakeLock() {
    try {
      this.wakeLock?.release?.();
    } catch {}
    this.wakeLock = null;
  }
  dispose() {
    for (const t of this._off) t();
    ((this._off.length = 0), this.releaseWakeLock());
  }
}
class Zt {
  constructor({ config: t, bus: e = null }) {
    ((this.cfg = t.platform),
      (this.bus = e),
      (this.levels = ["low", "medium", "high"]),
      (this.level = "high"),
      (this.mode = "auto"),
      (this.sampleMs = 0),
      (this.sampleFrames = 0),
      (this.goodSeconds = 0),
      (this.lastFps = 60),
      (this.worstFrameMs = 0),
      (this.totalFrames = 0));
  }
  setMode(t) {
    t === "auto"
      ? (this.mode = "auto")
      : this.levels.includes(t) && ((this.mode = t), this._set(t));
  }
  _set(t) {
    if (t === this.level) return;
    const e = this.level;
    ((this.level = t),
      this.bus?.emit("perf:quality", {
        from: e,
        to: t,
        profile: this.profile(),
      }));
  }
  profile() {
    return { level: this.level, ...this.cfg.quality[this.level] };
  }
  get particleCap() {
    return this.cfg.quality[this.level].particleCap;
  }
  get renderScale() {
    return this.cfg.quality[this.level].renderScale;
  }
  record(t) {
    if (
      !(t > 0) ||
      t > 1e3 ||
      (this.totalFrames++,
      (this.worstFrameMs = Math.max(this.worstFrameMs, t)),
      (this.sampleMs += t),
      this.sampleFrames++,
      this.sampleMs < this.cfg.sampleSeconds * 1e3)
    )
      return;
    const e = (this.sampleFrames * 1e3) / this.sampleMs;
    this.lastFps = e;
    const s = this.sampleMs / 1e3;
    if (((this.sampleMs = 0), (this.sampleFrames = 0), this.mode !== "auto"))
      return;
    const i = this.levels.indexOf(this.level);
    e < this.cfg.downgradeFps && i > 0
      ? ((this.goodSeconds = 0), this._set(this.levels[i - 1]))
      : e >= this.cfg.upgradeFps && i < this.levels.length - 1
        ? ((this.goodSeconds += s),
          this.goodSeconds >= this.cfg.upgradeHoldSeconds &&
            ((this.goodSeconds = 0), this._set(this.levels[i + 1])))
        : (this.goodSeconds = 0);
  }
  resetSamples() {
    ((this.sampleMs = 0), (this.sampleFrames = 0), (this.goodSeconds = 0));
  }
  report() {
    return {
      level: this.level,
      mode: this.mode,
      fps: Math.round(this.lastFps),
      worstFrameMs: Math.round(this.worstFrameMs),
      frames: this.totalFrames,
    };
  }
}
const g = {
    obs: "#111116",
    violet: "#792BCE",
    magenta: "#F02D91",
    cyan: "#35D5D0",
    ivory: "#E5DCCB",
    danger: "#E94B4B",
  },
  Qt = {
    basement: { floorA: "#17151f", floorB: "#1b1826", glow: g.violet },
    catwalk: { floorA: "#14181e", floorB: "#182027", glow: g.cyan },
    club: { floorA: "#1a1420", floorB: "#201528", glow: g.magenta },
    boiler: { floorA: "#1c1614", floorB: "#241a15", glow: "#F0802D" },
  };
class te {
  constructor({ canvas: t, game: e, perf: s }) {
    ((this.cv = t),
      (this.ctx = t.getContext("2d", { alpha: !1 })),
      (this.game = e),
      (this.perf = s));
    const i = e.data.config.world;
    ((this.W = i.width),
      (this.H = i.height),
      (this.T = i.tile),
      (this.particles = []),
      (this.swings = []),
      (this.rings = []),
      (this.texts = []),
      (this.fuses = []),
      (this.shake = 0),
      (this.flashCol = null),
      (this.flashT = 0),
      (this.banner = null),
      (this.t = 0),
      (this.scale = 1),
      (this.ox = 0),
      (this.oy = 0),
      (this.shiftTint = null),
      (this.tintAlpha = 0),
      (this.vignette = 0.25),
      (this.dodgeTrail = []),
      this._bind(e.bus),
      this.resize());
  }
  resize() {
    const t = this.cv.parentElement,
      e = t.clientWidth || 960,
      s = t.clientHeight || 528,
      i = Math.min(window.devicePixelRatio || 1, 2) * this.perf.renderScale;
    ((this.cv.width = Math.round(e * i)),
      (this.cv.height = Math.round(s * i)),
      (this.cv.style.width = `${e}px`),
      (this.cv.style.height = `${s}px`),
      (this.scale = Math.min(this.cv.width / this.W, this.cv.height / this.H)),
      (this.ox = (this.cv.width - this.W * this.scale) / 2),
      (this.oy = (this.cv.height - this.H * this.scale) / 2));
  }
  toWorld(t, e) {
    const s = this.cv.getBoundingClientRect(),
      i = ((t - s.left) / s.width) * this.cv.width,
      o = ((e - s.top) / s.height) * this.cv.height;
    return { x: (i - this.ox) / this.scale, y: (o - this.oy) / this.scale };
  }
  _cap() {
    return this.perf.particleCap;
  }
  burst(t, e, s, i, o = 180) {
    const a = this._cap() - this.particles.length;
    i = Math.min(i, Math.max(0, a));
    for (let n = 0; n < i; n++) {
      const r = Math.random() * Math.PI * 2,
        l = o * (0.3 + Math.random());
      this.particles.push({
        x: t,
        y: e,
        vx: Math.cos(r) * l,
        vy: Math.sin(r) * l,
        life: 0.35 + Math.random() * 0.3,
        max: 0.65,
        color: s,
        size: 2 + Math.random() * 3,
      });
    }
  }
  ring(t, e, s, i, o = 0.35, a = 4) {
    this.rings.push({ x: t, y: e, r: s, color: i, life: o, max: o, width: a });
  }
  text(t, e, s, i, o = 1) {
    this.texts.length < 40 &&
      this.texts.push({
        x: t + (Math.random() - 0.5) * 14,
        y: e,
        str: s,
        color: i,
        size: o,
        life: 0.7,
        max: 0.7,
      });
  }
  doFlash(t, e = 0.15) {
    ((this.flashCol = t), (this.flashT = e));
  }
  _bind(t) {
    (t.on("enemy:hit", (e) => {
      (this.burst(
        e.x,
        e.y,
        e.vulnerable ? g.cyan : e.crit ? g.magenta : g.ivory,
        e.crit ? 10 : 5,
      ),
        this.text(
          e.x,
          e.y - 22,
          e.amount,
          e.crit ? g.magenta : e.vulnerable ? g.cyan : g.ivory,
          e.crit ? 1.35 : 1,
        ));
    }),
      t.on("enemy:killed", (e) => {
        e.silent ||
          (this.burst(e.x, e.y, e.color, e.tier === "boss" ? 40 : 16, 240),
          this.ring(e.x, e.y, e.radius + 24, e.color, 0.3),
          e.execution && this.text(e.x, e.y - 40, "EXECUTE", g.magenta, 1.3),
          e.tier === "boss" && (this.shake = 14));
      }),
      t.on("enemy:staggered", (e) =>
        this.text(e.x, e.y - 36, "STAGGER", g.cyan, 0.8),
      ),
      t.on("fx:explosion", (e) => {
        (this.ring(e.x, e.y, e.r, e.color ?? g.danger, 0.4, 6),
          this.burst(e.x, e.y, e.color ?? g.danger, 20, 260),
          (this.shake = Math.max(this.shake, e.enemy ? 4 : 6)));
      }),
      t.on("fx:chain-fuse", (e) =>
        this.fuses.push({
          x: e.x,
          y: e.y,
          r: e.r,
          life: e.delay,
          max: e.delay,
        }),
      ),
      t.on("fx:attack", (e) =>
        this.swings.push({ ...e, life: 0.16, max: 0.16 }),
      ),
      t.on("fx:bassdrop", (e) => {
        (this.ring(e.x, e.y, e.r, g.violet, 0.5, 8),
          this.ring(e.x, e.y, e.r * 0.6, g.cyan, 0.4, 5),
          (this.shake = 8));
      }),
      t.on("fx:debris", (e) => {
        (this.burst(e.x, e.y, g.ivory, 18, 220),
          this.ring(e.x, e.y, e.r, g.ivory, 0.3));
      }),
      t.on("fx:spark", (e) => this.burst(e.x, e.y, e.color, 4, 120)),
      t.on("fx:deflect", (e) => {
        this.burst(e.x, e.y, g.cyan, 6, 160);
      }),
      t.on("stage:hit", (e) => this.burst(e.x, e.y, g.ivory, 4, 100)),
      t.on("dodge:start", () => {
        this.dodgeTrail.length = 0;
      }),
      t.on("dodge:perfect", (e) => {
        (this.ring(e.x, e.y, 70, g.cyan, 0.45, 5),
          this.text(e.x, e.y - 34, "PERFECT", g.cyan, 1.4),
          this.doFlash(g.cyan, 0.12));
      }),
      t.on("player:hit", (e) => {
        ((this.shake = Math.max(this.shake, 9)),
          this.doFlash(g.danger, 0.2),
          this.burst(e.x, e.y, g.danger, 10));
      }),
      t.on("player:died", (e) => {
        (this.burst(e.x, e.y, g.magenta, 40, 260), (this.shake = 14));
      }),
      t.on("pickup:collected", (e) => {
        e.kind === "chips"
          ? this.text(e.x, e.y - 10, `+${e.value}`, g.ivory, 0.75)
          : this.text(e.x, e.y - 10, `+${e.value} HP`, "#7CFF9B", 0.9);
      }),
      t.on("shift:start", (e) => {
        ((this.shiftTint = e.visual.tint),
          (this.tintAlpha = e.visual.tintAlpha),
          (this.vignette = e.visual.vignette),
          (this.banner = {
            text: e.name.toUpperCase(),
            color: e.color,
            life: 1.6,
            max: 1.6,
          }),
          this.doFlash(e.color, 0.25),
          (this.shake = 6));
      }),
      t.on("shift:end", () => {
        ((this.shiftTint = null), (this.vignette = 0.25));
      }),
      t.on("shift:beat", (e) => {
        e.downbeat && (this.shake = Math.max(this.shake, 2));
      }),
      t.on("boss:phase", (e) => {
        ((this.banner = {
          text: `PHASE ${e.phase}`,
          color: g.magenta,
          life: 1.6,
          max: 1.6,
        }),
          (this.shake = 10));
      }),
      t.on("wave:started", (e) => {
        e.wave > 1 &&
          (this.banner = { text: "WAVE 2", color: g.ivory, life: 1, max: 1 });
      }),
      t.on("room:cleared", () => {
        this.banner = { text: "CLEAR", color: g.cyan, life: 1.2, max: 1.2 };
      }));
  }
  tick(t) {
    this.t += t;
    for (const s of this.particles)
      ((s.life -= t),
        (s.x += s.vx * t),
        (s.y += s.vy * t),
        (s.vx *= 0.93),
        (s.vy *= 0.93));
    this.particles = this.particles.filter((s) => s.life > 0);
    for (const s of [this.swings, this.rings, this.texts, this.fuses])
      for (const i of s) i.life -= t;
    ((this.swings = this.swings.filter((s) => s.life > 0)),
      (this.rings = this.rings.filter((s) => s.life > 0)),
      (this.texts = this.texts.filter((s) => ((s.y -= 28 * t), s.life > 0))),
      (this.fuses = this.fuses.filter((s) => s.life > 0)),
      (this.shake = Math.max(0, this.shake - t * 30)),
      this.flashT > 0 && (this.flashT -= t),
      this.banner &&
        ((this.banner.life -= t),
        this.banner.life <= 0 && (this.banner = null)));
    const e = this.game.combat.arena;
    if (this.game.state.phase === "room" && this.game.combat.dodge.active) {
      const s = e.player;
      this.dodgeTrail.push({ x: s.x, y: s.y, life: 0.2 });
    }
    for (const s of this.dodgeTrail) s.life -= t;
    this.dodgeTrail = this.dodgeTrail.filter((s) => s.life > 0);
  }
  draw() {
    const { ctx: t, game: e } = this;
    (t.setTransform(1, 0, 0, 1, 0, 0),
      (t.fillStyle = g.obs),
      t.fillRect(0, 0, this.cv.width, this.cv.height));
    const s = this.shake;
    (t.setTransform(
      this.scale,
      0,
      0,
      this.scale,
      this.ox + (Math.random() - 0.5) * s * this.scale,
      this.oy + (Math.random() - 0.5) * s * this.scale,
    ),
      t.save(),
      t.beginPath(),
      t.rect(0, 0, this.W, this.H),
      t.clip());
    const i = e.state.phase === "room" || e.state.phase === "reward",
      o = e.currentRoom,
      a = Qt[o?.theme ?? "club"];
    (this._floor(a, o, i),
      i && o && this._world(a),
      this._overlay(),
      t.restore());
  }
  _floor(t, e, s) {
    const { ctx: i, T: o } = this,
      a = Math.floor(this.t * 2),
      n = 0.5 + 0.5 * Math.sin(this.t * Math.PI * 4);
    for (let r = 0; r < this.H / o; r++)
      for (let l = 0; l < this.W / o; l++)
        ((i.fillStyle = (l + r) % 2 ? t.floorA : t.floorB),
          i.fillRect(l * o, r * o, o, o),
          (l * 3 + r * 5 + a) % 11 === 0 &&
            ((i.globalAlpha = (s ? 0.1 : 0.16) * n),
            (i.fillStyle = t.glow),
            i.fillRect(l * o + 2, r * o + 2, o - 4, o - 4),
            (i.globalAlpha = 1)));
    ((i.strokeStyle = t.glow),
      (i.globalAlpha = 0.5),
      (i.lineWidth = 3),
      i.strokeRect(1.5, 1.5, this.W - 3, this.H - 3),
      (i.globalAlpha = 1));
  }
  _glow(t, e) {
    this.perf.profile().glow &&
      ((this.ctx.shadowColor = t), (this.ctx.shadowBlur = e));
  }
  _noGlow() {
    this.ctx.shadowBlur = 0;
  }
  _world(t) {
    const { ctx: e, game: s } = this,
      i = s.combat.arena,
      o = i.player;
    for (const a of i.obstacles)
      a.destroyed ||
        ((e.fillStyle = "#23222e"),
        e.fillRect(a.x, a.y, a.w, a.h),
        (e.fillStyle = "#2d2c3b"),
        e.fillRect(a.x + 3, a.y + 3, a.w - 6, a.h - 6),
        (e.strokeStyle = a.fragile ? g.ivory : t.glow),
        (e.globalAlpha = a.fragile ? 0.7 + 0.3 * Math.sin(this.t * 10) : 0.55),
        (e.lineWidth = 2),
        e.strokeRect(a.x + 1, a.y + 1, a.w - 2, a.h - 2),
        (e.globalAlpha = 1),
        a.fragile &&
          a.maxHp &&
          a.hp < a.maxHp &&
          ((e.strokeStyle = g.ivory),
          e.beginPath(),
          e.moveTo(a.x + 8, a.y + 6),
          e.lineTo(a.x + 24, a.y + 26),
          e.lineTo(a.x + 14, a.y + 42),
          e.stroke()));
    if (i.gravityWell) {
      const a = i.gravityWell;
      (e.save(), e.translate(a.x, a.y));
      for (let n = 0; n < 4; n++) {
        const r = (this.t * 60 + n * 55) % 220;
        ((e.strokeStyle = g.violet),
          (e.globalAlpha = (1 - r / 220) * 0.55),
          (e.lineWidth = 3),
          e.beginPath(),
          e.arc(0, 0, 230 - r, 0, 7),
          e.stroke());
      }
      ((e.globalAlpha = 1),
        (e.fillStyle = "#000"),
        e.beginPath(),
        e.arc(0, 0, a.core, 0, 7),
        e.fill(),
        (e.strokeStyle = g.violet),
        (e.lineWidth = 3),
        e.stroke(),
        e.restore());
    }
    if (i.sync) {
      const a = i.sync,
        n = (this.game.shift.timeLeft % a.beatLen) / a.beatLen;
      ((e.strokeStyle = g.cyan),
        (e.globalAlpha = a.release ? 0.8 : 0.25 * (1 - n)),
        (e.lineWidth = a.release ? 6 : 3),
        e.strokeRect(6, 6, this.W - 12, this.H - 12),
        (e.globalAlpha = 1));
    }
    for (const a of i.dangerZones) {
      if ((e.save(), e.beginPath(), e.arc(a.x, a.y, a.r, 0, 7), a.active)) {
        ((e.fillStyle = "rgba(233,75,75,0.32)"),
          e.fill(),
          e.clip(),
          (e.strokeStyle = "rgba(233,75,75,0.7)"),
          (e.lineWidth = 4));
        for (let n = -60; n < 60; n += 14)
          (e.beginPath(),
            e.moveTo(a.x + n - 40, a.y + 40),
            e.lineTo(a.x + n + 40, a.y - 40),
            e.stroke());
      }
      (e.restore(),
        (e.strokeStyle = g.danger),
        (e.lineWidth = a.active ? 4 : 2),
        e.setLineDash(a.active ? [] : [8, 8]),
        e.beginPath(),
        e.arc(a.x, a.y, a.r, 0, 7),
        e.stroke(),
        e.setLineDash([]));
    }
    for (const a of this.fuses)
      ((e.strokeStyle = g.magenta),
        (e.globalAlpha = 0.8),
        (e.lineWidth = 3),
        e.setLineDash([6, 6]),
        e.beginPath(),
        e.arc(a.x, a.y, a.r * (1 - a.life / a.max), 0, 7),
        e.stroke(),
        e.setLineDash([]),
        (e.globalAlpha = 1));
    for (const a of i.pickups)
      (e.save(),
        e.translate(a.x, a.y + Math.sin(this.t * 6 + a.id) * 2),
        a.kind === "chips"
          ? ((e.fillStyle = g.ivory),
            e.beginPath(),
            e.arc(0, 0, 6, 0, 7),
            e.fill(),
            (e.strokeStyle = g.violet),
            (e.lineWidth = 2),
            e.stroke())
          : ((e.fillStyle = "#7CFF9B"),
            e.fillRect(-7, -2.5, 14, 5),
            e.fillRect(-2.5, -7, 5, 14)),
        e.restore());
    for (const a of i.enemies) a.tele && this._tele(a.tele);
    for (const a of i.enemies) a.alive && this._enemy(a);
    for (const a of this.dodgeTrail)
      ((e.globalAlpha = a.life * 2),
        (e.fillStyle = g.cyan),
        e.beginPath(),
        e.arc(a.x, a.y, 11, 0, 7),
        e.fill());
    if (
      ((e.globalAlpha = 1),
      o.dead || this._player(o),
      i.aimTarget && i.aimTarget.alive && s.aim.mode === "assist" && !o.dead)
    ) {
      const a = i.aimTarget;
      ((e.strokeStyle = g.cyan),
        (e.globalAlpha = 0.8),
        (e.lineWidth = 2),
        e.beginPath(),
        e.arc(a.x, a.y, a.radius + 8 + Math.sin(this.t * 8) * 1.5, 0, 7),
        e.stroke(),
        (e.globalAlpha = 1));
    }
    for (const a of this.swings) this._swing(a);
    for (const a of i.projectiles)
      a.dead ||
        (e.save(),
        e.translate(a.x, a.y),
        e.rotate(a.angle),
        this._glow(a.color, 10),
        a.team === "enemy"
          ? ((e.fillStyle = g.danger),
            e.beginPath(),
            e.arc(0, 0, a.r + 1, 0, 7),
            e.fill(),
            (e.fillStyle = g.ivory),
            e.beginPath(),
            e.arc(0, 0, a.r * 0.45, 0, 7),
            e.fill())
          : ((e.fillStyle = g.cyan),
            e.fillRect(-a.r * 1.6, -a.r * 0.6, a.r * 3.2, a.r * 1.2)),
        this._noGlow(),
        e.restore());
    for (const a of this.rings)
      ((e.strokeStyle = a.color),
        (e.globalAlpha = a.life / a.max),
        (e.lineWidth = a.width),
        e.beginPath(),
        e.arc(a.x, a.y, a.r * (1 - 0.6 * (a.life / a.max)), 0, 7),
        e.stroke());
    e.globalAlpha = 1;
    for (const a of this.particles)
      ((e.globalAlpha = Math.max(0, a.life / a.max)),
        (e.fillStyle = a.color),
        e.fillRect(a.x - a.size / 2, a.y - a.size / 2, a.size, a.size));
    ((e.globalAlpha = 1), (e.textAlign = "center"), (e.lineJoin = "round"));
    for (const a of this.texts)
      ((e.globalAlpha = Math.min(1, a.life / 0.3)),
        (e.font = `800 ${Math.round(16 * a.size)}px system-ui, sans-serif`),
        (e.lineWidth = 4),
        (e.strokeStyle = "#111116"),
        e.strokeText(a.str, a.x, a.y),
        (e.fillStyle = a.color),
        e.fillText(a.str, a.x, a.y));
    e.globalAlpha = 1;
  }
  _tele(t) {
    const { ctx: e } = this,
      s = 0.25 + 0.55 * t.t;
    if (
      (e.save(),
      (e.fillStyle = `rgba(233,75,75,${s * 0.55})`),
      (e.strokeStyle = g.danger),
      (e.lineWidth = 2),
      t.kind === "line")
    )
      (e.translate(t.x, t.y),
        e.rotate(Math.atan2(t.dy, t.dx)),
        e.strokeRect(0, -t.w / 2, t.len, t.w),
        e.fillRect(0, -t.w / 2, t.len * t.t, t.w));
    else if (t.kind === "circle")
      (e.beginPath(),
        e.arc(t.x, t.y, t.r, 0, 7),
        e.stroke(),
        e.beginPath(),
        e.arc(t.x, t.y, t.r * t.t, 0, 7),
        e.fill());
    else if (t.kind === "fan") {
      const i = (t.spread * Math.PI) / 360;
      (e.beginPath(),
        e.moveTo(t.x, t.y),
        e.arc(
          t.x,
          t.y,
          t.len * Math.max(0.3, t.t),
          t.angle - i - 0.04,
          t.angle + i + 0.04,
        ),
        e.closePath(),
        e.fill(),
        e.stroke());
    } else
      (e.beginPath(),
        e.arc(t.x, t.y, t.r + 14 * t.t, 0, 7),
        (e.lineWidth = 3),
        e.stroke());
    e.restore();
  }
  _swing(t) {
    const { ctx: e } = this,
      s = t.life / t.max;
    if ((e.save(), (e.globalAlpha = s), t.kind === "arc")) {
      const i = (t.arc * Math.PI) / 360;
      ((e.strokeStyle = t.finisher ? g.magenta : g.ivory),
        (e.lineWidth = t.finisher ? 9 : 6),
        (e.lineCap = "round"),
        e.beginPath(),
        e.arc(
          t.x,
          t.y,
          t.range * (0.75 + 0.25 * (1 - s)),
          t.angle - i,
          t.angle + i,
        ),
        e.stroke());
    } else if (t.kind === "slam") {
      const i = t.x + Math.cos(t.angle) * t.offset,
        o = t.y + Math.sin(t.angle) * t.offset;
      ((e.strokeStyle = g.violet),
        (e.lineWidth = 8),
        e.beginPath(),
        e.arc(i, o, t.radius * (1 - 0.3 * s), 0, 7),
        e.stroke(),
        (e.fillStyle = "rgba(121,43,206,0.25)"),
        e.fill());
    } else
      ((e.fillStyle = g.cyan),
        e.beginPath(),
        e.arc(
          t.x + Math.cos(t.angle) * 22,
          t.y + Math.sin(t.angle) * 22,
          9 * s,
          0,
          7,
        ),
        e.fill());
    e.restore();
  }
  _player(t) {
    const { ctx: e, game: s } = this,
      i = s.meta.cosmeticColors(),
      o = s.dodge.isInvulnerable() || t.hurtT > 0;
    (e.save(),
      e.translate(t.x, t.y),
      (e.fillStyle = "rgba(0,0,0,0.4)"),
      e.beginPath(),
      e.ellipse(0, 16, 15, 6, 0, 0, 7),
      e.fill(),
      o && (e.globalAlpha = 0.55 + 0.25 * Math.sin(this.t * 40)));
    const a = Math.cos(t.facing) >= 0 ? 1 : -1;
    (e.scale(a, 1),
      this._glow(i.glow, 14),
      (e.fillStyle = i.body),
      e.beginPath(),
      e.moveTo(-19, -7),
      e.lineTo(19, -7),
      e.lineTo(12, 17),
      e.lineTo(-12, 17),
      e.closePath(),
      e.fill(),
      this._noGlow(),
      (e.fillStyle = i.accent),
      e.fillRect(-3, -7, 6, 24),
      (e.fillStyle = g.ivory),
      e.beginPath(),
      e.arc(0, -15, 8, 0, 7),
      e.fill(),
      (e.fillStyle = i.glow),
      e.fillRect(-1, -18, 9, 4),
      e.restore(),
      e.save(),
      e.translate(t.x, t.y),
      e.rotate(t.facing));
    const n = s.weapons.weapon?.family,
      r = s.weapons.attacking
        ? Math.sin(Math.min(1, s.weapons.t * 8) * Math.PI) * 0.6
        : 0;
    (e.rotate(r * (s.weapons.step % 2 ? -1 : 1)),
      (e.fillStyle = i.accent),
      (e.strokeStyle = g.ivory),
      (e.lineWidth = 2),
      n === "blade"
        ? (e.beginPath(),
          e.arc(26, 0, 10, 0, 7),
          e.fill(),
          e.stroke(),
          (e.fillStyle = g.obs),
          e.beginPath(),
          e.arc(26, 0, 3, 0, 7),
          e.fill())
        : n === "gun"
          ? ((e.fillStyle = "#2a2a38"),
            e.fillRect(10, -5, 26, 10),
            e.strokeRect(10, -5, 26, 10),
            (e.fillStyle = i.glow),
            e.fillRect(32, -3, 6, 6))
          : ((e.fillStyle = "#2a2a38"),
            e.fillRect(8, -3, 24, 6),
            (e.fillStyle = i.accent),
            e.fillRect(28, -13, 16, 26),
            e.strokeRect(28, -13, 16, 26)),
      e.restore());
  }
  _enemy(t) {
    const { ctx: e } = this,
      s = t.def,
      i = t.radius;
    if (
      (e.save(),
      e.translate(t.x, t.y),
      (e.fillStyle = "rgba(0,0,0,0.4)"),
      e.beginPath(),
      e.ellipse(0, i * 0.9, i, i * 0.38, 0, 0, 7),
      e.fill(),
      t.state === "spawn")
    ) {
      const l = t.stateT / this.game.data.config.combat.spawnTime;
      ((e.globalAlpha = 0.25 + 0.5 * l),
        (e.strokeStyle = s.color),
        (e.lineWidth = 3),
        e.beginPath(),
        e.arc(0, 0, i * (2 - l), 0, 7),
        e.stroke());
    }
    const o = t.flash > 0,
      a = o ? "#ffffff" : s.color,
      n = o ? "#ffffff" : s.accent,
      r = Math.sin(this.t * 8 + t.id) * 0.06;
    switch (
      (e.rotate(r), s.tier === "elite" && this._glow(s.color, 16), s.shape)
    ) {
      case "shambler":
        ((e.fillStyle = a),
          e.beginPath(),
          e.ellipse(0, 0, i * 0.85, i, 0, 0, 7),
          e.fill(),
          (e.strokeStyle = a),
          (e.lineWidth = 5),
          e.beginPath(),
          e.moveTo(-i * 0.7, -2),
          e.lineTo(-i * 1.5, i * 0.9),
          e.moveTo(i * 0.7, -2),
          e.lineTo(i * 1.5, i * 0.9),
          e.stroke(),
          (e.fillStyle = n),
          e.fillRect(-i * 0.5, -i * 0.4, i * 0.3, 4),
          e.fillRect(i * 0.2, -i * 0.4, i * 0.3, 4));
        break;
      case "disc":
        (e.rotate(this.t * 5),
          (e.fillStyle = "#16161c"),
          e.beginPath(),
          e.arc(0, 0, i, 0, 7),
          e.fill(),
          (e.strokeStyle = a),
          (e.lineWidth = 2));
        for (let l = 3; l < i; l += 4)
          (e.beginPath(), e.arc(0, 0, l, 0, 7), e.stroke());
        ((e.fillStyle = g.magenta),
          e.beginPath(),
          e.arc(0, 0, 4, 0, 7),
          e.fill());
        break;
      case "brute":
        ((e.fillStyle = a),
          e.beginPath(),
          e.moveTo(-i * 1.2, -i * 0.2),
          e.lineTo(-i * 0.6, -i),
          e.lineTo(i * 0.6, -i),
          e.lineTo(i * 1.2, -i * 0.2),
          e.lineTo(i * 0.8, i),
          e.lineTo(-i * 0.8, i),
          e.closePath(),
          e.fill(),
          (e.fillStyle = n),
          e.fillRect(-i * 0.5, -i * 0.3, i, 5),
          (e.fillStyle = "#111116"),
          e.fillRect(-i * 0.4, i * 0.2, i * 0.8, 5));
        break;
      case "wraith":
        ((e.fillStyle = a),
          e.beginPath(),
          e.moveTo(0, -i * 1.3),
          e.lineTo(i, 0),
          e.lineTo(0, i * 1.1),
          e.lineTo(-i, 0),
          e.closePath(),
          e.fill(),
          (e.fillStyle = n),
          e.fillRect(-i * 0.5, -3, i, 4),
          (e.globalAlpha *= 0.4),
          e.fillRect(-i * 0.2, i * 0.8, i * 0.4, i * 0.9));
        break;
      case "bloat": {
        const l = 1 + 0.08 * Math.sin(this.t * 14);
        ((e.fillStyle = a),
          e.beginPath(),
          e.arc(0, 0, i * l, 0, 7),
          e.fill(),
          (e.fillStyle = "#111116"),
          e.beginPath(),
          e.arc(-i * 0.35, -2, i * 0.3, 0, 7),
          e.arc(i * 0.35, -2, i * 0.3, 0, 7),
          e.fill(),
          (e.fillStyle = a),
          e.beginPath(),
          e.arc(-i * 0.35, -2, i * 0.12, 0, 7),
          e.arc(i * 0.35, -2, i * 0.12, 0, 7),
          e.fill());
        break;
      }
      case "boss":
        ((e.fillStyle = o ? "#fff" : "#1a1226"),
          e.beginPath(),
          e.arc(0, 0, i, 0, 7),
          e.fill(),
          (e.strokeStyle = a),
          (e.lineWidth = 5),
          e.beginPath(),
          e.arc(0, 0, i, 0, 7),
          e.stroke(),
          e.save(),
          e.rotate(this.t * 2),
          (e.strokeStyle = n),
          (e.lineWidth = 3));
        for (let l = 8; l < i - 4; l += 7)
          (e.beginPath(), e.arc(0, 0, l, 0.3, 5.5), e.stroke());
        (e.restore(),
          (e.fillStyle = g.ivory),
          e.beginPath(),
          e.arc(0, -4, 11, 0, 7),
          e.fill(),
          (e.fillStyle = n),
          e.fillRect(-9, -8, 18, 5),
          (e.strokeStyle = a),
          (e.lineWidth = 7),
          e.beginPath(),
          e.moveTo(-i, -4),
          e.lineTo(-i - 14, i * 0.7),
          e.moveTo(i, -4),
          e.lineTo(i + 14, i * 0.7),
          e.stroke());
        break;
      default:
        ((e.fillStyle = a), e.beginPath(), e.arc(0, 0, i, 0, 7), e.fill());
    }
    if (
      (this._noGlow(),
      (e.globalAlpha = 1),
      s.tier === "elite" &&
        ((e.strokeStyle = g.ivory),
        (e.lineWidth = 2),
        e.setLineDash([5, 4]),
        e.beginPath(),
        e.arc(0, 0, i + 6, 0, 7),
        e.stroke(),
        e.setLineDash([])),
      t.vulnerable &&
        ((e.strokeStyle = g.cyan),
        (e.lineWidth = 3),
        (e.globalAlpha = 0.6 + 0.4 * Math.sin(this.t * 16)),
        e.beginPath(),
        e.arc(0, 0, i + 5, 0, 7),
        e.stroke(),
        (e.globalAlpha = 1)),
      t.holding &&
        ((e.strokeStyle = g.cyan),
        (e.lineWidth = 2),
        (e.globalAlpha = 0.5 + 0.5 * Math.sin(this.t * 20)),
        e.strokeRect(-i - 5, -i - 5, 2 * i + 10, 2 * i + 10),
        (e.globalAlpha = 1)),
      t.invulnT > 0 &&
        ((e.strokeStyle = g.ivory),
        (e.globalAlpha = 0.6),
        (e.lineWidth = 4),
        e.beginPath(),
        e.arc(0, 0, i + 9, 0, 7),
        e.stroke(),
        (e.globalAlpha = 1)),
      e.restore(),
      t.hp < t.maxHp && s.tier !== "boss")
    ) {
      const l = Math.max(24, i * 2);
      ((e.fillStyle = "rgba(0,0,0,.6)"),
        e.fillRect(t.x - l / 2, t.y - i - 14, l, 5),
        (e.fillStyle = s.tier === "elite" ? g.magenta : g.danger),
        e.fillRect(
          t.x - l / 2,
          t.y - i - 14,
          l * Math.max(0, t.hp / t.maxHp),
          5,
        ));
    }
  }
  _overlay() {
    const { ctx: t } = this;
    this.shiftTint &&
      ((t.globalAlpha = this.tintAlpha * (0.8 + 0.2 * Math.sin(this.t * 6))),
      (t.fillStyle = this.shiftTint),
      t.fillRect(0, 0, this.W, this.H),
      (t.globalAlpha = 1));
    const e = t.createRadialGradient(
      this.W / 2,
      this.H / 2,
      this.H * 0.45,
      this.W / 2,
      this.H / 2,
      this.W * 0.62,
    );
    if (
      (e.addColorStop(0, "rgba(0,0,0,0)"),
      e.addColorStop(1, `rgba(5,3,10,${this.vignette + 0.35})`),
      (t.fillStyle = e),
      t.fillRect(0, 0, this.W, this.H),
      this.flashT > 0 &&
        this.flashCol &&
        ((t.globalAlpha = Math.min(0.35, this.flashT * 2)),
        (t.fillStyle = this.flashCol),
        t.fillRect(0, 0, this.W, this.H),
        (t.globalAlpha = 1)),
      this.banner)
    ) {
      const s = this.banner,
        i = Math.min(1, s.life / 0.3, (s.max - s.life) / 0.15 + 0.01);
      ((t.globalAlpha = Math.max(0, Math.min(1, i))),
        (t.textAlign = "center"),
        (t.font = "900 54px system-ui, sans-serif"),
        (t.lineWidth = 8),
        (t.strokeStyle = "#111116"),
        t.strokeText(s.text, this.W / 2, 110),
        (t.fillStyle = s.color),
        t.fillText(s.text, this.W / 2, 110),
        (t.globalAlpha = 1));
    }
  }
}
const k = (h) =>
    String(h).replace(
      /[&<>"]/g,
      (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t],
    ),
  ee = {
    entrance: ["START", "▶"],
    combat: ["FIGHT", "✕"],
    elite: ["ELITE", "☠"],
    boss: ["BOSS", "♛"],
    shop: ["SHOP", "$"],
    rest: ["REST", "☾"],
    event: ["EVENT", "?"],
  },
  F = (h) =>
    (h || []).map((t) => `<span class="tag t-${t}">${t}</span>`).join("");
class se {
  constructor({ game: t, root: e, audio: s, perf: i, touch: o, mobile: a }) {
    ((this.game = t),
      (this.root = e),
      (this.audio = s),
      (this.perf = i),
      (this.touch = o),
      (this.mobile = a),
      (this.tab = "hub"),
      (this.overlay = null),
      (this.blockingT = 0),
      (this.hudCache = ""),
      (e.innerHTML =
        '<div id="hud" hidden></div><div id="screen"></div><div id="toasts"></div>'),
      (this.hud = e.querySelector("#hud")),
      (this.screen = e.querySelector("#screen")),
      (this.toasts = e.querySelector("#toasts")),
      this._buildHud(),
      this.screen.addEventListener("click", (r) => this._click(r)),
      this.hud.addEventListener("click", (r) => this._click(r)),
      this.screen.addEventListener("input", (r) => this._input(r)),
      this.screen.addEventListener("change", (r) => this._input(r)));
    const n = t.bus;
    (n.on("phase:changed", (r) => this._phase(r)),
      n.on("save:recovered", (r) =>
        this.toast(
          r.from === "backup"
            ? "Save was damaged — restored from backup."
            : "Save was unreadable — started a fresh slot.",
          "warn",
        ),
      ),
      n.on("item:acquired", (r) =>
        this.toast(`Acquired: ${t.inventory.def(r.id)?.def.name ?? r.id}`),
      ),
      n.on("shift:denied", (r) =>
        this.toast(
          r.reason === "not-enough-flow"
            ? `Need ${t.shift.cost()} FLOW for DISCO SHIFT`
            : "DISCO SHIFT cooling down",
          "warn",
        ),
      ),
      n.on("boss:defeated", () =>
        this.toast("The Resident has been silenced."),
      ),
      n.on("player:hit", () => {
        (this.hud.classList.add("hurt"),
          setTimeout(() => this.hud.classList.remove("hurt"), 160));
      }));
  }
  get blocking() {
    return this.blockingT > 0;
  }
  tick(t) {
    this.blockingT > 0 && (this.blockingT -= t);
  }
  toast(t, e = "") {
    const s = document.createElement("div");
    for (
      s.className = `toast ${e}`,
        s.textContent = t,
        this.toasts.appendChild(s),
        setTimeout(() => s.remove(), 2600);
      this.toasts.children.length > 3;
    )
      this.toasts.firstChild.remove();
  }
  click() {
    this.audio.sfx("ui");
  }
  _buildHud() {
    ((this.hud.innerHTML = `
      <div class="hud-top">
        <div class="hud-left">
          <div class="bar hp"><i data-hp></i><b data-hp-t>HP</b></div>
          <div class="bar flow"><i data-flow></i><b data-flow-t>FLOW</b></div>
          <div class="hud-sub"><span data-combo></span></div>
        </div>
        <div class="hud-mid"><span data-wave></span></div>
        <div class="hud-right"><span class="chips" data-chips></span><button class="icon-btn" data-act="pause" aria-label="Pause">❚❚</button></div>
      </div>
      <div class="boss-bar" data-boss hidden><span data-boss-n></span><div class="bar boss"><i data-boss-hp></i></div></div>
      <div class="shift-panel" data-shift-panel>
        <button class="shift-btn" data-act="hud-shift"><span data-shift-n></span><small data-shift-c></small></button>
        <button class="icon-btn small" data-act="hud-cycle" aria-label="Next modifier">⟳</button>
      </div>
      <div class="key-hint" data-hint>WASD move · Mouse/J attack · Space dodge · E Bass Drop · F DISCO SHIFT · C change · M aim mode · Esc pause</div>`),
      (this.q = (t) => this.hud.querySelector(t)));
  }
  updateHud() {
    const t = this.game.getHud(),
      e = JSON.stringify([
        t.hp,
        t.maxHp,
        Math.round(t.flow),
        t.combo,
        t.chips,
        t.wave.index,
        t.shift.active,
        Math.round(t.shift.fraction * 50),
        t.shift.canActivate,
        t.shift.selected,
        t.boss && [t.boss.hp, t.boss.phase],
        t.aimMode,
      ]);
    if (e !== this.hudCache) {
      ((this.hudCache = e),
        (this.q("[data-hp]").style.width = `${(t.hp / t.maxHp) * 100}%`),
        (this.q("[data-hp-t]").textContent = `HP ${t.hp}/${t.maxHp}`),
        (this.q("[data-flow]").style.width = `${t.flow}%`),
        (this.q("[data-flow-t]").textContent =
          `FLOW ${Math.round(t.flow)} · ${t.flowTier}`),
        (this.q("[data-combo]").textContent =
          t.combo > 1 ? `COMBO ×${t.combo}` : ""),
        (this.q("[data-chips]").textContent = `◈ ${t.chips}`),
        (this.q("[data-wave]").textContent =
          t.wave.total > 1 ? `WAVE ${t.wave.index}/${t.wave.total}` : ""));
      const s = t.boss,
        i = this.q("[data-boss]");
      ((i.hidden = !s),
        s &&
          ((this.q("[data-boss-n]").textContent =
            `${s.name} · PHASE ${s.phase}`),
          (this.q("[data-boss-hp]").style.width =
            `${(s.hp / s.maxHp) * 100}%`)));
      const o = this.q(".shift-btn");
      (o.classList.toggle("ready", t.shift.canActivate),
        o.classList.toggle("active", t.shift.active),
        o.style.setProperty("--shift-color", t.shift.color),
        (this.q("[data-shift-n]").textContent = t.shift.name),
        (this.q("[data-shift-c]").textContent = t.shift.active
          ? `${Math.ceil(t.shift.fraction * 100)}%`
          : `${t.shift.cost} FLOW`));
    }
    this.touch.update(t);
  }
  _phase({ phase: t, node: e }) {
    this.overlay = null;
    const s = t === "room";
    if (
      ((this.hud.hidden = !s),
      this.touch.setVisible(s && this.mobile.isTouchDevice()),
      (this.q("[data-hint]").hidden = this.mobile.isTouchDevice()),
      s)
    ) {
      ((this.screen.innerHTML = ""),
        (this.screen.className = ""),
        (this.hudCache = ""),
        this.audio.play(e?.type === "boss" ? "boss" : "room"),
        e?.type === "boss" && this._bossIntro());
      return;
    }
    (this.audio.play(
      t === "menu" || t === "slots" || t === "safehouse" ? "menu" : "room",
    ),
      this.render());
  }
  _bossIntro() {
    const t = this.game.data.bosses[Object.keys(this.game.data.bosses)[0]];
    ((this.screen.className = "boss-intro"),
      (this.screen.innerHTML = `<div class="boss-card"><small>RESIDENT HORROR</small><h1>${k(t.name)}</h1><p>Watch the red telegraphs. Strike when it recovers.</p></div>`),
      (this.blockingT = 2.2),
      setTimeout(() => {
        this.game.state.phase === "room" &&
          !this.game.state.paused &&
          ((this.screen.innerHTML = ""), (this.screen.className = ""));
      }, 2200));
  }
  render() {
    const t = this.game,
      e = t.state.phase;
    if (((this.screen.className = `scr-${e}`), this.overlay === "settings")) {
      this.screen.innerHTML = this._settings();
      return;
    }
    if (this.overlay === "inventory") {
      this.screen.innerHTML = this._inventory();
      return;
    }
    if (this.overlay === "extras") {
      this.screen.innerHTML = this._extras();
      return;
    }
    const s = {
      menu: "_menu",
      slots: "_slots",
      safehouse: "_safehouse",
      map: "_map",
      reward: "_reward",
      shop: "_shop",
      rest: "_rest",
      event: "_event",
      results: "_results",
      ending: "_ending",
    }[e];
    this.screen.innerHTML = s ? this[s]() : "";
  }
  showPause() {
    ((this.screen.className = "scr-pause"),
      (this.screen.innerHTML = this._pause()));
  }
  hidePause() {
    ((this.overlay = null),
      (this.screen.className = ""),
      (this.screen.innerHTML = ""));
  }
  _menu() {
    return `<div class="panel center logo-panel">
      <div class="logo"><span>DEADBEAT</span><span class="disco">DISCO</span><small>4.0 · NEON DECAY</small></div>
      <button class="btn primary big" data-act="play">NEW GAME / SELECT SAVE</button>
      <button class="btn" data-act="continue-menu" ${this.game.listSlots().some((e) => e.exists && e.hasRun) ? "" : "disabled"}>CONTINUE</button>
      <button class="btn" data-act="archive-menu">ARCHIVE</button>
      <button class="btn" data-act="extras-menu">EXTRAS / RECORDS</button>
      <button class="btn" data-act="settings">SETTINGS</button>
      <p class="muted">Hybrid action roguelite · Subsonic Basement · One last set</p></div>`;
  }
  _slots() {
    return `<div class="panel wide"><h2>SELECT SAVE</h2><div class="slot-grid">${this.game
      .listSlots()
      .map(
        (e) => `
      <div class="card slot"><h3>SLOT ${e.slot + 1}</h3>
      ${e.exists ? `<p>◉ ${e.vinyl} Vinyl · ${e.runs} runs</p><p class="muted">${e.hasRun ? "Run in progress" : "Safehouse"}${e.status !== "loaded" ? ` · ${e.status}` : ""}</p>` : '<p class="muted">Empty</p>'}
      <button class="btn primary" data-act="slot" data-slot="${e.slot}">${e.exists ? "LOAD" : "NEW GAME"}</button>
      ${e.exists ? `<button class="btn danger sm" data-act="del-slot" data-slot="${e.slot}">DELETE</button>` : ""}</div>`,
      )
      .join("")}</div>
      <button class="btn" data-act="to-menu">BACK</button></div>`;
  }
  _hubMap() {
    const rooms = [
      ["salon", "Salón", "1925 × 1350", "bar", "room-salon"],
      ["espejo", "Espejo", "1100 × 650", "look", "room-espejo"],
      ["cocina", "Cocina", "750 × 550", "shelter", "room-cocina"],
      ["taller", "Taller", "1000 × 1450", "arsenal", "room-taller"],
      ["atrio", "Atrio (zorro)", "3775 × 1800", "run", "room-atrio"],
      ["tienda", "Tienda", "1075 × 2825", "store", "room-tienda"],
      ["pasillo", "Pasillo + Grieta", "1300 × 1250", "lore", "room-pasillo"],
    ];
    return `<div class="hub-map-wrap"><div class="hub-map" role="navigation" aria-label="Plano del refugio">
      <div class="hub-grid" aria-hidden="true"></div>
      <i class="hub-link link-salon-espejo"></i><i class="hub-link link-espejo-cocina"></i><i class="hub-link link-cocina-taller"></i><i class="hub-link link-taller-atrio"></i><i class="hub-link link-atrio-tienda"></i><i class="hub-link link-atrio-pasillo"></i>
      ${rooms.map(([id, name, size, tab, cls]) => `<button class="hub-room ${cls}" data-act="hub-room" data-tab="${tab}" aria-label="Entrar: ${name}"><b>${name}</b><small>${size}</small></button>`).join("")}
      <div class="hub-you" aria-label="Tu ubicación"><span>✦</span></div>
    </div><div class="hub-caption"><b>REFUGIO · PLANTA -1</b><span>El bajo retumba detrás del hormigón. Elige una estancia.</span></div></div>`;
  }
  _safehouse() {
    const t = this.game,
      e = t.meta.state,
      s = t.data,
      i = [
        ["hub", "PLANO"],
        ["run", "DESCENSO"],
        ["store", "TIENDA"],
        ["bar", "BAR"],
        ["shelter", "SHELTER"],
        ["arsenal", "ARSENAL"],
        ["look", "WARDROBE"],
        ["lore", "ARCHIVE"],
        ["zones", "ZONES"],
      ];
    let o = "";
    return (
      this.tab === "hub"
        ? (o = this._hubMap())
        : this.tab === "store"
          ? (o = `<div class="hub-store"><h3>TIENDA DEL REFUGIO</h3><p>El Vinyl que regresas del descenso no se evapora. Aquí se convierte en preparación.</p><div class="hub-store-grid"><button class="card pick" data-act="tab" data-tab="shelter"><b>MEJORAS DEL REFUGIO</b><small>Resistencia, caja inicial y FLOW de salida.</small></button><button class="card pick" data-act="tab" data-tab="arsenal"><b>ARMAS</b><small>Desbloquea estilos nuevos para el próximo descenso.</small></button><button class="card pick" data-act="tab" data-tab="look"><b>ASPECTOS</b><small>Compra y equipa cosméticos permanentes.</small></button></div><p class="muted">Saldo disponible: ◉ ${e.vinyl} Vinyl</p></div>`)
          : this.tab === "run"
            ? (o = `<div class="cols"><div><h3>LOADOUT</h3><div class="stack">${Object.values(
                s.weapons,
              )
                .map((a) => {
                  const n = e.unlockedWeapons.includes(a.id);
                  return `<button class="card pick ${e.selectedWeapon === a.id ? "sel" : ""} ${n ? "" : "locked"}" ${n ? `data-act="weapon" data-id="${a.id}"` : "disabled"}><b>${k(a.name)}</b> <span class="tag">${a.family}</span><br><small>${k(a.desc)}</small>${n ? "" : "<br><small>🔒 unlock in ARSENAL</small>"}</button>`;
                })
                .join("")}</div></div>
      <div><h3>DESCENT</h3><p>${k(s.dungeon.name)} · 8 rooms · boss: DJ Maggot</p><p class="muted">Defeats still pay Vinyl. Skill (dodges, kills, rooms) pays more.</p>
      ${t.hasSavedRun() ? '<button class="btn primary big" data-act="continue">CONTINUE RUN</button><button class="btn" data-act="start">NEW RUN (abandons saved run)</button>' : '<button class="btn primary big" data-act="start">START RUN</button>'}
      <label>Run seed <input type="text" maxlength="24" data-run-seed placeholder="random seed" autocomplete="off"></label><p class="muted">Same seed, same route. Current rules: NG+ ${e.ngPlus ?? 0}${e.challenges.length ? ` · ${e.challenges.map((x) => s.meta.challenges.find((c) => c.id === x)?.name ?? x).join(", ")}` : " · standard"}</p>
      <h3>POST-RUN RULES</h3>${e.stats.wins ? `<label>New Game+ <select data-ngplus>${Array.from({ length: s.meta.ngPlus.max + 1 }, (_, n) => `<option value="${n}" ${e.ngPlus === n ? "selected" : ""}>${n === 0 ? "OFF" : `+${n}`}</option>`).join("")}</select></label>` : '<p class="muted">Win once to unlock New Game+.</p>'}
      <div class="stack">${s.meta.challenges.map((a) => `<label class="card"><input type="checkbox" data-challenge="${a.id}" ${e.challenges.includes(a.id) ? "checked" : ""}> <b>${k(a.name)}</b><br><small>${k(a.desc)}</small></label>`).join("")}</div></div></div>`)
            : this.tab === "bar"
              ? (o = `<div class="cols"><div><h3>THE UNLICENSED BAR</h3><p>${k(s.meta.bar.intro)}</p><div class="stack">${s.meta.bar.topics.map((a) => `<button class="card pick" data-act="bar-talk" data-id="${a.id}">${k(a.label)}</button>`).join("")}</div></div><div><h3>THE LAST SET</h3><p>Eight layers. The booth at the bottom. DJ Maggot has held the room for forty years; nobody remembers the music before him.</p><p class="muted">The bartender is not legally allowed to serve the dead. This has never stopped them.</p></div></div>`)
              : this.tab === "shelter"
                ? (o = `<div class="stack">${Object.values(s.meta.shelter)
                    .map((a) => {
                      const n = e.shelter[a.id],
                        r = t.meta.shelterCost(a.id);
                      return `<div class="card row"><div><b>${k(a.name)}</b> <small>Lv ${n}/${a.max}</small><br><small>${k(a.desc)}</small></div>${r === null ? '<span class="tag">MAX</span>' : `<button class="btn ${e.vinyl >= r ? "primary" : ""}" data-act="shelter" data-id="${a.id}" ${e.vinyl >= r ? "" : "disabled"}>◉ ${r}</button>`}</div>`;
                    })
                    .join("")}</div>`)
                : this.tab === "arsenal"
                  ? (o = `<div class="stack">${Object.values(s.weapons)
                      .map((a) => {
                        const n = e.unlockedWeapons.includes(a.id);
                        return `<div class="card row"><div><b>${k(a.name)}</b> <span class="tag">${a.family}</span><br><small>${k(a.desc)}</small><br><small>Base damage ${a.damage} · ${a.steps.length}-step combo</small></div>${n ? '<span class="tag">OWNED</span>' : `<button class="btn ${e.vinyl >= a.unlockCost ? "primary" : ""}" data-act="unlock" data-id="${a.id}" ${e.vinyl >= a.unlockCost ? "" : "disabled"}>◉ ${a.unlockCost}</button>`}</div>`;
                      })
                      .join("")}</div>`)
                  : this.tab === "look"
                    ? (o = `<div class="slot-grid">${Object.values(
                        s.meta.cosmetics,
                      )
                        .map((a) => {
                          const n = e.cosmetics.owned.includes(a.id),
                            r = e.cosmetics.equipped === a.id;
                          return `<div class="card"><div class="swatch"><i style="background:${a.colors.body}"></i><i style="background:${a.colors.accent}"></i><i style="background:${a.colors.glow}"></i></div><b>${k(a.name)}</b><br>${r ? '<span class="tag">EQUIPPED</span>' : n ? `<button class="btn" data-act="equip" data-id="${a.id}">EQUIP</button>` : `<button class="btn ${e.vinyl >= a.cost ? "primary" : ""}" data-act="buy-cos" data-id="${a.id}" ${e.vinyl >= a.cost ? "" : "disabled"}>◉ ${a.cost}</button>`}</div>`;
                        })
                        .join("")}</div>`)
                    : this.tab === "lore"
                      ? (o = `<div class="stack">${s.meta.lore
                          .map((a) =>
                            e.lore.includes(a.id)
                              ? `<div class="card"><b>${k(a.title)}</b><p>${k(a.text)}</p></div>`
                              : `<div class="card locked"><b>???</b><p class="muted">Unlocks: ${Object.entries(
                                  a.requires,
                                )
                                  .map(([n, r]) => `${n} ≥ ${r}`)
                                  .join(", ")}</p></div>`,
                          )
                          .join("")}</div>`)
                      : (o = `<div class="stack">${s.meta.zones.map((a) => `<div class="card ${a.status === "pending" ? "locked" : ""}"><b>${k(a.name)}</b> <span class="tag">${a.status.toUpperCase()}</span>${a.note ? `<p class="muted">${k(a.note)}</p>` : ""}</div>`).join("")}</div>`),
      `<div class="panel wide"><div class="head"><h2>THE SAFEHOUSE</h2><span class="vinyl">◉ ${e.vinyl} VINYL</span></div>
      <div class="tabs">${i.map(([a, n]) => `<button class="tab ${this.tab === a ? "on" : ""}" data-act="tab" data-tab="${a}">${n}</button>`).join("")}</div>
      <div class="body">${o}</div>
      <div class="foot"><button class="btn" data-act="settings">SETTINGS</button><button class="btn" data-act="to-menu">MAIN MENU</button></div></div>`
    );
  }
  _map() {
    const t = this.game,
      e = t.state.run,
      s = e.dungeon,
      i = s.layers.length,
      o = new Set(t.currentNode().next),
      a = (d) => ({
        x: ((d.layer + 0.5) / i) * 100,
        y: ((d.index + 0.5) / s.layers[d.layer].length) * 100,
      }),
      n = [],
      r = [];
    for (const d of Object.values(s.nodes)) {
      const f = a(d);
      for (const v of d.next) {
        const x = a(s.nodes[v]),
          $ =
            e.visited.includes(d.id) &&
            (v === e.nodeId || (o.has(v) && d.id === e.nodeId));
        n.push(
          `<line x1="${f.x}" y1="${f.y}" x2="${x.x}" y2="${x.y}" class="${$ ? "on" : e.visited.includes(d.id) && e.visited.includes(v) ? "done" : ""}"/>`,
        );
      }
      const [p, u] = ee[d.type],
        m = o.has(d.id),
        y = e.visited.includes(d.id),
        b = d.id === e.nodeId,
        S = d.roomId ? t.gc.room(d.roomId)?.name : "Entrance";
      r.push(
        `<button class="node n-${d.type} ${m ? "sel" : ""} ${y ? "visited" : ""} ${b ? "cur" : ""}" style="left:${f.x}%;top:${f.y}%" ${m ? `data-act="node" data-id="${d.id}"` : "disabled"} title="${k(S)}"><b>${u}</b><small>${p}</small></button>`,
      );
    }
    const l = e.stats,
      c = t.getHud();
    return `<div class="panel wide map-panel"><div class="head"><h2>${k(s.name.toUpperCase())}</h2><span>HP ${c.hp}/${c.maxHp} · ◈ ${c.chips} · FLOW ${Math.round(c.flow)}</span></div>
      <p class="muted">Choose your next room. Seed ${k(e.seed)} · rooms cleared ${l.roomsCleared}</p>
      <div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${n.join("")}</svg>${r.join("")}</div>
      <div class="foot"><button class="btn" data-act="inventory">INVENTORY</button><button class="btn danger" data-act="abandon">ABANDON RUN</button></div></div>`;
  }
  _reward() {
    const t = this.game.state.run.reward;
    return `<div class="panel wide"><h2>ROOM CLEARED</h2><p class="muted">+${t.chips} chips · choose one reward</p><div class="slot-grid">${t.choices
      .map(
        (e, s) => `
      <button class="card pick reward ${e.kind}" data-act="reward" data-i="${s}"><small>${e.kind.toUpperCase()}</small><br><b>${k(e.name)}</b><br>${F(e.tags)}<p>${k(e.desc)}</p></button>`,
      )
      .join("")}</div></div>`;
  }
  _shop() {
    const t = this.game;
    return `<div class="panel wide"><div class="head"><h2>BACK-ALLEY VENDOR</h2><span class="chips">◈ ${t.economy.chips}</span></div><div class="slot-grid">${t.shopStock
      .map(
        (e, s) => `
      <div class="card ${e.sold ? "locked" : ""}"><small>${e.kind.toUpperCase()}</small><br><b>${k(e.name)}</b><br>${F(e.tags)}<p>${k(e.desc)}</p>
      <button class="btn ${t.economy.canAfford(e.price) && !e.sold ? "primary" : ""}" data-act="buy" data-i="${s}" ${e.sold || !t.economy.canAfford(e.price) ? "disabled" : ""}>${e.sold ? "SOLD" : `◈ ${e.price}`}</button></div>`,
      )
      .join("")}</div>
      <div class="foot"><button class="btn" data-act="reroll">REROLL ◈ ${t.economy.price("reroll", t.currentNode().layer, t.masterRng)}</button><button class="btn primary" data-act="leave-shop">LEAVE</button></div></div>`;
  }
  _rest() {
    const t = this.game.data.economy.rest;
    return `<div class="panel"><h2>THE GREEN ROOM</h2><p>A cracked sofa and a working kettle. Take a moment.</p><div class="slot-grid">
      <button class="card pick" data-act="rest" data-o="heal"><b>Recover</b><p>Heal ${Math.round(t.healPct * 100)}% HP.</p></button>
      <button class="card pick" data-act="rest" data-o="focus"><b>Find the groove</b><p>+${t.focusFlow} FLOW.</p></button></div></div>`;
  }
  _event() {
    const t = this.game.eventInfo();
    return t.result
      ? `<div class="panel"><h2>${k(t.name)}</h2><p>${k(t.result.text)}</p><p class="muted">${k(t.result.log.join(" · ") || "—")}</p><button class="btn primary" data-act="event-leave">CONTINUE</button></div>`
      : `<div class="panel"><h2>${k(t.name)}</h2><p>${k(t.text)}</p><div class="stack">${t.options.map((e, s) => `<button class="card pick" data-act="event" data-i="${s}" ${e.cost?.chips && !this.game.economy.canAfford(e.cost.chips) ? "disabled" : ""}>${k(e.label)}</button>`).join("")}</div></div>`;
  }
  _extras() {
    const t = this.game.meta.state.stats;
    return `<div class="panel wide"><h2>AFTER THE LAST TRACK</h2><p>Campaign complete. No second zone is waiting behind the credits.</p><div class="stats"><div><b>${t.runs}</b><small>runs</small></div><div><b>${t.wins}</b><small>wins</small></div><div><b>${t.kills}</b><small>kills</small></div><div><b>${t.bestCombo ?? 0}</b><small>best combo</small></div><div><b>${t.fastestWin ? `${t.fastestWin}s` : "—"}</b><small>fastest win</small></div></div><button class="btn primary" data-act="close-overlay">BACK</button></div>`;
  }
  _ending() {
    const t = this.game.data.meta.ending;
    return `<div class="panel wide victory"><small>THE LAST TRACK</small><h1>THE SET IS OVER</h1>${t.map((e) => `<p>${k(e)}</p>`).join("")}<div class="card"><b>POST-RUN</b><p>New Game+ and optional challenge rules are available in the Safehouse. The story is complete; the basement remains yours to revisit.</p></div><button class="btn primary big" data-act="to-safehouse">RETURN TO SAFEHOUSE</button></div>`;
  }
  _results() {
    const t = this.game.state.run.outcome,
      e = t.stats;
    return `<div class="panel wide ${t.victory ? "victory" : "defeat"}"><h1>${t.victory ? "VICTORY" : "DEFEATED"}</h1>
      <p class="muted">${t.victory ? "The booth falls silent." : "The beat goes on without you. Your progress is kept."}</p>
      <div class="stats"><div><b>${e.roomsCleared}</b><small>rooms</small></div><div><b>${e.kills}</b><small>kills</small></div><div><b>${e.perfectDodges}</b><small>perfect dodges</small></div><div><b>${e.maxCombo}</b><small>max combo</small></div><div><b>${e.shiftsUsed}</b><small>shifts</small></div><div><b>${Math.round(e.time)}s</b><small>time</small></div></div>
      <h2 class="vinyl">+ ◉ ${t.vinyl} VINYL</h2>
      ${t.newLore.map((s) => `<div class="card"><small>ARCHIVE UNLOCKED</small><br><b>${k(s.title)}</b></div>`).join("")}
      ${t.victory ? '<button class="btn primary big" data-act="ending">VIEW ENDING</button>' : ""}<button class="btn" data-act="to-safehouse">RETURN TO SAFEHOUSE</button></div>`;
  }
  _inventory() {
    const t = this.game,
      e = t.inventory,
      s = e.getAllStats(),
      i = e.list(),
      o = (a) => `${Math.round(a * 100)}%`;
    return `<div class="panel wide"><h2>INVENTORY</h2><div class="cols"><div><h3>ITEMS</h3>${i.length ? i.map((a) => `<div class="card"><b>${k(a.def.name)}</b> ${a.type === "upgrade" ? `×${a.stacks}` : '<span class="tag">RELIC</span>'} ${F(a.def.tags)}<br><small>${k(a.def.desc)}</small></div>`).join("") : '<p class="muted">Nothing yet.</p>'}
      <h3>SYNERGIES</h3>${
        e
          .activeSynergies()
          .map(
            (a) =>
              `<div class="card"><b>${k(a.name)}</b><br><small>${k(a.desc)}</small></div>`,
          )
          .join("") || '<p class="muted">None active.</p>'
      }</div>
      <div><h3>STATS</h3><div class="card stat-list"><p>Max HP <b>${Math.round(s.maxHp)}</b></p><p>Damage <b>${o(s.damage)}</b></p><p>Attack speed <b>${o(s.attackSpeed)}</b></p><p>Move speed <b>${o(s.moveSpeed)}</b></p><p>Crit <b>${o(s.critChance)}</b> ×${s.critDamage.toFixed(2)}</p><p>FLOW gain <b>${o(s.flowGain)}</b></p><p>SHIFT duration <b>${o(s.shiftDuration)}</b></p><p>Armor <b>${o(s.armor)}</b></p></div></div></div>
      <button class="btn primary" data-act="close-overlay">BACK</button></div>`;
  }
  _pause() {
    return `<div class="panel center"><h2>PAUSED</h2><button class="btn primary big" data-act="resume">RESUME</button><button class="btn" data-act="inventory">INVENTORY</button><button class="btn" data-act="settings">SETTINGS</button><button class="btn danger" data-act="abandon">ABANDON RUN</button><p class="muted">Aim mode: ${this.game.aim.mode.toUpperCase()}</p></div>`;
  }
  _settings() {
    const t = this.game.settings;
    return `<div class="panel"><h2>SETTINGS</h2><div class="form">
      <label>Aiming<select data-set="aimMode"><option value="assist" ${t.aimMode === "assist" ? "selected" : ""}>Assisted</option><option value="manual" ${t.aimMode === "manual" ? "selected" : ""}>Manual (drag ATK / mouse)</option></select></label>
      <label>Touch control size <output>${Math.round(t.controlScale * 100)}%</output><input type="range" min="0.6" max="1.6" step="0.1" value="${t.controlScale}" data-set="controlScale"></label>
      <label>Touch control opacity <output>${Math.round(t.controlOpacity * 100)}%</output><input type="range" min="0.3" max="1" step="0.1" value="${t.controlOpacity}" data-set="controlOpacity"></label>
      <label class="chk"><input type="checkbox" data-set="leftHanded" ${t.leftHanded ? "checked" : ""}> Left-handed layout</label>
      <label class="chk"><input type="checkbox" data-set="hapticFeedback" ${t.hapticFeedback ? "checked" : ""}> Vibration</label>
      <label>Music <output>${Math.round(t.musicVolume * 100)}%</output><input type="range" min="0" max="1" step="0.1" value="${t.musicVolume}" data-set="musicVolume"></label>
      <label>Effects <output>${Math.round(t.sfxVolume * 100)}%</output><input type="range" min="0" max="1" step="0.1" value="${t.sfxVolume}" data-set="sfxVolume"></label>
      <label>Graphics<select data-set="quality">${["auto", "high", "medium", "low"].map((e) => `<option ${t.quality === e ? "selected" : ""}>${e}</option>`).join("")}</select></label>
      <p class="muted">Graphics now: ${this.perf.level} (${Math.round(this.perf.lastFps)} fps measured)</p></div>
      <button class="btn primary" data-act="close-overlay">BACK</button></div>`;
  }
  _input(t) {
    const c = t.target.closest("[data-challenge]");
    if (c) {
      this.game.meta.toggleChallenge(c.dataset.challenge);
      this.game.saveNow();
      this.render();
      return;
    }
    const n = t.target.closest("[data-ngplus]");
    if (n) {
      this.game.meta.setNgPlus(+n.value);
      this.game.saveNow();
      this.render();
      return;
    }
    const e = t.target.closest("[data-set]");
    if (!e) return;
    const s = e.dataset.set;
    let i =
      e.type === "checkbox"
        ? e.checked
        : e.type === "range"
          ? parseFloat(e.value)
          : e.value;
    (this.game.setSettings({ [s]: i }),
      this.touch.applySettings(this.game.settings),
      this.audio.setVolumes(
        this.game.settings.musicVolume,
        this.game.settings.sfxVolume,
      ),
      this.perf.setMode(this.game.settings.quality));
    const o = e.parentElement.querySelector("output");
    (o && (o.textContent = `${Math.round(i * 100)}%`),
      t.type === "change" && this.game.saveNow(),
      this.onSettings?.());
  }
  _click(t) {
    const e = t.target.closest("[data-act]");
    if (!e || e.disabled) return;
    (this.audio.init(), this.click());
    const s = this.game,
      i = e.dataset.act,
      o = e.dataset,
      a = () => this.render();
    switch (i) {
      case "play":
        s.state.setPhase("slots");
        break;
      case "to-menu":
        (s.saveNow(), s.state.setPhase("menu"));
        break;
      case "slot":
        (s.selectSlot(+o.slot),
          this.audio.setVolumes(s.settings.musicVolume, s.settings.sfxVolume),
          this.touch.applySettings(s.settings),
          this.perf.setMode(s.settings.quality),
          this.onSettings?.());
        break;
      case "del-slot":
        confirm("Delete this save permanently?") &&
          (s.saves.delete(+o.slot), a());
        break;
      case "tab":
        ((this.tab = o.tab), a());
        break;
      case "hub-room":
        ((this.tab = o.tab), a());
        break;
      case "weapon":
        (s.selectWeapon(o.id), a());
        break;
      case "shelter":
        (this._res(s.buyShelter(o.id)), a());
        break;
      case "unlock":
        (this._res(s.unlockWeapon(o.id)), a());
        break;
      case "buy-cos":
        (this._res(s.buyCosmetic(o.id)), a());
        break;
      case "equip":
        (s.equipCosmetic(o.id), a());
        break;
      case "start": {
        const n = this.screen.querySelector("[data-run-seed]")?.value.trim();
        s.startRun({ seed: n || null });
        break;
      }
      case "continue-menu": {
        const n = s.continueFromMenu();
        n.ok ||
          this.toast(
            n.reason === "multiple-runs"
              ? "Choose a save slot to continue."
              : "No interrupted run to continue.",
            "warn",
          );
        if (!n.ok && n.reason === "multiple-runs") s.state.setPhase("slots");
        break;
      }
      case "archive-menu":
        this.tab = "lore";
        s.state.setPhase("slots");
        this.toast("Select a save slot to open its Archive.");
        break;
      case "extras-menu":
        this.overlay = "extras";
        a();
        break;
      case "bar-talk": {
        const n = s.meta.talkBar(o.id);
        n.ok && this.toast(n.reply);
        n.ok && n.lore && this.toast(`Archive unlocked: ${n.lore.title}`);
        s.saveNow();
        a();
        break;
      }
      case "challenge":
        s.meta.toggleChallenge(o.id);
        s.saveNow();
        a();
        break;
      case "ngplus":
        s.meta.setNgPlus(+o.level);
        s.saveNow();
        a();
        break;
      case "ending":
        s.showEnding();
        break;
      case "continue": {
        const n = s.resumeRun();
        n.ok || this.toast(`Could not resume: ${n.reason}`, "warn");
        break;
      }
      case "node":
        s.selectNode(o.id);
        break;
      case "reward":
        s.chooseReward(+o.i);
        break;
      case "buy":
        (this._res(s.shopBuy(+o.i)), a());
        break;
      case "reroll":
        (this._res(s.shopReroll()), a());
        break;
      case "leave-shop":
        s.shopLeave();
        break;
      case "rest":
        s.rest(o.o);
        break;
      case "event":
        (this._res(s.eventChoose(+o.i)), a());
        break;
      case "event-leave":
        s.eventLeave();
        break;
      case "to-safehouse":
        s.returnToSafehouse();
        break;
      case "inventory":
        ((this.overlay = "inventory"), a());
        break;
      case "settings":
        ((this.overlay = "settings"), a());
        break;
      case "close-overlay":
        ((this.overlay = null),
          s.state.phase === "room" ? this.showPause() : a());
        break;
      case "pause":
        this.onPause?.();
        break;
      case "resume":
        this.onPause?.();
        break;
      case "abandon":
        confirm("Abandon this run? You keep earned Vinyl.") &&
          (this.hidePause(), s.abandonRun());
        break;
      case "hud-shift":
        this.onIntent?.("shift");
        break;
      case "hud-cycle":
        this.onIntent?.("cycle");
        break;
    }
  }
  _res(t) {
    t &&
      t.ok === !1 &&
      this.toast(
        `Not possible: ${String(t.reason ?? "unavailable").replace(/-/g, " ")}`,
        "warn",
      );
  }
}
const G = {
  menu: { bpm: 92, bass: [0, 0, 7, 5], arp: !1, filter: 900 },
  room: { bpm: 118, bass: [0, 0, 3, 5, 0, 0, 7, 5], arp: !1, filter: 1400 },
  boss: { bpm: 132, bass: [0, 3, 0, 6, 0, 3, 7, 6], arp: !0, filter: 2200 },
  gravity: { bpm: 106, bass: [0, -5, 0, -7], arp: !1, filter: 600 },
  sync: { bpm: 120, bass: [0, 0, 0, 0, 7, 7, 5, 5], arp: !0, filter: 2600 },
  rubble: { bpm: 124, bass: [0, 0, 5, 3], arp: !1, filter: 1100 },
  chain: { bpm: 130, bass: [0, 12, 0, 10, 0, 8, 0, 7], arp: !0, filter: 3400 },
  danger: { bpm: 120, bass: [0, 1, 0, 1, 0, 6, 0, 5], arp: !0, filter: 1800 },
};
class ie {
  constructor() {
    ((this.ctx = null),
      (this.music = 0.5),
      (this.sfxVol = 0.7),
      (this.track = null),
      (this.step = 0),
      (this.nextT = 0),
      (this.timer = null),
      (this.noiseBuf = null),
      (this.enabled = !0),
      (this.last = {}));
  }
  init() {
    if (this.ctx) return (this.ctx.resume?.(), !0);
    const t = window.AudioContext || window.webkitAudioContext;
    if (!t) return ((this.enabled = !1), !1);
    ((this.ctx = new t()),
      (this.master = this.ctx.createGain()),
      this.master.connect(this.ctx.destination),
      (this.musicGain = this.ctx.createGain()),
      this.musicGain.connect(this.master),
      (this.sfxGain = this.ctx.createGain()),
      this.sfxGain.connect(this.master),
      (this.lp = this.ctx.createBiquadFilter()),
      (this.lp.type = "lowpass"),
      (this.lp.frequency.value = 1400),
      this.lp.connect(this.musicGain));
    const e = this.ctx.sampleRate * 0.5,
      s = this.ctx.createBuffer(1, e, this.ctx.sampleRate),
      i = s.getChannelData(0);
    for (let o = 0; o < e; o++) i[o] = Math.random() * 2 - 1;
    return (
      (this.noiseBuf = s),
      this.setVolumes(this.music, this.sfxVol),
      this.curKey && this.play(this.curKey),
      !0
    );
  }
  setVolumes(t, e) {
    ((this.music = t),
      (this.sfxVol = e),
      this.ctx &&
        ((this.musicGain.gain.value = t * 0.5),
        (this.sfxGain.gain.value = e * 0.8)));
  }
  suspend() {
    this.ctx?.suspend?.();
  }
  resume() {
    this.ctx?.resume?.();
  }
  bind(t) {
    const e = (s, i) => t.on(s, i);
    (e("attack:start", (s) =>
      this.sfx(
        s.family === "gun" ? "shoot" : s.family === "heavy" ? "slam" : "swing",
      ),
    ),
      e("enemy:hit", (s) => this.sfx(s.crit ? "crit" : "hit")),
      e("enemy:killed", (s) => !s.silent && this.sfx("kill")),
      e("player:hit", () => this.sfx("hurt")),
      e("dodge:start", () => this.sfx("dodge")),
      e("dodge:perfect", () => this.sfx("perfect")),
      e("fx:explosion", () => this.sfx("boom")),
      e("fx:bassdrop", () => this.sfx("drop")),
      e("pickup:collected", () => this.sfx("pickup")),
      e("enemy:windup", () => this.sfx("warn")),
      e("boss:phase", () => this.sfx("drop")),
      e("room:cleared", () => this.sfx("clear")),
      e("shift:start", (s) => {
        (this.sfx("shift"), this.play(s.music.key));
      }),
      e("shift:end", () => this.play(this.base ?? "room")),
      e("shift:denied", () => this.sfx("deny")));
  }
  play(t) {
    ((this.curKey = t),
      t !== "gravity" &&
        t !== "sync" &&
        t !== "rubble" &&
        t !== "chain" &&
        t !== "danger" &&
        (this.base = t),
      (this.track = G[t] ?? G.room),
      this.lp &&
        this.ctx &&
        this.lp.frequency.setTargetAtTime(
          this.track.filter,
          this.ctx.currentTime,
          0.1,
        ),
      !(!this.ctx || this.timer) &&
        ((this.nextT = this.ctx.currentTime + 0.05),
        (this.timer = setInterval(() => this._schedule(), 40))));
  }
  stopMusic() {
    (clearInterval(this.timer), (this.timer = null));
  }
  _schedule() {
    const t = this.ctx;
    for (; this.nextT < t.currentTime + 0.15;) {
      const e = this.track,
        s = 60 / e.bpm / 2,
        i = this.step++;
      (i % 4 === 0 && this._kick(this.nextT),
        i % 2 === 1 && this._hat(this.nextT, i % 4 === 3 ? 0.18 : 0.1),
        i % 2 === 0 &&
          this._bass(
            this.nextT,
            41 * 2 ** (e.bass[((i / 2) % e.bass.length) | 0] / 12),
            s * 1.6,
          ),
        e.arp &&
          this._arp(
            this.nextT,
            220 * 2 ** ([0, 3, 7, 10, 12, 10, 7, 3][i % 8] / 12),
            s * 0.8,
          ),
        (this.nextT += s));
    }
  }
  _osc(t, e, s, i, o, a, n) {
    const r = this.ctx.createOscillator(),
      l = this.ctx.createGain();
    ((r.type = t),
      r.frequency.setValueAtTime(e, s),
      n && r.frequency.exponentialRampToValueAtTime(n, s + i),
      l.gain.setValueAtTime(o, s),
      l.gain.exponentialRampToValueAtTime(1e-4, s + i),
      r.connect(l),
      l.connect(a),
      r.start(s),
      r.stop(s + i + 0.02));
  }
  _noise(t, e, s, i, o = 6e3) {
    const a = this.ctx.createBufferSource(),
      n = this.ctx.createGain(),
      r = this.ctx.createBiquadFilter();
    ((a.buffer = this.noiseBuf),
      (r.type = "highpass"),
      (r.frequency.value = o),
      n.gain.setValueAtTime(s, t),
      n.gain.exponentialRampToValueAtTime(1e-4, t + e),
      a.connect(r),
      r.connect(n),
      n.connect(i),
      a.start(t),
      a.stop(t + e + 0.02));
  }
  _kick(t) {
    this._osc("sine", 150, t, 0.18, 0.9, this.musicGain, 40);
  }
  _hat(t, e) {
    this._noise(t, 0.05, e, this.musicGain, 7e3);
  }
  _bass(t, e, s) {
    this._osc("sawtooth", e, t, s, 0.35, this.lp);
  }
  _arp(t, e, s) {
    this._osc("square", e, t, s, 0.08, this.lp);
  }
  sfx(t) {
    if (!this.ctx || !this.enabled) return;
    const e = this.ctx.currentTime;
    if (this.last[t] && e - this.last[t] < 0.04) return;
    this.last[t] = e;
    const s = this.sfxGain,
      i = e;
    switch (t) {
      case "swing":
        this._noise(i, 0.09, 0.25, s, 1800);
        break;
      case "shoot":
        this._osc("square", 700, i, 0.1, 0.2, s, 180);
        break;
      case "slam":
        (this._osc("sine", 120, i, 0.25, 0.6, s, 40),
          this._noise(i, 0.12, 0.3, s, 800));
        break;
      case "hit":
        this._osc("triangle", 260, i, 0.08, 0.35, s, 120);
        break;
      case "crit":
        this._osc("sawtooth", 520, i, 0.14, 0.35, s, 200);
        break;
      case "kill":
        this._osc("sawtooth", 330, i, 0.22, 0.3, s, 60);
        break;
      case "hurt":
        this._osc("sawtooth", 160, i, 0.3, 0.5, s, 50);
        break;
      case "dodge":
        this._noise(i, 0.12, 0.2, s, 3e3);
        break;
      case "perfect":
        (this._osc("sine", 880, i, 0.25, 0.4, s, 1760),
          this._osc("sine", 1320, i + 0.05, 0.25, 0.3, s));
        break;
      case "boom":
        (this._osc("sine", 90, i, 0.4, 0.7, s, 30),
          this._noise(i, 0.3, 0.4, s, 400));
        break;
      case "drop":
        this._osc("sine", 200, i, 0.6, 0.8, s, 25);
        break;
      case "pickup":
        (this._osc("square", 880, i, 0.06, 0.12, s),
          this._osc("square", 1320, i + 0.05, 0.08, 0.12, s));
        break;
      case "warn":
        this._osc("square", 440, i, 0.05, 0.08, s);
        break;
      case "clear":
        (this._osc("triangle", 523, i, 0.2, 0.3, s),
          this._osc("triangle", 784, i + 0.12, 0.35, 0.3, s));
        break;
      case "shift":
        (this._osc("sawtooth", 80, i, 0.8, 0.5, s, 640),
          this._noise(i, 0.6, 0.2, s, 2e3));
        break;
      case "deny":
        this._osc("square", 120, i, 0.12, 0.2, s);
        break;
      case "ui":
        this._osc("triangle", 600, i, 0.05, 0.2, s);
        break;
    }
  }
}
const ae = () => new Promise((h) => requestAnimationFrame(() => h()));
function oe() {
  try {
    const h = window.localStorage;
    return (h.setItem("__dd_probe", "1"), h.removeItem("__dd_probe"), h);
  } catch {
    return new X();
  }
}
async function ne() {
  const h = document.getElementById("loading"),
    t = h.querySelector("i"),
    e = h.querySelector("p"),
    s = [],
    i = {},
    o = (v, x) => s.push([v, x]);
  (o("Validating game data", () => {
    i.game = new Yt({ storage: oe() });
  }),
    o("Detecting platform", () => {
      ((i.mobile = new Jt({ window, document })),
        (i.perf = new Zt({ config: i.game.data.config, bus: i.game.bus })),
        document.body.classList.toggle("touch", i.mobile.isTouchDevice()));
    }),
    o("Preparing renderer", () => {
      i.renderer = new te({
        canvas: document.getElementById("game"),
        game: i.game,
        perf: i.perf,
      });
    }),
    o("Wiring input", () => {
      ((i.input = new zt()),
        i.input.attach({
          keyTarget: window,
          pointerTarget: document.getElementById("game"),
          toWorld: (v, x) => i.renderer.toWorld(v, x),
        }),
        (i.touch = new Xt({
          root: document.getElementById("touch"),
          input: i.input,
          onHaptic: (v) => {
            i.game.settings.hapticFeedback && i.mobile.vibrate(v);
          },
        })));
    }),
    o("Preparing audio", () => {
      ((i.audio = new ie()), i.audio.bind(i.game.bus));
    }),
    o("Building interface", () => {
      i.ui = new se({
        game: i.game,
        root: document.getElementById("ui"),
        audio: i.audio,
        perf: i.perf,
        touch: i.touch,
        mobile: i.mobile,
      });
    }));
  for (let v = 0; v < s.length; v++)
    ((e.textContent = s[v][0] + "…"),
      s[v][1](),
      (t.style.width = `${Math.round(((v + 1) / s.length) * 100)}%`),
      await ae());
  const {
    game: a,
    mobile: n,
    perf: r,
    renderer: l,
    input: c,
    touch: d,
    audio: f,
    ui: p,
  } = i;
  (d.applySettings(a.settings),
    (p.onIntent = (v) => c.trigger(v)),
    (p.onSettings = () => {
      l.resize();
    }));
  const u = () => {
    if (!(a.state.phase !== "room" || p.blocking))
      if (a.state.paused) {
        if (p.overlay) {
          ((p.overlay = null), p.showPause());
          return;
        }
        (a.state.setPaused(!1), p.hidePause(), f.resume());
      } else (a.state.setPaused(!0), p.showPause());
  };
  ((p.onPause = u),
    n.onVisibility((v) => {
      v
        ? (a.onSuspend(),
          a.state.paused && p.showPause(),
          f.suspend(),
          r.resetSamples())
        : (f.resume(), (y = performance.now()));
    }),
    n.onResize(() => {
      (l.resize(),
        n.isTouchDevice() &&
          n.isPortrait() &&
          a.state.phase === "room" &&
          !a.state.paused &&
          u());
    }),
    a.bus.on("perf:quality", () => l.resize()),
    window.addEventListener("pointerdown", () => f.init(), { once: !0 }),
    document.addEventListener("visibilitychange", () => {}),
    n.lockLandscape(),
    a.bus.on("phase:changed", (v) => {
      v.phase === "room" && n.requestWakeLock();
    }));
  const m = a.data.config.loop.fixedStep;
  let y = performance.now(),
    b = 0;
  const S = (v) => {
    const x = v - y;
    ((y = v), r.record(x));
    const $ = Math.min(x / 1e3, 0.1),
      C = c.poll(a.combat.player);
    if (
      (C.pause && u(),
      C.aimToggle &&
        (a.setSettings({ aimMode: a.aim.toggleMode() }),
        d.applySettings(a.settings),
        p.toast(`Aim mode: ${a.aim.mode.toUpperCase()}`)),
      a.state.phase === "room" &&
        !a.state.paused &&
        !p.blocking &&
        !document.hidden)
    ) {
      b += $;
      let B = !0;
      for (; b >= m;)
        (a.update(m, C),
          B && ((C.dodge = C.ability = C.shift = C.cycle = !1), (B = !1)),
          (b -= m));
    } else b = 0;
    (p.tick($),
      l.tick(a.state.paused ? 0 : $),
      l.draw(),
      a.state.phase === "room" && p.updateHud(),
      requestAnimationFrame(S));
  };
  (h.classList.add("done"),
    setTimeout(() => h.remove(), 600),
    a.boot(),
    requestAnimationFrame(S),
    (window.__DEADBEAT__ = { game: a, perf: r, ui: p }));
}
ne().catch((h) => {
  console.error(h);
  const t = document.getElementById("loading");
  t &&
    (t.innerHTML = `<p style="max-width:80vw;text-align:center">DEADBEAT DISCO failed to start:<br><code>${String(h.message || h).slice(0, 300)}</code></p>`);
});
