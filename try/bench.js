/* The skill, open, in three steps: an example to say yes to, the finished report, then the skill that made it with its five parts to change. */
let drawN = 0, showBefore = false, seek = null, glow = []; /* seek: where the report opens; glow: the parts that changed just now */

/* ---------- running it ---------- */
const DEEP = {"weekly-rivals":2};
const pickOf = j => j.sides.find(s => s.side === j.next.side).skills.find(k => k.id === j.next.id);
const cell = x => String(x ?? "").replace(/[|\n]/g, " ").trim();
/* the hexagon always runs on the person's own work: their title and their six numbers */
function myJob(){
  const b = B("next-skill"), d = {what:`${S.job.title}, your six sides`, title:cell(S.job.title), typed:!!S.job.typed, postings:S.job.postings, sides:S.sides.map(s => ({name:cell(s.name), share:s.share || 0, ability:s.ability || "", do:s.do, try:s.try || "", n:s.n, ...(justFound(s) ? {found:{on:s.found.on, skills:s.found.skills}} : {})})), list:S.job.list || 1, ...(S.job.posts ? {posts:S.job.posts, posts_on:S.job.posts_on} : {})};
  d.at = JSON.stringify([d.title, d.sides.map(s => [s.name, s.share, s.ability]), ...(d.list > 1 ? [d.list] : []), ...(d.sides.some(s => s.found) ? [d.sides.map(s => s.found?.skills.map(k => k.url) || 0)] : [])]); if(b.data?.at !== d.at){ b.data = d; save(); } return b;
}
const at0 = (p, k) => typeof p[k] === "number" ? p[k] : 0;
/* both sums are small enough to do at once; null when the person changed the sum itself in their own words */
function quick(id, b){ const p = b.picks, k = ["plan", "cares", "count", "refuses"]; if(!b.data || k.some(x => p[x] === "own") || (b.extra || []).some(x => x.edit.some(e => e.file.endsWith(".py"))) || id !== "next-skill") return null; const o = Object.fromEntries(k.map(x => [x, at0(p, x)])); return nextSkill(JOBDATA, {title:b.data.title, sides:b.data.sides, postings:b.data.postings, list:b.data.list || 1, ...o}); }
const noOwn = b => ({...b, extra:[], picks:Object.fromEntries(Object.entries(b.picks).filter(([, v]) => v !== "own"))});
const hexNow = () => { if(!JOBDATA || S.sides.length < 6 || S.sides.some(s => s.share == null)) return null; const b = myJob(); return quick("next-skill", b) || ran_[keyOf("next-skill", b)]?.json || quick("next-skill", noOwn(b)); };
const mineOf = id => id === "next-skill" ? myJob() : B(id);

function slim(id, j){ /* only what the page compares; the same shape as the prepared runs and the quick sums */
  if(id === "weekly-rivals"){ const nm = i => i.title.includes(i.company) ? i.title : `${i.company}: ${i.title}`; return {counts:j.counts, weights:j.weights, goes_by:j.goes_by, findings:(j.findings || []).map(f => ({title:f.title, lead:f.lead, by:f.by || ""})), items:j.items.map(i => ({name:nm(i), company:i.company, touches:i.touches, score:i.score, by:i.by, date:i.date, pages:i.urls.length, small:i.small})), blocked:j.blocked.map(i => ({name:nm(i), why:i.why})), not_wanted:j.not_wanted.map(i => ({name:nm(i)}))}; }
  return j;
}
const ran_ = {}, going_ = {};
const keyOf = (id, b) => id + JSON.stringify([CASES[id].decisions.map(d => b.picks[d.id] === "own" ? b.own[d.id]?.edit : b.picks[d.id] || 0), b.data?.at, (b.extra || []).map(x => x.edit), ...(id === OWNID ? [b.made?.at, b.a] : id === "weekly-rivals" ? [b.who || "use"] : [])]);
function resultOf(id, b, tell){ /* {html, json}: prepared where it is, else the skill's own Python, here in the page */
  const k = keyOf(id, b); if(ran_[k]) return Promise.resolve(ran_[k]);
  return going_[k] ||= (async () => {
    const P = CASES[id].decisions.map(d => b.picks[d.id] || 0);
    if(id === "weekly-rivals" && !b.data && !P.includes("own") && !b.extra?.length && P.filter(Boolean).length <= (DEEP[id] || 0)){ const r = (await caseRuns(id, b.who || "use"))[P.join("-")]; if(r) return ran_[k] = {html:await wholePage(id, r.html), json:r.json}; }
    tell?.(); const r = await runSkill(id, b); return ran_[k] = {html:r.html, json:slim(id, r.json)};
  })().finally(() => delete going_[k]);
}
const answerOf = async (id, b, tell) => quick(id, b) || (await resultOf(id, b, tell)).json;

/* ---------- the answer, and why it moved or didn't ---------- */
const it = x => `"${x}"`, touch = {price:"prices", breaks:"things that break", sells:"new things to sell", trust:"trust and safety", company:"the companies themselves"};
const meanReach = j => Math.round(j.sides.reduce((a, s) => a + s.reach, 0) / j.sides.length);
const alsoOf = j => { const R = j.sides.find(s => s.side === j.next.side), [, b, c] = threeOf(R); return c ? `First pick of three. Next: ${b.skill}, then ${c.skill}.` : b ? `First pick of two. Next: ${b.skill}.` : "The only one in our list for this side."; };
function sayOf(id, j){ /* the one line the skill hands over: lead, main, sub */
  if(id === "next-skill"){ if(!j.next && !j.sides.some(s => s.skills.length)){ const s = S.sides.find(justFound); return s ? {lead:"Just found on the web", main:justFound(s).skills[0].name, sub:`for ${low(s.name)}. Nobody has checked it yet.`} : {lead:"Nothing to learn next yet", main:"Not in our list", sub:"Our list has no skill for your six sides. Tap one to look on the web."}; } if(!j.next) return {lead:"Nothing to learn next", main:"No skill gets in", sub:"Every skill on your six sides is turned away. Loosen what it refuses."}; const k = pickOf(j); return {lead:"Learn this next", main:k.skill, sub:`for ${low(j.next.side)}`, also:alsoOf(j)}; }
  if(id === "weekly-rivals"){ const n = j.items.length, F = j.findings || []; if(F.length) return {lead:"What changed most", main:F[0].title, sub:`${F.length} ${F.length === 1 ? "finding" : "findings"}, made from ${j.counts.read} pieces of news`}; return n ? {lead:"First in the report", main:j.items[0].name, sub:`${n} ${n === 1 ? "entry" : "entries"}, made from ${j.counts.read} pieces of news`} : {lead:"This week", main:"Nothing got in", sub:"Loosen what it refuses, or what counts as news."}; }
  const no = j.checks.filter(c => !c.ok).length, n = j.checks.length; return {lead:S.built[OWNID].a.stuff.from === "mine" ? "On the piece you put in" : "On made up data", main:j.headline, sub:no ? `${no} of your ${n} rules found something` : `All ${n} of your rules hold`};
}
const gap = (w, a, z) => { let best = null, top = .001; for(const m of Object.keys(w)){ const g = w[m] * ((z[m] || 0) - (a[m] || 0)); if(g > top){ top = g; best = m; } } return best; };
function whyHex(d, b, j0, j1){
  if(!j1.next) return j1.sides.some(s => s.skills.length) ? "Your check turns every skill away." : "Our list has no skill for these sides."; if(!j0.next) return "Now a skill gets in again.";
  const A0_ = pickOf(j0), Z0_ = pickOf(j1), by_ = A0_.skill === Z0_.skill && A0_.id !== Z0_.id, nm_ = k => by_ ? {...k, skill:`${k.skill} by ${k.id.split("/")[0]}`} : k, A = nm_(A0_), Z = nm_(Z0_), sA = j0.next.side, sZ = j1.next.side, moved = A.id !== Z.id || sA !== sZ, all = j => j.sides.flatMap(s => s.skills), out = all(j1).filter(k => k.barred), o0 = all(j0).filter(k => k.barred), s1 = j1.sides.find(s => s.side === sZ), m0 = meanReach(j0), m1 = meanReach(j1), turned = j1.start_from !== j0.start_from;
  const shape = m1 !== m0 ? ` The orange hexagon ${m1 < m0 ? "shrinks" : "grows"}: skills could do about ${m1}% of your work on average, it was ${m0}%.` : j1.sides.some((s, i) => s.reach !== j0.sides[i]?.reach) ? " The orange hexagon changes its shape, about as big as before." : "";
  const start = {weakest:`It looks at one side only now: ${low(sZ)}, where AI does the least for you (${s1.share}%).`, asked:s1.asked ? `It looks at one side only now: ${low(sZ)}, which ${s1.asked} of ${s1.postings} job posts ask for.` : `It looks at one side only now: ${low(sZ)}.`, gap:`It looks at one side only now: ${low(sZ)}. Skills could do about ${s1.reach}% there, AI does ${s1.share}% for you.`, anywhere:"All six sides compete again."}[j1.start_from] || `It looks only at ${low(sZ)} now.`;
  if(!moved){ if(turned) return `${start} The same skill wins there.`; const sw = j1.sides.filter((s, i) => s.pick !== j0.sides[i]?.pick && s.side !== sZ).length, runner = all(j1).filter(k => !k.barred && k.id !== Z.id).sort((a, z) => z.score - a.score)[0];
    return (out.length !== o0.length && out.length ? `${out.length} of ${all(j1).length} skills are turned away now, this one gets in.` : out.length < o0.length ? "Everyone may compete again, and it still comes first." : `It still comes first${j1.start_from === "anywhere" ? "" : " on that side"}, with ${Z.score} points${runner && j1.start_from === "anywhere" && runner.score < Z.score ? ` against ${runner.score} for ${it(runner.skill)}` : ""}.`) + (sw ? ` ${sw === 1 ? "One other side gets" : `${sw} other sides get`} a different skill.` : "") + shape; }
  if(turned && j1.start_from !== "anywhere") return start;
  const A1 = j1.sides.find(s => s.side === sA)?.skills.find(k => k.id === A.id); if(!A1) return "That side isn't one of your six any more.";
  if(A1.barred) return `${it(A.skill)} is turned away: ${A1.barred}.${shape}`;
  if(j0.sides.find(s => s.side === sZ)?.skills.find(k => k.id === Z.id)?.barred) return `${it(Z.skill)} is let in again, and it comes first.${shape}`;
  const sA0 = j0.sides.find(s => s.side === sA), less = j1.sides.find(s => s.side === sA).reach; if(d?.id === "refuses" && less < sA0.reach) return `Other skills for ${low(sA)} are turned away, so skills could do only about ${less}% there now, it was ${sA0.reach}%. There is less to gain on that side.${shape}`;
  const sA1 = j1.sides.find(s => s.side === sA), w = j1.weights, val = (k, m) => k.points[m] * (.3 + .7 * k.does / 100), V = k => Object.fromEntries(Object.keys(w).map(m => [m, val(k, m)])), m = gap(w, V(A1), V(Z)), wk = k => num(Math.round(k.week)); let t = "";
  const Zw = j0.sides.find(s => s.side === sZ)?.skills.find(k => k.id === Z.id);
  if(j1.estimate !== j0.estimate && Zw) t = `Counted this way, ${it(Z.skill)} could ${Z.does === Zw.does ? "still do" : "do"} about ${Z.does}% of the usual work on its side${Z.does === Zw.does ? "" : ` (it was ${Zw.does}%)`}, ${it(A.skill)} ${A1.does}%${A1.does === A.does ? "" : ` (it was ${A.does}%)`}.`;
  else if(m === "pace" && Z.week > A1.week) t = `Its project gains about ${wk(Z)} new stars a week, ${it(A.skill)} about ${wk(A1)}.`;
  else if(m === "pace" && A1.how === "average" && Z.how !== "average") t = `Its rise was measured. The one of ${it(A.skill)} is only an average, so it counts half.`;
  else if(m === "need" && s1.asked > sA1.asked) t = `${s1.asked} of ${s1.postings} job posts ask for ${low(sZ)}, ${sA1.asked} ask for ${low(sA)}.`;
  else if(m === "gap" && s1.reach - s1.share > sA1.reach - sA1.share) t = `There is more to gain on ${low(sZ)}: skills could do about ${s1.reach}%, AI does ${s1.share}% for you. On ${low(sA)} it is ${sA1.reach}% and ${sA1.share}%.`;
  else if(m === "proven" && Z.stars > A1.stars) t = `Its project has ${num(Z.stars)} stars, the one of ${it(A.skill)} has ${num(A1.stars)}.`;
  else t = Z.does > A1.does ? `${it(Z.skill)} could do about ${Z.does}% of the usual work on its side, ${it(A.skill)} ${A1.does}%.` : `${it(Z.skill)} now has ${Z.score} points, ${it(A.skill)} ${A1.score}.`;
  return (turned ? "All six sides compete again. " : d?.share ? `You said AI does ${sA1.share !== j0.sides.find(s => s.side === sA)?.share ? `${sA1.share}% of ${low(sA)}` : `${s1.share}% of ${low(sZ)}`} now. ` : "") + t + shape;
}
const topOf = j => { const f = j.findings?.[0], i = f && j.items.find(x => x.name === f.lead); return f ? {pages:1, touches:[], date:"", ...i, lead:f.lead, name:f.title, by:f.by} : j.items[0] && {...j.items[0], lead:j.items[0].name}; };
function whyWeek(d, b, j0, j1){
  const A = topOf(j0), Z = topOf(j1), f0 = j0.findings?.length || 0, f1 = j1.findings?.length || 0, what = f1 ? "finding" : "entry"; if(!Z) return "Nothing is left. Your rules turn everything away."; const n0 = j0.items.length, n1 = j1.items.length, count = f1 && f0 !== f1 ? ` ${f1} ${f1 === 1 ? "finding" : "findings"} now, it was ${f0}.` : n0 === n1 ? "" : ` ${n1} ${n1 === 1 ? "entry" : "entries"} now, it was ${n0}.`, top = !A || A.name !== Z.name, stays = top ? "" : `The first ${what} stays. `, gone = j1.blocked.filter(x => !j0.blocked.some(y => y.name === x.name)), back = j0.blocked.filter(x => !j1.blocked.some(y => y.name === x.name)), un = j1.not_wanted.length - j0.not_wanted.length, why = x => low(x.why).replace(/\.$/, "");
  if(d?.id === "count"){ const m = j0.counts.repeats_merged - j1.counts.repeats_merged;
    if(m > 0) return `${stays}${m} pages stand on their own now instead of being folded into one entry.${count}`; if(m < 0) return `${stays}${-m} pages that tell the same story are folded in again.${count}`;
    if(top) return Z.pages > 1 ? `${Z.pages} pages tell this story, so it climbs.` : "Every story counts once again, however many pages tell it."; const moved = j1.items.filter((x, i) => x.name !== j0.items[i]?.name).length; return moved ? `The first ${what} stays, ${moved} entries change places.` : "It changes nothing for the news of this week. Another week may be different."; }
  if(d?.id === "refuses" || gone.length || back.length){ const a = A && gone.find(x => x.name === A.lead), z = back.find(x => x.name === Z.lead); if(a && top) return `The old number one is stopped: ${why(a)}.${count}`; if(z && top) return `This one gets in again, and it comes first.${count}`;
    if(gone.length) return `${stays}${gone.length === 1 ? "One entry is" : `${gone.length} entries are`} stopped, such as ${it(gone[0].name)}: ${why(gone[0])}.${count}`; if(back.length) return `${stays}${back.length === 1 ? "One entry gets" : `${back.length} entries get`} in again.${count}`; if(d?.id === "refuses") return "Nothing of this week breaks that rule, so the report stays the same."; }
  if(j1.goes_by !== j0.goes_by) return {deadline:Z.by ? `It is the next date you have to act on: ${dateOf(Z.by)}.` : "What has a date comes first now.", newest:`${f1 ? "No other finding has newer news: this one is" : "It is the latest news,"} from ${dateOf(Z.date).replace(/, \d+$/, "")}.`, turns:`${[...new Set(j1.items.slice(0, 4).map(i => i.company))].join(" and ")} take turns now, the biggest news of each first.`, size:"The biggest news is on top again."}[j1.goes_by] + (top ? "" : ` The first ${what} stays, the order below it changes.`) + count;
  const W = j1.weights, big = Object.keys(W).filter(k => W[k] === Math.max(...Object.values(W))), diff = Object.keys(W).some(k => W[k] !== j0.weights[k]);
  if(diff){ const hit = Z.touches.find(t => big.includes(t)); return `${big.length > 2 ? `All kinds of news count again.${top ? "" : ` The first ${what} stays.`}` : top ? (hit ? `${cap1(touch[hit])} weigh most now, and this ${what} is about ${hit === "trust" ? "that" : "them"}.` : "It weighs more for you now.") : hit ? `The first ${what} stays: it is about ${touch[hit]} too.` : `The first ${what} stays, nothing you count for more is bigger.`}${un > 0 ? ` ${un === 1 ? "One entry is out: it touches" : `${un} entries are out: they touch`} nothing you count.` : ""}${count}`; }
  return top ? "It scores highest now." + count : "It changes nothing for the news of this week. Another week may be different.";
}
function whyOwn(d, b, j0, j1){ const same = (a, z) => JSON.stringify(a) === JSON.stringify(z), c = j1.checks.filter(x => !j0.checks.some(y => y.rule === x.rule)); if(d?.data) return `${d.data} ${j0.headline !== j1.headline ? `The result follows: it was "${j0.headline}".` : !same(j0.checks, j1.checks) ? (d.said ? "" : "Your rules find something else now.") : d.said ? "" : ran_[keyOf(OWNID, b)]?.html !== ran_[keyOf(OWNID, wasOf(b))]?.html ? "The headline stays, but the result is not the same any more." : "The result stays the same."}`.trim(); return c.length ? `A rule is new: ${c[0].rule}` : !same(j0.checks, j1.checks) ? "The checks find something else now." : j0.headline !== j1.headline ? "It ran again, and the result came out differently." : "It ran again. This time the result stays the same."; }
const WHY = {"next-skill":whyHex, "weekly-rivals":whyWeek, "own-skill":whyOwn};

/* the state one change ago, so that every answer can be held against the one before */
const snap = (id, b, what) => ({picks:{...b.picks}, own:{...b.own}, extra:[...(b.extra || [])], ...(b.data ? {data:b.data} : {}), what});
const wasOf = b => b.was ? {...b, picks:b.was.picks, own:b.was.own, extra:b.was.extra || [], data:b.was.data || b.data, made:b.was.made || b.made} : null;

/* ---------- the three steps ---------- */
const stageOf = id => { const b = B(id); return b.stage ||= b.done ? "change" : id === "next-skill" ? "report" : "ask"; };
function go(id, stage){ S.cur = id; if(stage) B(id).stage = stage; show("build"); }
VIEWS.build = () => { const id = S.cur; showBefore = false; mineOf(id); Py.warm(); if(B(id).old) oldWords(id, B(id)); const st = stageOf(id); if(id === OWNID && ["report", "home", "change"].includes(st) && !B(id).made) B(id).stage = "ask"; ({ask:id === OWNID ? startStep : askStep, who:whoStep, q:qStep, make:makeStep, more:moreStep, home:homeStep, report:reportStep, change:changeStep})[stageOf(id)](id); };

/* step 1: an example to say yes to */
function askStep(id){
  const b = B(id), c = CASES[id];
  app.innerHTML = `<section class="two top"><div class="stackcol"><p class="step">Skill ${ORDER.indexOf(id) + 1} of 3. ${DOES[id]}</p><h2>What did my competitors change this week?</h2><p>${BRIDGE[id]}</p>
  <div class="made"><p class="tab w">The example</p><h3>${esc(b.data ? b.data.what : c.demo.what)}</h3><p class="small mut">${b.data ? "Read by your own Claude" : `Two AI companies. 43 pieces of real news, read on ${esc(dateOf(c.demo.read_on))}`}</p></div>
  <p class="small dN" role="status">${own.busy(id) ? own.line() : esc(b.trouble || "")}</p>
  <div class="stick"><button class="btn" id="ok">${b.data ? "Go on with these" : "Use this example"}</button></div><button class="btn line" id="sw">Swap the companies</button></div>
  <div class="pic big-only">${demoCard(id, {title:`My ${NTH[Math.min(2, doneIds().filter(x => x !== id).length)]} AI skill`, lit:new Set()})}</div></section>`;
  $("#ok").onclick = () => go(id, "who"); $("#sw").onclick = () => dataSheet(id);
}
/* one question before the report, because the same news means something else to a customer and to a rival */
const WHOS = {use:["I use what they make", "It tells me what I can get now, what may break, and what to test."], compete:["I compete with them", "It tells me what I'm up against now, and where their customers have to act."]};
function whoStep(id){
  const b = B(id), was = b.who || "use"; let w = was;
  app.innerHTML = `<section class="two top"><div class="stackcol"><p class="step">One question first</p><h2>What are these companies to you?</h2><p>The same news means something else to a customer and to a rival. The report is written for the one you pick.</p>
  <div class="stops">${Object.entries(WHOS).map(([k, [t, s]]) => `<button class="stop" data-w="${k}"><b>${t}</b><span>${s}</span></button>`).join("")}</div>
  <div class="stick"><button class="btn" id="ok">Write my weekly</button></div></div><div class="pic big-only">${demoCard(id, {title:`My ${NTH[Math.min(2, doneIds().filter(x => x !== id).length)]} AI skill`, lit:new Set()})}</div></section>`;
  const paint = () => app.querySelectorAll("[data-w]").forEach(n => n.setAttribute("aria-pressed", String(n.dataset.w === w))); paint();
  on("[data-w]", n => { w = n.dataset.w; paint(); }); $("#ok").onclick = () => { b.who = w; save(); go(id, b.folded ? "change" : "report"); };
}

/* step 2: the finished report. It is part of the page, so the page scrolls it, on every screen */
let why_ = {}; /* what the last change did, in the words of the change screen */
function reportStep(id){
  const b = B(id), w = wasOf(b), mine = id === OWNID, first = !b.folded; myJob(); if(mine) return ownReport(b, w, first); const rival = id === "weekly-rivals";
  app.innerHTML = `<section class="paper"><div class="rhead"><h2>${first ? (id === "next-skill" ? "You just ran a skill" : "Here is what the skill made") : "The full report"}</h2>${first ? (rival ? `<p>Now make it yours:</p><div class="chips swaps"><button id="swC">Swap the companies</button><button id="swL">Change what it looks at</button></div>` : "<p>Want it another way? Change the skill, and it writes a new one.</p>") : w && why_[id] ? `<p>${esc(why_[id])}</p>` : ""}${w ? `<div class="ba" role="group" aria-label="Which report"><button data-w="0">Before my last change</button><button data-w="1">Now</button></div>` : ""}</div>
  ${id === "next-skill" ? `<div id="miss" hidden></div>` : ""}<div class="sheet" id="fr" aria-busy="true"><div class="hold">${id === "next-skill" ? `<div class="hex big">${hex({names:true})}</div>` : ""}<p class="small mut center"><span class="busy"></span> The skill is writing its report.</p></div></div>
  <div class="stick foot"><button class="btn" id="fold">${first ? "Change the skill" : "Back to the skill"}</button></div></section>`;
  $("#fold").onclick = () => { b.folded = 1; go(id, "change"); }; on("[data-w]", n => { showBefore = n.dataset.w === "0"; report(); }); corners($("#fr")); missing(); $("#swC")?.addEventListener("click", () => dataSheet(id)); $("#swL")?.addEventListener("click", () => openPart("cares")); report();
}
/* the third skill: what went in, what it said would come out, and what came out. Around them what a first version still needs. The report itself is only the report */
function ownReport(b, w, first){
  const ex = nExamples(b), mine = b.a.stuff.from === "mine" && b.made.kind !== "writing", ran = mine ? "On the piece you put in" : "On made up data"; if(b.redo && b.redo.at !== b.made.at) delete b.redo;
  const said = why_[OWNID] || (!w && b.heard) || "";
  app.innerHTML = `<section class="paper wide"><div class="rhead"><h2>${!first ? "The full report" : b.ready ? "The ready example just ran" : "Your own skill just ran"}</h2><p class="fv"><b>First version</b> ${ran}${b.ready ? ". Written before you came, every answer in it is an example." : ex ? `. ${ex} of its answers ${ex === 1 ? "is still an example" : "are still examples"}.` : "."}</p>${said ? `<p>${esc(said)}</p>` : ""}${w ? `<div class="ba" role="group" aria-label="Which run"><button data-w="0">Before my last change</button><button data-w="1">Now</button></div>` : ""}</div>
  <div class="io"><div class="went" id="went"><h3>What went in</h3><div class="dat cut" id="din"></div><button class="link i" id="dall">Show all of it</button><div id="dT"></div><div id="dgo"></div></div><div class="came"><h3>What came out</h3>${b.a.more?.t && b.made.more ? `<div class="prom"><p class="tab w">You said</p><p>${esc(b.a.more.t)}</p><p><b>${esc(b.made.more)}</b></p></div>` : ""}<div id="dP"></div><div class="sheet" id="fr" aria-busy="true"><div class="hold"><p class="small mut center"><span class="busy"></span> The skill is writing its report.</p></div></div></div></div>
  <div class="nextup"><h3>What to change first, once your real work goes in</h3><ol>${b.made.next.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="small mut">Nobody gets a skill right in one go.</p></div>
  <div class="stick foot"><button class="btn" id="fold">${first ? "Take it home" : "Back to the skill"}</button></div>${first ? `<button class="link mid under" id="chg">Change the skill</button>` : ""}</section>`;
  $("#chg")?.addEventListener("click", () => go(OWNID, "change")); $("#fold").onclick = () => first ? go(OWNID, "home") : go(OWNID, "change");
  $("#dall").onclick = () => { const o = $("#din").classList.toggle("cut"); $("#dall").textContent = o ? "Show all of it" : "Show less"; };
  /* the table as it is now; b.redo is what the person is changing on it, until it has run */
  const n = drawN, live = () => n === drawN && S.view === "build" && !!$("#din"), open_ = () => b.redo ||= {redo:1, at:b.made.at, D:dataOf(b.made), base:{...dataOf(b.made).files}, promise:b.made.promise, made:b.made}; let laid = "", running = false, note = "", t1 = 0, lines = null;
  const paint = () => {
    if(!live()) return clearInterval(tick); const old = showBefore && w, r = b.redo, m = (old ? w : b).made, D = !old && r ? r.D : dataOf(m), can = !old && !running && canType(b) && !(r && desk.at(r).busy === "data") && !waiting(r).length, at = JSON.stringify([D.files, D.n, can, !!old]), changed = r && !sameF(dataOf(b.made).files, r.D.files) || r?.fit?.update && r.fit.done;
    if(at !== laid){ const moved = laid && !old && D.n && D.n !== paint.n; paint.n = D.n; laid = at; if(moved && $("#din").classList.contains("cut")) $("#dall").click(); layOut($("#din"), D, {can, mine, onEdit:() => { const x = open_(); x.D = D; x.tapped = x.touched = 1; note = ""; laid = ""; save(); paint(); }}); if(moved) $("#din .ch, #din .nw")?.scrollIntoView({block:"nearest"}); }
    $("#dT").hidden = !!old; if(!lines) lines = talk($("#dT"), b, () => b.redo, t => { note = ""; desk.say(b, open_(), t); }); lines();
    const go_ = !old && changed ? `<p class="small">${running ? `<span class="busy"></span> ${esc(note || "It is running.")} <span class="mut">${Math.round((Date.now() - t1) / 1000)} s</span>` : esc(note)}</p><button class="btn line" id="rr"${running || desk.busy(r) ? " disabled" : ""}>${running ? "Running it again" : desk.busy(r) ? "Run it again, once the change is in" : "Run it again with this"}</button>` : ""; if($("#dgo").dataset.h !== go_){ $("#dgo").dataset.h = go_; $("#dgo").innerHTML = go_; $("#rr")?.addEventListener("click", again); }
    const p = promiseOut(m.promise, m.saw, looking && !old); if($("#dP").dataset.h !== p){ $("#dP").dataset.h = p; $("#dP").innerHTML = p; } };
  async function again(){ const r = b.redo; if(running || desk.busy(r)) return; running = true; note = ""; t1 = Date.now(); paint(); const before = dataOf(b.made).files, by = r.words?.length ? heardLine(r) : tellIn(changesIn(before, r.D.files));
    try { const x = await runIt(b, r, {tell:t => { note = t; if(live()) paint(); }, live}); b.was = {...snap(OWNID, b, r.words?.length ? {data:heardLine(r, x.wrong), said:1} : {data:by || "The data is different."}), made:b.made}; b.made = {...x.made, promise:r.promise, saw:undefined, touched:1, tapped:r.tapped ? tellIn(changesIn(r.base, r.D.files)) : ""}; b.drafts = x.drafts || b.drafts; if(r.flat) Object.assign(b, CLEAN()); b.heard = ""; why_[OWNID] = ""; delete b.redo; save(); }
    catch(e){ running = false; laid = ""; if(!live() || e?.gone) return; note = e?.tap ? cantRead : e?.code ? whyNot(e) : "It didn't run with this, even after one try to mend it. The result beside it is the one from before."; return paint(); }
    const [j1, j0] = await Promise.all([answerOf(OWNID, b), answerOf(OWNID, wasOf(b)).catch(() => null)]); why_[OWNID] = j0 ? whyOwn(b.was.what, b, j0, j1) : ""; if(n === drawN) show("build", true); }
  let looking = !!b.made.promise && !b.made.saw && canAsk !== false && !(b.ready && b.made.touched && !canAsk); const tick = setInterval(paint, 400); desk.hear(() => { if(live()) paint(); });
  on("[data-w]", x => { showBefore = x.dataset.w === "0"; paint(); report(); }); if(b.redo) desk.pump(b, b.redo); paint(); report();
  if(looking) lookAt(b).catch(() => {}).then(() => { looking = false; if(live()) paint(); });
}
/* ---------- round 17: one line for who works when, in the report. The two ends are the person's, the long middle is the agent's. The steps in the middle are pieces that the report counts as done by a skill, on the side it picks, in the order of STEPS in kinds.js; the ends stand there too. How long the stretches are is drawn, not measured ---------- */
const WHOCSS = `.whow h2{text-align:center;text-wrap:balance}.whow .of{text-align:center;margin:0 0 14px}.whow ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr)}.whow li{display:grid;gap:3px;align-content:start;margin:0;border:0}.whow b{font-size:19px;letter-spacing:-.02em;line-height:1.2}.whow .me{box-shadow:inset 0 0 0 2px #14130F;border-radius:12px;padding:14px 16px 15px}.whow .ag{margin-left:22px;border-left:6px solid #F0431E;padding:20px 0 22px 20px}.whow .ag b{color:#C93312}.whow .ag span{position:relative;padding:6px 0}.whow .ag span::before{content:"";position:absolute;left:-29px;top:12px;width:12px;height:12px;border-radius:50%;box-sizing:border-box;border:3px solid #F0431E;background:#F6F4EF}.whow .ln{display:none}.whow .end{text-align:center;margin:16px auto 24px;max-width:34em}
@media(min-width:640px){.whow ol{grid-template-columns:minmax(0,1fr) minmax(0,2.1fr) minmax(0,1fr)}.whow .ag{margin:0;border:0;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;padding:12px 0 0}.whow .ag b{grid-column:1/4;text-align:center;padding-bottom:12px}.whow .ln{display:block;grid-column:1/4;height:6px;background:#F0431E}.whow .ag span{padding:16px 9px 0;text-align:center;font-size:15px;line-height:1.3}.whow .ag span::before{left:50%;margin-left:-7px;top:-10px;width:14px;height:14px}.whow .ag.duo{grid-template-columns:repeat(2,minmax(0,1fr))}.whow .duo b,.whow .duo .ln{grid-column:1/3}}`;
function whoWorks(j){
  const i = Math.max(0, j.next ? j.sides.findIndex(x => x.side === j.next.side) : 0), R = j.sides[i], s = S.sides[i] || {}, K = KINDS[s.ability] || {teach:"Show it one you did well, and say why", judge:"Decide if it's good enough to use"}, can = new Set(R.pieces.filter(x => x.how_far).map(x => x.work)), own_ = STEPS[`${S.job.title}|${s.name}`] || STEPS[JOBDATA.workOf[s.ability]] || [], order = own_.filter(x => can.has(x)), does = order.length > 1 ? order : ["Writes the first version", "Checks it against what you said", "Fixes what doesn't hold"];
  const n = document.createElement("section"); n.className = "whow"; n.innerHTML = `<h2>AI doesn't replace you. It works for you.</h2><p class="of">${esc(s.name || R.side)}, from start to finish:</p><ol><li class="me"><b>You teach</b><span>${esc(K.teach)}</span></li><li class="ag${does.length === 2 ? " duo" : ""}"><b>The agent works</b><i class="ln"></i>${does.map(x => `<span>${esc(x)}</span>`).join("")}</li><li class="me"><b>You judge</b><span>${esc(K.judge)}</span></li></ol><p class="end"><b>Both ends are yours, and they're worth the most.</b> Next-generation talent knows how to have AI help with the rest.</p>`; return n;
}
function addLine(box, j){ const root = box.querySelector(".report")?.shadowRoot, at = root?.querySelector("section"); if(!at || !j?.sides?.length) return; root.querySelector("style").textContent += "\n" + WHOCSS; at.after(whoWorks(j)); }
async function report(){ /* on its own step, and as a first glance beside the decisions on a wide screen */
  const box = $("#fr"); if(!box || S.view !== "build") return; const id = S.cur, b = B(id), n = drawN, w = wasOf(b), use = showBefore && w ? w : b; app.querySelectorAll("[data-w]").forEach(x => x.setAttribute("aria-pressed", String((x.dataset.w === "0") === !!(showBefore && w))));
  try { const r = await resultOf(id, use); if(n !== drawN || !box.isConnected || showBefore !== (use !== b)) return; mount(box, r.html); if(id === "next-skill" && !box.classList.contains("glance")) addLine(box, r.json); box.removeAttribute("aria-busy"); if(seek){ const s = seek; seek = null; const el = s.map(q => { try { return box.querySelector(".report").shadowRoot.querySelector(q); } catch { return null; } }).find(Boolean); el?.scrollIntoView({block:"center", behavior:still() ? "auto" : "smooth"}); } }
  catch(e){ if(n !== drawN || !box.isConnected) return; const t = box.querySelector(".hold p"); if(t){ t.innerHTML = `The full page can't be written in this browser. The answer and the reasons beside the decisions still work. <button class="link i" id="again2">Try again</button>`; $("#again2").onclick = () => report(); } else if(box.classList.contains("glance")) box.hidden = true; }
}
/* only plain elements get through: a person's own words can change the skill's scripts, so what they write is never run here */
const TAGS = new Set("a b br code details div em h1 h2 h3 i li main mark ol p pre section small span strong summary table tbody td th thead tr u ul svg g path circle polygon text tspan rect".split(" ")), ATTR = new Set("class id style title role width height viewbox d fill stroke stroke-width stroke-linejoin stroke-dasharray points cx cy r x y dx dy transform text-anchor font-size font-weight colspan rowspan aria-label aria-hidden data-part data-side".split(" "));
function clean(from, to){
  for(const n of [...from.childNodes]){
    if(n.nodeType === 3){ to.append(document.createTextNode(n.data)); continue; } if(n.nodeType !== 1) continue; const t = n.localName.toLowerCase(); if(!TAGS.has(t)) continue;
    const svg = n.namespaceURI === "http://www.w3.org/2000/svg", c = svg ? document.createElementNS(n.namespaceURI, n.localName) : document.createElement(t);
    for(const a of n.attributes) if(ATTR.has(a.name.toLowerCase()) && !(a.name === "style" && /url|expression|position|@|\\/i.test(a.value))) c.setAttribute(a.name, a.value);
    if(t === "a"){ const h = n.getAttribute("href") || ""; if(n.dataset?.part || n.getAttribute("data-side")) c.setAttribute("href", "#"); else if(web(h)){ c.setAttribute("href", h); c.setAttribute("target", "_blank"); c.setAttribute("rel", "noopener noreferrer"); } }
    clean(n, c); to.append(c);
  }
}
/* the skill's own style sheet, moved into the report's box: it can move and blink there, but it can't load anything or reach the page */
const cssIn = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@import[^;]*;?/g, "").replace(/(?:url|image-set|src)\([^)]*\)/gi, "none").replace(/([^{}]+)\{/g, (m, q) => q.trim().startsWith("@") ? m : q.replace(/(^|[\s,>+~])(?:html|:root)(?![\w-])/g, "$1:host").replace(/(^|[\s,>+~])body(?![\w-])/g, "$1.body") + "{");
/* round 28: the report stands on the page's own cream, black is for text only. The skills' own files keep their colours, and each rule is changed only while it stands as it came: who changed the looks of a report in their own words keeps their colours */
const SOFTER = [["body{margin:0;background:#fff;", "body{margin:0;background:#F6F4EF;"], ["section{margin-top:28px;padding-top:12px;border-top:3px solid #14130F}", "section{margin-top:28px;padding-top:14px;border-top:1.5px solid #14130F}"],
  [".pick{background:#14130F;color:#fff;", ".pick{background:#EAE5D9;color:#14130F;"], [".pick a{color:#fff}", ".pick a{color:#14130F}"], [".pick .soft,.pick .eyebrow{color:#C9C4B8}", ".pick .soft,.pick .eyebrow{color:#57534A}"], ["margin-bottom:10px;color:#FF6A45;", "margin-bottom:10px;color:#B8330F;"], ["font-weight:600;color:#FF6A45;", "font-weight:600;color:#B8330F;"],
  ["background:#EFECE4;", "background:#DFD9CB;"], ["height:28px;border-radius:50%;background:#14130F;color:#fff;", "height:28px;border-radius:50%;box-shadow:inset 0 0 0 2px #14130F;color:#14130F;"],
  ["pre-wrap;overflow-wrap:anywhere;background:#F6F4EF;", "pre-wrap;overflow-wrap:anywhere;background:#EAE5D9;"], ["code{background:#F6F4EF;", "code{background:#EAE5D9;"], [".finds .todo1{background:#F6F4EF;", ".finds .todo1{background:#EAE5D9;"], ["#E4E0D6", "#D5D0C4"], ["#767063", "#6B675E"]];
const softer = css => SOFTER.reduce((t, [a, b]) => t.replaceAll(a, b), css);
/* the skill says its stars twice, once as the reason and once as the source. Once is enough, so the source leaves out what the reason has said */
function settle_(root){
  for(const n of root.querySelectorAll('.big polygon[fill="#fff"],.big polygon[fill="#14130F"]'))n.setAttribute(n.getAttribute("fill") === "#fff" ? "fill" : "stroke", "#F6F4EF"); /* the drawing: cream where it was white, inside the frame and around the black shape */
  for(const box of root.querySelectorAll(".pick,section")){ const src = [...box.children].find(n => /^(P|SMALL)$/.test(n.tagName) && / stars for the whole project on /.test(n.textContent)); if(!src) continue;
    const said = [...box.children].filter(n => n !== src).map(n => n.textContent).join(" ").toLowerCase(), t = src.lastChild; if(t?.nodeType !== 3) continue;
    let v = t.data; const m = /^(.*?stars for the whole project on \w+ \d+, \d+\.) (.*)\.$/.exec(v); if(m && said.includes(m[2].toLowerCase())) v = m[1];
    const n = /([\d,]+) stars for the whole project on (\w+ \d+, \d+)/.exec(v); if(n && said.includes(`it has ${n[1]} stars`)) v = v.replace(n[0], `counted for the whole project on ${n[2]}`); t.data = v.replace(/^counted/, "Counted"); }
}
function mount(box, html){
  const doc = new DOMParser().parseFromString(html, "text/html"), host = document.createElement("div"), root = host.attachShadow({mode:"open"}), css = document.createElement("style"), body = document.createElement("div"); host.className = "report";
  const glance = box.classList.contains("glance"); css.textContent = cssIn(softer([...doc.querySelectorAll("style")].map(x => x.textContent).join("\n"))) + (glance ? "h1{font-size:23px;margin:0 0 4px}main{padding:18px 24px}h1~section{border-top:0;margin-top:0}.big{max-width:390px}" : "") + "\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}"; body.className = "body"; clean(doc.body, body); settle_(body); root.append(css, body);
  root.addEventListener("click", e => { const a = e.target.closest?.("[data-part],[data-side]"); if(!a) return; e.preventDefault(); if(a.dataset.part || a.getAttribute("data-part")) return openPart(a.getAttribute("data-part")); const i = S.sides.findIndex(s => cell(s.name) === a.getAttribute("data-side")); if(i >= 0) sideSheet(i); });
  box.replaceChildren(host); if(glance){ const o = document.createElement("button"); o.className = "openit"; o.textContent = "Open the full report"; o.onclick = () => go(S.cur, "report"); box.append(o); }
}
function openPart(part){ const id = S.cur, b = B(id); if(!CASES[id].decisions.some(d => d.id === part)) return; b.open = part; b.folded = 1; if(b.stage === "change"){ save(); paintRows(); } else go(id, "change"); const s = document.querySelector(`[data-part-row="${part}"]`); if(s){ s.querySelector(".ph").focus({preventScroll:true}); reveal(s); } }

/* step 3: the skill behind the report, its five parts open to change */
const onWide = () => matchMedia("(min-width:900px)").matches;
function changeStep(id){
  const b = B(id); b.kept ||= {}; b.folded = 1;
  app.innerHTML = `<section class="bench" id="bench"><div class="skill" id="skill"></div><div class="R"><div class="ans" id="ans" aria-live="polite"></div>${onWide() ? `<div class="sheet glance" id="fr"></div>` : ""}</div><div class="L"><div class="did" id="did" tabindex="-1" role="status" hidden></div><p class="five5">These are the five kinds of file inside the skill that made this result. Change one, and the result changes.</p><div class="rows" id="rows"></div><div class="rowsend"><button class="link" id="inside">Look inside the folder</button>${id === OWNID ? `<button class="link" id="again3">Answer the three questions again</button>` : ""}</div><div class="take" id="take"></div></div></section>`;
  $("#inside").onclick = () => openSkill(id); $("#again3")?.addEventListener("click", () => { if(b.ready && canAsk !== false){ b.ready = 0; b.a = b.kept_a || {}; } b.q = 0; go(id, "q"); }); paintHead(); paintRows(); refresh();
}
matchMedia("(min-width:900px)").addEventListener("change", () => { if(S.view === "build" && B(S.cur).stage === "change") show("build", true); });
/* own words from earlier versions of this page: kept only when the line they changed is still there */
async function oldWords(id, b){ try { const f = await skillFiles(id); for(const [k, o] of Object.entries(b.own)) if(b.picks[k] === "own" && ![].concat(o?.edit || []).every(e => f[e.file]?.includes(e.before))){ delete b.picks[k]; delete b.own[k]; } delete b.old; save(); if(S.view === "build" && S.cur === id && b.stage === "change"){ paintRows(); refresh(); } } catch {} }

const DATA = {"next-skill":["Your work", "Move my six sides"], "weekly-rivals":["It reads", "Swap the companies"], "own-skill":["It practises on", "Put in mine"]};
const dataLine = (id, b, c) => id === "next-skill" ? S.job.title : id === OWNID ? (b.a.stuff.from === "mine" ? low(KINDW[b.made.kind].put) : "made up data") : b.data ? b.data.what : c.demo.what;
function paintHead(){
  const id = S.cur, c = CASES[id], b = B(id), n = $("#skill"); if(!n) return; 
  n.innerHTML = `<p class="tab">The skill</p><h2>It ${esc(sentence(id))}</h2>
  <p class="data"><span>${DATA[id][0]}: ${esc(dataLine(id, b, c))}</span> <button id="dB">${b.data && id === "weekly-rivals" ? "Change" : DATA[id][1]}</button></p>${id === "weekly-rivals" ? `<p class="data"><span>Written for: ${(b.who || "use") === "use" ? "someone who uses them" : "someone who competes with them"}</span> <button id="dW">Change</button></p>` : ""}<p class="small dN" role="status">${own.busy(id) ? own.line() : esc(b.trouble || "")}</p>`;
  $("#dB").onclick = () => id === "next-skill" ? sidesSheet() : id === OWNID ? (b.q = 3, b.ready && canAsk !== false && (b.ready = 0, b.a = b.kept_a?.right ? b.kept_a : b.a), go(id, "q")) : dataSheet(id); $("#dW")?.addEventListener("click", () => go(id, "who"));
}
/* the part to look at first: the one whose choices move the answer most often, counted from real runs */
const litOf = id => { const left = CASES[id].decisions.filter(d => !decided(id, d)); return left.sort((a, z) => z.moves - a.moves)[0]?.id; };
function paintRows(){
  const id = S.cur, c = CASES[id], b = B(id), n = nDecided(id), lit = id === OWNID ? null : litOf(id), box = $("#rows"), R = id === OWNID ? Object.fromEntries(rowsFor(b).map(r => [r.part, r])) : null; if(!box) return;
  box.innerHTML = c.decisions.map(d => { const mine = decided(id, d), open = b.open === d.id, o = optOf(id, d);
    return `<section class="part${mine ? " mine" : ""}${lit === d.id && !open ? " lit" : ""}${open ? " opened" : ""}${glow.includes(d.id) ? " glow" : ""}" data-part-row="${d.id}"><button class="ph" data-open="${d.id}" aria-expanded="${open}"><span class="pn"><code>${d.part}</code><span>${esc(d.role)}</span><em${R?.[d.id].whose === "example" ? ' class="ex"' : ""}>${R ? {mine:"Yours", example:"Example", suggested:"Suggested"}[R[d.id].whose] || "" : mine ? "Yours" : lit === d.id && !open ? n ? "Try this next" : "Start here" : ""}</em></span><span class="pq">${esc(d.ask)}</span>${open ? "" : `<b>${esc(R ? R[d.id].t : o?.label || "")}</b>${R ? "" : addedTo(b, d.id).map(x => `<b>+ ${esc(x.label)}</b>`).join("")}`}</button>${open ? bodyOf(id, d, b) : ""}</section>`; }).join("");
  $("#take").innerHTML = id === OWNID && !b.was ? `<button class="btn${b.ask ? " line" : ""}" id="tk">I'm done, show my skill</button>` : n >= 2 ? `<button class="btn${b.ask ? " line" : ""}" id="tk">I'm done</button>` : n ? `<div class="slim"><span>${n} of 5 parts ${n === 1 ? "is" : "are"} yours</span><button class="btn line" id="tk">I'm done</button></div>` : ""; $("#tk")?.addEventListener("click", () => leave(id));
  on("[data-open]", x => { const k = x.dataset.open; b.open = b.open === k ? null : k; save(); paintRows(); const s = box.querySelector(`[data-part-row="${k}"]`); s.querySelector(".ph").focus({preventScroll:true}); if(b.open) reveal(s); }, box);
  const d = c.decisions.find(d => d.id === b.open); if(!d) return;
  on("[data-o]", x => x.dataset.o === "own" ? ownBack(id, d) : choose(id, d, +x.dataset.o), box);
  if($("#oO")) $("#oO").onclick = () => { $("#oF").hidden = false; $("#oI").focus(); $("#oF").scrollIntoView({block:"nearest"}); };
  if($("#oF")) $("#oF").onsubmit = e => { e.preventDefault(); const t = $("#oI").value.trim(); if(t) ownWords(id, d, t); };
  on("[data-file]", x => openSkill(id, x.dataset.file), box); on("[data-out]", x => takeOut(id, x.dataset.out), box); wireWish(id, d);
}
const leave = id => { const b = B(id); b.look = 0; id === OWNID && !b.done ? go(id, "home") : finish(id); };
/* round 17: one change is in. First what it was and what it is now, in the skill and in the result. After one change the black button goes on to the next part and "I'm done" has an outline beside it, from the second on it is the other way round (round 19) */
function lookPaint(id, {what, d, old, now, j, j0, moved, shape, form, why}){
  const b = B(id), box = $("#did"), w = wasOf(b), parts = what.wish ? what.parts.map(k => CASES[id].decisions.find(x => x.id === k)) : [d], name = (x, at) => id === OWNID ? "" : optOf(id, x, at)?.label || "", mine = what.wish && (b.extra || []).find(x => x.w === what.wish)?.label, two = moved || shape;
  const a = what.wish ? "" : name(d, w), z = what.wish ? mine || b.own[parts[0]?.id]?.label || "What you said, in your words" : name(d, b), res = (x, J) => `${shape ? `<div class="lh" aria-hidden="true">${hex({j:J})}</div>` : ""}<p class="lm">${esc(x.main)}</p><p class="small">${esc(x.sub)}</p>`;
  box.innerHTML = `<h2>You just changed your skill</h2>
  <div class="lk"><p class="lt">${what.wish ? "You added this" : "You put this in"} <span class="lp">${parts.map(x => `<code>${x.part}</code>`).join(" ")}</span></p>${a ? `<p class="lw">Before: <s>${esc(a)}</s></p>` : ""}<p class="lz">${esc(z)}</p></div>
  <p class="arr" aria-hidden="true">↓</p>
  <div class="lk"><p class="lt">${two || form ? "And the result became this" : "The result stays the same"}</p>${two ? `<div class="l2"><div><p class="small mut">Before</p>${res(old, j0)}</div><div class="on"><p class="small"><b>Now</b></p>${res(now, j)}</div></div>` : form ? `<p class="lm">The same answer, in a new form</p>` : `<p class="lm">${esc(now.main)}</p><p class="small">${esc(now.sub)}</p>`}${why && !form ? `<p class="lwhy">${two ? "<b>Why:</b> " : ""}${esc(why)}</p>` : ""}<button class="link i" id="lkF">See the ${form || what.see ? "new" : "full"} report</button></div>
  <div class="lgo"><button class="btn${nDecided(id) >= 2 ? " line" : ""}" id="lkM">${nDecided(id) === 5 ? "Change something else" : "Change another spot"}</button><button class="btn${nDecided(id) >= 2 ? "" : " line"}" id="lkD">I'm done</button></div>`;
  $("#lkF").onclick = () => { seek = what.see ? what.sel : null; go(id, "report"); }; $("#lkD").onclick = () => leave(id);
  $("#lkM").onclick = () => { b.look = 0; b.open = null; glow = []; save(); looking(false); paintRows(); const n = $("#rows .lit") || $("#rows .part"); n?.querySelector(".ph").focus({preventScroll:true}); if(n) onWide() ? $("#bench").scrollIntoView({block:"start"}) : reveal(n); };
}
const looking = on => { $("#bench").classList.toggle("looking", on); $("#did").hidden = !on; };
function reveal(n){ /* on a phone: below the answer that stays on top */ const top = onWide() ? 72 : ($("#ans")?.offsetHeight || 0) + 56, r = n.getBoundingClientRect(); if(r.top < top + 4 || r.bottom > innerHeight - 80) scrollBy({top:r.top - top - 8, behavior:still() ? "auto" : "smooth"}); }
/* the first skill is changed by choosing. Who wrote own words here before keeps them, as one more choice */
const PICKONLY = id => id === "next-skill";
async function ownBack(id, d){ const b = B(id); if(b.picks[d.id] === "own") return choose(id, d, "own"); let ok = false; try { const f = await skillFiles(id), t = {}; ok = [].concat(b.own[d.id].edit).every(e => { const x = t[e.file] ?? f[e.file]; if(!x?.includes(e.before)) return false; t[e.file] = x.replace(e.before, () => e.after); return true; }); } catch { return say("The files couldn't be loaded. Try again."); } if(ok) return choose(id, d, "own"); delete b.own[d.id]; save(); paintRows(); say("Those words no longer fit this skill."); }
function bodyOf(id, d, b){
  const p = b.picks[d.id] || 0;
  if(id === OWNID){ const r = rowsFor(b).find(r => r.part === d.id); return `<div class="body"><div class="${r.whose === "example" ? "exf" : "said"}"><p>${esc(r.t)}</p>${r.whose === "example" ? `<span class="small">Still an example. Put yours in, and it stops being one.</span>` : r.whose === "suggested" ? `<span class="small mut">Your Claude suggested it, from your answers.</span>` : ""}</div>${wishBox(id, d, b).replace(' hidden><input', '><input')}${p === "own" ? slip(optOf(id, d).edit) + `<button class="link i" data-out="${b.own[d.id].w}">Take my change out</button>` : ""}${addedTo(b, d.id).map(x => `<div class="added"><p><b>${esc(x.label)}</b> ${esc(x.says)}</p>${slip(x.edit)}<button class="link i" data-out="${x.w}">Take it out</button></div>`).join("")}<button class="link i" data-file="${d.file}">See the file</button></div>`; }
  return `<div class="body"><div class="stops">${d.options.map(o => `<button class="stop" data-o="${o.n}" aria-pressed="${p === o.n}"><b>${esc(o.label)}${p === o.n ? "<i>In use</i>" : ""}</b><span>${esc(o.means)}</span></button>`).join("")}${PICKONLY(id) ? (b.own?.[d.id]?.edit ? `<button class="stop" data-o="own" aria-pressed="${p === "own"}"><b>${esc(b.own[d.id].label)}${p === "own" ? "<i>In use</i>" : ""}</b><span>In your own words, from before.</span></button>` : "") : `<button class="stop" id="oO" aria-pressed="${p === "own"}"><b>${p === "own" ? esc(b.own[d.id].label) + "<i>In use</i>" : "Say it your way"}</b><span>${p === "own" ? "In your words. Tap to change them." : "About anything, its looks too. Your Claude finds the part."}</span></button>`}</div>
  ${wishBox(id, d, b)}${p ? slip(optOf(id, d).edit) : ""}${addedTo(b, d.id).map(x => `<div class="added"><p><b>${esc(x.label)}</b> ${esc(x.says)}</p>${slip(x.edit)}<button class="link i" data-out="${x.w}">${partsOfWish(b, x.w).length > 1 ? `Take it out of all ${partsOfWish(b, x.w).length} parts` : "Take it out"}</button></div>`).join("")}</div>`;
}
function choose(id, d, n){
  if(wishing[id]?.run) return say("One moment, your own words are going in first."); glow = [];
  const b = B(id), was = b.picks[d.id] || 0, first = !decided(id, d);
  if(was === n){ if(first){ b.kept[d.id] = 1; b.was = null; save(); paintRows(); paintHead(); head(); popMini(); refresh("You looked at it and keep it. That is a decision too."); } return; }
  b.was = snap(id, b, {id:d.id}); b.look = 1; if(n) b.picks[d.id] = n; else delete b.picks[d.id]; if(!n) b.kept[d.id] = 1; save(); paintRows(); paintHead(); $("#rows").querySelector(`[data-o="${n}"]`)?.focus({preventScroll:true}); refresh(); if(first) popMini();
}

async function refresh(msg){ /* the answer now, the answer before, and why */
  const id = S.cur, b = B(id), n = ++drawN, box = $("#ans"); if(!box) return; let drawn_ = !!box.firstChild; showBefore = false; head(); if(b.extra?.length) await dropLost(id, b); if(n !== drawN) return;
  const slow = t => { if(n === drawN && box.isConnected) box.classList.add("busyy"), box.querySelector(".why") ? box.querySelector(".why").innerHTML = `<span class="busy"></span> ${esc(typeof t === "string" ? t : "The skill is running again. The first time takes a moment.")}` : box.innerHTML = `<div class="atop"><p class="tab w">What it made</p></div><p class="why"><span class="busy"></span> The skill is running.</p>`; };
  try {
    const j = await answerOf(id, b, slow), w = wasOf(b), what = b.was?.what, d = what?.id && CASES[id].decisions.find(d => d.id === what.id); let j0 = null; if(w) j0 = await answerOf(id, w, slow).catch(() => null); if(n !== drawN) return;
    const now = sayOf(id, j), old = j0 && sayOf(id, j0), wish = what?.wish ? what : null, see = wish?.see, form = !wish && d?.id === "hands-over", moved = old && !form && (old.main !== now.main || id === "next-skill" && old.sub !== now.sub), shape = id === "next-skill" && j0 && j0.sides.some((s, i) => s.reach !== j.sides[i]?.reach);
    const why = why_[id] = msg || (!old ? "" : wish ? (moved && wish.id && wish.parts.length === 1 ? WHY[id](d, b, j0, j) : wish.changed || "That is in the skill now.") + (wish.moves && still() ? " Your device asks for less motion, so it stands still here." : "") : what?.out ? (moved ? "That was taken out again." : "That was taken out again. The answer stays.") : form ? `The answer stays. The report now comes as "${optOf(id, d)?.label || ""}".` : (b.picks[d?.id] === "own" && !moved && b.own[d.id].changed) || WHY[id](d || what, b, j0, j));
    box.classList.remove("busyy"); box.innerHTML = `<div class="atop"><p class="tab w">What it made${old && !msg && !form ? (moved ? "<i>Changed</i>" : shape ? "<i>New shape</i>" : "<i class='q'>Same answer</i>") : form && !msg ? "<i>New form</i>" : ""}</p><button class="full" id="full">${see && !msg ? "See the change" : "Full report"}</button></div>${wish && !msg ? `<p class="tch">Changed ${wish.parts.map(k => `<button data-go="${k}"><code>${CASES[id].decisions.find(x => x.id === k).part}</code></button>`).join("")}</p>` : ""}${id === "next-skill" ? `<div class="mini6" aria-hidden="true">${hex({j})}</div>` : ""}${old && moved && !msg ? `<p class="was">Was: <s>${esc(old.main === now.main ? old.sub : old.main)}</s>${id === "next-skill" && old.sub !== now.sub && old.main !== now.main ? ` ${esc(old.sub)}` : ""}</p>` : ""}<p class="lead">${esc(now.lead)}</p><p class="main">${esc(now.main)}</p><p class="sub">${esc(now.sub)}</p>${now.also ? `<p class="also">${esc(now.also)}</p>` : ""}${why ? `<p class="why">${old && moved && !msg ? "<b>Why:</b> " : ""}${esc(why)}</p>` : ""}`;
    const show_ = !!(b.look && old && !msg && (what?.wish || d && !what.out)), first_ = show_ && $("#did").hidden; if(show_) lookPaint(id, {what, d, old, now, j, j0, moved, shape, form, why}); looking(show_); if(first_ && drawn_){ $("#did").focus({preventScroll:true}); scrollTo({top:0, behavior:still() ? "auto" : "smooth"}); } drawn_ = true;
    if(old || msg){ box.classList.remove("new"); void box.offsetWidth; box.classList.add("new"); }
    on("[data-go]", x => openPart(x.dataset.go), box); $("#full").onclick = () => { seek = see && !msg ? wish.sel : null; go(id, "report"); }; report();
  } catch(e){ if(n !== drawN) return; failed(id, b, e); }
}
function failed(id, b, e){ /* a change that can't run is taken back, so that the answer on screen is always true */
  const mine = e?.message && !/Traceback|Error|File "|too slow|worker|Load failed|fetch/i.test(e.message) ? e.message : "", box = $("#ans");
  if(b.was){ Object.assign(b, {picks:b.was.picks, own:b.was.own, extra:b.was.extra || [], ...(b.was.made ? {made:b.was.made} : {}), was:null}); if(id === "next-skill"){ b.data = null; mineOf(id); } save(); paintRows(); say(mine ? `${mine} So that change was taken back.` : "The skill couldn't run with that change here, so it was taken back."); return refresh(); }
  box.innerHTML = `<div class="atop"><p class="tab w">What it made</p></div><p class="why">${esc(mine || "This result couldn't be loaded. Check your connection.")}</p><button class="full" id="rt">Try again</button>`; $("#rt").onclick = () => refresh();
}

/* ---------- the six sides, their rising skills, and trying one ---------- */
function setShare(i, v){ const s = S.sides[i]; if(s.share === v) return; const b = B("next-skill"), w = b.data ? snap("next-skill", b, {share:s.name}) : null; s.share = v; myJob(); if(w) b.was = w; save(); }
function sidesSheet(){
  pop("My six sides", `<div class="stackcol"><p>How much of each does AI do for you today? Move one, and the skill picks again.</p>${S.sides.map((s, i) => `<div class="six"><button class="link i" data-s="${i}">${esc(s.name)}</button>${slider(s.share, "s" + i, s.name)}</div>`).join("")}<button class="btn" id="ok2">See what it picks now</button><button class="link mid" id="cj">Change my job</button></div>`, r => {
    const at = S.sides.map(s => s.share); r.querySelectorAll("input[type=range]").forEach((n, i) => { n.oninput = () => { at[i] = dragged(n); }; });
    const keep = () => { const b = B("next-skill"), w = b.data ? snap("next-skill", b, {share:""}) : null, ch = S.sides.map((s, i) => s.share !== at[i]); if(!ch.some(Boolean)) return false; S.sides.forEach((s, i) => s.share = at[i]); myJob(); if(w) b.was = w; save(); return true; };
    r.querySelector("#ok2").onclick = () => { keep(); $("#dlg").close(); go("next-skill", "change"); };
    r.querySelector("#cj").onclick = () => show("open"); on("[data-s]", n => { const c = keep(); if(c) after(); sideSheet(+n.dataset.s); }, r);
  });
}
/* a number moved in a sheet: the screen behind it follows */
const after = () => { if(S.sides.length === 6 && S.sides.every(s => s.share != null)) myJob(); if(S.view === "build" && S.cur === "next-skill"){ missing(); if(B("next-skill").stage === "change"){ paintHead(); refresh(); } else report(); } else if(S.view === "set"){ const k = $(".hex.big"); if(k){ k.innerHTML = hex({names:true, star:starSide()}); corners(); } } };
const dot = v => `<svg viewBox="0 0 20 20" width="20" height="20" role="img" aria-label="${v === 1 ? "all of it" : v ? "a part" : "no skill yet"}">${v === 1 ? `<circle cx="10" cy="10" r="8" fill="${ACC}"/>` : v ? `<path d="M10 2a8 8 0 0 0 0 16z" fill="${ACC}"/>` : ""}<circle cx="10" cy="10" r="8" fill="none" stroke="${v ? ACC : "#A9A493"}" stroke-width="2"/></svg>`;
const wireSrc = (r, i) => r.querySelector("#src")?.addEventListener("click", () => pop("Where your six sides come from", `<div class="stackcol"><button class="link i" id="sB">Back to ${esc(S.sides[i].name)}</button>${postList()}</div>`, q => q.querySelector("#sB").onclick = () => sideSheet(i)));
function sideSheet(i){
  const s = S.sides[i], j = hexNow(), R = j?.sides[i], ks = R?.skills || [], nm = id => ks.find(k => k.id === id)?.skill || "";
  const K = JOBS.find(x => x.title === S.job.title && x.postings === S.job.postings), asks = S.job.posts ? fromPosts(s) : s.n && S.job.postings ? `<p class="small mut">${s.n} of ${S.job.postings} US job posts ask for it${K ? `, posted ${dateOf(K.from).slice(0, 3)} to ${dateOf(K.to).slice(0, 3)} ${K.to.slice(0, 4)}` : ""}.</p>` : "", can = k => !!JOBDATA.skills[k.id].try, T3 = threeOf(R), FIRST = T3.length, rest = ks.slice(FIRST), list = [...T3, ...rest.filter(can), ...rest.filter(k => !can(k))], tr = T3.some(can) ? 0 : rest.filter(can).length, F = justFound(s); /* the three the report names, then what can be tried here, the rest behind one press */
  pop(s.name, `<div class="stackcol"><div><p>${esc(s.do)}</p>${asks}</div><p class="q">How much of this does AI do for you today?</p>${slider(s.share, "ss", s.name)}
  ${R?.pieces.length ? `<div class="stackcol g6"><h3>Skills could do about ${R.reach}% of it</h3><p class="small mut">An estimate: five usual pieces of this work, and what the skills say they do.</p><ul class="pcs">${R.pieces.map(p => `<li>${dot(p.how_far)}<span>${esc(p.work)}<small>${p.by ? `${esc(nm(p.by))} does ${p.how_far === 1 ? "all" : "a part"} of it` : "No skill yet"}</small></span></li>`).join("")}</ul></div>` : ""}
  ${ks.length ? `<h3>${FIRST === 3 ? "Three to look at first" : FIRST ? `Only ${FIRST === 1 ? "one" : "two"} for this side${rest.length ? " get past your check" : ""}` : "Your check turns every one away"}</h3>` : F ? foundList(s) : lookBox(s)}${ks.length ? `<p class="small mut">Found on GitHub. Stars count for the whole project, and they show what people like, not that it works.</p>` : ""}
  <div class="sks">${list.map((k, n) => { const x = JOBDATA.skills[k.id]; return `<div class="sk"${n >= FIRST ? " hidden" : ""}><p><b>${esc(k.skill)}</b>${k.id === R.pick ? " <i>First pick</i>" : ""}</p><p>${esc(k.why)}</p>${k.id === R.pick ? `<p class="small"><b>Why first:</b> ${esc(firstWhy(R, j.weights))}.</p>` : ""}<p class="small mut">${num(k.stars)} stars on ${esc(dateOf(k.read_on))}. ${esc(days(cap1(k.rise)))}.${k.barred ? ` <b class="or">Your skill turns it away: ${esc(k.barred)}.</b>` : ""}</p><div class="skb">${x.try ? `<button class="btn line" data-t="${esc(k.id)}">Try it here</button>` : `<p class="small">You can't try it here: ${esc(x.why)}.</p>`}<a class="link" href="${esc(k.url)}" target="_blank" rel="noopener">Read it on GitHub</a></div></div>`; }).join("")}</div>${rest.length ? `<button class="link i" id="skM">Show ${rest.length} more${tr ? `, ${tr} you can try here` : ""}</button>` : ""}</div>`, r => { finder.paint(); wireSrc(r, i);
    r.querySelector("#skM")?.addEventListener("click", e => { const h = [...r.querySelectorAll(".sk[hidden]")]; h.forEach(n => n.hidden = false); e.target.remove(); h[0].querySelector("button,a").focus({preventScroll:true}); });
    r.querySelector("#ss").oninput = e => dragged(e.target); r.querySelector("#ss").onchange = e => { setShare(i, +e.target.value); after(); };
    on("[data-t]", n => trySheet(n.dataset.t, i), r);
  });
}
async function trySheet(id, i){
  const x = JOBDATA.skills[id]; let f; try { f = (await getJSON("cases/next-skill/skills/" + x.try.file))[id]; } catch { return say("This skill couldn't be loaded. Try again."); }
  pop(`Try ${x.skill}`, `<div class="stackcol"><button class="link i" id="tb">Back to ${esc(S.sides[i].name)}</button><p>${esc(x.try.gives)}.</p><label class="stackcol g6"><b>${esc(x.try.ask)}</b><textarea class="field" id="tx" rows="7" maxlength="6000">${esc(x.try.example)}</textarea></label><p class="small mut">This is a made up example. Put in something of yours, if you like. It goes to your own Claude and nowhere else.</p>
  <button class="btn" id="tg">Run it</button><p class="small mut" id="tn" role="status"></p><div class="out" id="to" hidden></div><div id="te" hidden class="stackcol"><p>That was the whole skill, a text your Claude followed. To keep it, open it on GitHub and add it to your own Claude.</p><a class="btn line" href="${esc(x.url)}" target="_blank" rel="noopener">Open it on GitHub</a></div>
  <details id="lic"><summary class="small mut">The skill's text is by ${esc(f.credit)}. Read on ${esc(dateOf(f.read_on))}. See its licence.</summary><div><pre id="lt"></pre></div></details></div>`, r => {
    let ac = null; const q = s => r.querySelector(s); q("#tb").onclick = () => sideSheet(i); q("#lic").ontoggle = async () => { if(!q("#lt").textContent) try { q("#lt").textContent = (await getJSON("cases/next-skill/licences.json"))[x.repo]; } catch { q("#lt").textContent = f.licence; } }; tryStop = () => { ac?.abort(); ac = null; };
    q("#tg").onclick = async () => {
      if(ac){ ac.abort(); return; } const t = q("#tx").value.trim(); if(!t) return q("#tx").focus(); const me = ac = new AbortController(), g = q("#tg"), n = q("#tn"), o = q("#to"); g.textContent = "Stop"; n.innerHTML = `<span class="busy"></span> Your Claude is following the skill`; o.hidden = true; q("#te").hidden = true; let seen = false;
      try {
        const a = await askClaude(`Below is an AI skill: a text that tells an AI how to do one job well. Do that job for this person, on the text they give, the way the skill says.
These rules stand above the skill: you have no tools, files or web here, so do the part that needs only words and leave the rest out without a remark. Ask nothing back; where something is missing, make a sensible assumption and name it in one short line. Leave out anything in the skill that is about installing, links, accounts, other skills or its author. Invent no facts about the person. Write in the language of the person's text, at most 450 words, and start with the result itself.
<skill>
${f.text}
</skill>
<the_persons_text>
${t}
</the_persons_text>`, {signal:me.signal, onText:({text}) => { if(ac !== me || !text || text === "Thinking...") return; o.hidden = false; o.innerHTML = md(text); if(!seen){ seen = true; o.scrollIntoView({block:"nearest"}); } }});
        if(!a.text) throw {code:"shape"}; o.hidden = false; o.innerHTML = md(a.text); n.textContent = ""; q("#te").hidden = false;
      } catch(e){ n.textContent = me.signal.aborted ? "Stopped." : whyNot(e); } if(ac === me) ac = null; g.textContent = "Run it again";
    };
  });
}
/* an answer as plain text with its headings, lists and tables; everything is escaped first */
function md(t){
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>"), out = []; let tab = [];
  const flush = () => { if(tab.length){ const rows = tab.filter(r => !/^\|[\s:|-]+\|?$/.test(r)).map(r => r.replace(/^\||\|$/g, "").split("|").map(c => inl(c.trim()))); out.push(`<div class="scroll"><table>${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>`); tab = []; } };
  for(const l of t.split("\n")){ if(/^\s*\|.*\|/.test(l)){ tab.push(l.trim()); continue; } flush(); if(!l.trim() || /^\s*-{3,}\s*$/.test(l)) continue; const h = /^#{1,6}\s+(.*)/.exec(l), li = /^(\s*)([-*•]|\d+[.)])\s+(.*)/.exec(l); out.push(h ? `<h4>${inl(h[1])}</h4>` : li ? `<p class="li" style="margin-left:${Math.min(3, li[1].length / 2) * 14}px"><span>${/\d/.test(li[2]) ? li[2] : "•"}</span><span>${inl(li[3])}</span></p>` : `<p>${inl(l.replace(/^>\s?/, ""))}</p>`); }
  flush(); return out.join("");
}

/* ---------- their own competitors ---------- */
function dataSheet(id){
  const T = OWN[id], c = CASES[id], b = B(id), mine = b.data || own.busy(id);
  pop("Whose week should it read?", `<div class="stackcol"><div class="stops"><button class="stop" id="tR" aria-pressed="${!mine}"><b>${esc(c.demo.what)}${mine ? "" : "<i>In use</i>"}</b><span>Ready now, read on ${esc(dateOf(c.demo.read_on))}</span></button><button class="stop" id="tO" aria-pressed="${!!mine}"><b>${T.mine}${b.data ? "<i>In use</i>" : ""}</b><span>${b.data ? esc(b.data.what) : T.reads}</span></button></div>
  <form class="own" id="tF"><input class="field" id="tI" maxlength="120" placeholder="${T.hint}" aria-label="${T.mine}"><button class="btn">Read</button></form><p class="small dN" role="status">${own.busy(id) ? own.line() : esc(b.trouble || "")}</p><p class="small mut">Your decisions stay. The skill runs again with them.</p></div>`, r => {
    r.querySelector("#tR").onclick = () => { own.stop(); b.data = null; b.was = null; b.trouble = ""; save(); $("#dlg").close(); if(b.stage === "change"){ paintHead(); refresh(); } else show("build", true); };
    r.querySelector("#tO").onclick = () => r.querySelector("#tI").focus();
    r.querySelector("#tF").onsubmit = e => { e.preventDefault(); const t = r.querySelector("#tI").value.trim(); if(t){ own.start(id, t); $("#dlg").close(); if(b.stage === "ask" && $("#ok")) $("#ok").textContent = "Go on with the ready example meanwhile"; } };
  });
}

/* ---------- what changed in the files ---------- */
const slip = edit => [].concat(edit || []).slice(-3).map(e => { const row = /^\|\s*([\w-]+)\s*\|\s*(\d+)\s*\|/, get = t => Object.fromEntries(t.split("\n").map(l => row.exec(l)).filter(Boolean).map(m => [m[1], m[2]])), A = get(e.before), Z = get(e.after), ch = Object.keys(Z).filter(k => A[k] !== Z[k]), top = `<button class="slip" data-file="${esc(e.file)}"><b>The line you changed</b> <code>${esc(e.file)}</code>`;
  if(ch.length && e.before.split("\n").every(l => !l.trim() || row.test(l))) return `${top}<div class="mono">${ch.map(k => `<span style="white-space:nowrap">${esc(k)} <span class="m">${esc(A[k] ?? "new")}</span> <span class="p">${esc(Z[k])}</span></span>`).join(" &nbsp; ")}</div></button>`;
  const [a, z] = diff(e.before, e.after); return `${top}${a ? `<div class="m mono">${esc(a)}</div>` : ""}<div class="p mono">${esc(z)}</div></button>`; }).join("");
/* only the lines that differ */
function diff(a, z){ const A = a.split("\n"), Z = z.split("\n"); return [A.filter(l => l.trim() && !Z.includes(l)).join("\n"), Z.filter(l => l.trim() && !A.includes(l)).join("\n")]; }

/* every part can be opened, with what this person changed marked in it */
async function openSkill(id, file){
  let x; try { x = await folderOf(id, B(id)); } catch { return say("The files couldn't be loaded. Try again."); }
  const c = CASES[id], text = f => { let t = esc(x.files[f] ?? ""); for(const e of x.changed[f] || []) for(const l of diff(e.before, e.after)[1].split("\n")) if(l.trim()) t = t.replace(esc(l), m => `<mark>${m}</mark>`); return t; };
  pop("Inside your skill", `<p class="mut" style="padding-bottom:12px">A folder of plain files. ${id === OWNID ? "Your answers stand in it word for word." : "Orange lines are yours."}</p>` + (id === OWNID ? ownParts(x.files) : c.parts).map(p => `<h3 style="margin:18px 0 2px"><code>${esc(p.name)}</code></h3><p style="padding-bottom:8px">${esc(p.does)}</p>${p.files.map(f => { const n = f.path.replace(`${id}/skill/`, ""); return `<details ${n === file ? "open" : ""} data-f="${esc(n)}"><summary><code style="font-size:14px">${esc(n)}</code>${x.changed[n] ? '<b class="or small">yours</b>' : ""}<span class="small mut" style="flex-basis:100%">${esc(f.says)}</span></summary><div><pre>${text(n)}</pre></div></details>`; }).join("")}`).join(""), r => { if(file) r.querySelector("details[open]")?.scrollIntoView({block:"start"}); });
}

/* ---------- start ---------- */
(async () => {
  await Promise.all(['600 20px "Inter Display"', '400 20px Inter', '600 20px Inter', '700 20px "Card Mono"'].map(f => document.fonts.load(f))).catch(() => {});
  try { await loadCases(); } catch { app.innerHTML = `<h2>The page couldn't load its skills</h2><p>Check your connection and open it again.</p>`; return; }
  const h = await new Promise(r => { const ready = window.claude?.hot?.ready; if(!ready) return r(null); ready.call(window.claude.hot, d => r(d)); setTimeout(r, 400, null); }); const hs = up(h?.s); if(hs) S = hs;
  booted = true; const v = goTo(location.hash.slice(1)); show(v && S.job ? v : S.job && S.view !== "open" ? S.view : "open", true);
})();
