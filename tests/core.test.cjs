const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

let source = fs.readFileSync("src/game.js", "utf8");
source = source.replace(/^\(function \(\) \{[\s\S]*?\}\)\(\);\s*/, "");
source = source.replace(/ne\(\)\.catch\([\s\S]*?\);\s*$/, "");
source +=
  "\nglobalThis.__api = {K, mt, gt, pt, Ht, Ft, At, It, vt, X, Ut, Yt, Wt, Dt, R, Kt, N, H, se};";
const sandbox = {
  console,
  Math,
  performance: { now: () => 1 },
  setTimeout,
  clearTimeout,
};
vm.runInNewContext(source, sandbox, { timeout: 10000 });
const { K, mt, Ht, Ft, At, A, vt, X, Ut, R, Kt, N, H, se } = sandbox.__api;

assert.equal(mt(K).length, 0, "data registry validates");
assert.equal(
  Object.keys(K.rooms).length,
  12,
  "all twelve room templates present",
);
assert.equal(Object.keys(K.weapons).length, 3, "three weapons present");
assert.equal(Object.keys(K.modifiers).length, 5, "five modifiers present");
assert.equal(
  K.meta.lore.length,
  7,
  "original lore and ending fragments retained",
);
assert.equal(K.meta.zones[0].status, "playable");
assert.equal(K.meta.ending.length, 4);
const hubMarkup = se.prototype._hubMap.call({});
assert.equal(
  (hubMarkup.match(/data-act="hub-room"/g) ?? []).length,
  7,
  "hub renders seven interactive rooms",
);
for (const room of [
  "Salón",
  "Espejo",
  "Cocina",
  "Taller",
  "Atrio (zorro)",
  "Tienda",
  "Pasillo + Grieta",
])
  assert.ok(hubMarkup.includes(room), `hub includes ${room}`);
assert.ok(
  hubMarkup.includes('data-tab="run"'),
  "atrium leads to the descent UI",
);

const genA = new Ht(K);
const genB = new Ht(K);
const dungeonA = genA.generate("123456");
const dungeonB = genB.generate("123456");
assert.deepEqual(
  JSON.parse(JSON.stringify(dungeonA)),
  JSON.parse(JSON.stringify(dungeonB)),
  "seeded dungeon generation is deterministic",
);
assert.equal(dungeonA.layers.length, 8, "campaign contains eight layers");
assert.ok(
  Object.values(dungeonA.nodes).some((n) => n.type === "boss"),
  "campaign reaches a boss node",
);

const bus = { emit() {} };
const inv = new Ft({ data: K, bus });
inv.setWeaponFamily("blade");
assert.equal(inv.add("serrated_grooves").ok, true);
assert.equal(
  inv.getAllStats().damage > K.statDefaults.damage,
  true,
  "upgrade changes live stat",
);
assert.equal(inv.add("overclocked_coil").reason, "wrong-weapon-family");
assert.equal(inv.add("cracked_mirrorball").ok, true);
assert.equal(inv.add("cracked_mirrorball").reason, "max-stacks");
const serialized = inv.serialize();
const inv2 = new Ft({ data: K, bus });
inv2.restore(serialized);
assert.equal(
  inv2.stacks("serrated_grooves"),
  1,
  "inventory restores from serialized save",
);

const flow = {
  value: 100,
  consume(n) {
    if (this.value < n) return false;
    this.value -= n;
    return true;
  },
};
const shift = new At({ bus, config: K.config, data: K, flow, stats: () => 1 });
assert.equal(shift.canActivate(), true);
const mockCombat = { arena: {} };
assert.equal(shift.activate(mockCombat).ok, true);
assert.equal(shift.active, true);
shift.end(mockCombat);
assert.equal(shift.active, false);
shift.disabled = true;
assert.equal(
  shift.canActivate(),
  false,
  "challenge can disable shift deliberately",
);

const state = new vt(bus);
state.setPhase("menu");
assert.equal(state.phase, "menu");
assert.throws(() => state.setPhase("impossible"), /Unknown phase/);

const storage = new X();
const saveManager = new Ut({ storage, data: K, now: () => 1234 });
const fresh = saveManager.load(0);
assert.equal(fresh.status, "new");
const payload = R(K, 1234);
payload.meta.vinyl = 77;
assert.equal(saveManager.save(0, payload).ok, true);
assert.equal(
  saveManager.load(0).save.meta.vinyl,
  77,
  "slot round-trip persists meta",
);
for (const slot of [1, 2])
  assert.equal(
    saveManager.save(slot, R(K, 1234)).ok,
    true,
    `slot ${slot + 1} can be written`,
  );
assert.equal(
  saveManager.listSlots().filter((s) => s.exists).length,
  3,
  "all three slots usable",
);
saveManager.delete(0);
assert.equal(
  saveManager.load(0).status,
  "new",
  "slot can be deleted and reused",
);
const freshState = H.defaultState(K);
const meta = new H({ data: K, bus });
assert.equal(meta.talkBar("resident").ok, true, "BAR topic is actionable");
assert.equal(meta.talkBar("resident").reason, "already-talked");
assert.equal(meta.toggleChallenge("deadbeat").ok, true);
assert.equal(meta.setNgPlus(1).reason, "locked");
meta.recordRun({
  vinyl: 0,
  victory: true,
  stats: {
    kills: 0,
    shiftsUsed: 0,
    roomsCleared: 8,
    bossKilled: true,
    maxCombo: 0,
    time: 300,
  },
});
assert.equal(meta.setNgPlus(1).ok, true, "victory unlocks NG+");
freshState.vinyl = 23;
assert.equal(
  N(
    Kt(
      {
        version: 1,
        meta: freshState,
        settings: { ...K.config.defaults.settings },
        run: null,
      },
      K,
    ),
    K,
  ).ok,
  true,
);
assert.equal(
  N({ version: 1, meta: { vinyl: -1 }, settings: {}, run: null }, K).ok,
  false,
  "invalid/corrupt save payload rejected",
);

const campaignGenerator = new Ht(K);
for (let seed = 0; seed < 100; seed++) {
  const dungeon = campaignGenerator.generate(String(seed));
  assert.equal(dungeon.layers.length, 8);
  assert.ok(Object.values(dungeon.nodes).some((n) => n.type === "boss"));
}
console.log(
  "Core tests passed: data, seven-room safehouse hub, 100 seeded campaigns, inventory/progression, shift lifecycle, state validation, save-slot round-trip/delete/corruption checks.",
);
