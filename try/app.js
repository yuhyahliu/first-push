/* The path: open -> six sliders -> the finished report -> fold it, change the five decisions (bench.js) -> done, with three choices -> share or the next skill. One state object, one view at a time. */
const $ = s => document.querySelector(s), app = $("#app"), esc = X_;
const LINK = "https://yuhyahliu.github.io/first-push/try/"; /* the page's own address, for the post */
const KIND = {"next-skill":"hexagon", "weekly-rivals":"metro", "own-skill":"compass"}, ORDER = ["next-skill", "weekly-rivals", "own-skill"];
const DOES = {"next-skill":"Keeps watch for you", "weekly-rivals":"Does the work for you", "own-skill":"Yours, from scratch"};
/* why the subject changes, said before it does */
const BRIDGE = {"weekly-rivals":"Your first skill looked at your own work. This one goes out and reads, every week. Let's use this example. OK, or swap?"};
const NTH = ["first", "second", "third"], PARTS = ["SKILL.md", "references", "scripts", "checks", "assets"];
const fresh = () => ({v:4, view:"open", job:null, sides:[], i:0, built:{}, cur:null, name:"", at:0, apart:1});
let S = fresh(), touched = false, store = null;

/* what a person says about the share of the work, in words, so that asking isn't mistaken for doing */
const SAYS = v => v === 0 ? "All me" : v <= 30 ? "I ask, then do it myself" : v <= 60 ? "AI drafts, I finish" : v <= 90 ? "AI does it, I check" : "AI runs it, start to end";
const size = v => .06 + .94 * (v || 0) / 100, lv = s => s.share == null ? .06 : size(s.share);

/* saved by an earlier version of this page: the first asked for three levels, the second had another third skill */
const up = s => { s = upTo(s); if(s && !s.apart){ s.apart = 1; for(const b of Object.values(s.built || {})) for(const x of b?.extra || []) if(b.kept) delete b.kept[x.part]; } return s; }; /* own words used to leave the mark of "I looked and keep it" too. Those words count by themselves */
function upTo(s){
  if(s?.v === 4) return s; if(s?.v === 3) return up4(s); if(s?.v !== 1 && s?.v !== 2) return null; s.built ||= {};
  if(s.v === 1){ const T = [0, 20, 50, 50];
    for(const x of [...(s.sides || []), ...(s.spare || [])]){ x.share = x.level == null ? null : T[x.level]; delete x.level; }
    for(const b of Object.values(s.built)) for(const k of ["step", "res", "noPy", "asked", "failed", "post", "angle", "side"]) delete b[k]; }
  delete s.last; delete s.lastTaps;
  /* round 3 put another third skill in the place of "what to build next": what was saved there is kept aside, never opened */
  if(s.built["next-build"]){ s.archive = {"next-build":s.built["next-build"]}; delete s.built["next-build"]; }
  for(const [id, b] of Object.entries(s.built)){
    if(id === "next-handover") continue; if(!ORDER.includes(id)){ delete s.built[id]; continue; }
    b.picks ||= {}; b.own ||= {}; b.kept ||= {}; b.was = null; delete b.prop; b.stage = b.done || Object.keys(b.picks).length ? "change" : id === "next-skill" ? "report" : "ask"; if(b.stage === "change") b.folded = 1;
    if(id === "next-skill"){ b.data = null; for(const k of ["plan", "count", "hands-over"]){ delete b.picks[k]; delete b.kept[k]; delete b.own[k]; } } /* these three ask something else now */
    if(b.data?.files) for(const f of ["scripts/run.py", "assets/report.json"]) delete b.data.files[f];
    b.old = 1; /* own words from then may not fit the files of now: checked when the skill is opened */
  }
  if(s.cur && s.cur !== "next-handover" && !ORDER.includes(s.cur)) s.cur = null;
  if(s.view === "ran"){ s.view = "build"; s.cur = "next-skill"; } if(s.view === "next") s.view = "set"; if(!s.cur && ["build", "card"].includes(s.view)) s.view = "set"; return up4(s);
}
/* round 5: the skill about handing work over left, the one built from scratch took its place. What was saved there is kept aside, never opened */
function up4(s){
  s.v = 4; s.built ||= {}; if(s.built["next-handover"]){ (s.archive ||= {})["next-handover"] = s.built["next-handover"]; delete s.built["next-handover"]; delete s.told; } if(s.cur === "next-handover"){ s.cur = null; if(["build", "card", "share"].includes(s.view)) s.view = "set"; }
  const w = s.built["weekly-rivals"]; if(w){ w.old = 1; if(w.data?.files) w.data.files["data/findings.json"] = "[]"; } return s;
}

/* ---------- keeping it ---------- */
try { const l = up(JSON.parse(localStorage.getItem("push11") || "null")); if(l) S = l; } catch {}
let saveT; const save = () => { S.at = Date.now(); try { localStorage.setItem("push11", JSON.stringify(S)); } catch {} clearTimeout(saveT); saveT = setTimeout(() => store?.set(JSON.parse(JSON.stringify(S))).catch(() => {}), 700); };
let booted = false;
(async () => { try { const [db, user] = await Promise.all([useCap("db"), useCap("user")]); if(!db || !user) return; const id = await user.id(); if(!id) return; const d = db.doc(`data/users/${id}/push11`), s = await d.get(); store = d; const v = s.exists ? up(JSON.parse(JSON.stringify(s.data()))) : null; if(v && v.at > (S.at || 0) && !touched && S.view === "open"){ S = v; if(booted) show(S.view, true); } } catch {} })();
window.claude?.hot?.snapshot?.(() => ({s:S}));
addEventListener("pointerdown", () => touched = true, true); addEventListener("keydown", () => touched = true, true);

/* ---------- small helpers ---------- */
let sayT; const say = t => { const n = $("#say"); n.textContent = t; n.hidden = false; clearTimeout(sayT); sayT = setTimeout(() => n.hidden = true, 3600); };
const pop = (title, html, after) => { $("#dlgT").textContent = title; $("#dlgB").innerHTML = html; if(!$("#dlg").open) $("#dlg").showModal(); $("#dlgB").scrollTop = 0; after?.($("#dlgB")); };
$("#dlgX").onclick = () => $("#dlg").close(); $("#dlg").onclick = e => { if(e.target === $("#dlg")) $("#dlg").close(); }; $("#dlg").addEventListener("close", () => { tryStop?.(); });
let tryStop = null;
const on = (sel, fn, root = app) => root.querySelectorAll(sel).forEach(n => n.addEventListener("click", e => fn(n, e)));
const low = s => !s || /^(.[A-Z]|I |Python|Excel|Figma)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1), cap1 = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const num = n => Number(n).toLocaleString("en-US");
const web = u => typeof u === "string" && /^https:\/\/[^\s"<>]+$/.test(u);
const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const dateOf = d => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ""); return m ? `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][m[2] - 1]} ${+m[3]}, ${m[1]}` : d || ""; };
const days = t => t.replace(/\d{4}-\d\d-\d\d/g, d => dateOf(d).replace(/, \d+$/, ""));

/* ---------- what is decided ---------- */
const B = id => S.built[id] ||= {picks:{}, kept:{}, own:{}, open:null};
const doneIds = () => ORDER.filter(id => S.built[id]?.done).sort((a, z) => S.built[a].done - S.built[z].done);
const decided = (id, d) => { const b = S.built[id]; return !!(b && (id === OWNID && b.made ? rowsFor(b).find(r => r.part === d.id)?.whose === "mine" : b.picks[d.id] || b.kept?.[d.id] || b.extra?.some(x => x.part === d.id))); };
const nDecided = id => (CASES[id]?.decisions || []).filter(d => decided(id, d)).length;
const optOf = (id, d, b = S.built[id]) => { const p = b?.picks[d.id] || 0; return p === "own" ? b.own[d.id] : d.options.find(o => o.n === p); };
const isOwn = b => !!b?.data;
const nthOf = id => { const d = doneIds(), i = d.indexOf(id); return NTH[i < 0 ? Math.min(d.length, 2) : i]; };
/* the first skill is made here, the next one in their own Claude ("mine"). Who had started the second or the third here finishes it here */
const upNext = () => !S.built[ORDER[0]]?.done ? ORDER[0] : unfinished() || (ORDER.every(id => S.built[id]?.done) ? undefined : "mine");
/* the sentence says only what is true: "my competitors" when it ran on theirs, the ready topic by name when it didn't */
const sentence = id => { const b = S.built[id]; if(b?.sentence) return b.sentence; const c = CASES[id].card; if(id === OWNID) return b?.made?.sentence || c.sentence_ready; return id === "next-skill" || isOwn(b) ? (b?.data?.span === "month" ? c.sentence.replace("this week", "this month") : c.sentence) : c.sentence_ready; };
const linesOf = id => Object.fromEntries(CASES[id].decisions.map(d => { const b = S.built[id], x = !b?.picks[d.id] && b?.extra?.filter(x => x.part === d.id).at(-1), o = x?.card_line ? x : optOf(id, d); return [d.part, id === OWNID && !o ? b?.made?.lines?.[d.part] || "" : o?.card_line || o?.line || o?.label || ""]; }));
/* the side the pick is for carries the star */
function starSide(){ const n = S.sides.length === 6 && S.sides.every(s => s.share != null) ? hexNow()?.next : null; return n ? S.sides.findIndex(s => cell(s.name) === n.side) : -1; }
/* the card of the first skill shows what the skill found. My own six numbers are on it only when I said so, on the screen where the card is shared. What I change in the skill, or keep as it is, says nothing about that */
const rowsOf = j => j.sides.map(s => ({side:s.side, skill:s.pick ? JOBDATA.skills[s.pick].skill : "", pct:s.reach}));
const withFound = rows => rows.map((r, i) => { const f = S.sides[i] && justFound(S.sides[i]); return f ? {...r, skill:f.skills[0].name, just:true} : r; }); /* only on the page's own card: nothing was counted for it */
const twoOn = id => S.built[id]?.two === true;
/* a ready example that was only walked through is never shown as built from scratch */
const mineAll = () => !!S.built[OWNID]?.made && !S.built[OWNID].ready;
const titleOf = id => id === OWNID && mineAll() ? "My skill, from scratch" : `My ${nthOf(id)} AI skill`;
function cardOf(id, x = {}){ const c = CASES[id], j = id === "next-skill" ? hexNow() : null; return card({kind:KIND[id], title:titleOf(id), sentence:sentence(id), lines:linesOf(id), name:S.name, invite:c.card.invite, ...(j ? {rows:withFound(rowsOf(j)), now:twoOn(id) ? S.sides.map(lv) : null} : {}), ...x}); }

const SOFT = "#EAE5D9"; /* the soft beige, as --soft in site.css. The compass in scratch.js uses it */
/* ---------- the hexagon on the page: orange is what skills could do, black is what AI does for me. Every corner can be opened ---------- */
function hex({names = false, hot = -1, star = -1, j = names ? hexNow() : null} = {}){
  const W = names ? 450 : 300, H = names ? 350 : 280, cx = W / 2, cy = H / 2, R = names ? 108 : 124, P = (r, i) => [cx + r * Math.sin(Math.PI * i / 3), cy - r * Math.cos(Math.PI * i / 3)], q = a => a.map(v => v.toFixed(1)).join(" "), poly = f => "M" + [0, 1, 2, 3, 4, 5].map(i => q(P(R * f(i), i))).join("L") + "Z";
  const label = S.sides.map((x, i) => `${x.name}: ${x.share == null ? "not answered" : `AI does ${x.share}% for you`}${j ? justFound(x) ? ", skills just found on the web" : `, skills could do about ${j.sides[i].reach}%` : ""}`).join("; ") || "An empty hexagon";
  let s = `<svg viewBox="0 0 ${W} ${H}" ${names ? 'role="group"' : 'role="img"'} aria-label="${esc(label)}"><path d="${poly(() => 1)}" fill="${PAPER}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  for(const k of [.33, .66]) s += `<path d="${poly(() => k)}" fill="none" stroke="${LINE}" stroke-width="2"/>`;
  for(let i = 0; i < 6; i++) s += `<path d="M${cx} ${cy}L${q(P(R - 6, i))}" stroke="${LINE}" stroke-width="2"/>`;
  if(j) s += `<path d="${poly(i => size(j.sides[i].reach))}" fill="${ACC}" stroke="${ACC}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path class="fill" d="${poly(i => S.sides[i] ? lv(S.sides[i]) : .06)}" fill="${INK}" stroke="${j ? PAPER : INK}" stroke-width="${j ? 2.5 : 5}" stroke-linejoin="round"/>`;
  if(hot >= 0){ const [x, y] = P(R, hot); s += `<circle cx="${x}" cy="${y}" r="15" fill="${ACC}" stroke="${PAPER}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="5" fill="${PAPER}"/>`; }
  if(names) S.sides.forEach((x, i) => {
    const [vx, vy] = P(R, i), [px, py] = P(R + (i === star ? 30 : 22), i), a = i % 3 === 0 ? "middle" : i < 3 ? "start" : "end", w = x.name.split(" "), rows = i % 3 === 0 || x.name.length < 13 ? [x.name] : w.reduce((r, t) => (r[r.length - 1] + " " + t).trim().length <= 12 || !r[r.length - 1] ? (r[r.length - 1] = (r[r.length - 1] + " " + t).trim(), r) : [...r, t], [""]), nums = j ? 1 : 0;
    const y0 = i === 0 ? py - 2 - nums * 17 : i === 3 ? py + 14 : py - (rows.length + nums - 1) * 8 + 4, bx = a === "middle" ? px - 90 : a === "start" ? vx - 16 : 0, bw = a === "middle" ? 180 : a === "start" ? W - vx + 16 : vx + 16;
    s += `<g class="corner" data-side="${i}" tabindex="0" role="button" aria-label="${esc(`${x.name}: see what skills could do`)}"><rect x="${bx.toFixed(1)}" y="${(vy - 32 + (i === 0 ? -12 : i === 3 ? 12 : 0)).toFixed(1)}" width="${bw.toFixed(1)}" height="64" fill="transparent"/>` + (i === star ? `<circle cx="${vx}" cy="${vy}" r="20" fill="${INK}" stroke="${PAPER}" stroke-width="4"/>${starPath(vx, vy, 12)}` : `<circle cx="${vx}" cy="${vy}" r="9" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>`) + rows.map((r, k) => `<text x="${px.toFixed(1)}" y="${(y0 + k * 16).toFixed(1)}" text-anchor="${a}" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="${INK}" text-decoration="underline">${esc(r)}</text>`).join("") + (j ? `<text x="${px.toFixed(1)}" y="${(y0 + rows.length * 16 + 1).toFixed(1)}" text-anchor="${a}" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#C93312">${justFound(x) ? "just found" : `${j.sides[i].reach}%`} <tspan fill="${INK}" font-weight="400">you ${x.share}%</tspan></text>` : "") + "</g>";
  });
  return s + "</svg>";
}
const KEY = `<p class="key"><span><i></i>What AI skills could do (estimate)</span><span><i class="me"></i>What AI does for me</span></p>`;
const starPath = (x, y, r, f = ACC) => `<path d="M${Array.from({length:10}, (_, j) => { const k = j % 2 ? r * .44 : r, n = j * Math.PI / 5; return `${(x + k * Math.sin(n)).toFixed(1)} ${(y - k * Math.cos(n)).toFixed(1)}`; }).join("L")}Z" fill="${f}"/>`;
const corners = (root = app) => root.querySelectorAll(".corner").forEach(g => { const go = () => sideSheet(+g.dataset.side); g.addEventListener("click", go); g.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); go(); } }); });

/* ---------- header and moving around ---------- */
function head(){
  const v = S.view, id = S.cur, m = $("#mini"), showMini = v === "build" && CASES[id] && B(id).stage === "change";
  $("#back").hidden = v === "open"; $("#again").hidden = v === "build" || !S.job;
  m.hidden = !showMini; if(showMini){ const lit = new Set(CASES[id].decisions.filter(d => decided(id, d)).map(d => d.part)); $("#miniC").innerHTML = cardOf(id, {lit}); $("#miniN").textContent = `${lit.size} of 5 yours`; if(id === OWNID) lit.add("SKILL.md").add("references").add("scripts").add("checks").add("assets"); m.onclick = () => pop("My card so far", `<div class="pic">${cardOf(id, {lit})}</div>`); }
}
const popMini = () => { const m = $("#mini"); m.classList.remove("pop"); void m.offsetWidth; m.classList.add("pop"); };
const backBuild = () => { const id = S.cur, b = B(id); if(id === OWNID){ const T = {q:() => b.q === 3 && b.a?.more ? b.stage = "more" : b.q > 0 ? b.q-- : b.stage = "ask", more:() => { b.stage = "q"; b.q = 2; }, make:() => { maker.stop(); b.stage = "q"; b.q = 3; }, report:() => { if(b.folded || b.done) b.stage = "change"; else { b.stage = "q"; b.q = 3; } }, home:() => b.stage = b.done ? "change" : "report", change:() => { if(b.done) return "out"; b.stage = "report"; b.folded = 0; }}[b.stage]; if(T && T() !== "out") return "build"; return cameFrom === "card" && b.done ? "card" : "set"; }
  if(b.stage === "who"){ b.stage = b.folded ? "change" : "ask"; return "build"; }
  const home = doneIds().length ? (cameFrom === "card" && S.built[id]?.done ? "card" : "set") : null; if(b.stage === "report" && b.folded){ b.stage = "change"; return "build"; } if(b.stage === "change" && !b.done){ b.stage = "report"; return "build"; } if(b.stage === "report" && id !== "next-skill"){ b.stage = "who"; return "build"; } return home || (S.i = 5, "shape"); };
const BACK = {shape:() => S.i > 0 ? (S.i--, "shape") : "open", build:backBuild, card:() => (B(S.cur).stage = "change", "build"), share:() => doneIds().length > 1 ? "pick" : "card", pick:() => "card", set:() => cameFrom === "card" ? "card" : "open", bonus:() => "set", mine:() => cameFrom === "card" || cameFrom === "share" ? cameFrom : "set"};
$("#back").onclick = () => show(BACK[S.view]?.() || "open");
$("#home").onclick = () => show(doneIds().length ? "set" : "open");
$("#again").onclick = () => pop("Start over?", `<div class="stackcol"><p>Your shape, your decisions and your cards on this page go away. Pictures and folders you saved stay with you.</p><button class="btn" id="yesAgain">Start over</button><button class="btn line" id="noAgain">Keep everything</button></div>`, r => { r.querySelector("#noAgain").onclick = () => $("#dlg").close(); r.querySelector("#yesAgain").onclick = () => { own.stop(); finder.stop(); S = fresh(); $("#dlg").close(); show("open"); }; });

const placeOf = () => S.view === "shape" ? "shape" + (S.i + 1) : S.view === "build" ? `${stageOf(S.cur)}${stageOf(S.cur) === "q" ? (B(S.cur).q || 0) + 1 : ""}-${S.cur}` : ["card", "share", "pick"].includes(S.view) ? `${S.view}-${S.cur}` : S.view;
let quietHash = "", cameFrom = null; /* the view before this one, so that back never goes round in a circle */
function show(v, first){
  if(v === "build" && !CASES[S.cur]) v = "set"; if((v === "card" || v === "share" || v === "pick") && !S.built[S.cur]?.done) v = CASES[S.cur] ? "build" : "set"; if(v !== "open" && !S.job) v = "open"; if(v !== "open" && v !== "shape" && S.sides.some(s => s.share == null)){ v = "shape"; S.i = S.sides.findIndex(s => s.share == null); }
  if(v !== S.view) cameFrom = S.view; S.view = v; drawN++; save(); if($("#dlg").open) $("#dlg").close();
  document.body.dataset.v = v; head(); app.className = ""; app.innerHTML = ""; VIEWS[v](); void app.offsetWidth; app.classList.add("in"); scrollTo(0, 0);
  const h = placeOf(); if(location.hash.slice(1) !== h && !(first && v === "open")){ quietHash = h; if(first) history.replaceState(null, "", "#" + h); else location.hash = h; }
}
function goTo(h){ /* an address of this page -> its view, false when it isn't one */
  const m = /^shape(\d)$|^(ask|who|q[1-4]|more|make|home|report|change|build|card|share|pick)-([\w-]+)$|^(open|set|bonus|shape|mine)$/.exec(h || ""); if(!m) return false; if(m[1]){ S.i = Math.min(5, Math.max(0, +m[1] - 1)); return "shape"; }
  if(m[2]){ if(!CASES[m[3]]) return false; S.cur = m[3]; if(["card", "share", "pick"].includes(m[2])) return m[2]; const o = S.cur === OWNID, b = B(S.cur), q = +m[2][1];
    if(o && q){ b.stage = "q"; b.q = Math.min(q - 1, !b.a?.do ? 0 : !b.a.slow ? 1 : !b.a.right ? 2 : 3); } else if(m[2] !== "build" && (o ? m[2] !== "who" : !/^(q\d|more|make|home)$/.test(m[2]))) b.stage = ["ask", "who"].includes(m[2]) && S.cur === "next-skill" ? "report" : m[2]; return "build"; } return m[4];
}
addEventListener("hashchange", () => { const h = location.hash.slice(1); if(h === quietHash){ quietHash = ""; return; } quietHash = ""; if(S.job && h === placeOf()) return; const v = goTo(h); if(v) show(v); });

/* ---------- 1 open ---------- */
const VIEWS = {};
/* a product manager's six sides, for the picture on the first screen */
const demoRows = () => { const j = JOBS.find(j => j.title === "Product manager"); return rowsOf(nextSkill(JOBDATA, {title:j.title, sides:j.sides.slice(0, 6).map((s, i) => ({name:s.name, n:s.n, ability:s.ability, share:{teamwork:20, roadmap:20, comms:70, metrics:50, customer:20}[s.ability] || 0})), postings:j.postings})); };
const demoCard = (id, x = {}) => card({kind:KIND[id], ...(id === "next-skill" ? {rows:demoRows()} : {}), sentence:CASES[id].card.sentence_ready, title:id === OWNID ? "My skill, from scratch" : id === "weekly-rivals" ? "My second AI skill" : "My first AI skill", lines:Object.fromEntries(CASES[id].decisions.map(d => [d.part, d.options[0]?.card_line || d.demo])), invite:CASES[id].card.invite, ...x});
VIEWS.open = () => {
  app.innerHTML = `<section class="open"><div class="say"><h1>Build your first AI skill</h1><p>A skill is what you teach AI once, so that it does a job your way every time. Leave with one that works, and a card that shows it.</p></div>
  <div class="deck" id="deck" aria-hidden="true"><div>${card({blank:true})}</div><div>${demoCard("own-skill", {name:"Your name"})}</div><div>${demoCard("weekly-rivals", {name:"Your name"})}</div><div>${demoCard("next-skill", {name:"Your name", sentence:CASES["next-skill"].card.sentence})}</div></div>
  <div class="job">${S.job && S.sides.length ? `<button class="btn" id="cont">Go on as ${esc(S.job.title)}</button>` : ""}<h3>What's your job?</h3><div class="chips">${JOBS.map((j, i) => `<button data-j="${i}">${esc(j.title)}</button>`).join("")}</div><form id="jobF"><input class="field" id="jobI" aria-label="Your job" placeholder="Or type yours" autocomplete="organization-title" maxlength="60"><button class="btn line">Go</button></form><div id="jobN"></div></div></section>`;
  const pickJob = j => S.job && doneIds().length && S.job.title !== j.title ? pop("Change your job?", `<div class="stackcol"><p>You get six new sides. Your skills and their decisions stay.</p><button class="btn" id="yJ">Change it</button><button class="btn line" id="nJ">Keep ${esc(S.job.title)}</button></div>`, r => { r.querySelector("#nJ").onclick = () => $("#dlg").close(); r.querySelector("#yJ").onclick = () => { $("#dlg").close(); start(j); }; }) : start(j);
  on("[data-j]", n => pickJob(JOBS[n.dataset.j]));
  $("#cont")?.addEventListener("click", () => show(S.sides.some(s => s.share == null) ? "shape" : S.cur && !S.built[S.cur]?.done ? "build" : "set"));
  $("#jobF").onsubmit = e => { e.preventDefault(); const t = $("#jobI").value.trim(); if(t) typedJob(t, pickJob); };
};
function start(j){
  const keep = doneIds().length ? S.built : {}; if(keep["next-skill"]){ const k = keep["next-skill"]; k.data = null; k.was = null; delete k.ask; } if(keep[OWNID] && !keep[OWNID].made) delete keep[OWNID];
  finder.stop(); S = {...fresh(), name:S.name, built:keep, job:{title:j.title, postings:j.postings || 0, typed:!!j.typed, list:2, ...(j.posts ? {posts:j.posts, posts_on:j.posts_on} : {})}, sides:j.sides.slice(0, 6).map(s => ({...s, share:null})), spare:j.sides.slice(6)};
  $("#deck")?.classList.add("go"); setTimeout(() => show("shape"), still() ? 0 : 420);
}
const abilityList = () => Object.entries(JOBDATA.abilities).map(([k, [n, d]]) => `${k}: ${n}. ${d}`).join("\n");
async function matchSide(x){ /* a side in someone's own words: which of the counted abilities is it? quiet, nothing waits for it */
  const a = nearSide(x.name); if(a){ x.ability = a; save(); return finder.paint(); } if(canAsk === false) return; finder.matching.add(x.name); setTimeout(finder.paint);
  try { const {value:v} = await askClaude(`Someone who works as "${S.job.title}" named this as a side of their job: """${x.name}""". Which line is really the same work?\n${abilityList()}\nAnswer with JSON only: {"ability": "the code, or null when none is"}`, {json:true}); const s = S.sides.find(y => y.mine && y.name === x.name); if(!s || !JOBDATA.abilities[v.ability]) return; s.ability = v.ability; save(); after(); } catch {} finally { finder.matching.delete(x.name); finder.paint(); }
}

/* ---------- 2 six sliders ---------- */
const slider = (v, id, label) => `<div class="drag"><output for="${id}"><b>${v}%</b> <span>${SAYS(v)}</span></output><input type="range" id="${id}" min="0" max="100" step="10" value="${v}" style="--v:${v}%" aria-label="${esc(label)}" aria-valuetext="${v}%, ${SAYS(v)}"><div class="ends" aria-hidden="true"><span>I do all of it</span><span>AI does all of it</span></div></div>`;
function dragged(inp){ const v = +inp.value; inp.style.setProperty("--v", v + "%"); inp.setAttribute("aria-valuetext", `${v}%, ${SAYS(v)}`); const o = inp.parentNode.querySelector("output"); o.innerHTML = `<b>${v}%</b> <span>${SAYS(v)}</span>`; return v; }
VIEWS.shape = () => {
  const s = S.sides[S.i]; if(!s) return show("open"); if(S.i >= 2) Py.warm();
  const next = S.sides.findIndex((x, i) => i !== S.i && x.share == null);
  app.innerHTML = `<section class="shape"><div class="hex" id="hex">${hex({hot:S.i})}</div>
  <div class="ask"><p class="small mut">${S.i + 1} of 6 sides of your job</p><h2>${esc(s.name)}</h2><p>${esc(s.do)}</p>${fromPosts(s)}<p class="q">How much of this does AI do for you today?</p>${slider(s.share ?? 0, "sl", `How much of ${s.name} does AI do for you today?`)}
  <button class="btn" id="nx">${next < 0 ? "Run the skill" : "Next side"}</button><button class="link" id="swap" style="justify-self:center">Not my job, swap it</button>${lookBox(s)}</div></section>`; finder.paint(); wirePosts();
  const real = s.share; let v = s.share ?? 0;
  $("#sl").oninput = e => { v = dragged(e.target); s.share = v; $("#hex").innerHTML = hex({hot:S.i}); if(real == null) s.share = null; };
  $("#nx").onclick = () => { s.share = v; if(S.built["next-skill"]?.data) myJob(); save(); const k = S.sides.findIndex(x => x.share == null); if(k < 0) go("next-skill", S.built["next-skill"]?.done ? "change" : "report"); else { S.i = k; show("shape"); } };
  $("#swap").onclick = () => pop("Swap this side", `<div class="stackcol"><div class="stops">${(S.spare || []).map((x, i) => `<button class="stop" data-s="${i}"><b>${esc(x.name)}</b><span>${esc(x.do)}</span></button>`).join("")}</div><form id="swF" class="stackcol"><input class="field" id="swI" maxlength="22" placeholder="Or name your own" aria-label="Your own side"><button class="btn">Use mine</button></form></div>`, r => {
    on("[data-s]", n => { const k = +n.dataset.s, x = S.spare[k]; S.spare[k] = {...s, share:null}; S.sides[S.i] = {...x, share:null}; show("shape"); }, r);
    r.querySelector("#swF").onsubmit = e => { e.preventDefault(); const t = r.querySelector("#swI").value.replace(/[|\n]/g, " ").trim(); if(!t) return; if(S.sides.some(x => norm(x.name) === norm(t))) return say("That side is already there."); const k = (S.spare || []).findIndex(x => norm(x.name) === norm(t)); if(k >= 0) return r.querySelector(`[data-s="${k}"]`).click(); (S.spare ||= []).push({...s, share:null}); const x = S.sides[S.i] = {name:t, do:"A side you added yourself.", n:0, ability:"", mine:true, share:null}; matchSide(x); show("shape"); };
  });
};

/* ---------- done: three choices ---------- */
let justBuilt = false;
function finish(id){
  const b = B(id); if(own.busy(id)) say("Your own data is still being read. The card updates when it's in.");
  if(!b.done){ b.done = Date.now(); justBuilt = true; } b.stage = "change"; b.open = null; show("card");
}
const nameOf = async (id, b) => { const f = (await folderOf(id, b)).files; return [/^name:\s*([\w-]+)/m.exec(f["SKILL.md"] || "")?.[1] || id, f]; };
const NEXT = {"next-skill":"Find the AI skill my job needs next", "weekly-rivals":"Know what my competitors changed this week", "own-skill":"Build your own skill, from scratch", mine:"Build your own skill, on top of good ones"};
const copyText = async (text, ok, field) => { try { await navigator.clipboard.writeText(text); if(ok) say(ok); return true; } catch { if(field){ field.closest("details")?.setAttribute("open", ""); field.focus(); if(field.select) field.select(); else getSelection().selectAllChildren(field); } say("Press copy on your keyboard, it's selected."); return false; } };
/* inside the press itself, before anything else can take the focus; true only when the browser says it copied */
function copyNow(text){ const was = document.activeElement, t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;font-size:16px;opacity:0"; document.body.append(t); t.focus({preventScroll:true}); t.select(); t.setSelectionRange(0, text.length); let y = false; try { y = document.execCommand("copy"); } catch {} t.remove(); was?.focus?.({preventScroll:true}); return y; }
/* a new tab, and whether it really opened: a press is only good for a few seconds, so after a slow question the browser may refuse */
async function openTab(u){ let w = null; try { w = window.open(u, "_blank"); if(w) w.opener = null; } catch {} if(w) return true; await new Promise(r => setTimeout(r, 300)); return document.visibilityState === "hidden"; }
/* saving the folder and adding it to Claude: the same steps wherever they stand */
const saveAdd = () => `<li><b>Save the folder.</b> Leave it zipped.<span class="small mut" id="zipN" role="status"></span></li>
  <li><b>Add it to Claude.</b> On a computer, open <a href="https://claude.ai/plugins" target="_blank" rel="noopener">claude.ai/plugins</a>, press <b>Add</b>, then <b>Upload plugin</b>, and choose the file.<details><summary class="small">Don't see that?</summary><div class="small stackcol"><p>Older menus: Customize, then Skills, then the plus sign, then Upload a skill.</p><p>Skills need code to be allowed: Settings, Capabilities, then turn on "Code execution and file creation" (newer menus say "Create and edit files"). In a company, an admin may have to allow it.</p><p>The help pages describe this for a computer, not for the phone app.</p></div></details></li>`;
const sayIt = t => `<li><b>Say this to Claude.</b><span class="saythis" id="tell">${esc(t)}</span><button class="btn line" id="cpT">Copy the sentence</button></li>`;
function wireSave(id, b, sel, after, ready){
  $("#cpT").onclick = () => copyText($("#tell").textContent, "Copied. Say it to your Claude.", $("#tell"));
  $(sel).onclick = async () => { if(ready?.()) return finish(id); const n = $("#zipN"); let name, f; try { [name, f] = await nameOf(id, b); } catch { return n.textContent = "The files couldn't be loaded. Try again."; } const r = await saveFile(name + ".zip", zip(Object.fromEntries(Object.entries(f).map(([k, v]) => [name + "/" + k, v])))); if(!n.isConnected) return; n.textContent = r === "ok" ? `Saved as ${name}.zip.` : r === "none" ? "Saving files isn't possible here. Open the page on claude.ai, signed in." : "Not saved. Press the button again."; if(r !== "no") after?.(); };
}
/* done. The first: its picture is what people take with them, so sharing it comes first. The second: on to one of their own, and nothing asks to share. The third: sharing is there for who wants it */
VIEWS.card = () => {
  const id = S.cur, b = S.built[id], mine = id === OWNID, n = nDecided(id), next = upNext(), all = !next, k = doneIds().length, ex = mine ? nExamples(b) : 0, pic = id === "next-skill", ownNext = next === OWNID;
  const late = pic && unfinished(); const on_ = all ? {t:"Turn over the bonus card", s:"All three are yours"} : next === "mine" ? {t:"Build my own, with Claude or ChatGPT", s:NEXT.mine} : ownNext ? {t:"Now make a real one of my own", s:NEXT[next]} : {t:pic || id === "weekly-rivals" ? "Start shaping my own skill" : "Go on with the next one", s:NEXT[next]};
  app.innerHTML = `<section class="two top"><div class="pic" id="pic">${cardOf(id)}</div>
  <div class="stackcol"><div class="stackcol g6"><h2>${mine && b.ready ? "You walked through a first version" : mine ? "Your own skill, from scratch" : pic ? "This is your work, in one picture" : n || b.data ? "You just shaped a skill" : "Your second skill is ready"}</h2><p>${mine && b.ready ? "This one is our ready example. Answer the questions with your own Claude, and it becomes yours." : mine ? `The first version. ${ex ? `${ex} of its answers ${ex === 1 ? "is still an example" : "are still examples"}.` : "Every answer in it is yours."}` : pic ? "Six sides, and how far AI skills could go on each. Where do you want to go from here?" : `${n || b.data ? `${[b.data && "It reads the companies you chose", n && `${n === 5 ? "all five decisions in it are" : `${n} of its 5 decisions ${n === 1 ? "is" : "are"}`} yours`].filter(Boolean).map((x, i) => i ? x : cap1(x)).join(", and ")}. That's all it took.` : "It came ready-made, and you can change any part of it."}${ownNext || next === "mine" && !pic ? " The next one starts from your own work." : ""}`}</p></div>
  ${pic ? `<div class="fork"><button id="sh"><b>Share this insight</b><span>${k > 1 ? "Pick a card, with its post for LinkedIn" : "On LinkedIn, with this picture and a post"}</span></button><button id="nw"><b>Now build your own</b><span>With your own Claude or ChatGPT, on top of skills others have shared</span></button></div>` : `<button class="btn" id="nw">${on_.t}</button>`}
  <div class="ways">${late ? `<button id="lt"><b>Go on with the skill I started here</b><span>${NEXT[late]}</span></button>` : ""}${mine ? `<button id="sh"><b>Share it</b><span>${k > 1 ? "This card, or several together" : "On LinkedIn, with its card"}</span></button>` : ""}<button id="bk"><b>Keep improving this one</b><span>${mine ? "Change any of its parts, that's how it gets good" : n === 5 ? "Change any of its decisions" : `${5 - n} ${5 - n === 1 ? "decision is still as it" : "decisions are still as they"} came`}</span></button>${id === "weekly-rivals" ? `<button id="sh"><b>Share its card</b><span>On LinkedIn, with a post</span></button>` : ""}</div></div></section>`;
  if(justBuilt && !still()){ justBuilt = false; let k = 0; const nx = () => { const box = $("#pic"); if(!box || S.view !== "card") return; box.innerHTML = cardOf(id, {lit:new Set(PARTS.slice(0, k))}); if(k++ < 5) setTimeout(nx, k === 1 ? 350 : 260); else box.classList.add("done"); }; nx(); }
  $("#sh").onclick = () => { if(k > 1){ S.show = S.built[OWNID]?.done && mineAll() ? [OWNID] : [id]; if(pic) S.show = [id]; show("pick"); } else { S.show = [id]; show("share"); } }; $("#bk").onclick = () => go(id, "change"); if($("#lt")) $("#lt").onclick = () => go(late); $("#nw").onclick = () => pic || next === "mine" ? show("mine") : all ? show("bonus") : go(next, S.built[next]?.stage && next !== "next-skill" ? undefined : "ask");
};
/* several are done: which ones go out? The one built from scratch is our suggestion */
VIEWS.pick = () => {
  const D = ORDER.filter(id => S.built[id]?.done).reverse(); S.show = (S.show || []).filter(id => D.includes(id)); if(!S.show.length) S.show = [D[0]];
  app.innerHTML = `<section class="stackcol pickv"><div class="stackcol g6"><h2>Which cards do you want to show?</h2><p>${D.includes(OWNID) && mineAll() ? `We'd show the one you built from scratch${gave() ? ": it grew from your own answers" : ""}. Add others if you like.` : D.length > 2 ? "One, two or all three." : "One, or both together."}</p></div>
  <div class="pks">${D.map(id => `<button class="pk" data-p="${id}"><span class="pic">${cardOf(id)}</span><span class="pkt"><i></i>${id === OWNID && mineAll() ? "Our pick" : esc(titleOf(id))}</span></button>`).join("")}</div><div class="stick"><button class="btn" id="ok"></button></div></section>`;
  const paint = () => { app.querySelectorAll("[data-p]").forEach(n => n.setAttribute("aria-pressed", String(S.show.includes(n.dataset.p)))); const k = S.show.length; $("#ok").disabled = !k; $("#ok").textContent = !k ? "Tick a card" : k === 1 ? "Share this card" : `Share these ${k} cards`; }; paint();
  on("[data-p]", n => { const id = n.dataset.p; S.show = S.show.includes(id) ? S.show.filter(x => x !== id) : [...S.show, id]; save(); paint(); });
  $("#ok").onclick = () => { S.show = D.filter(id => S.show.includes(id)); S.cur = S.show[0]; show("share"); };
};

/* ---------- share: the pictures, the post, one button ---------- */
/* saving the pictures, inside the press itself. An iPhone's or iPad's own list has "Save Image" in it, so there the list opens; everywhere else they are downloaded. "sheet", "file", or "" when this browser can do neither */
const APPLE = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
const saveWay = files => { if(!APPLE) return "download" in document.createElement("a") ? "file" : ""; try { return navigator.canShare?.({files}) ? "sheet" : ""; } catch { return ""; } };
async function savePics(files){ /* false only when nothing could open. Closing the list is a choice and no error */
  if(saveWay(files) === "sheet") try { await navigator.share({files}); return true; } catch(e){ return e?.name === "AbortError"; }
  for(const f of files){ const a = document.createElement("a"), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.hidden = true; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); if(files.length > 1) await new Promise(r => setTimeout(r, 300)); } return true;
}
VIEWS.share = () => {
  const ids = S.show = (S.show || []).filter(x => S.built[x]?.done); if(!ids.includes(S.cur)) ids.splice(0, 9, S.cur); const id = S.cur, many = ids.length > 1, b = many ? (S.many ||= {}) : S.built[id], hexa = ids.includes("next-skill"), h = S.built["next-skill"], pics = many ? "pictures" : "picture"; if(many && b.of !== ids.join()){ b.of = ids.join(); b.post = ""; }
  const nth = many ? "all" : id === OWNID ? "own" : nthOf(id), one = !many && id === "next-skill" && nth === "first"; /* one: the first card */
  app.innerHTML = `<section class="two top"><div class="${many ? "fan" : "pic"}" id="pic"></div><div class="stackcol"><div class="stackcol g6"><h2>Share ${many ? "them" : "it"} on LinkedIn</h2><ol class="steps two2"><li id="keep"></li><li>Copy the post and open LinkedIn, with the button below.</li></ol></div>
  ${hexa ? `<div class="stackcol g6" role="group" aria-label="What the picture shows"><b>What should ${many ? "the card with six sides" : "the picture"} show?</b><div class="chips"><button data-two="0">Only what skills could do</button><button data-two="1">Mine as well</button></div></div>` : ""}
  <label class="stackcol g6"><b>Name on the card</b><input class="field" id="nm" maxlength="28" autocomplete="name" placeholder="Your name" value="${esc(S.name)}"></label>
  <label class="stackcol g6"><b>Your post</b><textarea class="field" id="post" rows="9"></textarea></label><div class="stackcol g6" id="fe" role="group" aria-label="How did it feel?"><b>How did ${one ? "shaping" : "building"} ${many ? "them" : "it"} feel?</b><div class="chips">${FELT(nth).map(([t], i) => `<button data-f="${i}">${t}</button>`).join("")}</div></div>
  <div class="stick stackcol g6"><p class="small" id="sN" role="status"></p><button class="btn" id="send"></button></div>
  <details class="fold"><summary>Change the words</summary><div class="stackcol">${many ? "" : `<div class="chips" id="ang">${["What it found", one ? "Why I shaped it" : "Why I built it", "What it does"].map((t, i) => `<button data-a="${i}">${id === OWNID && !i ? "How I built it" : t}</button>`).join("")}</div>`}<form class="own" id="rw"><input class="field" id="rwI" maxlength="160" placeholder="Shorter, in Chinese, less formal" aria-label="How your Claude should change the post"><button class="btn line">Rewrite</button></form><p class="small mut" id="rwN" role="status"></p>${many ? "" : `<label class="stackcol g6"><b>The sentence on the card</b><textarea class="field" id="st" maxlength="80" rows="2">${esc(sentence(id))}</textarea></label>`}</div></details>${hexa ? `<div class="ways"><button id="nw"><b>Now build your own</b><span>With your own Claude or ChatGPT, on top of skills others have shared</span></button></div>` : ""}</div></section>`; if($("#nw")) $("#nw").onclick = () => show("mine");
  /* the picture is kept with a button: holding it on an iPhone selects the words in it. Only where the browser can do neither, it is held. The page can't know whether it was kept, so nothing says so and nothing waits for it */
  let left = "", busy_ = false, urls = [], t, run = 0; const there = `On LinkedIn, add the ${pics} first, then paste.`, hold = matchMedia("(hover:none)").matches ? `To save the ${pics}, press and hold an empty part of ${many ? "each card" : "the card"}, not the words.` : `Right-click ${many ? "each card" : "the card"} to save the picture.`;
  /* the pictures are made before the press, because Safari opens its list only inside the press itself */
  const keep = files => { const k = $("#keep"); if(!k) return; if(files && !saveWay(files)) return k.textContent = hold; if(!$("#sv")) k.innerHTML = `<button class="btn line" id="sv">Save the ${pics}</button><p class="small" id="svN" role="status"></p>`; const s = $("#sv"); s.disabled = !files; if(!files) return; const sheet = saveWay(files) === "sheet"; $("#svN").textContent = sheet ? `In the list that opens, choose the line that saves the ${many ? "images" : "image"}.` : "";
    s.onclick = async () => { const ok = await savePics(files); if($("#sv") !== s) return; if(!ok) k.textContent = hold; else if(!sheet) $("#svN").textContent = `Look for ${many ? "them" : "it"} in your downloads.`; }; };
  const label = (note = there, rest = "") => { const k = $("#send"); if(!k) return; left = rest; $("#sN").textContent = note; k.textContent = rest === "open" ? "Open LinkedIn" : "Copy the post and open LinkedIn"; };
  const again = () => { if(!busy_) label(); }; const box = x => many ? `<div class="pic">${x}</div>` : x, asUrl = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  /* the drawing stands there first and can't be held; the finished picture, 1080 by 1350, takes its place. It carries its own bytes, so that saving needs nothing from the page */
  const redraw = (wait = 350) => { const p0 = $("#pic"), me = ++run; if(!p0) return; keep(null); p0.innerHTML = ids.map(x => box(cardOf(x))).join(""); app.querySelectorAll("[data-two]").forEach(n => { const y = (n.dataset.two === "1") === twoOn("next-skill"); n.classList.toggle("on", y); n.setAttribute("aria-pressed", y); }); clearTimeout(t); t = setTimeout(async () => {
    const here = () => run === me && S.view === "share" && $("#pic") === p0;
    try {
      const im = [], files = []; for(const x of ids){ const b = await cardPNG(cardOf(x)); if(!here()) return; files.push(new File([b], `${titleOf(x).toLowerCase().replace(/[^a-z]+/g, "-")}.png`, {type:"image/png"})); const i = new Image(); i.alt = `${titleOf(x)}: ${sentence(x)}`; i.src = await asUrl(b); try { await i.decode(); } catch { urls.push(i.src = URL.createObjectURL(b)); await i.decode(); } im.push(i); }
      if(!here()) return; p0.replaceChildren(...im.map(i => { if(!many) return i; const d = document.createElement("div"); d.className = "pic"; d.append(i); return d; })); keep(files);
    } catch { if(here()) $("#keep").textContent = `Take a screenshot of the ${many ? "cards" : "card"}.`; }
  }, wait); }; redraw(0);
  on("[data-two]", n => { h.two = n.dataset.two === "1"; save(); redraw(); again(); });
  $("#nm").oninput = e => { S.name = e.target.value.trim(); save(); redraw(); again(); }; if($("#st")) $("#st").oninput = e => { b.sentence = e.target.value.replace(/\s+/g, " ").trim(); save(); redraw(); again(); };
  if(b.post) b.post = b.post.replace(/^Next I learn .*$/m, () => { const p = postsOf(id, null)[0].split("\n\n"); return p[p.length - 2]; }); /* written before the ending changed */
  const F = one ? FELT(nth).map(([t, x]) => [t, shaped(x), x]) : FELT(nth), has = (t, f) => t.includes(f[1]) || !!f[2] && t.includes(f[2]), make = j => many ? [postAll(ids)] : one ? [postFirst(j), ...postsOf(id, j).slice(1).map(shaped)] : postsOf(id, j), fresh_ = () => many ? Promise.resolve() : answerOf(id, b).then(j => { posts = make(j); if(S.view === "share" && $("#post") === P) paint(); });
  let posts = make(many ? null : quick(id, b)), a = many ? 0 : Math.min(b.angle ?? 0, 2); const P = $("#post"), paint = () => { P.value = b.post || posts[a]; const at = F.findIndex(f => has(P.value, f)); $("#fe").hidden = at < 0; app.querySelectorAll("[data-f]").forEach(n => { const y = +n.dataset.f === at; n.classList.toggle("on", y); n.setAttribute("aria-pressed", y); }); app.querySelectorAll("[data-a]").forEach(n => { const y = +n.dataset.a === a; n.classList.toggle("on", y); n.setAttribute("aria-pressed", y); }); };
  paint(); fresh_().catch(() => {});
  on("[data-a]", n => { a = b.angle = +n.dataset.a; b.post = ""; save(); paint(); again(); }); on("[data-f]", n => { const was = F.find(f => has(P.value, f)); b.felt = +n.dataset.f; if(b.post && was) b.post = b.post.replace(b.post.includes(was[1]) ? was[1] : was[2], () => F[b.felt][1]); save(); posts = make(null); paint(); fresh_().catch(() => {}); again(); });
  P.oninput = () => { b.post = P.value; save(); again(); $("#fe").hidden = !F.some(f => has(P.value, f)); };
  $("#rw").onsubmit = async e => { e.preventDefault(); const w = $("#rwI").value.trim() || "Write it in my own plain voice"; const n = $("#rwN"), k = $("#rw button"); k.disabled = true; n.innerHTML = `<span class="busy"></span> Your Claude is rewriting it`; try { const r = await askClaude(`Rewrite this LinkedIn post the way the person asks: """${w}"""\nKeep every fact as it is and add none. No hashtags, no emoji, no claim about time saved, nothing about looking for a job. Write in the language of the post unless they ask for another. Answer with the post only.\n\n${P.value}`); if(!r.text) throw {code:"shape"}; b.post = r.text; save(); paint(); again(); n.textContent = ""; } catch(x){ n.textContent = whyNot(x); } k.disabled = false; };
  label();
  $("#send").onclick = async () => {
    if(busy_) return; busy_ = true; const me = $("#send"), here = () => $("#send") === me;
    try {
      /* both need this press itself, and the copy this tab in front: so the copy first and at once, then the new tab */
      const open_ = left === "open"; let c = "";
      if(!open_){ if(!copyNow(P.value) && !await (async () => navigator.clipboard.writeText(P.value))().then(() => true, () => false)){ if(!here()) return; label("Copy your post yourself, it's selected.", "open"); P.focus(); P.select(); return; } c = "Your post is copied. "; }
      const ok = await openTab("https://www.linkedin.com/feed/?shareActive=true"); if(!here()) return;
      if(ok) label(c + there); else { label(`${c}LinkedIn didn't open. Press once more.`, "open"); $("#sN").innerHTML = `${c}LinkedIn didn't open by itself: <a href="https://www.linkedin.com/feed/?shareActive=true" target="_blank" rel="noopener">open it here</a>. ${there}`; }
    } finally { busy_ = false; }
  };
};
/* how building it felt: the person's own, so three to choose from. n is first, second or third */
/* a post about answers given in Chinese is in Chinese: [traditional, simplified] */
const ZHP = {felt:[["做它的感覺，像第一次把「我到底怎麼做這件事」寫下來。", "本來以為這是工程師的事，結果只要誠實回答三個關於自己工作的問題。", "我很得意這一個。它的每個零件都從我的一句回答開始。"], ["做它的感觉，像第一次把「我到底怎么做这件事」写下来。", "本来以为这是工程师的事，结果只要诚实回答三个关于自己工作的问题。", "我很得意这一个。它的每个零件都从我的一句回答开始。"]],
  how:[["我從零做了一個自己的 AI skill。", "一開始只有三個關於我工作的問題：", "我每週反覆在做什麼？", "哪一步最花時間？", "我怎麼知道它是對的？", "這些回答變成了它的零件。現在它會：", "這是第一版。接下來讓它碰真實的資料，我邊用邊改。沒有人一次就把 skill 做對。", "你會先做哪一個？"], ["我从零做了一个自己的 AI skill。", "一开始只有三个关于我工作的问题：", "我每周反复在做什么？", "哪一步最花时间？", "我怎么知道它是对的？", "这些回答变成了它的零件。现在它会：", "这是第一版。接下来让它碰真实的数据，我边用边改。没有人一次就把 skill 做对。", "你会先做哪一个？"]]};
const zhOwn = () => { const a = S.built[OWNID]?.a; return a?.do && a.right && zh(a) ? (wordsOf(a) === ZHS ? 1 : 0) : -1; };
const gave = () => { const a = S.built[OWNID]?.a || {}; return ["do", "slow", "right"].some(k => a[k] && a[k].from !== "example"); }; /* did they say anything themselves? */
const FELT = n => n === "own" && !gave() ? [["Like teaching", "Building it felt less like using AI, and more like teaching it a job."], ["Easier than I feared", "It was easier than I had feared, and more fun than I had hoped."], ["Proud", "I'm proud of this one, and I already know what I'd change next."]] : n === "own" && zhOwn() >= 0 ? ["Like writing down how I think", "Easier than I feared", "Proud"].map((t, i) => [t, ZHP.felt[zhOwn()][i]]) : n === "own" ? [["Like writing down how I think", "Building it felt like writing down, for the first time, how I really do this."], ["Easier than I feared", "I thought this was for programmers. It took three honest answers about my own work."], ["Proud", "I'm proud of this one. Every part of it started with an answer of mine."]]
  : n === "all" ? [["Like training a colleague", "Building them felt like training a colleague: I say what matters, and it sticks."], ["It's getting natural", "Each one came easier than the one before. I start to see my work in skills."], ["Proud", "I'm proud of these. They work the way I do, because I'm the one who taught them."]]
  : n === "first" ? [["Like teaching", "Building my first skill felt less like using AI, and more like teaching it how I think."], ["Easier than I feared", "Building my first skill was easier than I had feared, and more fun than I had hoped."], ["Proud", "I'm proud of this first one. It works the way I do, because I'm the one who taught it."]]
  : [["Like training a colleague", `Building my ${n} skill felt like training a colleague: I say what matters, and it sticks.`], ["It's getting natural", `My ${n} skill came easier than the one before. I start to see my work in skills.`], ["Proud", `I'm proud of this one too. It works the way I do, because I'm the one who taught it.`]];
const dot_ = s => /[.!?。！？]$/.test(s) ? s : s + ".";
/* What the post is for: I can build a skill, and I'm thinking about how my work uses them. So it says what the skill does, then where I stand, then how it felt. Never a list of settings, time saved or looking for a job */
function postsOf(id, j){
  if(id === OWNID) return postsOwn(); const c = CASES[id], b = S.built[id], n = nthOf(id), s = sentence(id), link = `${(c.card.invite || "").replace(/\s*Link in.*$/, "").replace(/\.$/, ":")} ${LINK}`, felt = FELT(n)[b.felt || 0][1];
  const who = b.data ? b.data.who || b.data.what : "Anthropic and OpenAI", span = b.data?.span === "month" ? "in four weeks" : "in one week", first = id === "next-skill" && j?.next ? ` First up: ${dot_(low(j.next.side))}` : "";
  const stand = {"next-skill":`Next, I'm putting these skills to work in my own week.${first}`, "weekly-rivals":"Next, it goes into my real week: the skill does the reading, I decide what we do about it."}[id];
  const later = {"next-skill":`Next, I'm putting AI skills to work in my own week.${first}`}[id] || stand; /* where the post doesn't name the skills or the piece */
  const end = `${stand} ${felt}\n\n${link}`;
  const found = !j ? "" : id === "weekly-rivals" ? `${j.counts.read} pieces of news about ${who} ${span}. ${j.counts.in_report} were left after my rules.\n\nI didn't sort them. My ${n} AI skill did, and every line it kept has a link to its source.`
    : j.next && `How much of my work could AI skills already do?\n\nI built a skill that finds out. For the six sides of my work:\n${j.sides.map((x, i) => !x.pick && !x.reach && !(S.sides[i] && justFound(S.sides[i])) ? `${i + 1}. ${x.side}` : `${i + 1}. ${x.side}: ${x.pick ? `${JOBDATA.skills[x.pick].skill}, ` : S.sides[i] && justFound(S.sides[i]) ? `${justFound(S.sides[i]).skills[0].name}, just found` : "no skill yet, "}${x.pick || !(S.sides[i] && justFound(S.sides[i])) ? `about ${x.reach}%` : ""}`).join("\n")}\n\nThese are estimates, from what the skills say they do.`;
  const works = `I built my ${n} AI skill.\n\nIt ${s}.\n\nNot a prompt I type again every time. A skill I taught once, that works the same way each time I need it.\n\n${later} ${felt}\n\n${link}`;
  const why = `Which parts of my work could I teach an AI once, so that it does them my way every time?\n\nI didn't want to only read about it, so I built one. My ${n} AI skill ${s}.\n\nAI does the work. The judgement in it is mine.\n\n${later} ${felt}\n\n${link}`;
  return [found ? `${found}\n\n${end}` : works, why, works];
}

const shaped = t => t.replace(/\bbuilt\b/g, "shaped").replace(/\bBuilding\b/g, "Shaping").replace(/\bbuilding\b/g, "shaping");
/* the first card: what I saw, that I have started, where I go on. The words are the user's choice, only the sides and their numbers change; without numbers the list stays out. The small site still takes postsOf */
function postFirst(j){
  const top = (j?.sides || []).filter(x => x.reach > 0).sort((a, z) => z.reach - a.reach).slice(0, 3), n = ["", "one", "two", "three"][top.length];
  return `Excited to share that I just shaped my first AI skill!\n\nIt looks at my work and shows how much AI skills could help with each part.${n ? ` I'm focusing on ${n}:\n\n${top.map((x, i) => `${i + 1}. ${x.side}: about ${x.reach}%`).join("\n")}\n\n(Estimates, based on what the skills say they do.)` : ""}\n\nNow I know how to shape AI skills that power my work.\n\nNext, I'm shaping my skills${n === "one" ? " in this area" : n ? ` in these ${n} areas, one at a time` : ", one at a time"}. Both kinds: the AI's, and my own.\n\nWhich part of your work would you start with? Try it here:\n${LINK}`;
}

/* the skill from scratch: how it was built is the story. Only answers that are really theirs are told as theirs */
const linkLine = id => `${(CASES[id].card.invite || "").replace(/\s*Link in.*$/, "").replace(/\.$/, ":")} ${LINK}`;
function postsOwn(){
  const b = S.built[OWNID], a = b.a, s = sentence(OWNID), felt = FELT("own")[b.felt || 0][1], mine = k => a[k].from !== "example", told = [mine("do") && `What do I do again and again? ${dot_(cap1(line1(a.do.t)))}`, mine("slow") && `Which step takes me longest? ${dot_(cap1(line1(a.slow.t)))}`, mine("right") && `How do I know it's right? ${dot_(rulesOf(a).map(cap1).join(". "))}`].filter(Boolean), link = linkLine(OWNID), z = zhOwn();
  if(z >= 0){ const H = ZHP.how[z], end_ = x => /[。！？.!?]$/.test(x) ? x : x + "。", said = [mine("do") && H[2] + end_(line1(a.do.t)), mine("slow") && H[3] + end_(line1(a.slow.t)), mine("right") && H[4] + end_(rulesOf(a).join("；"))].filter(Boolean), body = `${H[0]}\n\n${said.length ? `${H[1]}\n\n${said.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\n` : ""}${H[5]}${end_(s)}`, tail = `${H[6]}${felt}\n\n${H[7]} ${LINK}`; return [`${body}\n\n${tail}`, `${H[0]}\n\n${H[5]}${end_(s)}\n\n${tail}`, `${H[0]}\n\n${H[5]}${end_(s)}\n\n${tail}`]; }
  const stand = "It's a first version. Next, it goes to work on my real data, and I change it as I go. Nobody gets a skill right in one go.", end = `${stand} ${felt}\n\n${link}`;
  const how = `I built my own AI skill, from scratch.\n\n${told.length ? `It started with three questions about my work:\n\n${told.map((x, i) => `${i + 1}. ${x}`).join("\n")}${told.length < 3 ? "\n" : "\n"}\nMy answers became its parts. Now it ${dot_(s)}` : `It ${dot_(s)}\n\nNot a prompt I type again every time. A folder with a plan, what it goes by, what it works out, and what it never lets through.`}`;
  const why = `Which part of my work could I teach an AI once, so that it does it my way every time?\n\nI stopped reading about it and built one, from an empty folder. It ${dot_(s)}\n\nAI does the work. What counts as good is up to me.`, what = `I built my own AI skill, from scratch.\n\nIt ${dot_(s)}\n\nNot a prompt I type again every time. A skill I taught once, that checks its own work by my rules.`;
  if(b.ready) return [0, 1, 2].map(() => `I walked through how an AI skill is built, from an empty folder to a first version.\n\nThe one I looked at ${dot_(s)} Three questions became its five parts: a plan, what it goes by, what it works out, what it never lets through, and the form it comes in.\n\nNext, I build one for my own work.\n\n${link}`);
  return [how, why, what].map(x => `${x}\n\n${end}`);
}
/* several cards: what each one does, then where I stand, then how it felt */
function postAll(ids){
  const own_ = ids.includes(OWNID), n = {2:"two", 3:"three"}[ids.length], L = ORDER.filter(x => ids.includes(x)).map((x, i) => `${i + 1}. It ${dot_(sentence(x))}${x === OWNID && mineAll() ? (gave() ? " This one I built from scratch, from my own answers." : " This one I built from scratch.") : x === OWNID ? " This one is a ready example, for now." : ""}`);
  return `I can build AI skills now. These are my first ${n}:\n\n${L.join("\n")}\n\nNot prompts I type again every time. Skills I taught once, that work the same way each time I need them.\n\nNext, I'm putting them to work in my own week, and I change them as I go. ${FELT("all")[S.many?.felt || 0][1]}\n\n${linkLine(own_ ? OWNID : ids[0])}`;
}

/* ---------- home: my hexagon, my skills, one next step ---------- */
VIEWS.set = () => {
  const done = doneIds(), all = done.length === 3, next = upNext(), started = next && (Object.keys(S.built[next]?.picks || {}).length || next === OWNID && S.built[next]?.a?.do);
  app.innerHTML = `<section class="two top"><div class="stackcol"><h2>${all ? "All three are yours" : done.length === 2 ? "Two skills are yours" : done.length ? "One skill is yours" : "Your six sides"}</h2>
  <div class="stackcol offer"><p class="small or"><b>${all ? "One keeps watch, one does the work, one is yours from scratch" : "Next"}</b></p><h3>${all ? "There is a bonus for three" : NEXT[next]}</h3><button class="btn" id="nx">${all ? "Turn over the fourth card" : next === "mine" ? "Build it with Claude or ChatGPT" : started ? "Go on with it" : "Build this skill"}</button></div>
  ${done.length ? `<div class="stackcol g6"><p class="small mut">Tap one to change it, or to get its card.</p><div class="set">${done.map(id => `<button data-c="${id}" aria-label="${esc(NEXT[id])}">${cardOf(id)}</button>`).join("")}</div></div>` : ""}${S.archive?.["next-handover"] && !S.told ? `<p class="small mut">The skill about handing work to AI has left this page. In its place you now build one from scratch. What you had is kept aside.</p>` : ""}</div>
  <div class="stackcol"><div class="hex big">${hex({names:true, star:starSide()})}</div>${KEY}<p class="small mut center">Tap a corner to see the skills for that side.</p><button class="link mid" id="mv">Move my six sides</button></div></section>`;
  if(S.archive?.["next-handover"]) S.told = 1; corners(); $("#mv").onclick = () => sidesSheet(); $("#nx").onclick = () => all ? show("bonus") : next === "mine" ? show("mine") : go(next); on("[data-c]", n => { S.cur = n.dataset.c; show("card"); });
};
const COACH = {"SKILL.md":"Breaks it into rungs", scripts:"Scores every try", checks:"Not yet? Same rung", assets:"One tip to fix next", references:"Each rung a bit harder"};
VIEWS.bonus = () => { app.innerHTML = `<section class="two"><div class="pic">${card({kind:"ladder", title:"There is a fourth", sentence:"it helps you learn anything, one small step at a time", lines:COACH, invite:"A bonus for three"})}</div><div class="stackcol"><h2>One keeps watch, one does the work, one is yours from scratch</h2><p>The fourth coaches. It cuts what you want to learn into small rungs, scores each try, and gives you one tip at a time.</p><p class="mut">This one is still to come. The card shows the plan.</p><button class="btn" id="bk">Back to my skills</button></div></section>`; $("#bk").onclick = () => show("set"); };
