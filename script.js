"use strict";
// Пример 8.1 и задания 8.1–8.75. В каждой строке A, B′, B″ и C.
const data = [
  [
    0, 0, -1, 1, -1, 0, 1, -2, 1, 0, 1, 0, 5, 1, -1, -9, 9, 27, 15, -20, 20, 2,
    1, 3, -2, 0,
  ],
  [
    0, 1, -5, 3, 0, 0, 0, 2, 7, 1, 1, 0, 4, -7, 0, 6, 96, 24, 18, -18, 54, -3,
    0, -2, 5, -3,
  ],
  [
    -8, 1, 0, 11, 0, 7, 0, 0, 12, 1, 3, 0, 1, -7, 0, 55, 233, 27, 40, -36, 12,
    1, 3, 1, 4, -2,
  ],
  [
    0, 1, 0, 1, -1, 0, 0, 1, 16, 3, 1, 0, 0, -5, 2, 3, 162, 14, 6, -54, 6, -2,
    2, -1, 2, -3,
  ],
  [
    1, 0, -3, 0, 1, 0, 0, 7, 1, -5, 0, 1, 1, 0, 1, 8, 56, 32, 18, -48, 30, 1, 5,
    3, 3, 3,
  ],
  [
    0, -6, 1, 0, 1, 1, 1, 0, 0, 0, 0, -3, 0, 1, 4, 1, 5, 25, -6, 48, -48, 5, 5,
    5, -3, 1,
  ],
  [
    -5, 1, 0, 1, 0, 6, 1, 0, 0, 1, 3, 4, 1, 0, 0, 4, 36, 39, 12, -18, 54, -2,
    -3, 2, 3, 1,
  ],
  [
    0, 1, 0, 3, -10, 1, 0, 0, -1, 13, 0, 0, 1, 7, 6, 27, 117, 151, -18, 18, -18,
    3, 0, 0, -3, 2,
  ],
  [
    1, 0, 0, 1, -5, 1, 0, 1, 0, 10, 5, 1, 0, 0, -3, 2, 70, 32, -24, 24, -48, 5,
    4, 4, -3, -3,
  ],
  [
    -14, 0, 5, 0, 1, 6, 0, -5, 1, 0, 11, 1, 10, 0, 0, 45, 30, 285, 6, -42, 24,
    -2, -3, 1, 4, 5,
  ],
  [
    1, -6, 0, 17, 0, 0, 10, 0, -3, 1, 0, 4, 1, -7, 0, 136, 128, 28, -24, 12, -6,
    4, 5, -2, -2, -1,
  ],
  [
    0, 1, 1, 0, -10, 1, 2, 0, 0, 9, 0, 5, 0, 1, 8, 7, 72, 93, -18, 18, -42, -1,
    4, 4, -1, -2,
  ],
  [
    2, 1, 0, 7, 0, 2, 0, 1, -1, 0, 1, 0, 0, -4, 1, 35, 11, 2, -12, 6, -30, -1,
    4, 3, 0, 1,
  ],
  [
    0, -3, 1, 0, 2, 1, 1, 0, 0, 4, 0, 7, 0, 1, -27, 4, 64, 63, -6, 54, -48, -3,
    0, -1, 3, 0,
  ],
  [
    0, 1, -2, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 2, 3, -6, 6, -12, 3, 2, -1,
    4, -1,
  ],
  [
    -14, 1, 3, 0, 0, 7, 0, -4, 0, 1, 13, 0, 4, 1, 0, 18, 21, 119, 24, -48, 24,
    -2, 0, 4, 5, 3,
  ],
  [
    19, 0, 0, 1, -10, 1, 0, 1, 0, 3, -17, 1, 0, 0, 3, 152, 75, 21, 6, -36, 12,
    5, 2, 4, -1, -1,
  ],
  [
    1, -7, 0, 1, 0, -1, 2, 1, 0, 0, 5, 3, 0, 0, 1, 2, 6, 48, -24, 42, -6, 0, 4,
    2, 2, 1,
  ],
  [
    0, 1, -4, 1, 0, 1, -1, 2, 0, 0, 0, 1, 1, 0, 1, 9, 18, 24, 12, -42, 6, 3, 0,
    5, 2, 5,
  ],
  [
    0, 1, -2, 15, 0, 0, 0, 5, -1, 1, 1, 0, 1, -10, 0, 135, 64, 3, -12, 36, -48,
    2, 3, -1, 2, -1,
  ],
  [
    0, 0, -3, 2, 1, 1, 0, 3, -4, 0, 0, 1, 7, 5, 0, 14, 3, 93, -6, 36, -48, 1,
    -2, 5, 4, 0,
  ],
  [
    1, -4, 0, 0, 13, 0, 10, 0, 1, 7, 0, 3, 1, 0, -13, 117, 221, 21, 18, -12, 36,
    1, -1, 5, 3, 4,
  ],
  [
    -1, 0, 1, 3, 0, 3, 1, 0, -1, 0, 2, 0, 0, -3, 1, 18, 26, 8, -6, 30, -18, -3,
    1, 2, 5, 3,
  ],
  [
    1, 11, -2, 0, 0, 0, -2, 9, 0, 1, 0, -5, 1, 1, 0, 88, 79, 4, 24, -24, 6, 4,
    -1, 0, -2, 5,
  ],
  [
    0, 1, -7, 0, 1, 0, 0, 9, 1, -2, 1, 0, 19, 0, 8, 7, 81, 281, -6, 18, -54, 2,
    -1, 5, 4, 2,
  ],
  [
    -1, 1, 0, 0, 4, 1, 0, 0, 1, 0, 1, 0, 1, 0, -4, 16, 8, 4, -6, 30, -54, 2, -1,
    -1, 2, 5,
  ],
  [
    -1, 8, 1, 0, 0, 1, 1, 0, 1, 0, 1, -11, 0, 0, 1, 64, 17, 5, -18, 24, -48, 5,
    5, 1, 4, 2,
  ],
  [
    0, 1, 4, 0, -1, 0, 0, 1, 1, 3, 1, 0, -3, 0, 1, 12, 16, 2, 18, -48, 12, 2, 3,
    0, 5, 5,
  ],
  [
    1, 0, 0, 1, -2, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 2, 2, 5, 40, -54, 12, -3, -1,
    0, 3, 4,
  ],
  [
    0, 1, -3, 1, 0, 0, 8, 1, 0, 1, 1, -20, 13, 0, 0, 1, 133, 117, -18, 30, -30,
    -2, -2, 4, 4, -2,
  ],
  [
    0, 1, -14, 3, 0, 1, 0, 9, -10, 0, 0, 0, 11, 10, 1, 18, 27, 233, -24, 36,
    -24, 4, 2, -2, 0, -3,
  ],
  [
    0, 0, 1, 1, -1, 1, 0, -1, 0, 2, 0, 1, 1, 0, 0, 1, 2, 2, 24, -30, 42, 4, 1,
    -3, -1, 0,
  ],
  [
    -2, 19, 0, 0, 1, 8, -5, 0, 1, 0, 3, -11, 1, 0, 0, 171, 97, 9, 18, -12, 12,
    3, 5, 3, 5, 3,
  ],
  [
    1, 0, -3, 13, 0, 0, 1, 9, 14, 0, 0, 0, 1, -18, 1, 91, 257, 9, -12, 42, -30,
    -2, 0, -1, -1, 5,
  ],
  [
    -7, 0, 0, 1, 1, 12, 1, 0, 0, 5, -4, 0, 1, 0, 3, 1, 108, 20, -24, 36, -24, 2,
    -3, 4, -1, 0,
  ],
  [
    -13, 1, 8, 0, 0, 3, 0, 10, 1, 0, 8, 0, -19, 0, 1, 8, 164, 72, 12, -48, 48,
    2, 5, 2, 4, 3,
  ],
  [
    0, 5, 1, 0, -12, 0, -3, 0, 1, 2, 1, 1, 0, 0, 5, 45, 6, 83, -12, 18, -30, -2,
    4, 0, -3, -1,
  ],
  [
    2, 1, 7, 0, 0, 1, 0, 0, 0, 1, 1, 0, -5, 1, 0, 42, 7, 2, -18, 6, -24, -1, 2,
    2, 0, -3,
  ],
  [
    -16, 7, 1, 0, 0, 9, -13, 0, 1, 0, 15, 8, 0, 0, 1, 56, 18, 297, 12, -54, 36,
    -2, 3, 5, 4, 1,
  ],
  [
    0, 0, 1, -19, 1, 1, 0, -4, 7, 0, 0, 1, 12, 11, 0, 6, 35, 311, 24, -54, 42,
    5, -3, 1, 0, -2,
  ],
  [
    0, 2, -5, 1, 0, 1, -3, 11, 0, 0, 0, 7, -1, 0, 1, 10, 66, 68, 18, -36, 54, 1,
    3, 0, 1, 0,
  ],
  [
    -3, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 2, 4, 40, -24, 6, 3, 3, 4,
    -2, -3,
  ],
  [
    5, -2, 1, 0, 0, 9, 2, 0, 1, 0, -9, 4, 0, 0, 1, 20, 64, 20, -24, 48, -12, 0,
    5, -2, 5, 2,
  ],
  [
    2, 1, 1, 0, 0, 1, 0, 1, 1, 0, -2, 0, 1, 0, 1, 6, 4, 1, -12, 48, -48, -2, 2,
    1, 4, 4,
  ],
  [
    0, -9, 5, 1, 0, 1, 8, -13, 0, 0, 0, 19, 7, 0, 1, 45, 32, 379, 12, -6, 12,
    -1, -2, -1, -3, -1,
  ],
  [
    1, 0, 1, 0, 0, -1, 5, 0, 0, 1, -2, 1, 0, 1, 0, 7, 43, 5, -12, 18, -42, 5, 2,
    -1, 4, -1,
  ],
  [
    1, 0, 0, -6, 7, 0, 1, 0, 6, -11, 0, 0, 1, 4, 3, 56, 12, 70, -12, 42, -36, 4,
    3, 3, -1, 5,
  ],
  [
    1, 1, 0, -1, 0, -11, 0, 0, 6, 1, 1, 0, 1, 6, 0, 7, 12, 84, -24, 18, -12, 3,
    2, -3, -1, 2,
  ],
  [
    0, 1, 0, 4, 1, 1, 0, 0, -1, 3, 0, 0, 1, -6, 1, 24, 20, 1, 12, -18, 36, 4, 4,
    3, -1, 0,
  ],
  [
    1, 11, 0, 0, -10, 0, 8, 0, 1, 11, 0, -5, 1, 0, 2, 55, 241, 18, -6, 48, -54,
    -1, -3, 4, 4, 0,
  ],
  [
    0, 1, 9, 0, -2, 0, 0, -1, 1, 5, 1, 0, -5, 0, 2, 45, 38, 6, 24, -6, 12, -3,
    1, 4, 4, 5,
  ],
  [
    -11, 0, 0, 10, 1, 3, 1, 0, 4, 0, 3, 0, 1, -19, 0, 40, 90, 21, -18, 42, -30,
    4, -1, 2, 4, 0,
  ],
  [
    1, 1, 0, 0, -1, 0, 1, 0, 1, 0, 0, -7, 1, 0, 5, 2, 5, 20, 12, -12, 18, -2,
    -2, 5, -3, 1,
  ],
  [
    -2, 0, 1, 0, 5, 5, 0, 0, 1, 7, 1, 1, 0, 0, -8, 20, 67, 4, -12, 48, -6, 2, 3,
    0, 1, 0,
  ],
  [
    0, 1, 4, -7, 0, 0, 0, -8, 5, 1, 1, 0, 2, 15, 0, 24, 10, 160, -6, 42, -6, -1,
    0, 4, 1, 2,
  ],
  [
    1, 0, -15, 1, 0, 0, 1, 3, -1, 0, 0, 0, 9, 11, 1, 6, 24, 240, 12, -6, 36, 5,
    3, -1, -3, 0,
  ],
  [
    -1, 0, 1, 1, 0, 1, 1, -1, 0, 0, 4, 0, 1, 0, 1, 3, 2, 18, 12, -18, 24, -3,
    -3, 4, -3, 2,
  ],
  [
    5, 1, 0, -14, 0, -7, 0, 0, 10, 1, 7, 0, 1, 10, 0, 30, 50, 190, -6, 6, -6, 3,
    -3, -2, 5, 2,
  ],
  [
    -1, 6, 0, 0, 1, 4, -1, 1, 0, 0, 1, -1, 0, 1, 0, 24, 19, 4, 40, -24, 30, -3,
    -1, 0, 5, -1,
  ],
  [
    1, 1, 0, -5, 0, 0, 1, 0, 8, 1, 0, 3, 1, -2, 0, 1, 40, 16, 12, -18, 12, -3,
    0, 4, 1, 5,
  ],
  [
    0, 0, -5, 2, 1, 0, 1, 1, -1, 0, 1, 0, 5, 2, 0, 6, 1, 26, 18, -42, 18, -2, 5,
    -3, 1, 3,
  ],
  [
    -7, 0, 13, 1, 0, 2, 0, 1, 0, 1, 7, 1, -9, 0, 0, 78, 39, 49, -18, 36, -30,
    -1, 3, 0, 4, 2,
  ],
  [
    -3, 1, 0, 5, 0, 8, 0, 1, 5, 0, 3, 0, 0, -8, 1, 25, 135, 21, 12, -6, 24, -2,
    5, -2, 3, 1,
  ],
  [
    -3, 4, 0, 0, 1, 2, 1, 1, 0, 0, 1, -3, 0, 1, 0, 8, 13, 3, 18, -24, 18, 4, 1,
    0, 1, 4,
  ],
  [
    0, 0, 0, 1, 1, 1, 0, 5, -7, 0, 0, 1, 1, -4, 0, 6, 18, 1, -12, 18, -18, 3, 5,
    1, -2, 4,
  ],
  [
    1, 0, 4, 1, 0, 3, 0, -1, 0, 1, 1, 1, -2, 0, 0, 20, 8, 1, -6, 48, -54, 0, -3,
    5, -1, 1,
  ],
  [
    5, 0, 1, -8, 0, -1, 0, 0, 2, 1, 2, 1, 0, 5, 0, 40, 12, 57, 6, -6, 18, 3, 5,
    1, 3, -3,
  ],
  [
    -1, 5, 0, 0, 1, 3, 2, 1, 0, 0, 1, -3, 0, 1, 0, 15, 23, 4, 40, -6, 36, -2, 2,
    4, 5, 4,
  ],
  [
    1, 9, -4, 0, 0, 0, -1, 6, 0, 1, 0, -4, 3, 1, 0, 45, 45, 12, 40, -24, 18, -2,
    3, -3, -3, -2,
  ],
  [
    11, 1, -2, 0, 0, 1, 0, 3, 0, 1, -7, 0, 3, 1, 0, 77, 42, 18, 18, -18, 18, 3,
    -2, 3, -2, 3,
  ],
  [
    1, 0, 0, 1, -19, 0, 1, 0, -6, 19, 0, 0, 1, 7, 4, 8, 171, 193, -12, 36, -18,
    -1, 2, 1, 0, 0,
  ],
  [
    -19, 1, 1, 0, 0, 13, 0, -7, 0, 1, 13, 0, 12, 1, 0, 7, 78, 325, -12, 36, -54,
    2, 3, 3, -3, 2,
  ],
  [
    3, 1, -5, 0, 0, -2, 0, 5, 1, 0, 3, 0, 1, 0, 1, 24, 45, 60, 6, -48, 36, 3, 2,
    4, 5, -2,
  ],
  [
    1, 0, -7, 0, 9, 0, 1, 5, 0, -12, 0, 0, 9, 1, 4, 63, 5, 137, -6, 24, -12, -2,
    -3, 0, -3, 1,
  ],
  [
    0, -4, 13, 1, 0, 0, 5, -2, 0, 1, 1, 1, -2, 0, 0, 104, 41, 5, 24, -24, 30, 2,
    3, 4, -2, 0,
  ],
  [
    0, 0, 1, 0, 1, 4, 1, 3, 0, 0, 1, 0, -6, 1, 0, 5, 39, 3, 18, -12, 30, 3, 0,
    4, 5, -1,
  ],
];
// Сокращённые рациональные числа. Вещественное приближение нужно только графику.
class Q {
  constructor(n, d = 1n) {
    if (!d) throw Error("Знаменатель не может быть нулём.");
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    let a = n < 0n ? -n : n,
      b = d;
    while (b) [a, b] = [b, a % b];
    this.n = n / a;
    this.d = d / a;
  }
  add(t) {
    return new Q(this.n * t.d + t.n * this.d, this.d * t.d);
  }
  sub(t) {
    return this.add(t.neg());
  }
  mul(t) {
    return new Q(this.n * t.n, this.d * t.d);
  }
  div(t) {
    return new Q(this.n * t.d, this.d * t.n);
  }
  neg() {
    return new Q(-this.n, this.d);
  }
  cmp(t) {
    let v = this.n * t.d - t.n * this.d;
    return v < 0n ? -1 : v > 0n ? 1 : 0;
  }
  get s() {
    return this.n < 0n ? -1 : this.n > 0n ? 1 : 0;
  }
  toString() {
    return this.n + (this.d === 1n ? "" : "/" + this.d);
  }
  valueOf() {
    return Number(this.n) / Number(this.d);
  }
}
function read(s) {
  s = String(s).trim().replace(/−/g, "-").replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\/[+-]?\d+|\.\d*)?|\.\d+)$/.test(s) || s.length > 120)
    throw Error("Введите целое число, десятичную дробь или дробь вида 3/7.");
  if (s.includes("/")) {
    let [a, b] = s.split("/");
    return new Q(BigInt(a), BigInt(b));
  }
  return new Q(
    BigInt(s.replace(".", "")),
    10n ** BigInt((s.split(".")[1] || "").length),
  );
}
const Z = read(0),
  U = read(1),
  seq = (n) => Array.from({ length: n }, (_, i) => i),
  vars = seq(5);
const at = (r, t) => r[0].add(r[1].mul(t)),
  root = (r) => r[0].neg().div(r[1]);
function unpack(v) {
  return {
    rows: seq(3).map((i) => [
      v[15 + i],
      v[18 + i],
      ...v.slice(i * 5, i * 5 + 5),
    ]),
    c: v.slice(21),
  };
}
function pivot(rows, i, j) {
  const u = rows[i].map((x) => x.div(rows[i][j + 2]));
  return rows.map((r, k) =>
    k === i ? u : r.map((x, h) => x.sub(u[h].mul(r[j + 2]))),
  );
}
function limits(rows, fix = null) {
  let lo = fix,
    hi = fix;
  for (const r of rows) {
    if (!r[1].s) {
      if (r[0].s < 0) return null;
      continue;
    }
    const t = root(r);
    if (r[1].s > 0 && (!lo || t.cmp(lo) > 0)) lo = t;
    if (r[1].s < 0 && (!hi || t.cmp(hi) < 0)) hi = t;
  }
  return lo && hi && lo.cmp(hi) > 0 ? null : { lo, hi };
}
function reduceRows(rows) {
  let r = rows,
    k = 0,
    base = [];
  for (const j of vars) {
    let i = r.findIndex((a, h) => h >= k && a[j + 2].s);
    if (i < 0) continue;
    r = pivot(r, i, j);
    [r[k], r[i]] = [r[i], r[k]];
    base.push(j);
    k++;
  }
  let fix = null;
  for (const a of r.slice(k)) {
    if (!a[1].s) {
      if (a[0].s) return null;
    } else if (fix && fix.cmp(root(a))) return null;
    else fix = root(a);
  }
  return {
    rows: k === rows.length ? rows : r.slice(0, k),
    fix,
    reduced: k < rows.length,
  };
}
// При недопустимости нуля ищем опорную точку для запуска симплекс-метода.
function startingValue(rows, fix) {
  let best = null,
    proof;
  function visit(r, i, from) {
    if (i === r.length) {
      const b = limits(r, fix);
      if (!b) return;
      const t = b.lo?.s > 0 ? b.lo : b.hi?.s < 0 ? b.hi : Z;
      if (!best || t.mul(t).cmp(best.mul(best)) < 0) {
        best = t;
        proof = r;
      }
      return;
    }
    for (let j = from; j <= 5 - r.length + i; j++) {
      const k = r.findIndex((a, h) => h >= i && a[j + 2].s);
      if (k < 0) continue;
      const next = pivot(r, k, j);
      [next[i], next[k]] = [next[k], next[i]];
      visit(next, i + 1, j + 1);
    }
  }
  visit(rows, 0, 0);
  return { sigma: best, proof };
}
function tab(rows, basis, c) {
  const arts = basis.some((j) => j >= 5);
  const n = arts ? rows[0].length - 2 : 5;
  rows = rows.map((r) => r.slice(0, n + 2));
  function estimate(cost) {
    return seq(n + 2).map((h) =>
      rows.reduce(
        (v, r, i) => v.add(cost(basis[i]).mul(r[h])),
        h < 2 ? Z : cost(h - 2).neg(),
      ),
    );
  }
  const d = estimate((j) => c[j] || Z),
    m = arts ? estimate((j) => (j >= 5 ? U.neg() : Z)) : null;
  const x = vars.map((j) => rows[basis.indexOf(j)]?.slice(0, 2) || [Z, Z]);
  return { rows, basis, d, m, n, x, c };
}
function change(t, i, j) {
  let b = t.basis.slice();
  b[i] = j;
  return tab(pivot(t.rows, i, j), b, t.c);
}
function minimum(items) {
  return items.sort((a, b) => a.v.cmp(b.v) || a.tie - b.tie)[0];
}
function solve(v) {
  const { rows: orig, c } = unpack(v),
    red = reduceRows(orig);
  if (!red)
    return {
      none: true,
      reason: "После исключения переменных получены несовместные равенства.",
    };
  let { rows, fix, reduced } = red;
  let { sigma, proof } = startingValue(rows, fix);
  if (!sigma)
    return {
      none: true,
      reason:
        "Ни для одного базиса система qᵢ + λpᵢ ≥ 0 не совместна с ограничениями.",
    };
  const flipped = [];
  rows = rows.map((r, i) => {
    if (at(r, sigma).s >= 0) return r;
    flipped.push(i + 1);
    return r.map((a) => a.neg());
  });
  let n = 5;
  const basis = rows.map((r, i) => {
    const j = vars.find(
      (j) =>
        r[j + 2].cmp(U) === 0 && rows.every((a, k) => i === k || !a[j + 2].s),
    );
    return j === undefined ? n++ : j;
  });
  rows = rows.map((r, i) => [
    ...r,
    ...seq(n - 5).map((j) => (basis[i] === 5 + j ? U : Z)),
  ]);
  let t = tab(rows, basis, c),
    initial = t,
    primal = [],
    unbounded = null;
  const seen = new Set();
  let bland = false;
  for (;;) {
    let key = t.basis.join();
    if (seen.has(key)) {
      bland = true;
      seen.clear();
    }
    seen.add(key);
    const columns = vars.filter((j) => !t.basis.includes(j));
    let j = columns
      .filter((j) => t.m?.[j + 2].s < 0)
      .sort((a, b) =>
        bland
          ? a - b
          : t.m[a + 2].cmp(t.m[b + 2]) || t.d[a + 2].cmp(t.d[b + 2]) || a - b,
      )[0];
    if (j === undefined && t.m) {
      const i = t.basis.findIndex((k) => k >= 5);
      if (at(t.rows[i], sigma).s)
        throw Error("Искусственная переменная осталась положительной.");
      j = columns.find((k) => t.rows[i][k + 2].s);
      primal.push({ t, i, j, remove: true, ratios: [] });
      t = change(t, i, j);
      continue;
    }
    if (j === undefined) j = columns.find((j) => t.d[j + 2].s < 0);
    if (j === undefined) break;
    const ratios = t.rows.flatMap((r, i) =>
      r[j + 2].s > 0
        ? [{ i, v: at(r, sigma).div(r[j + 2]), tie: t.basis[i] }]
        : [],
    );
    const pick = minimum(ratios);
    if (!pick) {
      unbounded = { t, j };
      t = tab(
        t.rows,
        t.basis,
        vars.map(() => Z),
      );
      break;
    }
    primal.push({ t, i: pick.i, j, ratios });
    t = change(t, pick.i, j);
  }
  function segment(t) {
    return { t, ...limits(t.rows, fix) };
  }
  const center = segment(t),
    parts = [center],
    steps = [];
  // Две независимые цепочки переходов по теореме 8.1.
  if (!fix)
    for (const dir of [-1, 1]) {
      let from = center;
      const visited = new Set();
      for (;;) {
        const edge = dir < 0 ? from.lo : from.hi;
        if (!edge) break;
        const a = from.t,
          key = a.basis.join();
        if (visited.has(key))
          throw Error("Повтор базиса на границе интервала.");
        visited.add(key);
        const i = seq(a.rows.length)
          .filter((i) => a.rows[i][1].s === -dir && !at(a.rows[i], edge).s)
          .sort((i, k) => a.basis[i] - a.basis[k])[0];
        const ratios = vars.flatMap((j) =>
          a.rows[i][j + 2].s < 0
            ? [{ j, v: a.d[j + 2].neg().div(a.rows[i][j + 2]), tie: j }]
            : [],
        );
        const j = minimum(ratios)?.j;
        const step = { from, edge, dir, i, j, ratios };
        steps.push(step);
        if (j === undefined) break;
        from = step.to = segment(change(a, i, j));
        if (!from.lo || !from.hi || from.lo.cmp(from.hi)) parts.push(from);
      }
    }
  parts.sort((a, b) =>
    a.lo === b.lo ? 0 : !a.lo ? -1 : !b.lo ? 1 : a.lo.cmp(b.lo),
  );
  return {
    parts,
    primal,
    initial,
    center,
    steps,
    flipped,
    fix,
    reduced,
    sigma,
    proof,
    unbounded,
    lo: parts[0].lo,
    hi: parts[parts.length - 1].hi,
  };
}

const $ = (id) => document.getElementById(id);
const paths = {
  calc: "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2z M8 6h8v3H8z M8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
  book: "M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15",
  print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
  grid: "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18",
  chart: "M3 3v18h18M6 15l5-6 4 3 6-8",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  down: "M6 9l6 6 6-6",
  reset: "M3 4v6h6M3.3 10a9 9 0 1 1 1.2 7",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  steps: "M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1",
  list: "M4 3h16v18H4zM8 9l2 2 5-5M8 16h8",
  file: "M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4",
};
const icon = (key, size = 18) =>
  '<svg width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[key] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((e) =>
    e.insertAdjacentHTML(
      "afterbegin",
      icon(e.dataset.icon, e.tagName === "H2" ? 21 : 17),
    ),
  );
$("task").insertAdjacentHTML("beforebegin", icon("file"));
$("task").insertAdjacentHTML("afterend", icon("down", 16));
const sub = (a, j) => a + "<sub>" + (j + 1) + "</sub>",
  A = (j) => sub("A", j),
  X = (j) => sub("x", j);
const plain = (x) => String(x).replace("-", "−");
function fmt(x) {
  if (x.d === 1n) return plain(x);
  return (
    (x.s < 0 ? "−" : "") +
    '<span class="fr"><span>' +
    (x.s < 0 ? -x.n : x.n) +
    "</span><span>" +
    x.d +
    "</span></span>"
  );
}
function linear(values, names) {
  let out = "";
  values.forEach((v, i) => {
    if (!v.s) return;
    const x = v.s < 0 ? v.neg() : v;
    out += out ? (v.s < 0 ? " − " : " + ") : v.s < 0 ? "−" : "";
    out += (names[i] && !x.cmp(U) ? "" : fmt(x)) + names[i];
  });
  return out || "0";
}
const lin = (r) => linear(r.slice(0, 2), ["", "λ"]);
const bounds = (p) =>
  (p.lo ? "[" + plain(p.lo) : "(−∞") +
  "; " +
  (p.hi ? plain(p.hi) + "]" : "+∞)");
const inside = (p, t) =>
  (!p.lo || p.lo.cmp(t) <= 0) && (!p.hi || p.hi.cmp(t) >= 0);
const vec = (xs) => "(" + xs.join("; ") + ")";
const math = (s) => '<span class="math">' + s + "</span>",
  block = (s) => '<div class="block">' + s + "</div>";
const sys = (arr) =>
  '<div class="system"><div>' +
  arr.map((s) => "<div>" + s + "</div>").join("") +
  "</div></div>";
const note = (s) => '<div class="note">' + s + "</div>";
const plan = (t) => "X*(λ) = " + vec(t.x.map(lin)) + "<br>F*(λ) = " + lin(t.d);
const cost = (t, j) => (j >= 5 ? "−M" : fmt(t.c[j]));
function table(t, ri = -1, cj = -1) {
  const js = seq(t.n),
    row = (a, i) =>
      a
        .map((v, k) => {
          const j = k - 2;
          const cls =
            i === ri && j === cj && cj >= 0
              ? "pivot"
              : i === ri || (j === cj && cj >= 0)
                ? "mark"
                : "";
          return '<td class="' + cls + '">' + fmt(v) + "</td>";
        })
        .join("");
  let s =
    '<div class="scroll"><table><thead><tr><th rowspan="2">Базис</th><th rowspan="2">C<sub>баз</sub></th><th colspan="2">A<sub>0</sub></th>' +
    js.map((j) => "<th>" + cost(t, j) + "</th>").join("") +
    "</tr><tr><th>b′</th><th>b″</th>" +
    js
      .map(
        (j) => '<th class="' + (j === cj ? "mark" : "") + '">' + A(j) + "</th>",
      )
      .join("") +
    "</tr></thead><tbody>";
  t.rows.forEach((r, i) => {
    s +=
      '<tr><th class="' +
      (i === ri ? "mark" : "") +
      '">' +
      A(t.basis[i]) +
      "</th><td>" +
      cost(t, t.basis[i]) +
      "</td>" +
      row(r, i) +
      "</tr>";
  });
  s +=
    '<tr class="delta"><td colspan="2">Δ<sub>j</sub></td>' +
    row(t.d, -2) +
    "</tr>";
  if (t.m)
    s +=
      '<tr class="delta"><td colspan="2">Δ<sub>j</sub> (M)</td>' +
      row(t.m, -3) +
      "</tr>";
  return s + "</tbody></table></div>";
}
function estimates(t) {
  const cb = t.basis.map((j) => t.c[j]);
  if (!cb.length || t.m) return "";
  const sum = (fn) =>
    cb.map((c, i) => "(" + fmt(c) + ") · (" + fn(i) + ")").join(" + ");
  return (
    '<details class="operations"><summary>Вычисление оценок и целевой функции' +
    icon("down", 16) +
    "</summary>" +
    block(
      vars
        .filter((j) => !t.basis.includes(j))
        .map(
          (j) =>
            sub("Δ", j) +
            " = " +
            sum((i) => fmt(t.rows[i][j + 2])) +
            " − (" +
            fmt(t.c[j]) +
            ") = " +
            fmt(t.d[j + 2]),
        )
        .join("<br>") +
        "<br>F(λ) = " +
        sum((i) => lin(t.rows[i])) +
        " = " +
        lin(t.d),
    ) +
    "</details>"
  );
}
function conditions(p) {
  const t = p.t;
  let s =
    estimates(t) +
    "<p>Базис " +
    t.basis.map(A).join(", ") +
    ". Все оценки Δ<sub>j</sub> ≥ 0. Решаем систему неравенств (8.4).</p>";
  if (t.rows.length)
    s += sys(
      t.rows.map(
        (r, i) =>
          X(t.basis[i]) +
          " = " +
          lin(r) +
          " ≥ 0 &nbsp; ⇒ &nbsp; " +
          (!r[1].s
            ? "λ ∈ ℝ"
            : "λ " + (r[1].s > 0 ? "≥ " : "≤ ") + fmt(root(r))),
      ),
    );
  s += block("λ ∈ " + bounds(p) + (solution.unbounded ? "" : "<br>" + plan(t)));
  return s;
}
function transform(t, i, j) {
  const v = t.rows[i][j + 2];
  return (
    "<p>Из базиса выводим " +
    A(t.basis[i]) +
    ", вводим " +
    A(j) +
    ". Разрешающий элемент " +
    math(fmt(v)) +
    '.</p><details class="operations"><summary>Преобразования строк' +
    icon("down", 16) +
    '</summary><div class="block">' +
    "R′<sub>" +
    (i + 1) +
    "</sub> = R<sub>" +
    (i + 1) +
    "</sub> / (" +
    fmt(v) +
    ")<br>" +
    t.rows
      .map((r, k) =>
        k === i
          ? ""
          : sub("R′", k) +
            " = " +
            sub("R", k) +
            " − (" +
            fmt(r[j + 2]) +
            ") · " +
            sub("R′", i),
      )
      .filter(Boolean)
      .join("<br>") +
    "</div></details>"
  );
}
function objective(v) {
  return "F(x) = " + linear(v.slice(21), vars.map(X)) + " → max";
}
function presentation(v) {
  const a = solution,
    { rows, c } = unpack(v);
  let count = 0,
    s = "";
  function step(title, html, open = true) {
    s +=
      "<details " +
      (open ? "open" : "") +
      '><summary><span class="num">' +
      ++count +
      "</span>" +
      title +
      icon("down") +
      '</summary><div class="body">' +
      html +
      "</div></details>";
  }
  let first =
    block(objective(v)) +
    sys(rows.map((r) => linear(r.slice(2), vars.map(X)) + " = " + lin(r))) +
    math("xⱼ ≥ 0, &nbsp; j = 1, …, 5.");
  if (a.none) {
    step("Постановка задачи", first);
    step("Проверка совместности", "<p>" + a.reason + "</p>");
    $("steps").innerHTML = s;
    $("answer").innerHTML = "<h3>Решений нет при всех λ ∈ ℝ.</h3>";
    return;
  }
  const init = a.initial;
  if (a.reduced)
    first +=
      "<p>Исключаем линейно зависимые строки методом преобразований системы." +
      (a.fix ? " Условие совместности даёт λ = " + fmt(a.fix) + "." : "") +
      "</p>";
  first +=
    "<p>Начинаем при λ = " +
    fmt(a.sigma) +
    "." +
    (a.flipped.length
      ? " Умножаем на −1 строки с номерами " + a.flipped.join(", ") + "."
      : "") +
    "</p>";
  if (init.m)
    first +=
      "<p>Для начального базиса добавляем искусственные переменные со штрафом −M.</p>" +
      block(
        "F(x) = " +
          linear(c, vars.map(X)) +
          seq(init.n - 5)
            .map((j) => " − M" + X(5 + j))
            .join("") +
          " → max",
      ) +
      sys(
        init.rows.map(
          (r) => linear(r.slice(2), seq(init.n).map(X)) + " = " + lin(r),
        ),
      );
  first +=
    "<p>Начальный базис " +
    (init.basis.map(A).join(", ") || "пуст") +
    ". Правую часть A₀ = B′ + λB″ записываем в двух столбцах.</p>";
  step("Постановка задачи и начальный базис", first);
  let primal = "";
  for (const w of a.primal) {
    const { t, i, j, ratios } = w;
    primal += table(t, i, j) + estimates(t);
    if (w.remove)
      primal += "<p>Выводим нулевую искусственную переменную из базиса.</p>";
    else {
      primal +=
        "<p>Выбираем столбец " +
        A(j) +
        ". " +
        (t.m
          ? "Коэффициент при M в оценке равен " +
            fmt(t.m[j + 2]) +
            "." +
            (vars.some(
              (k) =>
                k !== j &&
                !t.m[k + 2].cmp(t.m[j + 2]) &&
                t.d[k + 2].cmp(t.d[j + 2]) > 0,
            )
              ? " При равных коэффициентах при M выбираем меньшую постоянную часть оценки."
              : "")
          : "Оценка " + sub("Δ", j) + " = " + fmt(t.d[j + 2]) + " &lt; 0.") +
        " Находим наименьшее отношение при положительных элементах столбца.</p>" +
        block(
          ratios
            .map(
              (z) =>
                A(t.basis[z.i]) +
                " &nbsp; " +
                fmt(at(t.rows[z.i], a.sigma)) +
                " / (" +
                fmt(t.rows[z.i][j + 2]) +
                ") = " +
                fmt(z.v),
            )
            .join("<br>"),
        );
    }
    primal += transform(t, i, j);
  }
  if (a.unbounded) {
    const { t, j } = a.unbounded;
    primal +=
      table(t, -1, j) +
      "<p>Оценка " +
      sub("Δ", j) +
      " отрицательна, а в столбце " +
      A(j) +
      " нет положительных элементов. Целевая функция не ограничена сверху при каждом допустимом λ. Для определения области допустимости используем нулевую целевую функцию.</p>";
  }
  if (primal)
    step(init.m ? "М-метод и симплекс-таблицы" : "Симплекс-метод", primal);
  step(
    a.unbounded
      ? "Допустимость начального базиса"
      : "Первый интервал оптимальности",
    table(a.center.t) + conditions(a.center),
  );
  for (const w of a.steps) {
    const { from, edge, dir, i, j, ratios, to } = w,
      t = from.t,
      r = t.rows[i],
      side = "λ " + (dir < 0 ? "&lt; " : "&gt; ") + plain(edge);
    let html =
      "<p>Исходим из базиса " +
      t.basis.map(A).join(", ") +
      " на интервале " +
      bounds(from) +
      ". При " +
      side +
      " компонента " +
      math(X(t.basis[i]) + " = " + lin(r)) +
      " становится отрицательной.</p>" +
      table(t, i, j);
    if (to) {
      html +=
        "<p>По теореме 8.1 выбираем минимум |Δ<sub>j</sub> / x<sub>lj</sub>| по отрицательным элементам строки " +
        (i + 1) +
        ".</p>" +
        block(
          ratios
            .map(
              (z) =>
                A(z.j) +
                " &nbsp; |" +
                fmt(t.d[z.j + 2]) +
                " / (" +
                fmt(r[z.j + 2]) +
                ")| = " +
                fmt(z.v),
            )
            .join("<br>"),
        ) +
        transform(t, i, j) +
        table(to.t) +
        conditions(to);
    } else
      html +=
        "<p>Все элементы строки " +
        (i + 1) +
        " в столбцах A₁, …, A₅ неотрицательны. При " +
        side +
        " решений нет.</p>";
    step("Исследование при " + side, html);
  }
  const warning =
    source === 0 && v.every((x, i) => !x.cmp(read(data[0][i])))
      ? note(
          "<b>Уточнение к примеру 8.1, с. 104–105.</b> В последнем интервале по таблице 8.4 получаем x₄ = −27 + 50λ. Подстановка в (8.1) даёт 2(144 − 205λ) + 3(−18 + 35λ) − 2(−27 + 50λ) = 288 − 405λ. В итогах пособия напечатано 288 + 245λ. Здесь используется результат подстановки.",
        )
      : "";
  let ans = a.unbounded
    ? "<h3>Целевая функция не ограничена сверху при λ ∈ " + bounds(a) + ".</h3>"
    : "<h3>Оптимальные решения по интервалам</h3>" +
      a.parts
        .map(
          (p, k) =>
            '<button type="button" class="part" data-part="' +
            k +
            '" title="Выбрать значение λ на этом интервале"><strong>λ ∈ ' +
            bounds(p) +
            '</strong><div class="math">' +
            plan(p.t) +
            "</div></button>",
        )
        .join("");
  const outside = [
    a.lo ? "(−∞; " + plain(a.lo) + ")" : "",
    a.hi ? "(" + plain(a.hi) + "; +∞)" : "",
  ].filter(Boolean);
  if (outside.length)
    ans += "<p><b>Решений нет</b> при λ ∈ " + outside.join(" ∪ ") + ".</p>";
  ans += warning;
  step("Ответ", ans);
  $("steps").innerHTML = s;
  $("answer").innerHTML = ans;
}

let solution,
  source = 0,
  lambda = Z,
  domain,
  chartScale,
  selected,
  mode = false;
const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
const label = (n) =>
  Number(n.toPrecision(5)).toString().replace(".", ",").replace("-", "−");
function rangeFor(a) {
  const ends = a.parts.flatMap((p) => [p.lo, p.hi]).filter(Boolean);
  let l = ends[0] || Z,
    h = ends.at(-1) || Z,
    span = h.sub(l);
  if (span.cmp(read(5)) < 0) span = read(5);
  if (!a.lo) l = l.sub(span);
  if (!a.hi) h = h.add(span);
  if (!a.lo && lambda.cmp(l) < 0) l = lambda.sub(U);
  if (!a.hi && lambda.cmp(h) > 0) h = lambda.add(U);
  return [l, h];
}
function ticks(low, high, count) {
  const d = (high - low) / count,
    u = 10 ** Math.floor(Math.log10(d));
  if (!u || !Number.isFinite(u)) return [];
  const step = u * ([1, 2, 2.5, 5, 10].find((n) => n * u >= d) || 10);
  return seq(count + 3)
    .map((i) => (Math.ceil(low / step) + i) * step)
    .filter((v) => v <= high + step * 0.00001);
}
function graph() {
  const svg = $("graph"),
    w = svg.clientWidth,
    h = svg.clientHeight;
  if (!solution || solution.none || !w || $("app").hidden) return;
  const [l, r] = domain,
    a = solution,
    L = 43,
    R = w - 19,
    T = 30,
    B = h - 24;
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  const txt = (x, y, s, anchor = "middle", fill = "#64748e") =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="12" text-anchor="' +
    anchor +
    '" fill="' +
    fill +
    '">' +
    s +
    "</text>";
  const line = (x, y, x2, y2, stroke = "#e3eaf5", dash = "") =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    x2 +
    '" y2="' +
    y2 +
    '" stroke="' +
    stroke +
    '" stroke-dasharray="' +
    dash +
    '"/>';
  if (a.unbounded) {
    svg.innerHTML = txt(w / 2, h / 2, "Нет конечного максимума");
    return;
  }
  const xy = a.parts.flatMap((p) =>
    [p.lo || l, p.hi || r].map((t) => [+t, +at(p.t.d, t)]),
  );
  let min = Math.min(...xy.map((z) => z[1])),
    max = Math.max(...xy.map((z) => z[1]));
  const dy = max - min || Math.abs(max) * 0.2 || 2;
  min -= dy * 0.08;
  max += dy * 0.1;
  const dx = +r - +l || 2,
    x0 = +l === +r ? +l - 1 : +l,
    x1 = x0 + dx;
  if (![min, max, x0, x1].every(Number.isFinite) || min === max || x0 === x1) {
    svg.innerHTML = txt(w / 2, h / 2, "Масштаб вне диапазона графика");
    return;
  }
  const fx = (x) => L + ((x - x0) / dx) * (R - L),
    fy = (y) => B - ((y - min) / (max - min)) * (B - T);
  chartScale = { L, R, fx };
  let s =
    '<defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#527cff" stop-opacity=".24"/><stop offset="1" stop-color="#527cff" stop-opacity=".025"/></linearGradient></defs>';
  for (const y of ticks(min, max, 4)) {
    s +=
      line(L, fy(y), R, fy(y), "#dbe4f3", "4 4") +
      txt(L - 9, fy(y) + 4, label(y), "end");
  }
  let prev = -Infinity;
  for (const x of ticks(x0, x1, w < 380 ? 4 : 7)) {
    let px = fx(x),
      size = label(x).length * 3.5;
    if (px - size < prev + 8 || px + size > R + 4) continue;
    prev = px + size;
    s += line(px, T, px, B, "#eaf0f9") + txt(px, B + 18, label(x));
  }
  s +=
    line(L, B, R, B, "#cad7eb") +
    line(L, T, L, B, "#cad7eb") +
    txt(L, 12, "F*") +
    txt(w - 4, B + 4, "λ");
  const points = xy.map(([x, y]) => fx(x) + "," + fy(y)).join(" ");
  s +=
    '<polygon points="' +
    fx(xy[0][0]) +
    "," +
    B +
    " " +
    points +
    " " +
    fx(xy.at(-1)[0]) +
    "," +
    B +
    '" fill="url(#wash)"/><polyline points="' +
    points +
    '" fill="none" stroke="#315ff1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot = (x, y, r, fill, stroke, width) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    width +
    '"/>';
  xy.forEach(([x, y], i) => {
    if ((i === 0 && !a.lo) || (i === xy.length - 1 && !a.hi)) return;
    s += dot(fx(x), fy(y), 3.7, "white", "#315ff1", 2);
  });
  if (selected) {
    const x = fx(+lambda),
      y = fy(+at(selected.t.d, lambda));
    s +=
      line(x, y, x, B, "#305deb", "4 3") +
      dot(x, y, 11, "#315ff126", "none", 0) +
      dot(x, y, 6, "#315ff1", "white", 2.4);
    const val = at(selected.t.d, lambda);
    const exact = String(lambda).length + String(val).length <= 24;
    const tip = exact
      ? "F*(" + plain(lambda) + ") = " + plain(val)
      : "λ ≈ " + label(+lambda) + "   F* ≈ " + label(+val);
    s += txt(R, 14, tip, "end", "#305deb");
  }
  svg.innerHTML = s;
}
// Сохраняем точные дроби. Очень длинные значения можно прокрутить в своей строке.
function fitValue(el, content) {
  el.innerHTML = "<span>" + content + "</span>";
  const span = el.firstChild;
  const factor = el.clientWidth / Math.max(1, span.scrollWidth);
  if (factor < 1)
    span.style.fontSize =
      Math.max(
        12,
        Math.floor(parseFloat(getComputedStyle(el).fontSize) * factor),
      ) + "px";
}
function explain() {
  if (!$("guide").open || !solution || solution.none) return;
  const q = lambda,
    { rows, c } = solution.model;
  const val = (x) => (x.s < 0 ? "(" + fmt(x) + ")" : fmt(x));
  let text =
    "<h3>1. Подставляем λ = " +
    math(fmt(q)) +
    " в правые части</h3>" +
    "<p>Значения в столбце B′ постоянны. Каждую строку B″ умножаем на λ и прибавляем к соответствующей строке B′.</p>" +
    block(
      rows
        .map(
          (r, i) =>
            sub("b", i) +
            "(λ) = " +
            lin(r) +
            " = " +
            fmt(r[0]) +
            (r[1].s
              ? (r[1].s < 0 ? " − " : " + ") +
                fmt(r[1].s < 0 ? r[1].neg() : r[1]) +
                " · " +
                val(q)
              : "") +
            " = " +
            fmt(at(r, q)),
        )
        .join("<br>"),
    );
  if (!selected)
    text +=
      "<p>При этих правых частях нет плана, удовлетворяющего всем равенствам и условиям неотрицательности. Точки на графике для такого λ нет.</p>";
  else if (solution.unbounded)
    text +=
      "<p>При этих ограничениях целевая функция не ограничена сверху.</p>";
  else {
    const t = selected.t,
      x = t.x.map((r) => at(r, q));
    const products =
      c
        .map((a, j) =>
          a.s
            ? (a.s < 0 ? "− " : "+ ") +
              fmt(a.s < 0 ? a.neg() : a) +
              " · " +
              val(x[j])
            : "",
        )
        .filter(Boolean)
        .join(" ")
        .replace(/^\+ /, "") || "0";
    text +=
      "<h3>2. Находим оптимальный план X*</h3><p>Из всех допустимых планов выбираем тот, при котором F достигает максимума. Для выбранного λ используем базис на промежутке " +
      bounds(selected) +
      ".</p>" +
      block(
        "X*(λ) = " +
          vec(t.x.map(lin)) +
          "<br>X*(" +
          fmt(q) +
          ") = " +
          vec(x.map(fmt)),
      ) +
      "<h3>3. Вычисляем максимум F*</h3><p>Коэффициенты C остались прежними. Подставляем в целевую функцию компоненты найденного плана.</p>" +
      block(
        objective([...Array(21), ...c]) +
          "<br>F*(λ) = " +
          lin(t.d) +
          "<br>F*(" +
          fmt(q) +
          ") = " +
          products +
          " = " +
          fmt(at(t.d, q)),
      ) +
      "<p>На графике по горизонтали отложено λ, по вертикали — наибольшее значение F при этих ограничениях. Синяя точка имеет координаты " +
      math(vec([fmt(q), fmt(at(t.d, q))])) +
      ".</p>";
  }
  $("example").innerHTML = text;
}
$("guide").ontoggle = explain;
function showLambda(q, update = true) {
  lambda = q;
  $("printlambda").textContent = "Параметр λ = " + plain(q);
  if (update) {
    let value = String(q);
    if (value.length > 5 && Math.abs(+q) < 1e10) {
      const decimal = (+q).toFixed(8).replace(/0+$/, "").replace(/\.$/, "");
      if (decimal.length < value.length && !read(decimal).cmp(q))
        value = decimal.replace(".", ",");
    }
    $("lam").value = value;
    $("lam").title = String(q);
  } else $("lam").title = "";
  $("lam").style.fontSize = $("lam").value.length > 8 ? "13px" : "16px";
  $("lamError").hidden = true;
  $("lam").removeAttribute("aria-invalid");
  const a = solution;
  if (!a || a.none) return;
  selected = a.parts.find((p) => inside(p, q));
  if (
    !domain ||
    (!a.lo && q.cmp(domain[0]) < 0) ||
    (!a.hi && q.cmp(domain[1]) > 0)
  )
    domain = rangeFor(a);
  const [l, r] = domain;
  const pos = l.cmp(r) ? clamp(+q.sub(l).div(r.sub(l)), 0, 1) * 100 : 0;
  $("slider").disabled = !l.cmp(r);
  $("slider").value = Math.round(pos * 10);
  $("slider").style.background =
    "linear-gradient(to right,#305deb " + pos + "%,#dae4f6 " + pos + "%)";
  const good = selected && !a.unbounded;
  $("status").classList.toggle("off", !good);
  $("status").textContent = good
    ? "Оптимум найден"
    : selected
      ? "Нет максимума"
      : "Решений нет";
  fitValue($("fval"), good ? fmt(at(selected.t.d, q)) : selected ? "+∞" : "—");
  fitValue($("xval"), good ? vec(selected.t.x.map((r) => fmt(at(r, q)))) : "—");
  $("slider").setAttribute("aria-valuetext", "λ = " + plain(q));
  $("rhsNow").hidden = false;
  fitValue(
    $("rhsValue"),
    "B′ + λB″ = " + vec(a.model.rows.map((r) => fmt(at(r, q)))),
  );
  explain();
  $("int").innerHTML = good
    ? "Интервал оптимальности &nbsp; <b>λ ∈ " + bounds(selected) + "</b>"
    : "Допустимые значения &nbsp; <b>λ ∈ " + bounds(a) + "</b>";
  document
    .querySelectorAll(".part")
    .forEach((e) =>
      e.classList.toggle("active", inside(a.parts[e.dataset.part], q)),
    );
  graph();
}
function choosePosition(pos, snap = false) {
  const [l, h] = domain;
  if (!l.cmp(h)) return showLambda(l);
  let v = l.add(h.sub(l).mul(new Q(BigInt(Math.round(pos * 1000)), 1000n)));
  let best = Infinity,
    near;
  for (const t of [l, h, ...solution.parts.flatMap((p) => [p.lo, p.hi]), Z]) {
    if (!t || t.cmp(l) < 0 || t.cmp(h) > 0) continue;
    const d = Math.abs(+t.sub(v).div(h.sub(l)));
    if (d < best) {
      best = d;
      near = t;
    }
  }
  if (best < (snap ? 0.014 : 0.00051)) v = near;
  else if (Math.abs(+v) < 1e10) {
    const places = clamp(Math.ceil(-Math.log10(+h.sub(l) / 1000)), 0, 10);
    const u = read((+v).toFixed(places));
    if (inside(solution, u)) v = u;
  }
  showLambda(v);
}
$("slider").oninput = (e) => choosePosition(+e.target.value / 1000);
function plotMove(e) {
  if (!chartScale || !domain || solution.unbounded) return;
  const { L, R } = chartScale;
  choosePosition(
    clamp(
      (e.clientX - $("graph").getBoundingClientRect().left - L) / (R - L),
      0,
      1,
    ),
    true,
  );
}
$("graph").onpointerdown = (e) => {
  $("graph").setPointerCapture(e.pointerId);
  plotMove(e);
};
$("graph").onpointermove = (e) => {
  if ($("graph").hasPointerCapture(e.pointerId)) plotMove(e);
};
new ResizeObserver(() => {
  if (solution && !solution.none && !$("app").hidden) {
    for (const id of ["fval", "xval", "rhsValue"])
      if ($(id).firstChild) fitValue($(id), $(id).firstChild.innerHTML);
    graph();
  }
}).observe($("graph"));
function setLambda() {
  try {
    showLambda(read($("lam").value), false);
  } catch (e) {
    $("lamError").textContent = e.message;
    $("lamError").hidden = false;
    $("lam").setAttribute("aria-invalid", "true");
  }
}
$("lam").oninput = setLambda;
$("lam").onkeydown = (e) => {
  if (e.key === "Enter") {
    setLambda();
    $("lam").blur();
  }
};
$("detail").addEventListener("click", (e) => {
  const item = e.target.closest(".part");
  if (!item) return;
  const p = solution.parts[item.dataset.part];
  showLambda(
    p.lo && p.hi
      ? p.lo.add(p.hi).div(read(2))
      : p.lo
        ? p.lo.add(U)
        : p.hi
          ? p.hi.sub(U)
          : Z,
  );
  $("res").scrollIntoView({ behavior: "smooth", block: "center" });
});
function detailsMode(answer) {
  mode = answer;
  $("steps").hidden = answer;
  $("answer").hidden = !answer;
  $("all").hidden = answer;
  $("showSteps").classList.toggle("on", !answer);
  $("showAnswer").classList.toggle("on", answer);
}
$("showSteps").onclick = () => detailsMode(false);
$("showAnswer").onclick = () => detailsMode(true);
const details = () => [...document.querySelectorAll("#steps>details")];
function allCaption() {
  const open = details().every((e) => e.open);
  $("all").innerHTML =
    icon("down", 15) + (open ? "Свернуть всё" : "Развернуть всё");
  $("all").firstChild.style.transform = open ? "rotate(180deg)" : "";
}
$("all").onclick = () => {
  const val = !details().every((e) => e.open);
  details().forEach((e) => (e.open = val));
  allCaption();
};
$("steps").addEventListener("toggle", allCaption, true);
function view(theory) {
  $("theory").hidden = !theory;
  $("app").hidden = theory;
  $("info").classList.toggle("on", theory);
  $("calc").classList.toggle("on", !theory);
  window.scrollTo(0, 0);
  graph();
}
$("calc").onclick = $("back").onclick = () => view(false);
$("info").onclick = () => view(true);
const inputs = [];
function field(id, k, label) {
  const el = document.createElement("input");
  el.type = "text";
  el.maxLength = 18;
  el.spellcheck = false;
  el.setAttribute("aria-label", label);
  el.title = label;
  if (k >= 15 && k < 21) el.className = "rhs";
  inputs[k] = el;
  $(id).append(el);
  el.onfocus = () => el.select();
  el.oninput = () => {
    el.removeAttribute("aria-invalid");
    invalidate();
  };
}
for (let i = 0; i < 3; i++) {
  for (const j of vars)
    field("matrix", i * 5 + j, "A, строка " + (i + 1) + ", столбец " + (j + 1));
  field("matrix", 15 + i, "B′, строка " + (i + 1));
  field("matrix", 18 + i, "B″, строка " + (i + 1));
}
vars.forEach((j) => field("coeff", 21 + j, "C, коэффициент при x" + (j + 1)));
function pending(msg) {
  $("rhsNow").hidden = true;
  $("pending").textContent = msg;
  $("pending").hidden = false;
  $("live").hidden = true;
  $("status").hidden = true;
}
function invalidate() {
  solution = null;
  domain = null;
  $("guide").hidden = true;
  $("error").hidden = true;
  $("detail").hidden = true;
  pending(
    "Введите коэффициенты и нажмите «Рассчитать». Можно использовать дроби, например 3/7.",
  );
  try {
    $("preview").innerHTML = objective(inputs.map((e) => read(e.value)));
  } catch {
    $("preview").textContent = "F(x) → max";
  }
}
function run() {
  let target;
  try {
    const v = inputs.map((el) => {
      target = el;
      el.removeAttribute("aria-invalid");
      return read(el.value);
    });
    target = null;
    $("preview").innerHTML = objective(v);
    domain = null;
    solution = solve(v);
    solution.model = unpack(v);
    $("guide").hidden = !!solution.none;
    $("error").hidden = true;
    $("detail").hidden = false;
    $("printname").textContent =
      source >= 0 && v.every((x, i) => !x.cmp(read(data[source][i])))
        ? taskName(source)
        : "Своя задача";
    presentation(v);
    detailsMode(false);
    allCaption();
    if (solution.none) pending("Система несовместна при всех λ. Решений нет.");
    else {
      $("pending").hidden = true;
      $("live").hidden = false;
      $("status").hidden = false;
      showLambda(solution.sigma);
    }
  } catch (e) {
    invalidate();
    $("error").hidden = false;
    if (target) {
      target.setAttribute("aria-invalid", "true");
      target.focus();
    }
    $("error").textContent = (target ? target.title + ". " : "") + e.message;
    if (!target) console.error(e);
  }
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  run();
};
const taskName = (k) => (k ? "Задача 8." + k : "Пример 8.1");
$("task").innerHTML =
  '<option value="0">Пример 8.1</option><optgroup label="Из тетради"><option value="46">Задача 8.46</option><option value="47">Задача 8.47</option></optgroup><optgroup label="Самостоятельная работа">' +
  seq(75)
    .map(
      (i) => '<option value="' + (i + 1) + '">' + taskName(i + 1) + "</option>",
    )
    .join("") +
  "</optgroup>";
function loadTask(k) {
  source = k;
  $("task").value = String(k);
  inputs.forEach((el, i) => {
    el.value = data[k][i];
    el.removeAttribute("aria-invalid");
  });
  run();
}
$("task").onchange = (e) => loadTask(+e.target.value);
$("prev").onclick = () => loadTask((source + 75) % 76);
$("next").onclick = () => loadTask((source + 1) % 76);
$("clear").onclick = () => {
  inputs.forEach((el) => {
    el.value = "";
    el.removeAttribute("aria-invalid");
  });
  invalidate();
  inputs[0].focus();
};
$("reset").onclick = () => loadTask(source);
let printed;
window.onbeforeprint = () => {
  if (!solution || !$("theory").hidden) return;
  printed = {
    mode,
    states: [...document.querySelectorAll("#steps details")].map((e) => e.open),
  };
  detailsMode(false);
  document.querySelectorAll("#steps details").forEach((e) => (e.open = true));
  graph();
};
window.onafterprint = () => {
  if (!printed) return;
  detailsMode(printed.mode);
  document
    .querySelectorAll("#steps details")
    .forEach((e, i) => (e.open = printed.states[i]));
  printed = null;
  graph();
};
$("print").onclick = () => {
  if (!solution && $("theory").hidden) {
    run();
    if (!solution) return;
  }
  window.print();
};
loadTask(0);
