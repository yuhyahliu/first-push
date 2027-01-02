/* ---------- round 9: on to one's own Claude. One sentence with the job, the place to start and this page's link. Their Claude reads the guide at the top of index.html and does the rest there ---------- */
const AIS = {Claude:"https://claude.ai/new", ChatGPT:"https://chatgpt.com/"}; /* only a link that opens an empty chat is documented for the web, so the sentence is copied and they paste it */
/* who already stood in the second or third skill when the path changed goes on with it */
const begun = id => !!(S.built[id]?.stage || S.built[id]?.done);
const unfinished = () => ORDER.slice(1).find(id => begun(id) && !S.built[id].done);
/* the language of their browser, or of the words they typed: the ready sentence is English and says nothing about it */
function langOf(words){
  const nav = (navigator.language || "en").toLowerCase(), zh_ = /hant|tw|hk|mo/.test(nav) ? "Traditional Chinese" : "Simplified Chinese";
  if(/[\u3040-\u30ff]/.test(words)) return "Japanese"; if(/[\uac00-\ud7af]/.test(words)) return "Korean"; if(/[\u4e00-\u9fff]/.test(words)) return nav.startsWith("zh") ? zh_ : nav.startsWith("ja") ? "Japanese" : "Chinese";
  if(nav.startsWith("en")) return ""; if(nav.startsWith("zh")) return zh_;
  try { const n = new Intl.DisplayNames(["en"], {type:"language"}).of(nav.split("-")[0]); return /^[A-Z][a-z]+( [A-Z][a-z]+)?$/.test(n) ? n : ""; } catch { return ""; }
}
const plainWords = (t, n) => String(t || "").replace(/[\s"“”<>`]+/g, " ").trim().slice(0, n).replace(/[.。]+$/, "").trim();
function startAt(){ const m = S.mine ||= {}; if(m.own) return plainWords(m.text, 60); const names = S.sides.map(s => s.name); if(names.includes(m.side)) return m.side; const k = starSide(); return names[k >= 0 ? k : 0] || ""; }
function askOf(whole){
  const job = plainWords(S.job?.title, 60), at = startAt(), lang = langOf(job + at);
  return `Help me build my first AI skill for my job as ${low(job)}${at ? `, starting with ${low(at)}` : ""}. ${whole ? "Use the guide below." : `Use the guide on this page: ${LINK}`}${lang ? `\nPlease talk to me in ${lang}.` : ""}`;
}
/* ---------- round 11: what their Claude learns from. The short notes stand in the guide itself, the whole ones and the texts beside it in refs/ ---------- */
function refAt(){ const at = startAt(), m = S.mine ||= {}; if(m.own || !at) return null; const s = S.sides.find(x => x.name === at), k = s?.ability || nearSide(at), n = k && document.querySelector(`#guide [data-ref="${CSS.escape(k)}"]`); return n ? {k, from:[...n.querySelectorAll("i")].map(x => x.textContent)} : null; }
const refPacks = {}; /* one direction: its whole notes, and the first of its texts that isn't too long to paste */
async function refPack(k){ return refPacks[k] ??= (async () => { const get = async u => { const r = await fetch(u); if(!r.ok) throw 0; return r.text(); }, [n, ...T] = (await get(`refs/${k}.md`)).split("\n\n=== WHOLE TEXT: "), t = T.find(x => x.length < 16000); return n + (t ? `\n\n## The whole text of one of them: ${t}` : ""); })().catch(() => { delete refPacks[k]; return ""; }); }
/* the tools and pages that the guide's directory only names: whoever can't open the page gets them as text, whole */
let toolTexts; async function toolPack(){ return toolTexts ??= Promise.all(["powerpoint.md", "read_files.py.txt", "check_start.py.txt", "look.py.txt", "pack.py.txt", "picture.md"].map(async f => { const r = await fetch(`tools/${f}`); if(!r.ok) throw 0; const q = "`".repeat(4); return `### ${f.replace(/\.txt$/, "")}\n\n${q}\n${(await r.text()).trim()}\n${q}`; })).then(x => x.join("\n\n")).catch(() => { toolTexts = null; return ""; }); }
/* the guide as plain text, for a Claude that can't open the link: the whole directory, and the whole notes of the chosen direction */
function guideText(k, pack, tools){
  const out = []; for(const n of document.querySelectorAll("#guide article > *")){
    const t = n.tagName; if(n.dataset.ref){ if(n.dataset.ref === k || !k) out.push(n.textContent); continue; } if(/^H\d$/.test(t)) out.push("\n## " + n.textContent); else if(t === "PRE") out.push("```\n" + n.textContent + "\n```");
    else if(t === "UL" || t === "OL") out.push([...n.children].map((x, i) => `${t === "OL" ? i + 1 + "." : "-"} ${x.textContent}`).join("\n")); else out.push(n.textContent); }
  return out.join("\n\n").trim() + (pack ? `\n\n## The whole notes for this kind of work\n\n${pack}` : "") + (tools ? `\n\n## From the directory, whole: nothing here has to be opened\n\n${tools}` : "");
}
VIEWS.mine = () => {
  const m = S.mine ||= {}, star = S.sides[starSide()]?.name, first = !!S.built["next-skill"]?.done, go_ = ok => { m.ok = ok; save(); VIEWS.mine(); scrollTo(0, 0); };
  const at = startAt(), title = `<h2>Now build your own</h2>`;
  if(!m.ok || !at){ /* first the question: is this the right place to start? */
    const sug = m.own ? star : at, rest = S.sides.map((s, i) => [s, i]).filter(([s]) => s.name !== sug);
    app.innerHTML = `<section class="two top mineq"><div class="stackcol"><div class="stackcol g6">${title}<p>Your own Claude or ChatGPT builds it with you, on top of good skills that others have shared.</p></div>
    <div class="stackcol g6"><p class="q">Shall we start with ${esc(low(sug))}?</p>${first && sug === star ? `<p class="small mut">This is where your report says to start.</p>` : ""}</div><button class="btn" id="yes">Yes, start with this</button></div>
    <div class="stackcol"><div class="stackcol g6"><p><b>Or start with another one</b></p><div class="ways">${rest.map(([s, i]) => `<button data-at="${i}"><b>${esc(s.name)}</b></button>`).join("")}<button id="oth" aria-expanded="${!!m.own}"><b>Something else</b></button></div></div>
    <form class="stackcol g6" id="atF"${m.own ? "" : " hidden"}><input class="field" id="atI" maxlength="60" placeholder="e.g. meeting notes" aria-label="What do you want to start with?" value="${esc(m.text || "")}"><button class="btn line">Start with this</button></form></div></section>`;
    $("#yes").onclick = () => { m.own = false; m.side = sug; go_(1); };
    on("[data-at]", n => { m.own = false; m.side = S.sides[+n.dataset.at].name; go_(1); });
    $("#oth").onclick = () => { $("#atF").hidden = false; $("#oth").setAttribute("aria-expanded", "true"); $("#atI").focus(); $("#atF").scrollIntoView({block:"nearest"}); };
    $("#atF").onsubmit = e => { e.preventDefault(); const t = $("#atI").value.trim(); if(!plainWords(t, 60)) return $("#atI").focus(); m.text = t; m.own = true; go_(1); };
    return;
  }
  const ai = AIS[m.ai] ? m.ai : "", ref = refAt(); let pack = "", tools = ""; if(ref) refPack(ref.k).then(t => pack = t); toolPack().then(t => tools = t);
  app.innerHTML = `<section class="two top"><div class="stackcol"><div class="stackcol g6">${title}<p>You start with <b>${esc(low(at))}</b>. <button class="link i" id="chg">Change</button></p></div>
  ${ref ? `<div class="from3"><p><span data-ai="Your #">${ai ? "Your " + ai : "Your AI"}</span> learns from these three first, then makes it yours:</p>${ref.from.map(x => `<code>${esc(x)}</code>`).join("")}</div>` : `<p><span data-ai="Your #">${ai ? "Your " + ai : "Your AI"}</span> takes the nearest good skills we collected first, then makes it yours.</p>`}</div>
  <div class="stackcol"><div class="stackcol g6"><b>Your sentence<span data-ai=" for #">${ai ? " for " + ai : ""}</span></b><span class="saythis" id="tell">${esc(askOf())}</span></div>
  <div class="stick stackcol g6"><p class="small" id="mN" role="status">Pick one: it copies your sentence and opens a new chat. Paste it there and send. Then talk, or pick answers: four quick questions.</p><div class="pair" role="group" aria-label="Where do you want to build it?">${Object.entries(AIS).map(([n, u]) => `<a class="btn" data-go="${n}" href="${u}" target="_blank" rel="noopener">Copy it and open ${n}</a>`).join("")}</div></div>
  <details class="fold"><summary><span data-ai="# can't open the page?">${ai || "It"} can't open the page?</span></summary><div class="stackcol"><p>Then give it the whole guide as text${ref ? ", with what it learns from" : ""}. It's long, and it does the same.</p><button class="btn line" id="cpG">Copy the guide</button></div></details></div></section>`;
  $("#chg").onclick = () => go_(0);
  const give = async (text, done) => { const ok = copyNow(text) || await (async () => navigator.clipboard.writeText(text))().then(() => true, () => false); if(!$("#mN")) return false; if(ok) $("#mN").textContent = done; return ok; };
  /* the words on this screen name the one they took */
  const took = n => { m.ai = n; m.went = Date.now(); save(); app.querySelectorAll("[data-ai]").forEach(x => x.textContent = x.dataset.ai.replace("#", n)); };
  /* real links, because a page here may not open a window by script for everybody. The copy happens inside the press, before the link is followed */
  on("[data-go]", (a, e) => { const n = a.dataset.go, text = askOf(), here_ = `<a href="${AIS[n]}" target="_blank" rel="noopener">Open ${n}</a>, paste it and send.`; took(n); if(copyNow(text)){ $("#mN").textContent = `Copied. Paste it in ${n} and send.`; return; }
    e.preventDefault(); give(text, "").then(ok => { const p = $("#mN"); if(!p) return; if(ok) p.innerHTML = "Copied. " + here_; else { p.innerHTML = "Copy the sentence yourself, it's selected. " + here_; getSelection().selectAllChildren($("#tell")); } }); });
  $("#cpG").onclick = () => give(`${askOf(true)}\n\n${guideText(ref?.k, pack, tools)}`, `The guide is copied. Open a new chat in ${AIS[m.ai] ? m.ai : "Claude or ChatGPT"}, paste it and send.`).then(ok => { if(!ok) say("It couldn't be copied. Open the guide at the bottom of this page and copy it there."); });
};
