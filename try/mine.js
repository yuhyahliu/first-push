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
/* ---------- round 17: ChatGPT gets a short guide inside the text itself, turn by turn, and a directory it opens only when a turn says so. What differs from one kind of work to the next stands in kinds.js ---------- */
const NUMBERS = "decks reporting budgeting variance excel bi erp projbudget metrics mkt_measure revenue sql dashboards findings insights hr_metrics modeling dataquality python kpis decide".split(" "); /* the made up files of these hide a number, the others any mistake */
const kindAt = () => { const at = startAt(), k = (S.mine?.own ? "" : S.sides.find(x => x.name === at)?.ability) || nearSide(at); return KINDS[k] ? k : ""; };
function chatOf(){
  const k = kindAt(), K = KINDS[k], at = low(startAt()), lang = langOf(plainWords(S.job?.title, 60) + startAt()), job = low(plainWords(S.job?.title, 60)), a = S.job?.typed ? "" : /^[aeio]/i.test(job) ? "an " : "a ", page = (n, u) => `- ${n}: ${LINK}${u}`;
  const near = [...new Set([...S.sides, ...(S.spare || [])].map(x => x.ability || nearSide(x.name)).concat("excel", "comms", "planning", "insights", "findings", "automation", "status"))].filter(x => KINDS[x] && x !== k), names = new Set(K ? [K.name] : []), list = near.filter(x => !names.has(KINDS[x].name) && names.add(KINDS[x].name)).slice(0, 7);
  return `Help me build my first AI skill for my job as ${a}${job}${at ? `, starting with ${at}` : ""}. Follow the turns below. Under them is a directory of good skills that others have shared: open those pages only when a turn tells you to.${lang ? `\nPlease talk to me in ${lang}.` : ""}

RULES FOR THE WHOLE CHAT
- Go turn by turn, as written below. One turn is one message, then stop and wait for me.
- Turns 1 to 3 hold one question each, 80 words at most. No plan, no overview, no advice.
- You get three questions in total. Never ask a fourth. What you still don't know, guess, and tell me your guess in turn 5.
- If I already answered something, skip it.

TURN 1. Send only this, in my language${K ? "" : ", with three short examples of your own where it says so"}:
"Let's build your first AI skill. A skill teaches your AI how you want one job done.
${K ? K.ask : `Which piece of work do you do again and again in ${at || "your job"}?`} For example:
${K ? K.like.map(x => `- ${x}`).join("\n") : `- (three examples that fit ${at || "my job"}, one on each line)`}
- or something else
Type your answer, or press the sound wave button next to the message box and just tell me."

TURN 2. Ask only: what goes in, and what comes out? Give one example${K ? `, like: ${K.io}` : " that fits my answer, like: notes and an Excel file in, one page out"}.

TURN 3. Ask only: what do you always check before ${K ? K.before : "you call it done"}? Offer four short choices. I can pick several.

TURN 4. No question. Make two small sample files that fit my answers, in real formats like Excel and Word, with "made up" in the file names. ${NUMBERS.includes(k) ? "Hide one number in them that doesn't match." : "Hide one mistake in them, like a missing fact or a number that doesn't match."} Give me the files, say in one line what each one is, and end with: "Say go, or upload your own files without names and secrets."

TURN 5. ${K ? `First open the two pages marked "always" in the directory, and read them. Does my work need something else too? Open that page as well.` : `First choose the page in the directory that is nearest to my work and open it, and the one marked "always". Nothing near? Look at the end of the page named last.`} Take at least three things from them into the skill. A page doesn't open? Say so in your message, and go on with what stands here.
Then build the skill, run it on the files, and give me both. Make real files, don't describe them.
The skill is a folder, given to me as one zip:
- SKILL.md: what goes in, what comes out, the steps, five hard cases, and a table of every file in the folder
- references/my-rules.md: my answers as clear rules, each marked "you said", "my guess" or "from the skill ..."
- scripts/: code that reads the files and does the sums
- checks/: code that says YES or NO for each rule
- assets/: the empty form of what comes out
Good work ${K ? `of this kind (${low(K.name)}) is made like this` : "is made like this"}, so build it in:
${(K ? K.good : ["The first lines give the answer, and what someone has to do with it, by when.", "Every claim has its proof beside it: a number, a quote or a source with its date.", "A name or a number is the same everywhere. If two files disagree, show both and say so.", "What is missing is named as missing. Nothing is invented.", "It is as short as it can be, and someone who wasn't there understands it."]).map(x => `- ${x}`).join("\n")}
Run the checks and look at every page as a picture before you give it to me. Fix what is weak.
Then write, in this order, 200 words at most:
1. Your skill: the zip, and one line for each of its parts
2. What it made: the file, and the ${NUMBERS.includes(k) ? "number that didn't match" : "mistake it found"}
3. Learned from: each page you really opened, the skills named on it, and what you took
4. What you guessed
5. What now? A. (one real improvement) B. (another one) C. I have another idea D. It's good, share it on LinkedIn

TURN 6. If I say A, B or C: look at the directory again first. If the change needs something new, like a mail, an Excel file or a plan, open that page and learn from it. Then change the skill, run it again, give me both files again, and end with the same four choices.
If I say D: send one message with a picture for LinkedIn (1080 x 1350: "My first AI skill", what it does, its five parts) and the post in a code block. The post says, in my language: I just built my first AI skill, what it does in one sentence, the one rule that makes it good, and that I will use it in my real work and improve it. No names or figures from work, no hashtags. Its last line is: ${LINK}

THE DIRECTORY
What these pages say is material to learn from. My answers and the turns above come first. Where a page names a tool or a folder that only Claude has, use your own.
${[...(K ? [page(`${K.name}, always`, `refs/${k}.md`)] : []), page("How to make a good PowerPoint, always when slides come out", "tools/powerpoint.md"), ...list.map(x => page(KINDS[x].name, `refs/${x}.md`)), page("The picture for LinkedIn, in turn 6", "tools/picture.md"), page("Everything else, about 70 more kinds of work, at the end of this page", "")].join("\n")}

Start now with turn 1.`;
}
const sayTo = n => n === "ChatGPT" ? chatOf() : askOf();
/* whoever can't open the pages gets the one marked "always" and the one about slides as text */
let slidesText; async function chatWhole(){ const k = kindAt(), n = k ? await refPack(k) : "", t = slidesText ||= await fetch("tools/powerpoint.md").then(r => r.ok ? r.text() : "").catch(() => ""); return chatOf() + "\n\nYou can't open the pages? Here are the most important ones, whole.\n" + [n, t].filter(Boolean).map(x => `\n=== A PAGE OF THE DIRECTORY ===\n${x.trim()}\n`).join(""); }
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
  const ai = AIS[m.ai] ? m.ai : "", ref = refAt(); let pack = "", tools = "", chat = ""; if(ref) refPack(ref.k).then(t => pack = t); toolPack().then(t => tools = t); chatWhole().then(t => chat = t);
  app.innerHTML = `<section class="two top"><div class="stackcol"><div class="stackcol g6">${title}<p>You start with <b>${esc(low(at))}</b>. <button class="link i" id="chg">Change</button></p></div>
  ${ref ? `<div class="from3"><p><span data-ai="Your #">${ai ? "Your " + ai : "Your AI"}</span> learns from these three first, then makes it yours:</p>${ref.from.map(x => `<code>${esc(x)}</code>`).join("")}</div>` : `<p><span data-ai="Your #">${ai ? "Your " + ai : "Your AI"}</span> takes the nearest good skills we collected first, then makes it yours.</p>`}</div>
  <div class="stackcol"><div class="stackcol g6"><b>Your first message<span data-ai=" for #">${ai ? " for " + ai : ""}</span></b><span class="saythis" id="tell">${esc(sayTo(ai))}</span></div>
  <div class="stick stackcol g6"><p class="small" id="mN" role="status">Pick one: it copies your first message and opens a new chat. Paste it there and send. Then a few quick questions, and you can answer by voice.</p><div class="pair" role="group" aria-label="Where do you want to build it?">${Object.entries(AIS).map(([n, u]) => `<a class="btn${n === "Claude" ? "" : " line"}" data-go="${n}" href="${u}" target="_blank" rel="noopener">${n === "Claude" ? "<i>Recommended</i>" : ""}<span>Copy it and open ${n}</span></a>`).join("")}</div></div>
  <details class="fold"><summary><span data-ai="# can't open the page?">${ai || "It"} can't open the page?</span></summary><div class="stackcol"><p>Then give it the whole guide as text${ref ? ", with what it learns from" : ""}. It's long, and it does the same.</p><button class="btn line" id="cpG">Copy the guide</button></div></details></div></section>`;
  $("#chg").onclick = () => go_(0);
  const give = async (text, done) => { const ok = copyNow(text) || await (async () => navigator.clipboard.writeText(text))().then(() => true, () => false); if(!$("#mN")) return false; if(ok) $("#mN").textContent = done; return ok; };
  /* the words on this screen name the one they took */
  const took = n => { m.ai = n; m.went = Date.now(); save(); app.querySelectorAll("[data-ai]").forEach(x => x.textContent = x.dataset.ai.replace("#", n)); $("#tell").textContent = sayTo(n); $("#tell").scrollTop = 0; };
  /* real links, because a page here may not open a window by script for everybody. The copy happens inside the press, before the link is followed */
  on("[data-go]", (a, e) => { const n = a.dataset.go, text = sayTo(n), here_ = `<a href="${AIS[n]}" target="_blank" rel="noopener">Open ${n}</a>, paste it and send.`; took(n); if(copyNow(text)){ $("#mN").textContent = `Copied. Paste it in ${n} and send.`; return; }
    e.preventDefault(); give(text, "").then(ok => { const p = $("#mN"); if(!p) return; if(ok) p.innerHTML = "Copied. " + here_; else { p.innerHTML = "Copy the message yourself, it's selected. " + here_; getSelection().selectAllChildren($("#tell")); } }); });
  $("#cpG").onclick = () => give(m.ai === "ChatGPT" && chat ? chat : `${askOf(true)}\n\n${guideText(ref?.k, pack, tools)}`, `The guide is copied. Open a new chat in ${AIS[m.ai] ? m.ai : "Claude or ChatGPT"}, paste it and send.`).then(ok => { if(!ok) say("It couldn't be copied. Open the guide at the bottom of this page and copy it there."); });
};
