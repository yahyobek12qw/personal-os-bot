import assert from "node:assert/strict";
import { norm, qadamTop, oxirgiQadam } from "../lib/qadam.ts";

// #1084 (2026-12-24): natija qayta yuborilganda jurnalga matn = null yozuvlar tushgan va xabar yasash yiqilgan
const log = [
  { matn: "Ssenariyni o'qish", vaqt: "2026-12-24T07:04:58Z" },
  { matn: "Render ketmoqda", vaqt: "2026-12-24T07:28:27Z" },
  { matn: null, vaqt: "2026-12-24T07:29:52Z" },
];

assert.equal(norm(null), "");
assert.equal(norm(undefined), "");
assert.equal(norm("  O‘qish  VA  yozish "), "o'qish va yozish");
assert.equal(qadamTop(log, "render ketmoqda")?.vaqt, "2026-12-24T07:28:27Z");
assert.equal(qadamTop(log, "Tekshiruv"), undefined);
assert.equal(qadamTop(log, ""), undefined);
assert.equal(oxirgiQadam(log), "Render ketmoqda");
assert.equal(oxirgiQadam([]), null);

console.log("OK: qadam tekshiruvlari o'tdi");
