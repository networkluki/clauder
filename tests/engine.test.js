/* Unit tests for engine.js (pure functions). Run: node --test */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const CL = require("../engine.js");

const NOW = new Date(2026, 11, 16); // fixed date for countdowns
const intent = q => CL.intent(q, NOW);

test("calculator: precedence, power, functions, factorial", () => {
  assert.equal(CL.calc("12*(3+4)^2"), 588);
  assert.equal(CL.calc("2^3^2"), 512);
  assert.equal(CL.calc("-2^2"), -4);
  assert.equal(CL.tidy(CL.calc("sqrt(16)+2pi")), CL.tidy(4 + 2 * Math.PI));
  assert.equal(CL.calc("5!"), 120);
  assert.equal(CL.calc("50%"), 0.5);
  assert.equal(CL.calc("3,5*2"), 7);
});

test("calculator: rejects non-expressions", () => {
  for (const q of ["070 123 45 67", "2024-12-24", "42", "covid-19", "hello", "1/0", "171!"]) assert.equal(CL.calc(q), null, q);
});

test("unit conversion and currency detection", () => {
  assert.deepEqual(intent("5 km i miles"), { type: "convert", n: 5, from: "km", to: "mi", kind: "len", value: 3.10685596119 });
  assert.equal(intent("100 °f i c").value, 37.7777777778);
  assert.deepEqual(intent("100 usd i sek"), { type: "currency", n: 100, from: "USD", to: "SEK" });
  assert.equal(intent("5 pund i kg").type, "convert");
  assert.equal(intent("10 pund i kr").from, "GBP");
  assert.equal(intent("5 km i kg"), null);
});

test("colour: hex codes yes, ordinary words no", () => {
  assert.deepEqual(intent("#abc"), { type: "color", hex: "#aabbcc" });
  assert.deepEqual(intent("c0ffee"), { type: "color", hex: "#c0ffee" });
  assert.equal(intent("rgb(255, 0, 128)").hex, "#ff0080");
  for (const q of ["add", "bad", "bed", "decade", "facade", "deface", "123456"]) assert.equal(intent(q), null, q);
});

test("dice: explicit counts and common dice only", () => {
  assert.deepEqual(intent("3d6"), { type: "dice", n: 3, sides: 6 });
  assert.deepEqual(intent("d20"), { type: "dice", n: 1, sides: 20 });
  assert.equal(intent("d3"), null);
  assert.equal(intent("kasta tärning").type, "dice");
});

test("random: bounded ranges only (no endless rejection sampling)", () => {
  assert.deepEqual(intent("slumpa 1-100"), { type: "random", a: 1, b: 100 });
  assert.deepEqual(intent("random 10 to -5"), { type: "random", a: -5, b: 10 });
  assert.equal(intent("random 1-99999999999"), null);
  assert.equal(intent("random 0-4294967295").type, "random");
  assert.equal(intent("random 0-4294967296"), null);
});

test("time and weather", () => {
  assert.deepEqual(intent("tid i new york"), { type: "time", place: "new york" });
  assert.deepEqual(intent("time travel"), { type: "time", place: "travel", loose: true });
  assert.deepEqual(intent("väder i lund"), { type: "weather", place: "lund" });
  assert.deepEqual(intent("london weather"), { type: "weather", place: "london" });
});

test("countdown", () => {
  const j = intent("dagar till julafton");
  assert.equal(j.type, "countdown");
  assert.equal(j.days, 8);
  assert.equal(intent("days until new year").days, 16);
  assert.equal(intent("dagar till midsommar").date.getDay(), 5);
});

test("define, coin, password, uuid", () => {
  assert.deepEqual(intent("vad betyder hygge"), { type: "define", word: "hygge" });
  assert.deepEqual(intent("what does serendipity mean?"), { type: "define", word: "serendipity" });
  assert.equal(intent("singla slant").type, "coin");
  assert.equal(intent("lösenord").type, "password");
  assert.equal(intent("uuid").type, "uuid");
});

test("bangs", () => {
  assert.deepEqual(CL.parseBang("!gh three.js"), { name: "GitHub", url: "https://github.com/search?q=three.js", query: "three.js" });
  assert.equal(CL.parseBang("katt !w", "en").url, "https://en.wikipedia.org/w/index.php?search=katt");
  assert.equal(CL.parseBang("!nope x"), null);
  assert.equal(CL.parseBang("x !important"), null);
});

test("BM25 index: ranking, prefixes, compounds, typos, suggestions", () => {
  const idx = CL.buildIndex([
    { title: "Brandväggsspelet", desc: "Ett spel om nätverk", text: "Lär dig nftables genom att spela", url: "a" },
    { title: "Schack", desc: "Spela schack", text: "Ett klassiskt brädspel", url: "b" },
    { title: "Solsystemet", desc: "Planeter", text: "Solen och planeterna i solsystemet", url: "c" }
  ]);
  assert.equal(CL.search(idx, "schack")[0].doc.url, "b");
  assert.equal(CL.search(idx, "sols")[0].doc.url, "c");      // prefix
  assert.equal(CL.search(idx, "spelet")[0].doc.url, "a");    // inside a compound
  assert.equal(CL.search(idx, "schakc")[0].doc.url, "b");    // one typo
  assert.deepEqual(CL.search(idx, ""), []);
  assert.equal(CL.suggest(idx, "solsystemt"), "solsystemet");
  assert.equal(CL.suggest(idx, "schack"), null);
});

test("snippet centres on the first match", () => {
  const s = CL.snippet("a ".repeat(100) + "målet finns här " + "b ".repeat(100), ["målet"]);
  assert.match(s, /^… .*målet/);
});

test("edit distance counts a swap of neighbours as one edit", () => {
  assert.equal(CL.lev("schack", "schakc"), 1);
  assert.equal(CL.lev("kitten", "sitting"), 3);
  assert.equal(CL.lev("", "abc"), 3);
  assert.equal(CL.lev("abc", "abc"), 0);
  assert.equal(CL.lev("ca", "abc"), 3); // OSA, not unrestricted Damerau
});

test("hexInfo", () => {
  assert.deepEqual(CL.hexInfo("#ffffff"), { r: 255, g: 255, b: 255, h: 0, s: 0, l: 100, text: "#000" });
  assert.equal(CL.hexInfo("#000000").text, "#fff");
});

// Written by Luki Hackwell
