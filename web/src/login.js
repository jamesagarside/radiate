// Login page (ADR-0006). Asks the server how people sign in, then offers a password
// form, single sign-on buttons, or, before anyone has an account, the command that adds
// the first one. Every URL is relative, so it works behind a proxy path too.

import "./wa.js";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/callout/callout.js";
import "@awesome.me/webawesome/dist/components/card/card.js";
import "@awesome.me/webawesome/dist/components/divider/divider.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/input/input.js";
import "./styles/app.css";
import "./styles/login.css";

const $ = (id) => document.getElementById(id);
const api = (p) => new URL(`api/v1/${p}`, document.baseURI).toString();
const home = () => new URL("./", document.baseURI).toString();

function showError(text) {
  const el = $("login-error");
  el.textContent = text;
  el.hidden = !text;
}

// Inside Home Assistant's Radiate panel (ADR-0009): ask the panel for a sign-in ticket.
// The request goes only to Home Assistant's origin, and only a reply from the parent
// window on that origin counts. Resolves to the ticket, or null after `ms`.
function askHomeAssistant(origin, ms = 5000) {
  return new Promise((resolve) => {
    const done = (ticket) => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      resolve(ticket);
    };
    const onMessage = (e) => {
      if (e.source !== window.parent || e.origin !== origin) return;
      const d = e.data;
      if (!d || d.type !== "radiate-ticket" || d.v !== 1 || typeof d.ticket !== "string") return;
      done(d.ticket);
    };
    const timer = setTimeout(() => done(null), ms);
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "radiate-ticket-request", v: 1 }, origin);
  });
}

// Exchange the ticket for a session. "ok", "refused", or "none" if no ticket came.
async function signInWithHomeAssistant(origin) {
  const ticket = await askHomeAssistant(origin);
  if (!ticket) return "none";
  try {
    const res = await fetch(api("auth/home-assistant"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket }),
    });
    return res.ok ? "ok" : "refused";
  } catch {
    return "refused";
  }
}

const minutes = (s) => {
  const m = Math.max(1, Math.ceil(s / 60));
  return `${m} min`;
};

async function init() {
  let cfg;
  try {
    const res = await fetch(api("auth/config"));
    cfg = await res.json();
  } catch {
    showError("Cannot reach Radiate. Reload the page to try again.");
    return;
  }
  if (!cfg.login) { window.location.replace(home()); return; }
  // Already signed in: straight to the house.
  try {
    const me = await fetch(api("auth/me"));
    if (me.ok) { window.location.replace(home()); return; }
  } catch { /* stay here */ }

  if (new URLSearchParams(window.location.search).get("error") === "sso") {
    showError("Single sign-on didn't work. Try again, or ask whoever runs Radiate to check its log.");
  }

  const ha = cfg.methods.find((m) => m.id === "home_assistant");
  const framed = window.parent !== window;
  let refused = false;
  if (ha && framed) {
    const intro = $("login-intro");
    const said = intro.textContent;
    intro.textContent = "Signing in with Home Assistant\u2026";
    const outcome = await signInWithHomeAssistant(ha.origin);
    if (outcome === "ok") { window.location.replace(home()); return; }
    intro.textContent = said;
    refused = outcome === "refused";
    if (refused) {
      showError("Home Assistant couldn't sign you in. Reload to try again, or sign in another way.");
    }
  }

  const local = cfg.methods.some((m) => m.id === "local");
  const sso = cfg.methods.filter((m) => m.url);
  if (cfg.first_user_needed) {
    $("login-first").hidden = false;
    $("login-foot").hidden = true;
  } else if (local) {
    $("login-form").hidden = false;
    requestAnimationFrame(() => $("login-user").focus());
  } else {
    $("login-foot").hidden = true;
  }
  if (sso.length) {
    const box = $("login-sso");
    for (const m of sso) {
      const a = document.createElement("wa-button");
      if (local && !cfg.first_user_needed) a.setAttribute("appearance", "outlined");
      else a.setAttribute("variant", "brand");
      a.href = new URL(m.url, document.baseURI).toString();
      a.textContent = m.label;
      box.append(a);
    }
    box.hidden = false;
    $("login-or").hidden = !(local && !cfg.first_user_needed);
  }
  if (!local && !sso.length && !refused) {
    showError(ha
      ? "Open Radiate from Home Assistant's sidebar to sign in."
      : "No way to sign in is turned on. Check the auth section of the house file.");
  }
}

$("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = $("login-user");
  const pass = $("login-pass");
  const button = $("login-form").querySelector("wa-button[type=submit]");
  user.removeAttribute("aria-invalid");
  pass.removeAttribute("aria-invalid");
  if (!String(user.value ?? "").trim() || !pass.value) {
    const missing = !String(user.value ?? "").trim() ? user : pass;
    missing.setAttribute("aria-invalid", "true");
    showError(missing === user ? "Enter your username." : "Enter your password.");
    missing.focus();
    return;
  }
  showError("");
  button.disabled = true;
  let res;
  try {
    res = await fetch(api("auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: String(user.value).trim(), password: pass.value }),
    });
  } catch {
    button.disabled = false;
    showError("Cannot reach Radiate. Check the connection and try again.");
    return;
  }
  if (res.ok) { window.location.replace(home()); return; }
  button.disabled = false;
  if (res.status === 429) {
    const body = await res.json().catch(() => ({}));
    showError(`Too many attempts for this account. Try again in ${minutes(body.retry_after_s || 900)}.`);
  } else if (res.status === 401) {
    showError("That username and password weren't accepted. Check them and try again.");
    pass.setAttribute("aria-invalid", "true");
    pass.select();
  } else {
    showError("Radiate couldn't sign you in just now. Try again in a moment.");
  }
});

init();
