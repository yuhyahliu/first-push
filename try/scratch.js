/* The third skill on the page: start, three questions, something to practise on, writing it, the first version, taking it home. What is written stands in make.js. */
let STARTS_ = {}, READY_ = {};
const scratch = () => B(OWNID), sideNow = () => { const b = scratch(), j = hexNow(); return S.sides.find(s => s.name === b.side) || S.sides.find(s => cell(s.name) === j?.weakest) || [...S.sides].sort((a, z) => (a.share || 0) - (z.share || 0))[0]; };
let canAsk = null; useCap("sample").then(s => { canAsk = !!s; if(booted && S.view === "build" && S.cur === OWNID && (stageOf(OWNID) === "ask" || !canAsk && CASES[OWNID] && ["make", "report", "more"].includes(stageOf(OWNID)))) show("build", true); });
const readyMode = b => b.ready || canAsk === false && !b.made;

/* ready answers: written for the ten jobs; for a job or side in someone's own words their Claude writes them while the first screen is read */
const GENERIC = [
  {do:"Turn updates from several places into one weekly report", kind:"data", slow:["Pulling the numbers together", "Cleaning what comes in five formats", "Finding out why a total looks off"], right:["Every number matches the place it came from", "The parts add up to the total", "Nothing is counted twice"], real:"your files and numbers"},
  {do:"Answer the questions people keep sending me", kind:"writing", slow:["Finding the right tone", "Finding out what they really ask", "Looking up the facts"], right:["No promise I can't keep", "Every question gets an answer", "Under 150 words"], real:"your messages"},
  {do:"Check what comes in and mark what isn't good enough", kind:"judging", slow:["Deciding what is good enough", "Reading everything to the end", "Saying what is wrong with it"], right:["Everything is marked fine, look again or no", "Every no has a reason", "Nothing is left out"], real:"what comes in every week"}];
const GEN2 = [["Collecting and adding up the numbers", "data"], ["Finding the right words", "writing"], ["Deciding what is good enough", "judging"]];
function startsOf(s){ const b = scratch(); if(readyMode(b)) return ["data", "writing", "judging"].map(k => READY_[k]?.start).filter(Boolean); return STARTS_[`${S.job.title}|${s.name}`] || b.live?.[`${S.job.title}|${s.name}`] || STARTS_[JOBDATA.workOf[s.ability]] || GENERIC; }
const shapeS = `{"do": "one recurring weekly piece of work, starts with a verb, takes something in and hands something out, max 58 characters", "kind": "data, writing or judging: where its value is", "slow": [3 answers to 'which step takes you longest', each starting with an -ing verb, max 48 characters; the first is the one where this kind stands or falls: data pulling or adding up, writing the right words, judging deciding what is acceptable], "right": [3 answers to 'how do you make sure it's right', each something a small script could test on the result, max 62 characters], "real": "what of theirs this needs, starts with your, max 34 characters"}`;
const okStart = x => x && typeof x.do === "string" && KINDW[x.kind] && [x.slow, x.right].every(l => Array.isArray(l) && l.length > 1 && l.every(t => typeof t === "string"));
const tidyStart = x => ({do:line1(x.do).slice(0, 90), kind:x.kind, slow:x.slow.slice(0, 3).map(line1), right:x.right.slice(0, 3).map(line1), real:line1(x.real) || "your files"});
const asking_ = {};
function liveStarts(s){ const k = `${S.job.title}|${s.name}`, b = scratch(); if(STARTS_[k] || b.live?.[k] || STARTS_[JOBDATA.workOf[s.ability]] || asking_[k] || canAsk === false) return; asking_[k] = 1;
  askClaude(`Someone works as "${S.job.title}". One side of their job is "${s.name}": ${s.do} They want to build a small AI skill for it. Name three pieces of work they most likely do there every week, of at least two kinds. Nothing medical, nothing about looking for a job, no tool or company names.\nAnswer with JSON only: {"starts": [three of ${shapeS}]}`, {json:true}).then(({value:v}) => { const L = (v.starts || []).filter(okStart).map(tidyStart); if(L.length < 2) return; (b.live ||= {})[k] = L; save(); if(S.view === "build" && S.cur === OWNID && b.stage === "q" && !b.q && !b.a.do && !$("#qI")?.value) show("build", true); }).catch(() => { delete asking_[k]; }); }
/* the first answer in someone's own words: their Claude finds the kind of work and answers that fit the next two questions */
let fitting = "";
async function fitNext(b){ const t = fitting = b.a.do.t, me = b.fit = {t, wait:1}; try { const {value:v} = await askClaude(`Someone works as "${S.job.title}". They do this every week and want to build a small AI skill for it: """${t}"""\nAnswer with JSON only, in the language of their words: ${shapeS}\n"do" is their own words, unchanged.`, {json:true}); if(!okStart(v)) throw 0; Object.assign(me, {wait:0, x:{...tidyStart(v), do:t}}); } catch { Object.assign(me, {wait:0, x:null}); }
  if(b.fit !== me || b.a.do?.t !== t) return; if(me.x) b.kind = me.x.kind; save(); if(S.view === "build" && S.cur === OWNID && b.stage === "q" && b.q === 1) fillStops(); }
const chosen = b => startsOf(sideNow()).find(x => x.do === b.a?.do?.t) || (b.fit?.t === b.a?.do?.t ? b.fit?.x : null);

/* ---------- the compass that comes together, and the parts beside it ---------- */
function dial(k, lit, cls = ""){
  const c = 100, P = (r, a) => `${(c + r * Math.sin(a)).toFixed(1)} ${(c - r * Math.cos(a)).toFixed(1)}`, on = p => lit.has(p), T = 60 * k, D = 'stroke-dasharray="5 4"';
  return `<svg class="dial ${cls}" viewBox="0 0 200 200" role="img" aria-label="${esc(`A compass. It points at ${S.sides[k]?.name}. ${lit.size} of 5 parts are in place.`)}"><circle cx="100" cy="100" r="74" fill="${on("assets") ? "#fff" : PAPER}" stroke="${on("assets") ? INK : "#B9B3A6"}" stroke-width="${on("assets") ? 12 : 3}" ${on("assets") ? "" : D}/>
  ${Array.from({length:36}, (_, i) => `<path d="M${P(64, i * Math.PI / 18)}L${P(i % 3 ? 58 : 54, i * Math.PI / 18)}" stroke="${on("scripts") ? INK : PALE}" stroke-width="${i % 3 ? 1.4 : 2.6}"/>`).join("")}
  ${S.sides.map((_, i) => `<circle cx="${P(91, i * Math.PI / 3).split(" ")[0]}" cy="${P(91, i * Math.PI / 3).split(" ")[1]}" r="${i === k ? 8 : 5}" fill="${i === k ? ACC : "#B9B3A6"}"/>`).join("")}
  <g transform="rotate(${T} 100 100)"><g class="needle"><path d="M100 146L89 100H111Z" fill="${on("checks") ? INK : PAPER}" stroke="${on("checks") ? INK : "#8d887c"}" stroke-width="2.5" stroke-linejoin="round" ${on("checks") ? "" : D}/><path d="M100 48L89 100H111Z" fill="${on("references") ? ACC : PAPER}" stroke="${ACC}" stroke-width="2.5" stroke-linejoin="round" ${on("references") ? "" : D}/><circle cx="100" cy="100" r="8" fill="${on("SKILL.md") ? PAPER : "#EAE6DD"}" stroke="${on("SKILL.md") ? INK : "#B9B3A6"}" stroke-width="4"/></g></g></svg>`;
}
const litParts = b => { const s = new Set(); if(b.a?.do){ s.add("SKILL.md"); s.add("assets"); } if(b.a?.slow) s.add(KINDW[b.kind || "writing"].part); if(b.a?.right){ s.add("checks"); if(b.a.slow){ s.add("references"); s.add("scripts"); } } return s; };
function partList(b, fresh = []){ const R = Object.fromEntries(rowsFor({...b, a:b.a || {}}).map(r => [HOME[r.part] || "data", r])), lit = litParts(b), says = {assets:"The form it comes in", references:"What it goes by", scripts:"What it works out", "SKILL.md":"The plan", checks:"What it refuses"};
  return `<ul class="pl">${PARTS.map(p => { const r = R[p], w = r?.whose || (lit.has(p) ? "suggested" : ""); return `<li class="${lit.has(p) ? w : "off"}${(fresh || []).includes(p) ? " fresh" : ""}"><code>${p}</code><span>${lit.has(p) ? esc(r?.t || "follows from your answers") : says[p]}</span></li>`; }).join("")}</ul>`; }
/* on a phone the parts stand above the question as five signs, with the words that just went in */
const strip = (b, fresh = []) => { const lit = litParts(b), R = Object.fromEntries(rowsFor(b).map(r => [HOME[r.part] || "data", r])), n = (fresh || []).filter(p => R[p]?.t), say = n.length ? n : []; return `<div class="strip">${dial(S.sides.indexOf(sideNow()), lit)}<div><p class="pts">${PARTS.map(p => `<code class="${lit.has(p) ? R[p]?.whose || "suggested" : "off"}${(fresh || []).includes(p) ? " fresh" : ""}">${p}</code>`).join("")}</p>${say.length ? `<p class="small now">${say.map(p => `<b>${p}</b> now says: ${esc(R[p].t)}`).join("<br>")}</p>` : ""}</div></div>`; };
const compassBox = (b, fresh, cls) => `<div class="comp">${dial(S.sides.indexOf(sideNow()), litParts(b), cls)}${partList(b, fresh)}</div>`;

/* ---------- start: what, why here, and what will happen ---------- */
function startStep(){
  const b = scratch(), s = sideNow(), least = !S.sides.some(x => (x.share || 0) < (s.share || 0)), R = canAsk === false && !b.made; b.side = s.name; if(canAsk && b.ready && !b.made){ b.ready = 0; b.a = b.kept_a || {}; } if(!R) liveStarts(s);
  app.innerHTML = `<section class="two top"><div class="stackcol"><p class="step">Skill 3 of 3. ${DOES[OWNID]}</p><h2>Now build your own skill, for ${esc(low(s.name))}</h2>
  <p>${least ? `Why this side: AI does ${s.share || 0}% of it for you today, and no side gets less.` : `You picked this side. AI does ${s.share || 0}% of it for you today.`}</p><p>The first two came ready-made. This one starts empty: you answer three questions${R ? ", each answer becomes a part of it" : ", then one more that comes from your answers. Each becomes a part of it"}, and then you watch it run.</p>
  ${R ? `<div class="exf"><b>This time with a ready example</b><p>Writing your own needs your own Claude, and this page can't reach it. Open the page on claude.ai, signed in, to build yours. Here you can walk through one we prepared.</p></div>` : ""}
  <div class="stick"><button class="btn" id="go">${b.a?.do ? "Go on" : "Start with question 1"}</button></div><button class="link mid" id="os">Pick another side</button></div>
  <div class="comp solo">${dial(S.sides.indexOf(s), litParts(b), "swing")}<p class="center"><b>${esc(s.name)}</b><br><span class="small mut">${s.share || 0}% done by AI today</span></p></div></section>`;
  $("#go").onclick = () => { b.a ||= {}; b.stage = "q"; b.q = !b.a.do ? 0 : !b.a.slow ? 1 : !b.a.right ? 2 : 3; if(R) b.ready = 1; if(b.q === 3 && asksMore(b)) b.stage = "more"; show("build"); };
  $("#os").onclick = () => pop("Which side of your job?", `<div class="stackcol"><div class="stops">${S.sides.map((x, i) => `<button class="stop" data-i="${i}" aria-pressed="${x === s}"><b>${esc(x.name)}</b><span>AI does ${x.share || 0}% of it for you today</span></button>`).join("")}</div></div>`, r => on("[data-i]", n => { const x = S.sides[+n.dataset.i]; if(x.name !== b.side){ b.side = x.name; b.a = {}; b.q = 0; delete b.kind; delete b.fit; } save(); show("build", true); }, r));
}

/* ---------- the questions ---------- */
const QS = ["do", "slow", "right", "stuff"];
function optionsNow(b){ const x = chosen(b); if(b.q === 0) return startsOf(sideNow()).map(s => s.do); if(b.q === 1) return x ? x.slow : GEN2.map(g => g[0]); return x ? x.right : GENERIC.find(g => g.kind === (b.kind || "writing")).right; }
const exampleNow = b => b.q === 2 ? optionsNow(b).join("\n") : optionsNow(b)[0];
function qStep(){
  const b = scratch(); b.a ||= {}; b.q ||= 0; if(b.q === 3) return stuffStep(b); const k = QS[b.q], s = sideNow(), old = b.a[k], multi = b.q === 2, R = !!b.ready;
  const H = ["What do you do again and again, every week?", "Which step takes you the longest?", "How do you make sure it's right?"][b.q];
  const P = () => { const W = b.kind && KINDW[b.kind]; return [`On this side: ${esc(low(s.name))}. Your answer becomes <code>SKILL.md</code>, the plan, and <code>assets</code>, the form it comes in.`, W ? `${W.why.replace("your answer goes there", `your answer goes into <code>${W.part}</code>`).replace(/ stands on (its scripts|good examples|your standards), so/, " stands on $1, so")}` : "Your answer goes into the part that carries the most weight.", `Tick all that fit. They become <code>checks</code>, and run by themselves every time.`][b.q]; };
  app.innerHTML = `<section class="two top ask3"><div class="stackcol">${b.q ? strip(b, b.fresh) : ""}<p class="step">Question ${b.q + 1} of 3</p><h2>${H}</h2><p id="qP">${P()}</p>
  <div class="stops" id="qs"></div><label class="stackcol g6"${R ? " hidden" : ""}><span class="small mut">${multi ? "Or add your own, one to a line" : "Or in your own words"}</span><textarea class="field" id="qI" rows="${multi ? 2 : 1}" maxlength="${multi ? 500 : 200}" aria-label="In your own words">${esc(old?.from === "mine" ? (old.typed ?? old.t) : "")}</textarea></label>
  <div class="exf" id="ex"></div><div class="stick"><button class="btn" id="nx"></button></div></div>${compassBox(b, b.fresh, "")}</section>`;
  b.fresh = null; let pick = new Set(old && old.from !== "example" ? (old.taps || (old.from === "list" ? [old.t] : [])) : []); const I = $("#qI");
  if(b.q === 1 && b.fit?.wait && fitting !== b.a.do.t) fitNext(b); /* left and came back */
  const wait = () => b.q === 1 && b.fit?.wait && b.fit.t === b.a.do.t;
  const state = () => { const have = pick.size || I.value.trim(), w = wait() && !I.value.trim(), ex = !w && exampleNow(b), only = R && b.q > 0; $("#nx").disabled = w; $("#nx").innerHTML = w ? "One moment" : have ? (R ? "Use this one" : "Use my answer") : only ? "Go on" : "Use the example for now"; $("#ex").hidden = w || !!have; if(ex) $("#ex").innerHTML = `<b>${only ? "In the ready example:" : "Not sure yet? Shall we use this for now?"}</b>${ex.split("\n").map(t => `<p>${esc(t)}</p>`).join("")}<span class="small">It stays marked as an example, until you put yours in.</span>`; app.querySelectorAll("[data-t]").forEach(n => n.setAttribute("aria-pressed", String(pick.has(n.dataset.t)))); };
  fillStops = () => { const n = $("#qs"); if(!n || S.view !== "build" || b.q > 2) return; $("#qP").innerHTML = P(); n.innerHTML = R && b.q ? "" : wait() ? `<p class="small" role="status"><span class="busy"></span> Your Claude is looking for answers that fit yours. Or write your own.</p>` : optionsNow(b).map(t => `<button class="stop" data-t="${esc(t)}"><b>${esc(t)}</b></button>`).join(""); on("[data-t]", x => { const t = x.dataset.t; if(multi) pick.has(t) ? pick.delete(t) : pick.add(t); else { const had = pick.has(t); pick = new Set(had ? [] : [t]); if(!had) I.value = ""; } state(); }, n); state(); };
  I.oninput = () => { if(!multi && I.value.trim()) pick.clear(); state(); }; fillStops();
  $("#nx").onclick = () => {
    const own = I.value.trim(), t = [...pick, ...(own ? own.split("\n").map(line1).filter(Boolean) : [])], a = t.length ? {t:t.join(multi ? "\n" : " "), from:R ? "example" : own ? "mine" : "list", ...(multi ? {typed:own, taps:[...pick]} : {})} : {t:exampleNow(b), from:"example"}, before = litParts(b), was = b.a[k]?.t;
    if(b.q === 0 && was !== a.t){ b.a = {}; delete b.kind; delete b.fit; } b.a[k] = a;
    if(b.q === 0){ const x = chosen(b); if(x) b.kind = x.kind; else fitNext(b); } if(b.q === 1 && !b.kind) b.kind = GEN2.find(g => g[0] === a.t)?.[1] || "writing";
    b.fresh = [...litParts(b)].filter(p => !before.has(p)); b.q++; if(b.q === 3 && asksMore(b)){ b.stage = "more"; delete b.a.more; moreJob(b); } else if(b.q === 3 && !b.ready) maker.start(b); show("build");
  };
}
/* one more question, which their Claude words from the three answers. It can be skipped, and when it doesn't come the way goes on without it */
const moreKey = a => JSON.stringify([a.do.t, a.slow.t, a.right.t]), asksMore = b => !b.ready && canAsk !== false && !!b.a?.right && b.a.more?.key !== moreKey(b.a);
let moring = null;
function moreJob(b){ const key = moreKey(b.a); if(b.more?.key === key || moring?.key === key && !moring.bad) return; moring?.ac.abort(); const me = moring = {key, t0:Date.now(), ac:new AbortController()};
  askClaude(morePrompt(S.job.title, b.side || sideNow().name, b.a), {json:true, signal:me.ac.signal, ...LIGHT}).then(({value:v}) => { if(moring !== me) return; b.more = {key, ...readMore(v, b.a)}; save(); }).catch(e => { me.bad = e || {code:"shape"}; }).then(() => { if(moring === me && S.view === "build" && S.cur === OWNID && b.stage === "more") show("build", true); }); }
function moreStep(){
  const b = scratch(); if(!b.a?.right) return go(OWNID, "ask"); const key = moreKey(b.a), M = b.more?.key === key ? b.more : null, on_ = a => { moring?.ac.abort(); moring = null; b.a.more = {key, ...a}; b.stage = "q"; b.q = 3; maker.start(b); show("build"); }; if(canAsk === false || b.ready){ b.stage = "q"; b.q = 3; return stuffStep(b); }
  const bad = !M && moring?.key === key && moring.bad; if(!M && !bad) moreJob(b); const n = drawN, old = b.a.more?.t ? b.a.more : null;
  app.innerHTML = `<section class="two top ask3"><div class="stackcol">${strip(b, b.fresh)}<p class="step">One more, from your answers</p>${M ? `<h2>${esc(M.q)}</h2>${M.from ? `<p class="small mut">${M.mine ? "You said" : "The example says"}: "${esc(M.from)}"</p>` : ""}<p>${esc(M.why)}</p>
  <div class="stops">${M.answers.map(t => `<button class="stop" data-t="${esc(t)}"><b>${esc(t)}</b></button>`).join("")}</div><label class="stackcol g6"><span class="small mut">Or in your own words</span><textarea class="field" id="qI" rows="1" maxlength="200" aria-label="In your own words">${esc(old?.from === "mine" ? old.t : "")}</textarea></label>
  <div class="stick"><button class="btn" id="nx">Use my answer</button></div><button class="link mid" id="sk">Skip this one</button>`
  : bad ? `<h2>That question didn't come</h2><p>${esc(whyNot(bad))}</p><div class="stick"><button class="btn" id="sk">Go on without it</button></div><button class="link mid" id="ag">Ask once more</button>`
  : `<h2>Your Claude is reading your three answers</h2><p role="status"><span class="busy"></span> It asks you the one thing they leave open. <span class="mut" id="mS2"></span></p><button class="link mid" id="sk">Go on without it</button>`}</div>${compassBox(b, b.fresh, "")}</section>`;
  b.fresh = null; $("#sk").onclick = () => on_({t:""}); $("#ag")?.addEventListener("click", () => { moring = null; show("build", true); });
  if(!M){ if(!bad){ const t0 = moring.t0, tick = setInterval(() => { const c = $("#mS2"); if(n !== drawN || !c) return clearInterval(tick); c.textContent = `${Math.round((Date.now() - t0) / 1000)} s`; }, 500); } return; }
  let pick = old?.from === "list" ? old.t : ""; const I = $("#qI"), state = () => { $("#nx").disabled = !pick && !I.value.trim(); app.querySelectorAll("[data-t]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.t === pick))); };
  on("[data-t]", x => { pick = pick === x.dataset.t ? "" : x.dataset.t; if(pick) I.value = ""; state(); }); I.oninput = () => { if(I.value.trim()) pick = ""; state(); }; state();
  $("#nx").onclick = () => { const own = line1(I.value), t = own || pick; if(!t) return; b.fresh = [M.part]; on_({q:M.q, t, from:own ? "mine" : "list", part:M.part, not:M.answers.filter(x => x !== t).slice(0, 2)}); };
}
let fillStops = () => {};
/* what it may practise on: made up, unless they want to put in a piece of their own */
function stuffStep(b){
  const W = KINDW[b.kind], x = chosen(b), old = b.a.stuff;
  app.innerHTML = `<section class="two top ask3"><div class="stackcol">${strip(b, b.fresh)}<p class="step">Your answers are in</p><h2>Shall we make something up for it to practise on?</h2><p>The real thing${x?.real ? `, ${esc(x.real)},` : ""} stays with you. For now it can run on ${{data:"made up numbers", writing:"made up messages", judging:"a made up text"}[b.kind]}.</p>
  <div class="exf"><b>${b.ready ? "What comes with the ready example" : `Made up ${W.stuff}`}</b><p>You see it first, and you can say what should be different.</p></div>
  ${b.ready ? "" : `<details class="fold" ${old?.from === "mine" ? "open" : ""}><summary>I'd rather put in a small piece of my own (optional)</summary><div class="stackcol g6"><label class="stackcol g6"><b>${W.paste}</b><textarea class="field" id="sI" rows="7" maxlength="6000">${esc(old?.from === "mine" ? old.t : "")}</textarea></label><p class="small mut">Up to 6,000 characters. It goes to your own Claude and is kept with your progress on this page, nowhere else.${b.kind === "writing" ? " The messages it answers stay made up." : ""}</p></div></details>`}
  <div class="stick"><button class="btn" id="nx">Yes, make it up for now</button></div></div>${compassBox(b, b.fresh, "")}</section>`;
  b.fresh = null; const I = $("#sI"), lab = () => $("#nx").textContent = I?.value.trim() ? "Use my piece" : b.ready ? "Yes, use that" : "Yes, make it up for now"; if(I) I.oninput = lab; lab();
  $("#nx").onclick = () => { const t = I?.value.trim(); b.a.stuff = t ? {t, from:"mine"} : {t:"", from:"example"}; b.stage = "make"; show("build"); };
}

/* ---------- writing it: first the data and what will come of it, then the skill for that data, while the person reads ---------- */
const maker = (() => {
  let job = null;
  const keyOf_ = b => JSON.stringify([b.side, b.kind, b.a.do.t, b.a.slow.t, b.a.right.t, b.kind !== "writing" && b.a.stuff?.from === "mine" ? b.a.stuff.t : "", ...(b.a.more?.t ? [b.a.more.t] : [])]);
  const stop = () => { job?.ac.abort(); job = null; };
  function start(b){
    const key = keyOf_(b); if(job?.key === key && !job.failed) return job; stop();
    const me = job = {key, ac:new AbortController(), t0:Date.now(), text:"", at:"data"}, a = JSON.parse(JSON.stringify({...b.a, stuff:b.a.stuff || {t:"", from:"example"}})), kind = b.kind, o = {signal:me.ac.signal, onText:({text}) => { if(text && text !== "Thinking...") me.text = text; }};
    if(b.wait?.key !== key) delete b.wait; let W = b.wait;
    me.p = (async () => {
      if(!W?.D){ const d = await askFor(m => dataPrompt(S.job.title, b.side, a, kind, m), t => readData(t, kind, a), {...LIGHT, ...o}); if(job !== me) throw {code:"gone"}; W = b.wait = {key, D:{first:d.files, files:{...d.files}}, promise:d.promise, took:{data:Date.now() - me.t0}}; }
      if(W.made) return W; Object.assign(me, {at:"skill", t0:Date.now(), text:""}); save(); me.onData?.();
      const base = {...W.D.files}, m = await askFor(m => makePrompt(S.job.title, b.side, a, kind, base, W.promise, m), t => readMade(t, kind, a.stuff.from === "mine"), {effort:"medium", ...o}); if(job !== me) throw {code:"gone"};
      W.made = {...m, kind, at:Date.now()}; W.base = base; (W.took ||= {}).skill = Date.now() - me.t0; if(b.wait === W) save(); desk.pump(b, W); return W;
    })(); me.p.catch(e => { me.failed = e; }); return me;
  }
  return {start, stop, keyOf:keyOf_, get job(){ return job; }};
})();
/* a skill that doesn't run is mended once by the Claude that wrote it. The data belongs to the person and stays */
async function mend(m, b, err, signal){
  const f = ownFiles({...b, made:m}), r = await askClaude(`You wrote this small AI skill for someone. When it ran, it failed:\n"""${String(err?.message || err).slice(-700)}"""\nThe fixed script that calls it:\n<file path="scripts/run.py">\n${(await skillFiles(OWNID))["scripts/run.py"]}\n</file>\nThe skill's files:\n${Object.entries(f).filter(([p]) => !/answers|next-round/.test(p)).map(([p, t]) => `<file path="${p}">\n${t}</file>`).join("\n")}\nMend it with as few changes as you can. The files in data/ are the person's and stay as they are, the skill has to cope with them. Standard library only, no reading of files. Answer only with the files you changed, each whole, in the shape <file path="...">...</file>.`, {signal}), files = {...m.files}; let n = 0;
  for(const [k, x] of FILES(r.text)) if(files[k] != null && !k.startsWith("data/") && !UNSAFE.test(x)){ files[k] = x; n++; } if(!n) throw err; return {...m, files};
}
const fromReady = b => { const R = READY_[b.kind].made, D = dataOf(R); return {key:maker.keyOf(b), ready:1, D, base:{...D.files}, promise:R.promise, made:{...R, kind:b.kind, at:Date.now()}}; };
function makeStep(){
  const b = scratch(); if(!b.a?.right) return go(OWNID, "ask"); b.a.stuff ||= {t:"", from:"example"}; const n = drawN, key = maker.keyOf(b), mine = !!isMine(b.a, b.kind); if(b.wait && (b.wait.key !== key || !!b.wait.ready !== !!b.ready)) delete b.wait;
  if(b.ready) b.wait ||= fromReady(b); else if(b.wait?.made && !b.wait.base){ /* begun on an earlier version of this page */ b.wait.D ||= dataOf(b.wait.made); b.wait.base = {...dataOf(b.wait.made).files}; }
  let running = false, note = "", laid = "", t1 = 0, sig; const W = () => b.wait;
  app.innerHTML = `<section class="making"><div class="stackcol"><h2 id="mH">${mine ? "Your piece is on the table" : "First, something for it to practise on"}</h2><div class="comp big" id="mC">${dial(S.sides.indexOf(sideNow()), litParts(b), "seek")}${partList(b)}</div><div id="mP"></div><div id="mD" hidden></div><pre class="peek" id="pk" aria-hidden="true"></pre><div class="stick" id="mB"><div id="mT"></div><p class="mk1" id="mS" role="status"></p><button class="btn" id="run" hidden></button></div><button class="link mid" id="st">${b.ready ? "Back" : "Stop, and use a ready example"}</button></div></section>`;
  const live = () => n === drawN && S.view === "build" && !!$("#mD"), ask = {}; let lines = () => {};
  /* the data, as far as it is written. Once it is whole it can be changed */
  const lay = (D, whole) => { const can = whole && canType(b) && !running && desk.at(W()).busy !== "data" && !waiting(W()).length, at = JSON.stringify([D.files, D.n, can, whole]); if(at === laid) return; const again = laid && whole && D.n && D.n !== lay.n; lay.n = D.n; laid = at;
    $("#mC").hidden = true; $("#pk").hidden = true; $("#mD").hidden = false; $("#mH").textContent = mine ? "This piece of yours is what it runs on" : "This is what it will practise on"; if(!$("#mI")) $("#mD").innerHTML = `<div class="dat" id="mI"></div>`;
    layOut($("#mI"), D, {can, mine, onEdit:C => { note = ""; const w = W(); w.tapped = 1; w.touched = 1; laid = ""; save(); paint(); }}); if(again) ($("#mI .ch, #mI .nw"))?.scrollIntoView({block:"center", behavior:still() ? "auto" : "smooth"}); };
  const paint = () => {
    if(!live()) return clearInterval(tick); const j = maker.job, w = W(), T = j && !j.failed ? j.text : "";
    if(w?.D) lay(w.D, true); else if(mine) lay({first:{}, files:{"data/pasted.txt":b.a.stuff.t.trim() + "\n"}}, false); else { const f = Object.fromEntries(FILES(T).filter(([k]) => DATAF.test(k))); if(dataIn(f).length) lay({first:f, files:f}, false); else { const L = T.split("\n").filter(l => l.trim() && !/^</.test(l)); $("#pk").hidden = !L.length; $("#pk").textContent = L.slice(-5).map(l => l.slice(0, 90)).join("\n"); } }
    const P = $("#mP"), ph = w ? promiseIn(w.promise) + (/^Hidden|.+/.test((w.D.files["data/about.md"] || "").trim().split("\n")[1] || "") && !mine ? `<p class="small">Do you find what is hidden before your skill does?</p>` : "") : ""; if(P.dataset.h !== ph){ P.dataset.h = ph; P.innerHTML = ph; }
    if(w && !$("#mT").firstChild) lines = talk($("#mT"), b, W, t => { note = ""; desk.say(b, W(), t); }); lines();
    const secs = t => ` <span class="mut">${Math.round((Date.now() - t) / 1000)} s</span>`, busy = desk.busy(w), r = $("#run"), files = j?.at === "skill" ? [...T.matchAll(/<file path="([^"]+)">/g)].map(m => m[1].split("/")[0]) : [], k = new Set(files).size; r.hidden = !w;
    $("#mS").innerHTML = running ? `<span class="busy"></span> ${esc(note || "It is running.")}${secs(t1)}` : !w ? `<span class="busy"></span> ${mine ? "Your Claude is reading it" : "Your Claude is making it up"}${secs(j?.t0 || Date.now())}` : !w.made ? `<span class="busy"></span> The skill for this is being written${k ? `, part ${k} of 5` : ""}${secs(j?.t0 || Date.now())}` : esc(note);
    r.disabled = running || !w?.made || busy; r.textContent = running ? "Running it" : !w?.made ? "Run it, once it's written" : busy ? "Run it, once the change is in" : "Run it on this"; };
  const tick = setInterval(paint, 400); desk.hear(() => { if(live()) paint(); });
  const broke = e => { if(!live() || e?.code === "gone") return; paint(); clearInterval(tick); $("#mS").innerHTML = ""; $("#pk").hidden = true; $("#run").hidden = true; const box = document.createElement("div"); box.className = "exf"; box.innerHTML = `<b>That didn't work this time</b><p>${esc(e?.code ? whyNot(e) : "What your Claude wrote wouldn't run, even after one try to mend it.")} Your answers${W() ? " and this data" : ""} are kept.</p><button class="btn" id="rt">Try once more</button><button class="link mid" id="rd">Go on with a ready example</button>`; $("#st").replaceWith(box); $("#rt").onclick = () => { maker.stop(); if(!e?.code && b.wait) delete b.wait.made; show("build", true); }; $("#rd").onclick = () => useReady(b); };
  $("#st").onclick = () => { clearInterval(tick); maker.stop(); if(b.ready){ b.stage = "q"; b.q = 3; return show("build"); } useReady(b); };
  $("#run").onclick = async () => {
    const w = W(); if(running || !w?.made || desk.busy(w)) return; running = true; note = ""; t1 = Date.now(); paint();
    try { const x = await runIt(b, w, {tell:t => { note = t; paint(); }, live}); (w.took ||= {}).run = Date.now() - t1; const heard = heardLine(w, x.wrong), made = {...x.made, promise:w.promise, took:w.took, touched:w.touched ? 1 : undefined, ...(w.ready && !w.touched ? {saw:READY_[b.kind].made.saw} : {})}; clearInterval(tick);
      Object.assign(b, {made, heard, drafts:x.drafts, picks:{}, own:{}, extra:[], kept:{}, was:null, ask:null, open:null, folded:0, trouble:"", stage:"report"}); for(const k of ["wait", "redo", "sentence", "post", "typing"]) delete b[k]; why_[OWNID] = ""; maker.stop(); show("build");
    } catch(e){ running = false; laid = ""; if(e?.gone) return; if(e?.tap){ note = cantRead; return live() && paint(); } broke(e); }
  };
  if(!b.wait?.made) maker.start(b).p.then(() => { if(live()) paint(); }, broke); else if(!b.ready || canAsk !== false) desk.pump(b, b.wait);
  paint();
}
/* the way through when nothing can be written: a ready example of the same kind, every part marked as one. Their own answers are kept beside it */
function useReady(b){ const R = READY_[b.kind || "writing"], x = R.start; if(!b.ready) b.kept_a = b.a; b.ready = 1; b.kind = x.kind; b.a = {do:{t:x.do, from:"example"}, slow:{t:x.slow[0], from:"example"}, right:{t:x.right.join("\n"), from:"example"}, stuff:{t:"", from:"example"}}; delete b.wait; b.stage = "make"; show("build"); }

/* ---------- running it: Claude's half where the job needs words or judgement, then the skill's own Python ---------- */
let runN = 0; const hash = t => { let h = 5381; for(let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36) + t.length.toString(36); };
async function runOwn(b){
  const {files} = await folderOf(OWNID, b), root = "/skill/own" + ++runN, job = (args, read, more) => Py.run({root, files:{...files, ...more}, script:"scripts/run.py", args, read}); let more = {};
  const kind = b.made.kind === "data" ? "writing" : b.made.kind;
  if(/^def prepare\(/m.test(files["scripts/work.py"])){ /* its script asks for Claude's half */
    const p = await job(["prepare"], ["out/ask.json"]); if(p.err) throw new Error(p.err); const pieces = JSON.parse(p.files["out/ask.json"]), base = hash(JSON.stringify(Object.keys(files).filter(f => HALF.test(f)).sort().map(f => files[f]))), K = pieces.map(x => base + "-" + hash(JSON.stringify(x))), D = b.drafts ||= {}, left = pieces.filter((_, i) => !D[K[i]]), now = {};
    if(left.length && canAsk === false && kind === "judging") left.forEach(x => { now[K[pieces.indexOf(x)]] = {mark:"look", why:"You changed this one. Judging it anew needs your own Claude, so only your red lines looked at it.", do:""}; });
    else if(left.length){ b.tell?.(kind === "writing" ? "Your Claude follows the new skill and writes." : `Your Claude follows the new skill and judges ${left.length === pieces.length ? "each piece" : "what you changed"}.`); let v = null; for(let k = 0; k < 2 && !v; k++){ const r = await askClaude(halfPrompt(files, left, kind), {json:true}).catch(e => { if(e?.code === "shape") return null; throw e; }); if(Array.isArray(r?.value?.pieces) && r.value.pieces.length === left.length) v = r.value; } if(!v) throw {code:"shape"};
      left.forEach((x, i) => D[K[pieces.indexOf(x)]] = v.pieces[i]); for(const k of Object.keys(D).slice(0, -40)) if(!K.includes(k)) delete D[k]; const own_ = S.built[OWNID]; if(own_ && own_ !== b && own_.made && own_.made.at === b.made.at) Object.assign(own_.drafts ||= {}, D); }
    more = {"out/said.json":JSON.stringify({pieces:K.map(k => now[k] || D[k])})}; b.tell?.("Your rules look at the result.");
  }
  const r = await job([], ["out/result.html", "out/result.json"], more); if(r.err) throw new Error(r.err); return {html:r.files["out/result.html"], json:JSON.parse(r.files["out/result.json"])};
}

/* ---------- taking it home ---------- */
const tellOwn = b => { const f = ownFiles(b), n = /^name:\s*([\w-]+)/m.exec(f["SKILL.md"])?.[1] || "my-skill"; return b.a && zh(b.a) ? `\u7528\u6211\u7684 ${n} skill\u3002\u5148\u554f\u6211\u9700\u8981\u54ea\u4e9b\u8cc7\u6599\uff0c\u518d\u958b\u59cb\u3002` : `Use my ${n} skill. Ask me for what it needs, then run it.`; };
function homeStep(){
  const b = scratch(), m = b.made, done = b.done;
  app.innerHTML = `<section class="two top"><div class="stackcol"><p class="step">First version</p><h2>Take it home and let it work for a week</h2><p>Here it practised. At home it gets your real work, and that is where it gets good.</p>
  <ol class="steps">${saveAdd()}<li><b>Connect what this page can't reach.</b><ul class="plain2">${m.connect.map(x => `<li>${esc(x)}</li>`).join("")}</ul><span class="small mut">Say to Claude where these are, or put them into the folder <code>data</code>.</span></li>${sayIt(tellOwn(b))}<li><b>After a week, start round two.</b><span>Change what bothered you first. If nothing did, start here:</span><span class="small mut">${esc(m.next[0] || "The examples that are still in it")}</span></li></ol></div>
  <div class="stackcol side2"><div class="exf"><b>${nExamples(b) ? `${nExamples(b)} of its answers ${nExamples(b) === 1 ? "is still an example" : "are still examples"}` : "Every answer in it is yours"}</b><p>${nExamples(b) ? "They are marked in the folder, and you can change them there or here." : "They stand in the folder, word for word."}</p></div><div class="stick"><button class="btn" id="hm">Save the folder</button></div><button class="link mid" id="sk">${done ? "Back to my card" : "Later, show my card"}</button></div></section>`;
  let saved = false; wireSave(OWNID, b, "#hm", () => { saved = true; $("#hm").textContent = "Show my card"; }, () => saved); $("#sk").onclick = () => finish(OWNID);
}

/* ---------- what the other files ask of this skill ---------- */
const OWNPART = {plan:["SKILL.md", "The plan", "What do you do again and again?"], cares:["references/my-rules.md", "What it goes by", "What does it go by?"], count:["scripts/work.py", "What it works out", "What does it work out by itself?"], refuses:["checks/checks.py", "What it refuses", "How do you make sure it's right?"], "hands-over":["assets/form.json", "The form it comes in", "What does it hand you?"]};
const OWNSAYS = {"SKILL.md":"Your plan, step by step", "references/answers.md":"Your answers, word for word, and which are still examples", "references/my-rules.md":"What counts, and how", "references/good-ones.md":"Good ones to learn the tone from", "references/next-round.md":"What to change first, and what to connect", "scripts/work.py":"What it works out by itself", "scripts/run.py":"Runs everything and lays out the page", "checks/checks.py":"Your rules, tested after every run", "assets/form.json":"Titles and headline", "assets/style.css":"How it looks", "data/about.md":"What is made up in here", "data/pasted.txt":"The piece you put in"};
function ownParts(files){ const G = {"SKILL.md":"Your plan.", references:"What it goes by.", scripts:"What it works out.", checks:"What you'd never let through.", assets:"The form you get.", data:"What it practises on."}; return Object.entries(G).map(([p, does]) => ({name:p, does, files:Object.keys(files).filter(f => f === p || f.startsWith(p + "/")).map(f => ({path:f, says:OWNSAYS[f] || "Practice material"}))})).filter(p => p.files.length); }
