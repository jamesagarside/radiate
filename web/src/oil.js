// Oil view (#oil): what's in the tank, how long it lasts, what uses it and what that
// costs, from `oil_tank` and `oil` in the state the app already has, and the daily
// levels from GET /api/v1/oil-tank/levels. The words and the chart are in oil-words.js.
//
// The cards redraw in place with lit on every state. The chart is SVG redrawn only when
// its data or width changes, so a focused day keeps its focus through a tick.

import { html, nothing, render as draw } from "lit";
import { classMap } from "lit/directives/class-map.js";
import {
  boilerOnly, cellCost, cellLitres, chartSvg, headline, houseLine, inSentence, levelText, notes, offered, offText, pointText,
  points, refillRows, dayDate, shares, tableNotes, tableRows, trendText, useRows, useText, whole, NONE,
} from "./oil-words.js";

const $ = (id) => document.getElementById(id);
const LEVELS_MS = 600000; // a new daily level comes once a day
const RETRY_MS = 60000;

// Icon names drawn from data, listed so the build ships them.
const ICONS = [{ icon: "triangle-exclamation" }, { icon: "droplet" }];
void ICONS;

export function createOil({ transport, isAuthError, onAuth, pendingValue, change, lockText, toast }) {
  let state = null;
  let open = false;
  let levels = null; // null until the first answer
  let failed = false;
  let timer = null;
  let loading = false;
  let again = false; // asked for the levels while they were loading
  let fault = null; // whether the tank figures could be worked out, as of the last state
  let list = [];
  let drawn = ""; // the chart last drawn: its points and width
  let active = null; // the day with the tab stop
  const pending = new Map(); // appliance id: its switch on the way to the server

  const pendingFor = (id) => {
    if (!pending.has(id)) pending.set(id, pendingValue());
    return pending.get(id);
  };

  // ---------- the cards ----------

  const stat = (label, value, sub) => html`
    <div><dt>${label}</dt><dd><span class="stat-value">${value}</span>${sub ? html`<span class="stat-sub">${sub}</span>` : nothing}</dd></div>`;

  function levelCard(t, oil) {
    const h = headline(t, oil);
    const only = boilerOnly(t, oil);
    const full = t.capacity_litres && t.level_litres != null ? Math.min(100, Math.round((100 * t.level_litres) / t.capacity_litres)) : null;
    const left = h.pair
      ? h.pair.map(([value, label], i) => stat(i ? "Or days left" : "Days left", value, label[0].toUpperCase() + label.slice(1)))
      : t.days_left != null
        ? stat("Days left", whole(t.days_left), t.days_left_low != null || t.days_left_high != null ? between(t) : "An estimate")
        : stat("Days left", t.days_left_high != null ? whole(t.days_left_high) : NONE, t.days_left_high != null ? "At most" : "Not known yet");
    return html`
      <dl class="stat-grid oil-stats">
        ${stat("In the tank", t.level_litres != null ? `${whole(t.level_litres)} L` : NONE, levelText(t))}
        ${left}
        ${only ? stat(only[0], whole(only[1]), "Days left, an estimate") : nothing}
      </dl>
      ${full != null ? html`<wa-progress-bar class="oil-full" value=${full} label=${`Tank ${full}% full`}></wa-progress-bar>` : nothing}
      ${t.reserve_litres ? html`<p class="help-line">Days left stop at the ${whole(t.reserve_litres)} L kept in reserve.</p>` : nothing}`;
  }

  const between = (t) => {
    if (t.days_left_low == null) return `At most ${whole(t.days_left_high)}`;
    if (t.days_left_high == null) return `At least ${whole(t.days_left_low)}`;
    return t.days_left_low === t.days_left_high ? "An estimate" : `${whole(t.days_left_low)} to ${whole(t.days_left_high)}`;
  };

  const cell = (c, currency) => html`
    <td><span class="oil-litres">${cellLitres(c)}</span>
      ${c?.cost == null ? nothing : html`<span class="oil-cost">${cellCost(c, currency).replace(/\u00a0/g, " ")}</span>`}</td>`;

  function row(r, currency) {
    return html`
      <tr class=${classMap({ "oil-total": r.kind === "total" })}>
        <th scope="row"><span class="oil-name">${r.kind === "total" ? nothing : html`<span class="oil-key" data-kind=${r.kind} aria-hidden="true"></span>`}${r.name}</span>
          <span class="oil-basis">${r.basis}</span></th>
        ${r.cells.map((c, i) => cell(c, currency[i]))}
      </tr>`;
  }

  function useCard(t, oil) {
    const table = useRows(t, oil);
    const now = oil?.price?.currency;
    const currency = [now, now, oil?.month?.currency ?? now]; // a day, today, this month
    const parts = shares(table);
    const apps = oil?.appliances ?? [];
    return html`
      <p class="oil-use">${useText(t)}</p>
      ${parts.length ? html`
        <div class="oil-bar" role="img" aria-label=${`Of each day's oil: ${parts.map((p) => `${inSentence(p.name)} ${p.percent}%`).join(", ")}`}>
          ${parts.map((p) => html`<span data-kind=${p.kind} style=${`flex-grow:${p.share.toFixed(4)}`}></span>`)}
        </div>` : nothing}
      ${table.rows.length || table.total ? html`
        <table class="oil-table">
          <caption class="wa-visually-hidden">Oil used by each thing on the tank, in litres${oil?.price ? " with its cost" : ""}</caption>
          <thead><tr><th scope="col"><span class="wa-visually-hidden">What uses it</span></th><th scope="col">A day</th><th scope="col">Today</th><th scope="col">This month</th></tr></thead>
          <tbody>${table.rows.map((r) => row(r, currency))}</tbody>
          ${table.total ? html`<tfoot>${row(table.total, currency)}</tfoot>` : nothing}
        </table>` : nothing}
      ${tableNotes(t, oil, table).map(([text, href, link]) => html`<p class="help-line">${text}${href ? html` <a href=${href}>${link}</a>` : nothing}</p>`)}
      ${apps.length ? html`<div class="oil-switches">${apps.map((a) => applianceRow(a, t, oil))}</div>` : nothing}`;
  }

  // ---------- the appliance switch ----------

  function applianceRow(a, t, oil) {
    const p = pendingFor(a.id);
    const on = p.shown(a.on);
    const why = lockText("household");
    const left = p.busy ? "" : offText(a, t, oil);
    const name = inSentence(a.name);
    // The hint slot is what the switch inside <wa-switch> is described by. An attribute
    // on the element itself never reaches it.
    return html`
      <div class="oil-switch">
        <wa-switch with-hint .checked=${on} ?disabled=${Boolean(why)} ?data-locked=${Boolean(why)} ?data-busy=${p.busy}
          @change=${(e) => set(a, e.target.checked)}>${a.name} in use
          <span slot="hint" class="oil-hint">
            ${why ? html`<wa-tag size="s" class="lock-tag">${why}</wa-tag>` : nothing}
            ${left ? html`<span class="oil-off-days">${left}</span>` : nothing}
            <span class="help-line">Radiate can't switch the ${name}. Change this when you turn it ${on ? "off" : "on"}, so Radiate knows whether to expect it to use oil.</span>
          </span></wa-switch>
        ${p.error ? html`<p class="error-line" role="alert">${p.error}</p>` : nothing}
      </div>`;
  }

  // Busy belongs on the switch itself, inside <wa-switch>.
  async function tieBusy() {
    for (const sw of $("oil-uses").querySelectorAll(".oil-switch wa-switch")) {
      await sw.updateComplete;
      sw.input?.setAttribute("aria-busy", String("busy" in sw.dataset));
    }
  }

  function set(a, on) {
    const p = pendingFor(a.id);
    if (on === p.shown(a.on)) return;
    change(p, on, `appliances/${encodeURIComponent(a.id)}`, { on }, () => render(state))
      .then((took) => took && toast(`${a.name} marked ${on ? "on" : "off"}. Days of oil left now ${on ? "count it" : "leave it out"}.`));
  }

  // ---------- the rest ----------

  const noteRow = (n) => html`
    <wa-callout variant="warning" size="s" data-code=${n.code}>
      <wa-icon slot="icon" name="triangle-exclamation"></wa-icon>
      <p>${n.title ? html`<strong>${n.title}</strong> ` : nothing}${n.text}${n.link ? html` <a href=${n.link}>Oil tank settings</a>` : nothing}</p>
    </wa-callout>`;

  function refills(t) {
    const rows = refillRows(t);
    if (!rows.length) return html`<p class="empty-note">No delivery seen yet${t.measured_since ? ` since readings began on ${dayDate(t.measured_since)}` : ""}.</p>`;
    return html`<ul class="oil-refills">${rows.map((r) => html`
      <li><span class="oil-refill-day">${dayDate(r.at)}</span><strong class="readout">${r.change}</strong><span class="oil-refill-levels">${r.levels}</span></li>`)}</ul>`;
  }

  function setText(id, text) {
    const el = $(id);
    if (el.textContent !== text) el.textContent = text;
    el.hidden = !text;
  }

  function render(s) {
    state = s;
    const was = fault;
    fault = Boolean(s.oil_tank?.fault);
    if (open && was !== null && was !== fault) load(); // a fault hides the daily levels
    const line = offered(s) ? houseLine(s) : "";
    $("oil-line").hidden = !line;
    if ($("oil-line-link").textContent !== line) $("oil-line-link").textContent = line;
    if (!open || !offered(s)) return;
    const t = s.oil_tank, oil = s.oil;
    const h = headline(t, oil);
    $("oil").dataset.state = h.kind;
    setText("oil-headline", h.main);
    setText("oil-detail", h.detail);
    draw(html`${notes(s).map(noteRow)}`, $("oil-notes"));
    draw(levelCard(t, oil), $("oil-level"));
    draw(useCard(t, oil), $("oil-uses"));
    tieBusy();
    draw(refills(t), $("oil-refills"));
    drawChart();
  }

  // ---------- the chart ----------

  function readout(i) {
    $("oil-readout").textContent = list[i] ? pointText(list[i]) : "";
  }

  function drawChart() {
    const box = $("oil-chart");
    list = levels && state ? points(levels, state.oil_tank) : [];
    const any = list.some((p) => p.litres != null);
    $("oil-chart-wrap").hidden = !any;
    $("oil-table-toggle").hidden = !any;
    $("oil-table-wrap").hidden = !any || !$("oil-table-toggle").checked;
    const why = any ? "" : emptyText();
    setText("oil-chart-empty", why);
    if (!any) { drawn = ""; return; }
    const width = Math.floor(box.clientWidth);
    if (!width) return;
    const next = `${width} ${JSON.stringify(list)}`;
    if (next === drawn) return;
    drawn = next;
    const focused = box.contains(document.activeElement);
    const i = activeIndex();
    box.innerHTML = chartSvg(list, { width, height: width < 520 ? 190 : 240, active: i });
    box.setAttribute("aria-label", trendText(list));
    readout(i);
    if (focused) box.querySelector(`.oil-slot[data-i="${i}"]`)?.focus();
    draw(html`${tableRows(list).map(([day, level, note]) => html`<tr><th scope="row">${day}</th><td>${level}</td><td>${note}</td></tr>`)}`, $("oil-table-body"));
  }

  function emptyText() {
    if (failed) return "Couldn't load the daily levels. Retrying…";
    if (levels == null) return "Loading the daily levels…";
    if (state?.oil_tank?.fault) return "No chart while Radiate can't work out the oil figures.";
    return "No full day yet. The first level appears after midnight.";
  }

  const activeIndex = () => {
    const i = list.findIndex((p) => p.day === active);
    return i < 0 ? list.length - 1 : i;
  };

  function move(to) {
    const slots = $("oil-chart").querySelectorAll(".oil-slot");
    if (!slots.length) return;
    const i = Math.max(0, Math.min(slots.length - 1, to));
    for (const g of slots) g.setAttribute("tabindex", "-1");
    slots[i].setAttribute("tabindex", "0");
    slots[i].focus();
    active = i === list.length - 1 ? null : list[i].day;
    readout(i);
  }

  function wireChart() {
    const box = $("oil-chart");
    box.addEventListener("keydown", (e) => {
      const at = Number(document.activeElement?.dataset?.i ?? NaN);
      if (Number.isNaN(at)) return;
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: list.length - 1 }[e.key];
      if (to == null) return;
      e.preventDefault();
      move(to);
    });
    const at = (e) => {
      const i = Number(e.target.closest?.(".oil-slot")?.dataset.i ?? NaN);
      return Number.isNaN(i) ? null : i;
    };
    box.addEventListener("click", (e) => { const i = at(e); if (i != null) move(i); });
    box.addEventListener("pointerover", (e) => { const i = at(e); if (i != null && e.pointerType === "mouse") readout(i); });
    box.addEventListener("pointerleave", () => readout(activeIndex()));
    if (typeof ResizeObserver === "function") new ResizeObserver(() => { if (open && state) drawChart(); }).observe(box.parentElement.parentElement);
  }

  async function load() {
    if (loading) { again = true; return; }
    loading = true;
    again = false;
    try {
      levels = (await transport.get("oil-tank/levels")).days;
      failed = false;
    } catch (err) {
      if (isAuthError(err)) onAuth();
      failed = levels == null;
    }
    loading = false;
    clearTimeout(timer);
    if (!open) return;
    if (again) return load();
    timer = setTimeout(load, failed ? RETRY_MS : LEVELS_MS);
    if (state) drawChart();
  }

  $("oil-table-toggle").addEventListener("change", () => { $("oil-table-wrap").hidden = !$("oil-table-toggle").checked; });
  wireChart();

  return {
    // Each new state: the House view's line, and this view while it is open.
    update: render,
    offered: () => offered(state),
    redraw() { if (open && state) render(state); },
    show() {
      open = true;
      drawn = "";
      if (state) render(state);
      load();
    },
    hide() {
      open = false;
      clearTimeout(timer);
    },
  };
}
