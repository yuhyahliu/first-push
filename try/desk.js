/* The third skill's table: the data on it, what was said would come of it, and what happens when the person says what should be different.
   W is what lies on the table: {D:{first, files}, base, promise, made, asks, words, said, fit, judge}. base is the data the skill was last looked at with. */
const LIGHT = {tier:"default", effort:"low"}, sameF = (a, z) => { const k = Object.keys(a); return k.length === Object.keys(z).length && k.every(x => a[x] === z[x]); };
const CLEAN = () => ({picks:{}, own:{}, extra:[]}), waiting = W => (W?.asks || []).filter(x => x.st === "wait");
/* asked twice at most: an answer that can't be used is sent back once, with the reason */
async function askFor(make, read, o){ for(let more = "", k = 0; ; k++){ const x = read((await askClaude(make(more), o)).text); if(!x.bad) return x; if(k) throw {code:"shape"}; more = `Your last answer couldn't be used: ${x.bad}.\n`; } }

/* the skill's files as they are now, with what the person changed in them by hand or by word */
const SKILLF = /^(SKILL\.md|references\/(?!answers|next-round)[\w-]+\.md|scripts\/work\.py|checks\/checks\.py|assets\/form\.json)$/;
async function skillNow(b, W){ const f = (await folderOf(OWNID, {...b, ...(W.redo ? {} : CLEAN()), made:putIn(W.made, W.D)})).files; return Object.fromEntries(Object.entries(f).filter(([k]) => SKILLF.test(k))); }
/* a changed skill holds the earlier changes in its files, so they are no longer laid on top */
function flat(b, W, files){ if(!W.redo || W.flat) return {files:{...W.made.files, ...files}}; const said = {...(W.made.said || {})}; for(const r of rowsFor({...b, made:W.made})) if(r.said) said[r.part] = r.said; return {files:{...W.made.files, ...files}, said}; }

const desk = (() => {
  const at = new WeakMap(), hears = new Set(), R = W => at.get(W) || (at.set(W, {}), at.get(W)), tell = () => hears.forEach(f => f()), live = (b, W) => S.built[OWNID] === b && (b.wait === W || b.redo === W);
  function say(b, W, t){ (W.asks ||= []).push({t, st:"wait"}); W.no = null; W.fit = null; save(); const r = R(W); if(r.busy === "skill") r.ac.abort(); pump(b, W); }
  async function pump(b, W){
    const r = R(W); tell(); if(r.busy || canAsk === false || !W.D) return; const left = waiting(W), ac = new AbortController(), o = {...LIGHT, signal:ac.signal};
    if(left.length){
      Object.assign(r, {busy:"data", t0:Date.now(), ac}); tell();
      try {
        const before = {...W.D.files}, x = await askFor(m => tweakPrompt(b, W, left.map(x => x.t)) + (m ? "\n" + m : ""), t => readTweak(t, before), o); if(!live(b, W)) return;
        const files = {...before, ...x.files}; for(const k of x.gone) delete files[k]; if(!sameF(before, files)) W.D = {first:before, files, n:(W.D.n || 0) + 1};
        W.said = x.said; if(x.promise) W.promise = x.promise; (W.words ||= []).push(...left.map(x => x.t)); left.forEach(x => x.st = "done"); W.judge = 1; W.touched = 1; (W.took ||= {}).say = Date.now() - r.t0;
      } catch(e){ if(!live(b, W)) return; left.forEach(x => x.st = "no"); W.no = {t:left.map(x => x.t).join("\n"), why:whyNot(e)}; }
      finally { r.busy = null; }
      save(); return pump(b, W);
    }
    if(W.judge && W.made){
      Object.assign(r, {busy:"skill", t0:Date.now(), ac}); W.fit = null; tell();
      try {
        const skill = await skillNow(b, W), x = await askFor(m => fitPrompt(b, W, skill) + (m ? "\n" + m : ""), t => readFit(t, skill), {...o, effort:"medium", onText:({text}) => { if(!W.fit && live(b, W)){ W.fit = readFitLine(text); if(W.fit) tell(); } }}); if(!live(b, W) || ac.signal.aborted) return;
        if(x.update){ W.made = {...W.made, ...flat(b, W, {...(W.redo ? skill : {}), ...x.files}), at:Date.now()}; if(W.redo) W.flat = 1; } W.fit = {update:x.update, why:x.why, done:1}; W.judge = 0; W.base = {...W.D.files}; (W.took ||= {}).fit = Date.now() - r.t0;
      } catch(e){ if(!live(b, W)) return; if(ac.signal.aborted) W.fit = null; else { W.fit = {off:1}; W.judge = 0; } }
      finally { r.busy = null; }
      save(); return pump(b, W);
    }
  }
  return {say, pump, at:R, hear(f){ hears.clear(); hears.add(f); }, busy:W => !!W && (R(W).busy || waiting(W).length > 0 && canAsk !== false || !!W.judge && canAsk !== false)};
})();

/* ---------- what stands on the screen ---------- */
/* the one box: what should be different. The words stay in it until they are sent, and come back when they didn't get through */
const HINT = {data:"More returns, another month", writing:"An angrier customer, a third message", judging:"A longer notice period, one clause more"};
function talk(host, b, get, onAsk){
  if(canAsk === false){ host.innerHTML = `<p class="small mut">${canType(b) ? "Tap a value to change it. Saying what should be different needs your own Claude, which this page can't reach." : "Changing this needs your own Claude, which this page can't reach."}</p>`; return () => {}; }
  host.innerHTML = `<div class="tkL" aria-live="polite"></div><form class="tk"><label for="tI">Something should be different? Say it.</label><div><textarea class="field" id="tI" rows="1" maxlength="400" placeholder="${HINT[b.kind] || ""}"></textarea><button class="btn line" id="tG">Change it</button></div></form>`;
  const F = host.querySelector("form"), I = host.querySelector("textarea"), L = host.querySelector(".tkL"); let shown = "";
  const send = () => { const t = I.value.trim(); if(!t) return I.focus(); I.value = ""; b.typing = ""; onAsk(t); }; I.value = b.typing || ""; I.oninput = () => { b.typing = I.value; clearTimeout(I.t); I.t = setTimeout(save, 600); };
  F.onsubmit = e => { e.preventDefault(); send(); }; I.onkeydown = e => { if(e.key === "Enter" && !e.shiftKey && !e.isComposing){ e.preventDefault(); send(); } };
  return () => { const W = get(); if(!W) return; if(W.no?.t){ if(!I.value.trim()){ I.value = b.typing = W.no.t; } W.no = {why:W.no.why}; save(); } const h = linesOfTalk(W); if(h !== shown) L.innerHTML = shown = h; const s = L.querySelector(".sec"); if(s) s.textContent = `${Math.round((Date.now() - desk.at(W).t0) / 1000)} s`; };
}
function linesOfTalk(W){
  const r = desk.at(W), B_ = '<span class="busy"></span> ', sec = ' <span class="mut sec"></span>', f = W.fit, out = [];
  if(r.busy === "data" || waiting(W).length) out.push(`${B_}Your Claude is changing it.${r.busy === "data" ? sec : ""}`);
  else { if(W.no) out.push(esc(`${W.no.why} Your words are still in the box.`)); if(W.said) out.push(`<b>Changed.</b> ${esc(W.said)}`);
    if(f?.off) out.push("Your Claude couldn't look at the skill just now. Run it, and you'll see if it still fits.");
    else if(f && !f.update) out.push(`<b>The skill stays as it is.</b> ${esc(f.why)}`);
    else if(f) out.push(f.done ? `<b>The skill was updated.</b> ${esc(f.why)}` : `${B_}<b>The skill has to change too.</b> ${esc(f.why)}${sec}`);
    else if(W.judge) out.push(W.made ? `${B_}Does the skill have to change too? Your Claude is looking.${sec}` : "When the skill is written, your Claude looks if it still fits this."); }
  return out.map(x => `<p>${x}</p>`).join("");
}
/* the promise before the run, and what became of it after */
const KEPT = {yes:"That is what happened.", partly:"Only a part of that happened.", no:"That didn't happen."};
const promiseIn = p => p ? `<div class="prom"><p class="tab w">What your skill will do with it</p><p>${esc(p.does)}</p><p><b>${esc(p.out)}</b></p></div>` : "";
const promiseOut = (p, saw, wait) => p ? `<div class="prom pout${saw ? " " + saw.kept : ""}"><p class="tab w">What it said would come out</p><p>${esc(p.out)}</p><p class="kept">${saw ? `<b>${KEPT[saw.kept]}</b> ${esc(saw.says)}` : wait ? `<span class="busy"></span> Your Claude is holding it against the result.` : "See for yourself if that is what happened."}</p></div>` : "";
const plainOf = html => { const d = new DOMParser().parseFromString(html, "text/html"); d.querySelectorAll("style,script").forEach(n => n.remove()); d.querySelectorAll("h1,h2,h3,p,li,tr,summary,pre,div,section").forEach(n => n.append("\n")); d.querySelectorAll("td,th,b,span").forEach(n => n.append(" ")); return d.body.textContent.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim(); };
async function lookAt(b){ /* the promise held against the result, once for each run */
  const m = b.made; if(!m?.promise || m.saw || canAsk === false) return; const r = await resultOf(OWNID, b), {value:v} = await askClaude(sawPrompt(b, m.promise, plainOf(r.html), m.tapped || ""), {json:true, ...LIGHT});
  if(!KEPT[v?.kept] || !v.says) throw {code:"shape"}; m.saw = {kept:v.kept, says:line1(v.says).slice(0, 260)}; save();
}

/* ---------- the run, the same before the first result and after it ---------- */
/* hands over {made, drafts, wrong}. Throws {tap:1} when a value typed by hand can't be read, {gone:1} when the person went elsewhere */
async function runIt(b, W, {tell, live}){
  let m = {...putIn(W.made, W.D), at:Date.now()}, t, woken = false, wrong = false; const strict = !W.redo || W.fit?.update, base = () => ({...b, ...(W.redo && !W.flat ? {} : CLEAN()), drafts:b.ready ? {...READY_[b.kind].drafts, ...(b.drafts || {})} : b.drafts || {}, tell});
  const run = async () => { t = {...base(), made:m}; const r = await resultOf(OWNID, t), z = r.json.bad?.asleep || []; if(z.length && strict && canAsk !== false && !b.ready && !woken){ woken = true; throw new Error(`These rules can't go red. Each was tried on something broken on purpose, and check() still said ok: ${z.join("; ")}. Mend the check, or the BAD text or spoil() if that is what is wrong.`); } };
  try { await run(); } catch(e){
    if(e?.code) throw e; if(!live()) throw {gone:1};
    if(!woken && W.base && !sameF(W.base, W.D.files) && await resultOf(OWNID, {...t, made:{...putIn(W.made, {first:W.base, files:W.base}), at:m.at + .5}}).then(() => 1, () => 0)) throw {tap:1};
    if(canAsk === false) throw e; if(!live()) throw {gone:1}; wrong = !woken && !!W.fit && !W.fit.update && !W.fit.off;
    tell(woken ? "One of its checks was too weak. Your Claude is mending it." : wrong ? "The skill couldn't stay as it was after all: it doesn't run on this data. Your Claude is mending it." : "It didn't run the first time. Your Claude is mending it.");
    if(W.redo && !W.flat){ W.made = {...W.made, ...flat(b, W, await skillNow(b, W))}; W.flat = 1; m = putIn(W.made, W.D); }
    m = {...await mend(m, {...base(), made:m}, e), at:Date.now()}; if(!live()) throw {gone:1}; tell("Running it again."); await run(); }
  if(!live()) throw {gone:1}; return {made:m, drafts:t.drafts, wrong};
}
/* what the person said and what it meant for the skill, in one line over the result */
const heardLine = (W, wrong) => (W.words || []).length ? `You asked for "${cutTo(W.words.join(", "), 90)}". ${wrong ? "Your Claude thought the skill could stay as it is. It couldn't, so it was mended." : W.fit?.off || !W.fit ? "" : `${W.fit.update ? "The skill was updated:" : "The skill stayed as it is:"} ${low(W.fit.why)}`}`.trim() : "";
const cantRead = "It couldn't read what you typed in. A number has to stay a number, a date a date.";
