// The words, rows and chart of the Oil view (oil.js), from `oil_tank` and `oil` in
// GET /api/v1/state and the daily levels in GET /api/v1/oil-tank/levels. Pure, with no
// imports, so Node tests them (tests/server/test_oil_js.py).
//
// The server works out every figure. This module only says what each one covers, and
// whether it was measured or is an estimate.

export const NONE = "–"; // the one placeholder for a missing value (design standards)

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const parse = (iso) => {
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
export const longDate = (iso) => { const d = parse(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
export const shortDate = (iso) => { const d = parse(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)}`; };
export const dayDate = (iso) => `${DAYS[parse(iso).getUTCDay()]} ${shortDate(iso)}`;
const nextDay = (iso) => new Date(parse(iso).getTime() + 86400000).toISOString().slice(0, 10);

// "1,243": a level or a big total. "7.6": litres a day, one decimal under 100.
export const whole = (x) => (x == null ? NONE : Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
export const litres = (x) => (x == null ? NONE : x < 99.95 ? x.toFixed(1) : whole(x));
// A figure in the table of what uses the oil: the server's own, to the last digit it gives,
// so that the lines add up to the whole tank as they are shown.
const exact = (x) => x.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",");
export const cellLitres = (c) => (c?.litres == null ? NONE : `${exact(c.litres)} L`);
export const cellCost = (c, currency) => (c?.cost == null ? "" : money(c.cost, currency));
export const days = (n) => (n === 1 ? "1 day" : `${whole(n)} days`);

export function money(x, currency = "GBP") {
  if (x == null) return NONE;
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency }).format(x);
  } catch {
    return `${x.toFixed(2)} ${currency}`;
  }
}

export function ageText(seconds) {
  if (seconds == null) return "";
  const min = Math.round(seconds / 60);
  if (min < 2) return "just now";
  if (min < 90) return `${min} min ago`;
  const h = Math.round(seconds / 3600);
  if (h < 36) return `${h} hours ago`;
  return `${days(Math.round(seconds / 86400))} ago`;
}

// "range cooker" inside a sentence. An abbreviation keeps its capitals.
export const inSentence = (name) => (/^.[a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name);

// Whether there is anything to show: a tank reading, now or before, or an appliance.
export const offered = (s) => {
  const t = s?.oil_tank;
  return Boolean(t && (t.measured_since || t.level_litres != null || t.fault || s.oil?.appliances?.length));
};

// ---------- days left ----------

const range = (low, high) => {
  if (low == null && high == null) return "";
  if (high == null) return `at least ${whole(low)}`;
  if (low == null) return `at most ${whole(high)}`;
  return low === high ? "" : `${whole(low)} to ${whole(high)}`;
};

// The days left, as the view's headline: { main, detail, kind }. `kind` is the state,
// for tests and the House view's line.
export function headline(t, oil) {
  if (t.level_litres == null) {
    if (t.fault) return { kind: "none", main: "Radiate can't work out the oil figures.", detail: "" };
    return t.measured_since
      ? { kind: "none", main: "Waiting for a steady oil level.", detail: "It takes three readings that agree." }
      : { kind: "none", main: "No oil level yet.", detail: "Radiate gets the level from Home Assistant. Pick the tank's level entity in the Radiate integration there." };
  }
  const use = t.measured_use ?? {};
  const { days_left: mid, days_left_low: low, days_left_high: high } = t;
  if (mid == null && high == null) {
    return { kind: "level", main: `${whole(t.level_litres)} L of oil left.`, detail: "Radiate needs a few days of readings to say how long it will last." };
  }
  if (mid == null) {
    return {
      kind: "at-most",
      main: `At most ${days(high)} of oil left.`,
      detail: "Radiate needs a few days of tank readings to say how long it will last.",
    };
  }
  if (use.step_pending) {
    const wait = "Radiate will know in a day or two.";
    if (use.step_direction === "down" && low != null) {
      return {
        kind: "step",
        main: `About ${days(low)} of oil left if the fall carries on, or about ${whole(mid)} if it was a one-off.`,
        detail: `The oil level fell faster than usual in the last day or two. ${wait}`,
        pair: [[whole(low), "if the fall carries on"], [whole(mid), "if it was a one-off"]],
      };
    }
    if (use.step_direction === "up") {
      const carries = high != null ? `about ${whole(high)}` : "longer";
      return {
        kind: "step",
        main: `About ${days(mid)} of oil left if the rise was a one-off, or ${carries} if the tank goes on falling more slowly.`,
        detail: `The oil level rose, or fell less than usual, by too little to count as a delivery. ${wait}`,
        pair: [[whole(mid), "if it was a one-off"], [high != null ? whole(high) : "Longer", "if use stays lower"]],
      };
    }
    return {
      kind: "step",
      main: `About ${days(mid)} of oil left${range(low, high) ? `, ${range(low, high)}` : ""}.`,
      detail: `The oil level moved away from its usual fall in the last day or two. ${wait}`,
    };
  }
  const between = range(low, high);
  const main = `About ${days(mid)} of oil left${between ? `, ${between}` : ""}.`;
  return { kind: t.stale ? "stale" : t.use_rate ?? "measured", main, detail: rateText(t, oil) };
}

// Where the rate behind the days left came from.
export function rateText(t, oil) {
  const use = t.measured_use ?? {};
  if (t.fault && t.age_s != null) return `The last good figures, from the level read ${ageText(t.age_s)}.`;
  if (t.stale && t.age_s != null) return `Counted down from the last level, read ${ageText(t.age_s)}.`;
  switch (t.use_rate) {
    case "measured":
      if (use.carried) return "Based on how fast the tank fell before. The latest days can't say yet.";
      if (use.status === "provisional") return `Provisional: based on how fast the tank fell over ${days(use.days)}, and it can still change.`;
      return `Based on how fast the tank fell over ${days(use.days)}.`;
    case "expected":
      return t.shares?.other_on === false
        ? `Counts the boiler only, as ${allOff(t, oil)} off. An estimate until the tank shows it.`
        : "An estimate from the boiler's usual use and what else is on the tank. The tank hasn't shown it yet.";
    case "nozzle":
    case "learned":
      return "Counts the boiler's use only, estimated from burner time.";
    default:
      return "";
  }
}

// "the range cooker is", or "the range cooker and garage heater are", for a sentence.
function allOff(t, oil) {
  const names = (oil?.appliances ?? []).map((a) => inSentence(a.name));
  if (names.length < 2) return `the ${names[0] ?? inSentence(t.shares.other_name ?? "other use")} is`;
  return `the ${names.slice(0, -1).join(", ")} and ${names.at(-1)} are`;
}

// The daily fall of the tank, in words: measured, so its range is the tank's own.
export function useText(t) {
  const use = t.measured_use ?? {};
  if (use.litres_per_day == null) return "How fast the tank falls isn't measured yet.";
  const between = use.low != null && use.high != null && litres(use.low) !== litres(use.high) ? ` (${litres(use.low)} to ${litres(use.high)})` : "";
  let text = `The tank falls by about ${litres(use.litres_per_day)} L a day${between}, measured over ${days(use.days)}.`;
  if (use.trend && use.usual_litres_per_day != null) text += ` That's ${use.trend} from about ${litres(use.usual_litres_per_day)} L.`;
  return text;
}

export function levelText(t) {
  const parts = [];
  if (t.capacity_litres && t.level_litres != null) parts.push(`${Math.round((100 * t.level_litres) / t.capacity_litres)}% of ${whole(t.capacity_litres)} L`);
  if (t.age_s != null) parts.push(`read ${ageText(t.age_s)}`);
  const text = parts.join(", ");
  return text && text[0].toUpperCase() + text.slice(1);
}

// With every appliance off: [label, days], or null. One appliance has this beside its
// switch instead (`offText`).
export function boilerOnly(t, oil) {
  const apps = oil?.appliances ?? [];
  if (apps.length < 2 || !apps.some((a) => a.on) || t.days_left_boiler_only == null) return null;
  return ["With everything but the boiler off", t.days_left_boiler_only];
}

// Beside an appliance's switch: the days left with it off, when it is the only one.
export function offText(a, t, oil) {
  if (oil.appliances.length !== 1) return "";
  if (a.on) return t.days_left_boiler_only == null ? "" : `With it off: about ${days(t.days_left_boiler_only)} of oil left, an estimate.`;
  return t.days_left == null ? "" : `Days left count the boiler only: about ${whole(t.days_left)}.`;
}

// ---------- what uses the oil ----------

const BASIS = {
  measured: "Worked out from the tank's fall, less the boiler's use",
  learned: "Estimate, from what the tank showed before",
  rated: "Estimate, from its rated use",
};

const PERIODS = ["per_day", "today", "month"];

// The table of what uses the oil: { rows, total, split, unnamed }. Each row is
// { id, name, basis, cells: [per day, today, this month], kind }. `split` is false when
// only the tank's total is known, for want of burner metering. `unnamed` is true when
// something uses oil and nothing but the boiler is named.
export function useRows(t, oil) {
  const of = (read) => PERIODS.map((p) => read(oil?.[p] ?? {}) ?? null);
  const apps = oil?.appliances ?? [];
  const boiler = of((p) => p.boiler);
  const tank = of((p) => p.tank);
  const has = (cells) => cells.some((c) => c?.litres != null);
  const split = has(boiler);
  const fall = t?.measured_use?.litres_per_day;
  const daily = tank[0]?.litres;
  const agrees = fall != null && daily != null && Math.abs(daily - fall) < 0.1;
  const totalBasis = agrees ? "A day is measured from the tank's fall, the rest an estimate" : "Estimate: the lines above, added up";
  const total = { id: "tank", kind: "total", name: "Whole tank", basis: split ? totalBasis : "Measured from the tank's fall", cells: tank };
  if (!split) return { rows: [], total: has(tank) ? total : null, split, unnamed: false };

  const rows = [{ id: "boiler", kind: "boiler", name: "Boiler", basis: "Heating and hot water. Estimate, from burner time", cells: boiler }];
  for (const a of apps) {
    rows.push({
      id: a.id,
      kind: "appliance",
      name: a.name,
      basis: a.on ? BASIS[a.basis] ?? "Not known yet" : a.switched_at ? `Off since ${shortDate(a.switched_at)}` : "Off",
      cells: of((p) => p.appliances?.[a.id]),
    });
  }
  const unexplained = of((p) => p.unexplained);
  const unnamed = !apps.length && has(unexplained);
  if (has(unexplained)) {
    rows.push(unnamed
      ? { id: "unexplained", kind: "unexplained", name: "Something else", basis: "What the tank loses beyond the boiler's use", cells: unexplained }
      : { id: "unexplained", kind: "unexplained", name: "Not explained", basis: "Neither the boiler nor anything else named here", cells: unexplained });
  }
  const unsplit = of((p) => p.unsplit);
  if (has(unsplit)) rows.push({ id: "unsplit", kind: "unsplit", name: "Not split", basis: "Days without burner metering, measured from the tank's fall", cells: unsplit });
  // With only the boiler on the tank, its row is the whole of it.
  return { rows, total: rows.length > 1 ? total : null, split, unnamed };
}

// The daily use as shares of a bar: [{ id, kind, name, litres, share, percent }]. Empty
// with fewer than two parts, when a bar would say nothing. The percentages are whole and
// make 100: those rounded down by the most take what is left over.
export function shares(table) {
  const parts = table.rows
    .map((r) => ({ id: r.id, kind: r.kind, name: r.name, litres: r.cells[0]?.litres ?? 0 }))
    .filter((p) => p.litres > 0);
  const sum = parts.reduce((a, p) => a + p.litres, 0);
  if (parts.length < 2) return [];
  const out = parts.map((p) => ({ ...p, share: p.litres / sum, percent: Math.floor((100 * p.litres) / sum) }));
  const spare = 100 - out.reduce((a, p) => a + p.percent, 0);
  const cut = (p) => 100 * p.share - p.percent;
  for (const p of [...out].sort((a, b) => cut(b) - cut(a)).slice(0, spare)) p.percent += 1;
  return out;
}

// What the table leaves out, as [text, link, link text] lines.
export function tableNotes(t, oil, table) {
  const out = [];
  const apps = oil?.appliances ?? [];
  if (!table.split && table.total) {
    const who = apps.length === 1 ? `the ${inSentence(apps[0].name)}` : "everything else";
    out.push([`Splitting this between the boiler and ${who} needs burner metering, so only the whole tank is shown.`]);
  }
  if (table.unnamed) out.push(["Name what else uses the oil to count it each day and month.", "#settings/tank", "Oil tank settings"]);
  if (oil?.price == null) {
    if (table.split || table.total) out.push(["No oil price is set, so there are litres and no costs.", "#settings/tank", "Set a price"]);
  } else {
    out.push(priceLine(oil.price));
    const from = oil.month?.cost_from;
    if (from) out.push([`This month's costs count from ${longDate(from)}, when the currency changed.`]);
  }
  const missing = oil?.month?.days_missing;
  if (missing && (table.split || table.total)) out.push([`This month leaves out ${days(missing)} Radiate couldn't count.`]);
  return out;
}

// The price the costs use, and a warning when it is old or looks wrong.
function priceLine(p) {
  const price = `${money(p.per_litre, p.currency)} a litre`;
  const ha = p.source === "home_assistant";
  let text = `Costs use ${price}${ha ? ", from Home Assistant" : ""}.`;
  if (p.stale && p.at) text += ha ? ` It was last sent on ${longDate(p.at)}.` : ` Home Assistant last sent a price on ${longDate(p.at)}.`;
  if (!p.unlikely) return [text];
  return [`${text} That is more than oil costs. Check that it isn't in pence or cents.`, "#settings/tank", "Oil tank settings"];
}

// ---------- alerts ----------

const ALERTS = {
  "oil.fault": "Old figures.",
  "oil.level_stale": "Old reading.",
  "oil.sudden_drop": "Sudden drop.",
  "oil.unexplained": "Unexplained oil use.",
  "oil.use_up": "Oil use is up.",
  "oil.above_rating": "More than its rating.",
  "oil.accounting_mismatch": "The figures don't agree.",
};

// The oil alerts that are up, in the server's own words: { code, title, text, link }.
export function notes(s) {
  return (s.alert_details ?? [])
    .filter((a) => a.code?.startsWith("oil."))
    .map((a) => ({
      code: a.code,
      title: ALERTS[a.code] ?? "",
      text: /[.!?]$/.test(a.message) ? a.message : `${a.message}.`,
      link: /in Settings/.test(a.message) ? "#settings/tank" : null,
    }));
}

// ---------- deliveries ----------

// Deliveries and sudden drops, newest first: { at, text, kind }.
export function refillRows(t) {
  const rows = [
    ...(t.refills ?? []).map((r) => ({ at: r.at, kind: "refill", change: `${whole(r.added_litres)} L added`, levels: `${whole(r.before_litres)} L to ${whole(r.after_litres)} L` })),
    ...(t.drops ?? []).map((r) => ({ at: r.at, kind: "drop", change: `${whole(r.lost_litres)} L lost at once`, levels: `${whole(r.before_litres)} L to ${whole(r.after_litres)} L` })),
  ];
  return rows.sort((a, b) => (a.at < b.at ? 1 : -1));
}

// ---------- the level chart ----------

// One point per day, oldest first: { day, litres, jump, change, now }. The level now
// goes on the end, so the line reaches the figure above it. `change` is the delivery or
// drop seen that day.
export function points(levels, t) {
  const out = levels.map((d) => ({ ...d }));
  const today = t?.measured_at?.slice(0, 10);
  if (today && t.level_litres != null && !t.stale && out.length && today > out.at(-1).day) {
    for (let day = nextDay(out.at(-1).day); day < today; day = nextDay(day)) out.push({ day, litres: null, jump: false });
    out.push({ day: today, litres: t.level_litres, jump: false, now: true });
  }
  for (const r of t ? refillRows(t) : []) {
    const p = out.find((x) => x.day === r.at.slice(0, 10));
    if (!p) continue;
    p.change = p.change ? `${r.change}, ${p.change}` : r.change;
    p.refill = p.refill || r.kind === "refill";
    if (p.now) p.jump = true;
  }
  return out;
}

export function pointText(p) {
  const when = p.now ? "Now" : dayDate(p.day);
  const level = p.litres == null ? "no level, as there weren't enough readings" : `${whole(p.litres)} L`;
  return `${when}: ${level}.${p.change ? ` ${p.change}.` : ""}`;
}

// The chart in words, for its label.
export function trendText(list) {
  const known = list.filter((p) => p.litres != null);
  if (!known.length) return "Tank level by day: no levels yet.";
  const a = known[0], b = known.at(-1);
  const end = b.now ? "now" : `on ${longDate(b.day)}`;
  const jumps = list.filter((p) => p.change).map((p) => `${p.change} on ${longDate(p.day)}`);
  const gaps = list.length - known.length;
  return [
    `Tank level by day: ${whole(a.litres)} L on ${longDate(a.day)}, ${whole(b.litres)} L ${end}.`,
    jumps.length ? ` ${jumps.join(". ")}.` : "",
    gaps ? ` ${days(gaps)} without a level.` : "",
  ].join("");
}

export const tableRows = (list) =>
  list.map((p) => [p.now ? `${dayDate(p.day)}, now` : dayDate(p.day), p.litres == null ? NONE : whole(p.litres), p.change ?? (p.litres == null ? "Not enough readings" : "")]);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const r1 = (x) => Math.round(x * 10) / 10;

export function niceStep(max) {
  if (!(max > 0)) return 100;
  const raw = max / 4, mag = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k >= raw);
}

// The line's stretches: lists of [index, litres], broken at a day without a level and
// before a delivery or a drop.
export function stretches(list) {
  const out = [];
  let run = null;
  list.forEach((p, i) => {
    if (p.litres == null) { run = null; return; }
    if (!run || p.jump) out.push((run = []));
    run.push([i, p.litres]);
  });
  return out;
}

// The chart as SVG markup. `active` is the index of the point with the tab stop.
export function chartSvg(list, { width, height, active = list.length - 1 }) {
  const padL = 46, padR = 10, padT = 18, padB = 22;
  const plotW = Math.max(10, width - padL - padR), plotH = Math.max(10, height - padT - padB);
  const top = Math.max(0, ...list.map((p) => p.litres ?? 0));
  const step = niceStep(top);
  const max = Math.max(step, Math.ceil(top / step) * step);
  const y = (v) => r1(padT + plotH - (v / max) * plotH);
  const gap = plotW / Math.max(1, list.length);
  const x = (i) => r1(padL + gap * (i + 0.5));
  const out = [`<svg class="oil-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="false">`];
  for (let v = 0; v <= max + 1e-9; v += step) {
    out.push(`<line class="${v === 0 ? "oil-zero" : "oil-grid"}" x1="${padL}" x2="${width - padR}" y1="${y(v)}" y2="${y(v)}"/>`);
    out.push(`<text class="oil-tick" x="${padL - 6}" y="${y(v) + 4}" text-anchor="end">${whole(v)}${v + step > max + 1e-9 ? " L" : ""}</text>`);
  }
  for (const run of stretches(list)) {
    const line = run.map(([i, v], n) => `${n ? "L" : "M"}${x(i)} ${y(v)}`).join("");
    if (run.length === 1) {
      out.push(`<circle class="oil-dot" cx="${x(run[0][0])}" cy="${y(run[0][1])}" r="2"/>`);
    } else {
      out.push(`<path class="oil-area" d="${line}L${x(run.at(-1)[0])} ${y(0)}L${x(run[0][0])} ${y(0)}Z"/>`);
      out.push(`<path class="oil-line" d="${line}"/>`);
    }
  }
  const every = Math.max(1, Math.ceil(list.length / Math.max(1, Math.floor(plotW / 62))));
  list.forEach((p, i) => {
    // Count back from today, so the last label is always there.
    if ((list.length - 1 - i) % every === 0 && x(i) - 18 > padL - 10) {
      const last = i === list.length - 1;
      out.push(`<text class="oil-tick" x="${last ? width - padR : x(i)}" y="${height - 6}" text-anchor="${last ? "end" : "middle"}">${p.now ? "Now" : shortDate(p.day)}</text>`);
    }
    if (p.change) {
      const at = x(i), near = at > width - 110;
      out.push(`<line class="oil-mark" x1="${at}" x2="${at}" y1="${padT - 4}" y2="${y(0)}"/>`);
      out.push(`<text class="oil-mark-text" x="${near ? at - 5 : at + 5}" y="${padT - 6}" text-anchor="${near ? "end" : "start"}">${esc(p.change)}</text>`);
    }
  });
  list.forEach((p, i) => {
    out.push(`<g class="oil-slot" data-i="${i}" tabindex="${i === active ? 0 : -1}" role="img" aria-label="${esc(pointText(p))}">`);
    out.push(`<rect class="oil-hit" x="${r1(padL + gap * i)}" y="${padT}" width="${r1(gap)}" height="${plotH}"/>`);
    out.push(`<line class="oil-cross" x1="${x(i)}" x2="${x(i)}" y1="${padT}" y2="${y(0)}"/>`);
    if (p.litres != null) out.push(`<circle class="oil-point" cx="${x(i)}" cy="${y(p.litres)}" r="4.5"/>`);
    out.push("</g>");
  });
  out.push("</svg>");
  return out.join("");
}

// ---------- the Boiler card ----------

const hours = (h) => (h == null ? NONE : `${h.toFixed(1)} h`);
const count = (n, one, many) => `${whole(n)} ${n === 1 ? one : many}`;
const minutes = (s) => { const m = Math.max(1, Math.round(s / 60)); return m < 120 ? `${m} min` : `${(s / 3600).toFixed(1)} h`; };

// Today's burner figures for the Boiler card, as { id, label, value, sub }. Each says
// what it covers and whether it was measured.
export function burnerStats(state) {
  const a = state.accounting?.today;
  const b = state.boiler ?? {};
  const out = [];
  if (!a) return out;
  const m = a.burner ?? {};
  const metered = Boolean(m.metered);
  const relay = a.basis === "relay" || !metered;
  if (relay) {
    out.push({ id: "burner", label: "Heating relay on today", value: hours(a.relay_hours ?? a.burner_hours), sub: "Heating only. The burner isn't metered, so it ran for this long at most" });
  } else {
    const how = a.basis === "mixed" ? "Part measured, part from relay time" : "Measured";
    out.push({ id: "burner", label: "Burner on today", value: hours(a.burner_hours_total), sub: `${how}: ${hours(a.burner_hours)} heating, ${hours(m.store_hours)} hot water` });
  }
  if ((relay ? a.litres : a.litres_total) != null) {
    const kwh = relay ? a.kwh : a.kwh_total;
    const heat = kwh != null ? `, ${whole(kwh)} kWh of heat` : "";
    out.push({
      id: "oil",
      label: "Boiler oil today",
      value: `${litres(relay ? a.litres : a.litres_total)} L`,
      sub: relay
        ? `Heating only${heat}. Estimate from relay time, so at most`
        : `Heating and hot water${heat}. Estimate from burner time`,
    });
  }
  if (metered && m.starts != null) {
    const again = m.relights ? ` ${count(m.relights, "relight", "relights")} while heat was still called for.` : "";
    const last = b.burner_starts_last_hour != null ? ` ${whole(b.burner_starts_last_hour)} in the last hour.` : "";
    out.push({ id: "starts", label: "Burner starts today", value: whole(m.starts), sub: `Measured, heating and hot water.${last}${again}` });
  }
  if (a.starts != null) {
    const last = b.starts_last_hour != null ? ` ${whole(b.starts_last_hour)} in the last hour.` : "";
    out.push({ id: "relay", label: "Relay starts today", value: whole(a.starts), sub: `Times Radiate called for heating.${last}` });
  }
  const gaps = [];
  if (a.relay_unread_s >= 60) gaps.push(`${minutes(a.relay_unread_s)} when the relay couldn't be read`);
  if (a.no_heat_s >= 60) gaps.push(`${minutes(a.no_heat_s)} while the no-heat alert was up, as no oil was burning`);
  if (gaps.length) out.push({ id: "gaps", label: "Left out today", value: minutes((a.relay_unread_s >= 60 ? a.relay_unread_s : 0) + (a.no_heat_s >= 60 ? a.no_heat_s : 0)), sub: `${gaps.join(", and ")}` });
  return out;
}

// The House view's line, once there is a level: "1,243 L of oil, about 84 days left".
export function houseLine(s) {
  const t = s?.oil_tank;
  if (!t || t.level_litres == null) return "";
  const level = `${whole(t.level_litres)} L of oil`;
  const old = t.stale ? " at the last reading" : "";
  if (t.days_left == null) return t.days_left_high != null ? `${level}${old}, at most ${days(t.days_left_high)} left` : `${level}${old}`;
  if (t.measured_use?.step_pending && t.measured_use.step_direction === "down" && t.days_left_low != null) {
    return `${level}${old}, about ${whole(t.days_left_low)} or ${days(t.days_left)} left`;
  }
  return `${level}${old}, about ${days(t.days_left)} left`;
}
