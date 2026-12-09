// Visual + behavioural regression check against the pre-refactor baseline
// (the original design export plus the patches listed in PAGES).
//
//   npm run test:visual                    # static screenshots + scripted user flows
//   npm run test:visual -- --mask-graphics # ignore SVG/canvas (icons, charts) when diffing
//   npm run test:visual -- --random --seeds=1,2,3 --steps=40   # also seeded random clicking
//   npm run test:visual -- --only=cim
//
// Requires the app to be running (BASE_URL, default http://localhost:3000) and a
// local Chrome/Edge (CHROME_PATH, auto-detected on Windows/macOS/Linux).
//
// The original pages in design-export/ are served straight from disk through
// request interception, so no second web server is needed.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXPORT_DIR = path.join(ROOT, "design-export");
const OUT_DIR = path.join(ROOT, ".visual-regression");
const ORIGIN = "http://design-export.local";

// `patches` re-apply changes the app made on top of the design export, so the
// baseline is the app's pre-refactor behaviour rather than the raw design.
const PAGES = [
  // 1440 = the design runtime host width; the app header now spans the window.
  { name: "cim", original: "Prototype.dc.html", route: "/cim", width: 1440, height: 1121, interactHeight: 1121 },
  {
    name: "cim-dashboard",
    original: "Dashboard.dc.html",
    route: "/cim/dashboard",
    // Fluid layout: 1440 matches the design runtime host the baseline renders in.
    width: 1440,
    height: 4888,
    interactHeight: 1400,
    // Charts were rebuilt in ECharts and photos moved to next/image: with
    // --mask-graphics, whole chart containers and photos are hidden on both sides.
    maskCharts: true,
    // Section hints render as two text nodes ("· " + hint) like the prototype's
    // interpolated hints; its two literal hints shape the "·" glyph a few px
    // differently (sub-pixel anti-aliasing only).
    staticTolerance: 40,
    // The dashboard was made fluid-width (no fixed canvas size or inner scroll).
    patches: [
      ["width: 1440px; height: 4870px; box-sizing", "width: 100%; box-sizing"],
      ["flex-direction: column; height: 4822px; width: 1453px\"", "flex-direction: column; width: 100%\""],
      ["style=\"flex-grow: 1; min-height: 0; overflow-y: auto;\"", "style=\"flex-grow: 1;\""],
      ["gap: 36px; width: 1360px;\"", "gap: 36px;\""],
      // Shared-creators bubbles open the Influencers tab; the hint says so.
      ["· Pick a brand in “Seen from”</span>", "· Pick a brand in “Seen from” · click a circle or link to see creators</span>"],
    ],
  },
];

function loadOriginal(file, patches = []) {
  let html = fs.readFileSync(file, "utf8");
  for (const [from, to] of patches) {
    if (html.split(from).length !== 2) throw new Error(`Baseline patch must match exactly once in ${path.basename(file)}: ${from}`);
    html = html.replace(from, to);
  }
  return html;
}

// ---------------------------------------------------------------- options

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);
const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const MASK = Boolean(args["mask-graphics"]);
const SEEDS = String(args.seeds ?? "1,7").split(",").map(Number);
const STEPS = Number(args.steps ?? 30);
const ONLY = args.only ? String(args.only).split(",") : null;
const SKIP_STATIC = Boolean(args["no-static"]);
const SKIP_SCENARIOS = Boolean(args["no-scenario"]);
const RANDOM = Boolean(args.random);

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ];
  const hit = candidates.find((p) => fs.existsSync(p));
  if (!hit) throw new Error("No Chrome/Edge found — set CHROME_PATH.");
  return hit;
}

// ---------------------------------------------------------------- browser helpers

const MIME = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".json": "application/json" };
const MASK_CSS = "svg, canvas { visibility: hidden !important; }";
// Chart containers and photos, per side (see maskCharts in PAGES).
const MASK_CHARTS_ORIGINAL =
  'div:has(> svg[role="img"]) { visibility: hidden !important; }' +
  ' [style*="background-image"] { background-image: none !important; }';
const MASK_CHARTS_APP = "[data-chart] { visibility: hidden !important; } img { visibility: hidden !important; }";
// Applied to both sides:
// - scroll anchoring nudges scroll positions by DOM-dependent amounts;
// - focus rings and carets reflect focus management (improved by Radix), not
//   design. They're hidden with CSS rather than by blurring, because blurring
//   would trigger Radix's focus recovery and change behaviour.
const BOTH_CSS =
  "* { overflow-anchor: none !important; caret-color: transparent !important; }" +
  " *:focus, *:focus-visible { outline: none !important; }";
// Next.js dev-mode indicator badge is not part of the app.
// [data-app-only]: additions with no counterpart in the design export
// (e.g. the shared-creators intersection markers).
const APP_CSS = "nextjs-portal { display: none !important; } [data-app-only] { visibility: hidden !important; }";

async function openPage(browser, url, { fromDisk, width, height, patches, maskCharts }) {
  const page = await browser.newPage();
  page.problems = [];
  page.on("pageerror", (e) => page.problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/favicon|Failed to load resource/.test(m.text())) page.problems.push(m.text());
  });
  if (fromDisk) {
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const u = new URL(req.url());
      if (u.origin !== ORIGIN) return req.abort();
      const file = path.join(EXPORT_DIR, decodeURIComponent(u.pathname));
      if (!fs.existsSync(file)) return req.respond({ status: 404, body: "" });
      const isPage = file.endsWith(".dc.html");
      const body = isPage ? loadOriginal(file, patches) : fs.readFileSync(file);
      req.respond({ status: 200, contentType: MIME[path.extname(file)] || "application/octet-stream", body });
    });
  }
  // Both pages live in one browser; switching tabs to screenshot would blur the
  // other window and close Radix menus (they close on window blur). Keep each
  // page "focused" regardless of which tab is in front.
  const cdp = await page.createCDPSession();
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.setViewport({ width, height });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 120_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: BOTH_CSS });
  if (process.env.DEBUG_FOCUS && !fromDisk) {
    page.on("console", (m) => m.text().startsWith("[focus]") && console.log("    " + m.text().slice(0, 900)));
    await page.evaluate(() => {
      document.addEventListener(
        "scroll",
        (e) => {
          const t = e.target;
          if (t instanceof HTMLElement) console.log(`[focus] scroll top=${t.scrollTop} h=${t.scrollHeight} ch=${t.clientHeight}`);
        },
        true,
      );
      for (const name of ["focus", "scrollIntoView"]) {
        const orig = HTMLElement.prototype[name];
        HTMLElement.prototype[name] = function (...args) {
          console.log(`[focus] ${name}(${JSON.stringify(args)}) on ${this.tagName}.${this.className}: ${new Error().stack.split("\n").slice(2, 9).join(" | ")}`);
          return orig.apply(this, args);
        };
      }
    });
  }
  if (!fromDisk) await page.addStyleTag({ content: APP_CSS });
  if (MASK) await page.addStyleTag({ content: MASK_CSS });
  if (MASK && maskCharts) await page.addStyleTag({ content: fromDisk ? MASK_CHARTS_ORIGINAL : MASK_CHARTS_APP });
  await sleep(600);
  return page;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function snap(page) {
  await page.bringToFront(); // background tabs don't paint
  return PNG.sync.read(Buffer.from(await page.screenshot()));
}

function diff(a, b, file) {
  if (a.width !== b.width || a.height !== b.height) return { pixels: Infinity };
  const out = new PNG({ width: a.width, height: a.height });
  const pixels = pixelmatch(a.data, b.data, out.data, a.width, a.height, { threshold: 0.1 });
  if (pixels && file) {
    fs.writeFileSync(`${file}-original.png`, PNG.sync.write(a));
    fs.writeFileSync(`${file}-app.png`, PNG.sync.write(b));
    fs.writeFileSync(`${file}-diff.png`, PNG.sync.write(out));
  }
  return { pixels };
}

// Interactable elements a user could actually reach (topmost at their centre),
// identified by tag + accessible text + occurrence so DOM order doesn't matter.
const TARGETS = "button, input, select, [role=button], [role=option], [role=tab], [role=switch], [role=radio], [role=menuitem]";
function listTargets(page) {
  return page.evaluate((sel) => {
    const seen = {};
    const out = [];
    for (const el of document.querySelectorAll(sel)) {
      if (el.disabled) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      el.scrollIntoView({ block: "center", inline: "center" });
      const r2 = el.getBoundingClientRect();
      const top = document.elementFromPoint(r2.left + r2.width / 2, r2.top + r2.height / 2);
      if (!top || !(top === el || el.contains(top) || top.contains(el))) continue;
      const tag = el.tagName === "INPUT" ? `INPUT:${el.type || "text"}` : el.tagName === "SELECT" ? "SELECT" : "CLICK";
      const label = (el.getAttribute("aria-label") || el.innerText || el.placeholder || el.value || "").replace(/\s+/g, " ").trim().slice(0, 60);
      const base = `${tag}|${label}`;
      seen[base] = (seen[base] || 0) + 1;
      out.push({ key: `${base}#${seen[base]}`, tag, label, cx, cy });
    }
    window.scrollTo(0, 0);
    return out;
  }, TARGETS);
}

/** Key of the nth reachable control whose label starts with `prefix` (optionally of a given tag). */
async function findKey(page, prefix, nth = 1, tag = null, exact = false) {
  const hits = (await listTargets(page)).filter(
    (t) => (exact ? t.label === prefix : t.label.startsWith(prefix)) && (!tag || t.tag.startsWith(tag)),
  );
  return (nth < 0 ? hits.at(nth) : hits[nth - 1])?.key ?? null; // nth -1 = last match
}

async function act(page, key, rnd, text) {
  const ok = await page.evaluate(
    (sel, key) => {
      const seen = {};
      for (const el of document.querySelectorAll(sel)) {
        if (el.disabled) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) continue;
        const tag = el.tagName === "INPUT" ? `INPUT:${el.type || "text"}` : el.tagName === "SELECT" ? "SELECT" : "CLICK";
        const label = (el.getAttribute("aria-label") || el.innerText || el.placeholder || el.value || "").replace(/\s+/g, " ").trim().slice(0, 60);
        const base = `${tag}|${label}`;
        seen[base] = (seen[base] || 0) + 1;
        if (`${base}#${seen[base]}` === key) {
          el.scrollIntoView({ block: "center" });
          window.__target = el;
          return true;
        }
      }
      return false;
    },
    TARGETS,
    key,
  );
  if (!ok) return false;
  const tag = key.split("|")[0];
  if (tag.startsWith("INPUT:") && !/checkbox|radio/.test(tag)) {
    await page.evaluate(() => { window.__target.focus(); window.__target.select?.(); });
    await page.keyboard.press("Backspace");
    await page.keyboard.type(text ?? ["Beauty Q3", "lak", "may", "", "x"][rnd % 5]);
  } else if (tag === "SELECT") {
    await page.evaluate((k) => {
      const el = window.__target;
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
      setter.call(el, el.options[k % el.options.length].value);
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }, rnd);
  } else {
    // Real pointer click at the element centre so Radix/pointer handlers fire.
    const box = await page.evaluate(() => {
      const r = window.__target.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    await page.mouse.click(box.x, box.y);
  }
  return true;
}

// ---------------------------------------------------------------- scenarios
//
// Scripted user flows, replayed on both versions with a screenshot diff after
// every step. Steps: { click: "label prefix", nth?, exact?, wait?, tolerance? } or
// { type: "label/placeholder prefix", text } or { select: "label prefix", index }.
//
// `tolerance` (px) is only for steps with a Radix popover open: Radix snaps
// popovers to whole pixels, while the prototype placed its menus at fractional
// grid offsets (e.g. x=838.36), so glyph anti-aliasing differs slightly. Unlike random runs they avoid
// "click elsewhere while a menu is open", where the app intentionally differs
// (menus close on outside click; the prototype's never did).

const POPOVER = 1500;

const SCENARIOS = {
  cim: [
    { click: "Let's Start Comparing" },
    { click: "Create CIM" }, // no brands yet: inert
    { click: "Add Brand" },
    { click: "Create CIM" }, // shows every validation message
    { type: "e.g. Beauty Category Competition", text: "Beauty Q3" },
    { click: "Select date range", tolerance: POPOVER },
    { click: "Last 3 Months" },
    { click: "Select platforms", tolerance: POPOVER },
    { click: "Instagram", tolerance: POPOVER },
    { click: "YouTube", tolerance: POPOVER },
    { click: "Instagram YouTube" }, // close the platform menu via its trigger
    { click: "Remove platform" },
    { click: "Category wise" },
    { type: "Search categories", text: "s" },
    { click: "Skincare" },
    { click: "Toggle brand" },
    { click: "Toggle brand" },
    { click: "Search and select a brand", tolerance: POPOVER },
    { type: "Search brands", text: "may", tolerance: POPOVER },
    { click: "MB Maybelline" },
    { click: "Add Brand" },
    { click: "Search and select a brand", tolerance: POPOVER },
    { click: "MB Maybelline", tolerance: POPOVER }, // taken: inert
    { click: "LK Lakme" },
    { click: "Make primary" },
    { click: "Add Brand" },
    { click: "Remove", exact: true, nth: -1 }, // the newest (last) brand
    { click: "Brand wise" },
    { click: "Create CIM", wait: 2200 },
    { click: "Workspace actions", tolerance: POPOVER },
    { click: "Duplicate" },
    { click: "Workspace actions", nth: 2, tolerance: POPOVER },
    { click: "Delete" },
    { click: "Create CIM" },
    { click: "Cancel" },
  ],
  "cim-dashboard": [
    { click: "Show learning" },
    { click: "Show learning" }, // next section's panel (the first is now open)
    { click: "Hide learning" },
    { click: "Include boosted posts" }, // scorecard without boosted posts
    { click: "Engagements" }, // "How it moved" metric
    { click: "Eng. Rate" },
    { click: "Views", nth: 2 }, // boosted metric
    { click: "Reel Views" }, // tier mix: views can't combine platforms
    { click: "Show Instagram only" },
    { select: "All sponsored", index: 3 }, // Content: Organic
    { click: "MB Maybelline" }, // hide a brand
    { click: "DK", exact: true }, // Shared creators "Seen from"
    { click: "YouTube" },
    { click: "Influencers" },
    { click: "Micro" },
    { click: "Content" },
    { click: "Reel", exact: true },
    { click: "Dashboard" },
    { click: "#1" }, // scorecard card → its creators
    { click: "Back to chart" },
    { click: "Lakme", exact: true }, // "How it moved" legend → creators
    { click: "Remove Brand filter" }, // last chip: banner goes away
    { click: "Dashboard" },
    { click: "#2" },
    { click: "Clear filters" },
  ],
};

async function scenarioRun(browser, p, steps) {
  const o = await openPage(browser, `${ORIGIN}/${p.original}`, { fromDisk: true, width: p.width, height: p.interactHeight, patches: p.patches, maskCharts: p.maskCharts });
  const a = await openPage(browser, BASE_URL + p.route, { fromDisk: false, width: p.width, height: p.interactHeight, maskCharts: p.maskCharts });
  const failures = [];
  for (const [i, step] of steps.entries()) {
    const prefix = step.click ?? step.type ?? step.select;
    const tag = step.type ? "INPUT" : step.select ? "SELECT" : "CLICK";
    const [ko, ka] = [await findKey(o, prefix, step.nth, tag, step.exact), await findKey(a, prefix, step.nth, tag, step.exact)];
    if (!ko || !ka) {
      failures.push(`step ${i} "${prefix}": control not found in ${!ko ? "original" : ""}${!ko && !ka ? " and " : ""}${!ka ? "app" : ""}`);
      break;
    }
    await act(o, ko, step.index ?? 0, step.text);
    await act(a, ka, step.index ?? 0, step.text);
    await sleep(step.wait ?? 300);
    if (process.env.DEBUG_SCROLL) {
      const m = (pg) =>
        pg.evaluate(() => {
          const ov = [...document.querySelectorAll("body *")].find(
            (e) => getComputedStyle(e).position === "fixed" && getComputedStyle(e).overflowY === "auto",
          );
          const ae = document.activeElement;
          const menus = [...document.querySelectorAll("[role=menu]")].map((el) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return `menu(${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} vis=${cs.visibility} op=${cs.opacity} wrap=${(el.parentElement.getAttribute("style") || "").slice(0, 140)})`;
          });
          return [
            ov ? `top=${ov.scrollTop} h=${ov.scrollHeight}` : "-",
            menus.join(";"),
            `focus=${ae?.tagName}:${(ae?.innerText || "").slice(0, 20).replace(/\s+/g, " ")}`,
          ].join(" ");
        });
      console.log(`  [${i}] ${prefix}: orig ${await m(o)} | app ${await m(a)}`);
    }
    const [so, sa] = [await snap(o), await snap(a)];
    if (process.env.DEBUG_SCROLL) fs.writeFileSync(path.join(OUT_DIR, `${p.name}-scenario-step${i}-any-app.png`), PNG.sync.write(sa));
    const { pixels } = diff(so, sa, path.join(OUT_DIR, `${p.name}-scenario-step${i}`));
    if (pixels > (step.tolerance ?? p.staticTolerance ?? 0)) failures.push(`step ${i} after ${step.click ? "click" : "type"} "${prefix}": ${pixels} px differ`);
  }
  const problems = a.problems;
  await o.close();
  await a.close();
  return { failures, problems, steps: steps.length };
}

// ---------------------------------------------------------------- runs

async function staticRun(browser, p) {
  const o = await openPage(browser, `${ORIGIN}/${p.original}`, { fromDisk: true, width: p.width, height: p.height, patches: p.patches, maskCharts: p.maskCharts });
  const a = await openPage(browser, BASE_URL + p.route, { fromDisk: false, width: p.width, height: p.height, maskCharts: p.maskCharts });
  const { pixels } = diff(await snap(o), await snap(a), path.join(OUT_DIR, `${p.name}-static`));
  const problems = a.problems;
  await o.close();
  await a.close();
  return { pixels, problems };
}

async function interactRun(browser, p, seed) {
  let s = seed;
  const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const o = await openPage(browser, `${ORIGIN}/${p.original}`, { fromDisk: true, width: p.width, height: p.interactHeight, patches: p.patches, maskCharts: p.maskCharts });
  const a = await openPage(browser, BASE_URL + p.route, { fromDisk: false, width: p.width, height: p.interactHeight, maskCharts: p.maskCharts });
  const failures = [];
  const log = [];
  for (let step = 0; step < STEPS; step++) {
    const [to, ta] = [await listTargets(o), await listTargets(a)];
    const keysA = new Set(ta.map((t) => t.key));
    const missing = to.filter((t) => !keysA.has(t.key)).map((t) => t.key);
    const extra = ta.filter((t) => !to.some((x) => x.key === t.key)).map((t) => t.key);
    if (missing.length || extra.length) {
      failures.push(`step ${step}: controls differ — missing ${JSON.stringify(missing.slice(0, 5))}, extra ${JSON.stringify(extra.slice(0, 5))}`);
      break;
    }
    if (!to.length) break;
    const target = to[Math.floor(rand() * to.length)];
    const r = Math.floor(rand() * 1000);
    log.push(target.key);
    await act(o, target.key, r);
    await act(a, target.key, r);
    await sleep(/Create CIM/.test(target.key) ? 1800 : 250);
    await Promise.all([o, a].map((pg) => pg.evaluate(() => window.scrollTo(0, 0))));
    const { pixels } = diff(await snap(o), await snap(a), path.join(OUT_DIR, `${p.name}-seed${seed}-step${step}`));
    if (pixels) {
      failures.push(`step ${step} after "${target.key}": ${pixels} px differ`);
      if (failures.length >= 3) break;
    }
  }
  const problems = a.problems;
  await o.close();
  await a.close();
  return { failures, problems, log };
}

// ---------------------------------------------------------------- main

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  protocolTimeout: 300_000,
  args: ["--disable-lcd-text", "--font-render-hinting=none"],
});

let failed = false;
console.log(`Visual regression vs design-export — ${BASE_URL}${MASK ? " (graphics masked)" : ""}\n`);
for (const p of PAGES.filter((x) => !ONLY || ONLY.includes(x.name))) {
  if (!SKIP_STATIC) {
    const r = await staticRun(browser, p);
    const ok = r.pixels <= (p.staticTolerance ?? 0) && !r.problems.length;
    failed ||= !ok;
    console.log(`${ok ? "PASS" : "FAIL"}  ${p.route} static: ${r.pixels} px differ${r.problems.length ? `, errors: ${r.problems.join(" | ")}` : ""}`);
  }
  if (!SKIP_SCENARIOS && SCENARIOS[p.name]) {
    const r = await scenarioRun(browser, p, SCENARIOS[p.name]);
    const ok = !r.failures.length && !r.problems.length;
    failed ||= !ok;
    console.log(`${ok ? "PASS" : "FAIL"}  ${p.route} scenario: ${r.steps} steps`);
    for (const f of r.failures) console.log(`        ${f}`);
    for (const e of r.problems) console.log(`        error: ${e}`);
  }
  if (RANDOM) {
    for (const seed of SEEDS) {
      const r = await interactRun(browser, p, seed);
      const ok = !r.failures.length && !r.problems.length;
      failed ||= !ok;
      console.log(`${ok ? "PASS" : "FAIL"}  ${p.route} seed ${seed}: ${r.log.length} steps`);
      for (const f of r.failures) console.log(`        ${f}`);
      for (const e of r.problems) console.log(`        error: ${e}`);
    }
  }
}
await browser.close();
console.log(failed ? `\nFailures written to ${path.relative(ROOT, OUT_DIR)}/` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
