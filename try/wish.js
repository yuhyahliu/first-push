/* Own words. They can be written under any part and may change any part, or several, looks included. The person's Claude finds where they belong.
   What goes beyond the part they were written in is named first and waits for a yes. Then the skill really runs with it: all of it stays, or none. */
const HOME = {plan:"SKILL.md", cares:"references", count:"scripts", refuses:"checks", "hands-over":"assets"};
const homeOf = file => Object.keys(HOME).find(k => file === HOME[k] || file.startsWith(HOME[k] + "/"));
const SHUT = f => !homeOf(f) || /^references\/(my-(job|hexagon)|answers|next-round)\.md$|scan\.py$/.test(f); /* data and the person's own numbers have their own buttons */
const addedTo = (b, part) => (b.extra || []).filter(x => x.part === part), partsOfWish = (b, w) => [...new Set([...(b.extra || []).filter(x => x.w === w).map(x => x.part), ...Object.keys(b.own || {}).filter(k => b.picks[k] === "own" && b.own[k].w === w)])];
const wishing = {}, said = {}, noted = {}; /* per skill: the wish on its way; what was typed; what came of it */
const times = (t, x) => t.split(x).length - 1;

/* ---------- what the person sees under a part ---------- */
function wishBox(id, d, b){
  const w = wishing[id]?.at === d.id ? wishing[id] : null, a = !w && b.ask?.at === d.id ? b.ask : null, k = id + d.id, t = w?.words ?? a?.words ?? said[k] ?? "", others = a?.parts.filter(p => p.part !== d.id) || [];
  return `${PICKONLY(id) ? "" : `<form class="own in" id="oF"${t || noted[k] ? "" : " hidden"}><input class="field" id="oI" maxlength="300" placeholder="${esc(d.own.placeholder)}" aria-label="In your own words" value="${esc(t)}"><button class="btn line"${w ? " disabled" : ""}>Use it</button></form>`}
  ${w ? `<p class="small mut" id="oN" role="status"><span class="busy"></span> <span id="oS">${esc(w.says)}</span>${w.run ? "" : ` <button type="button" class="link i" id="oX">Stop</button>`}</p>` : a ? "" : `<p class="small mut" id="oN" role="status">${esc(noted[k] || "")}</p>`}
  ${a ? `<div class="prop" id="prop" tabindex="-1" role="group" aria-label="Your Claude asks before it changes anything"><p>${a.parts.length === 1 ? `This isn't up to <code>${d.part}</code>. It belongs to another part:` : `This takes ${a.parts.length} parts:`}</p><ul>${a.parts.map(p => `<li><code>${HOME[p.part]}</code><span>${esc(p.says)}</span></li>`).join("")}</ul><p class="q">${a.parts.length === 1 ? "Change it there?" : others.length ? "Change all of them?" : "Change it?"}</p><div class="pair"><button class="btn" id="pY">Yes, change it</button><button class="btn line" id="pN">No, leave it</button></div></div>` : ""}`;
}
function wireWish(id, d){
  $("#oX")?.addEventListener("click", () => { wishing[id]?.ac.abort(); });
  $("#pY")?.addEventListener("click", () => land(id, B(id).ask));
  $("#pN")?.addEventListener("click", () => { const b = B(id); said[id + d.id] = b.ask.words; noted[id + d.id] = PICKONLY(id) ? "Nothing changed." : "Nothing changed. Say it another way, or pick an answer above."; delete b.ask; save(); paintRows(); $("#oI")?.focus({preventScroll:true}); });
}
const onIt = id => S.view === "build" && S.cur === id && B(id).stage === "change";
const wishPaint = id => { if(onIt(id)) paintRows(); };
const wishSay = (id, t) => { if(wishing[id]) wishing[id].says = t; const n = $("#oS"); if(n && onIt(id)) n.textContent = t; };

/* ---------- where does it belong? ---------- */
function wishPrompt(id, d, t, files, more){
  const c = CASES[id], sides = S.sides.map(s => cell(s.name)).join(", "), open = Object.keys(files).filter(f => !SHUT(f));
  return `A person is making an AI skill their own. The skill is a folder of plain files in five parts: SKILL.md (the plan), references (what it knows and goes by), scripts (how it counts, and how it writes the report), checks (what it refuses), assets (the form and the looks of the report).
They wrote this under ${d.part}, next to the question "${d.ask}": """${t}"""
It may belong to that part, to any other part, or to several. Work out what they mean, find the file or files that really do it, and change those. A wish about how something looks, moves or is worded is as good as any other.

How the main file of each part is changed:
${c.decisions.map(x => `- ${x.file}: ${(x.own.tell_claude || "").replace("{sides}", sides)}`).join("\n")}
Everything else in the folder may change too when the wish needs it.${id === "weekly-rivals" ? ` Count days back from the end of the week that was read, ${/week_end\s*\|\s*([\d-]+)/.exec(files["references/what-matters.md"])?.[1]}, never from today.` : ""}

The files as they are now:
${open.map(f => `<file path="${f}">\n${files[f]}\n</file>`).join("\n")}

What holds for every change:
- Change as little as you can, in as few parts as you can, and keep each file's format, because scripts read them. Never list a part that doesn't have to change.
- Python: standard library only, no network, no new files. out/result.json keeps every field it has now, because a page reads it.
- The report is a page without JavaScript. These elements show: ${[...TAGS].join(", ")}. Classes, inline SVG and everything in assets/style.css work, @keyframes too. Nothing can be loaded from elsewhere. On an SVG tspan opacity has no effect: animate fill-opacity or fill.
- What blinks or moves takes a second or longer for each round.
- The numbers and facts in data/ and the person's own numbers don't change here. For those the page has the button "${DATA[id][1]}".
- Only when no change to these files can do it (sending mail, starting by itself every Monday, reading a source it doesn't have), answer {"cannot": "one plain sentence on why, and what it could do instead, no file names"} and nothing else.
${more || ""}
Answer with JSON only:
{"parts": [{"part": "SKILL.md, references, scripts, checks or assets", "says": "one plain sentence, max 16 words, on what changes there, for someone who doesn't read code", "label": "the same in max 5 words", "card": "the same for a poster, max 26 characters", "edits": [{"file": "the path", "before": "the exact piece to replace, copied character for character, whole lines, long enough to stand only once in the file; empty to add something at the end of the file", "after": "what stands there now"}]}], "changed": "one sentence, max 16 words, on what this does to the result, without any figure"}
"says", "label", "card", "changed" and "cannot" are in the language of the person's words.`;
}
/* the answer, held against the real files: {parts} or {bad: what is wrong with it} */
function sortWish(files, v){
  const now = {...files}, out = [];
  if(!Array.isArray(v?.parts) || !v.parts.length) return {bad:`there is no list "parts"`};
  for(const p of v.parts) for(const e of [].concat(p?.edits || [])){
    const f = String(e?.file || "").replace(/^\.?\//, ""), t = now[f]; let a = e.before, z = e.after;
    if(t == null) return {bad:`there is no file ${f}`}; if(SHUT(f)) return {bad:`${f} can't be changed here`}; if(typeof z !== "string" || typeof (a ??= "") !== "string") return {bad:`an edit of ${f} has no "after"`};
    if(!a.trim()){ const L = t.replace(/\s+$/, "").split("\n"); let k = 1; while(k < L.length && times(t, L.slice(-k).join("\n")) > 1) k++; a = L.slice(-k).join("\n"); z = a + "\n" + z.replace(/^\n+/, ""); }
    const n = times(t, a); if(n !== 1) return {bad:n ? `the "before" for ${f} stands there ${n} times, copy a longer piece` : `the "before" for ${f} is not in the file exactly, copy it again`};
    if(f.endsWith(".css")) z = calm(z); if(f.endsWith(".py") && /\b(?:import|from)\s+(?:js|pyodide\w*|micropip|urllib|http|socket|subprocess|ctypes)\b|__import__|\beval\(|\bexec\(/.test(z) ) return {bad:`${f} may only use what works without a network or other programs`};
    if(a === z) return {bad:`the edit of ${f} changes nothing`}; now[f] = t.replace(a, () => z);
    const part = homeOf(f), txt = (x, m) => String(x || "").replace(/\s+/g, " ").trim().slice(0, m), says = txt(p.says, 220) || txt(v.changed, 220); let q = out.find(x => x.part === part);
    if(!q) out.push(q = {part, says, label:txt(p.label, 60) || says.slice(0, 40), card_line:txt(p.card || p.label, 34), edit:[]}); else if(!q.says.includes(says)) q.says += " " + says; q.edit.push({file:f, before:a, after:z});
  }
  if(!out.length) return {bad:"there is no edit"}; out.sort((a, z) => Object.keys(HOME).indexOf(a.part) - Object.keys(HOME).indexOf(z.part)); return {parts:out, changed:String(v.changed || "").replace(/\s+/g, " ").trim().slice(0, 220)};
}
/* nothing on this page flickers: a round takes a second or longer */
const calm = css => css.replace(/(animation(?:-duration)?\s*:)([^;}]*)/g, (m, a, v) => a + v.replace(/(^|[\s,])(\d*\.?\d+)(ms|s)\b/, (x, sp, n, u) => +n * (u === "ms" ? .001 : 1) < 1 && +n > 0 ? sp + "1s" : x));
const newRules = edits => edits.filter(e => e.file.endsWith(".css")).flatMap(e => { const had = new Set(e.before.split("\n")), t = e.after.split("\n").filter(l => !had.has(l)).join("\n").replace(/\/\*[\s\S]*?\*\//g, ""); return [...t.matchAll(/([^{};]+)\{/g)].map(m => m[1].trim()).filter(q => q && !/^(@|from\b|to\b|[\d.]+%)/.test(q)); });

/* ---------- the skill with the wish in it ---------- */
function withWish(id, b, a){
  const w = a.w, t = {...b, picks:{...b.picks}, own:{...b.own}, kept:{...b.kept}, extra:[...(b.extra || [])]};
  for(const p of a.parts){ const d = CASES[id].decisions.find(x => x.id === p.part), main = p.edit.filter(e => e.file === d.file), rest = p.edit.filter(e => e.file !== d.file);
    /* the main file of a part holds its decision: own words take its place, and stand on what was chosen before. Anything else is added beside it */
    if(main.length){ const o = b.own?.[d.id]; t.own[d.id] = {label:p.label, card_line:p.card_line || p.label, says:p.says, changed:a.changed, w, prev:{p:b.picks[d.id] || 0, o:o && {...o, prev:null}}, edit:[...[].concat(editOf(id, b, d.id) || []), ...main]}; t.picks[d.id] = "own"; }
    if(rest.length){ t.extra.push({w, part:d.id, label:p.label, card_line:p.card_line, says:p.says, edit:rest}); } }
  return t;
}
/* run it for real, and look whether it does what it says */
async function trial(id, t, a){
  const F = await folderOf(id, t); if(F.lost.includes(a.w) || F.miss.some(k => a.parts.some(p => p.part === k))) throw {code:"moved"};
  const r = await resultOf(id, t); sayOf(id, r.json); const doc = new DOMParser().parseFromString(r.html || "", "text/html"), bad = m => { throw {code:"empty", message:m}; };
  if((doc.querySelector("main") || doc.body).textContent.trim().length < 80) bad("The report comes out empty.");
  const E = a.parts.flatMap(p => p.edit), rules = newRules(E); if(rules.length){
    const find = q => { try { return [...doc.querySelectorAll(q.replace(/::?(?!not|is|where|nth|first|last|only)[\w-]+(\([^)]*\))?/g, "") || "*")]; } catch { return []; } }, hits = rules.flatMap(find), css = F.files["assets/style.css"], added = E.filter(e => e.file.endsWith(".css")).map(e => e.after).join("\n");
    if(!hits.length) bad(`The new style rules match nothing in the report: ${rules.join("; ")}.`);
    const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(m => m[1]), used = [...added.matchAll(/animation(?:-name)?\s*:([^;}]+)/g)].map(m => m[1]); if(used.some(u => !names.some(n => new RegExp(`(^|[\\s,])${n}([\\s,]|$)`).test(u.trim())) && !/\bnone\b/.test(u))) bad("An animation has no @keyframes of that name.");
    if(used.length && hits.some(x => x.localName === "tspan") && /(^|[{;\s])opacity\s*:/.test(added) && !/fill-opacity|[{;\s]fill\s*:/.test(added)) bad("Opacity does nothing on an SVG tspan. Animate fill-opacity as well.");
  }
  return r;
}

/* ---------- from the words to the change ---------- */
const askWish = async (id, me, prompt) => { /* one more try when the answer can't be used */
  const go = async more => { try { return (await askClaude(prompt(more), {json:true, signal:me.ac.signal, onText:({text}) => { if(text && text !== "Thinking...") wishSay(id, me.later || "Your Claude is writing the change down."); }})).value; } catch(e){ if(e?.code === "shape") return null; throw e; } };
  for(let k = 0, more = ""; ; k++){ const v = await go(more); if(v?.cannot) throw {code:"cannot", says:String(v.cannot).slice(0, 300)}; const r = v ? sortWish(me.files, v) : {bad:"it was not valid JSON"}; if(!r.bad) return r; if(k) throw {code:"shape"}; more = `- Your last answer couldn't be used: ${r.bad}.`; }
};
async function ownWords(id, d, t){
  if(wishing[id]) return say("Your Claude is still on your last words."); const b = B(id), k = id + d.id, me = wishing[id] = {at:d.id, words:t, says:"Your Claude is finding the part this belongs to.", ac:new AbortController()};
  delete b.ask; delete noted[k]; said[k] = t; wishPaint(id); $("#oN")?.scrollIntoView({block:"nearest"});
  try {
    me.files = (await folderOf(id, b)).files; const r = await askWish(id, me, more => wishPrompt(id, d, t, me.files, more)), a = {at:d.id, words:t, w:"w" + Date.now().toString(36), ...r};
    delete wishing[id];
    if(a.parts.length === 1 && a.parts[0].part === d.id) return await land(id, a);
    b.ask = a; save(); trial(id, withWish(id, b, a), a).catch(() => {}); /* already running while they read */
    if(onIt(id)){ b.open = d.id; paintRows(); const p = $("#prop"); p?.scrollIntoView({block:"center", behavior:still() ? "auto" : "smooth"}); p?.focus({preventScroll:true}); } else say("Your Claude knows where your change belongs. It waits for your yes in the skill.");
  } catch(e){ delete wishing[id]; noted[k] = me.ac.signal.aborted ? "Stopped. Nothing changed." : e?.code === "cannot" ? e.says : whyNot(e); wishPaint(id); if(onIt(id)) $("#oN")?.scrollIntoView({block:"center"}); }
}
async function land(id, a){ /* after the yes: everything goes in together, or nothing does */
  if(!a || wishing[id]) return; const b = B(id), d = CASES[id].decisions.find(x => x.id === a.at), k = id + d.id, me = wishing[id] = {at:a.at, words:a.words, run:true, later:"Your Claude is mending it.", says:"Running the skill with it. The first time takes a moment.", ac:new AbortController()}; wishPaint(id);
  try {
    let t = withWish(id, b, a);
    try { await trial(id, t, a); } catch(e){
      if(e?.code === "moved"){ delete wishing[id]; delete b.ask; return ownWords(id, d, a.words); } /* the skill changed since the question was asked */
      wishSay(id, "It didn't run the first time. Your Claude is mending it."); me.files = (await folderOf(id, b)).files;
      const r = await askWish(id, me, more => wishPrompt(id, d, a.words, me.files, `- You already proposed this, and the person said yes to it: ${JSON.stringify(a.parts.map(p => ({part:HOME[p.part], says:p.says, edits:p.edit})))}\n- It failed when the skill ran: ${String(e?.message || e).slice(-500)}\n- Mend it. Change only these parts: ${a.parts.map(p => HOME[p.part]).join(", ")}.\n${more || ""}`)).catch(() => null);
      if(!r || r.parts.some(p => !a.parts.some(q => q.part === p.part))) throw e; a = {...a, parts:r.parts.map(p => ({...p, says:a.parts.find(q => q.part === p.part).says})), changed:r.changed || a.changed}; t = withWish(id, b, a); await trial(id, t, a);
    }
    const E = a.parts.flatMap(p => p.edit), parts = a.parts.map(p => p.part), one = parts.length === 1 && t.picks[parts[0]] === "own" && t.own[parts[0]].w === a.w, first = nDecided(id);
    b.was = snap(id, b, {wish:a.w, parts, changed:a.changed, ...(one ? {id:parts[0]} : {}), see:E.some(e => /^assets\/|run\.py$/.test(e.file)), sel:newRules(E), moves:E.some(e => /animation/.test(e.after) && !/animation/.test(e.before))});
    Object.assign(b, {picks:t.picks, own:t.own, kept:t.kept, extra:t.extra}); delete b.ask; delete said[k]; delete noted[k]; delete wishing[id]; glow = parts; b.look = 1; save();
    if(onIt(id)){ paintRows(); paintHead(); refresh(); if(nDecided(id) > first) popMini(); } else say("Your change is in the skill.");
  } catch(e){ delete wishing[id]; delete b.ask; save(); noted[k] = `The skill couldn't run with that${a.parts.length > 1 ? `, so all ${a.parts.length} parts were put back` : ", so it was taken back"}. Nothing is different from before.${PICKONLY(id) ? "" : " Try saying it another way."}`; wishPaint(id); if(onIt(id)) $("#oN")?.scrollIntoView({block:"center"}); }
}
function takeOut(id, w){
  if(wishing[id]) return say("One moment, your own words are going in first."); const b = B(id), parts = partsOfWish(b, w), label = (b.extra || []).find(x => x.w === w)?.label; b.was = snap(id, b, {out:w}); glow = parts; delete b.ask;
  b.extra = (b.extra || []).filter(x => x.w !== w); for(const k of parts) if(b.picks[k] === "own" && b.own[k].w === w){ const q = b.own[k].prev || {p:0}; if(q.p === "own" && q.o) b.own[k] = q.o; else { delete b.own[k]; if(q.p && q.p !== "own") b.picks[k] = q.p; else delete b.picks[k]; } }
  save(); paintRows(); paintHead(); refresh(); if(label) say(`Taken out: ${label}`);
}
/* another job, or an earlier wish taken out: a later wish may have nothing left to hold on to. It goes out whole, and the page says so */
async function dropLost(id, b){ try { const {lost} = await folderOf(id, b); if(!lost.length) return; const x = b.extra.filter(x => lost.includes(x.w)); b.extra = b.extra.filter(x => !lost.includes(x.w)); save(); paintRows(); say(`This no longer fits the skill, so it was taken out: ${[...new Set(x.map(y => y.label))].join(", ")}`); } catch {} }
