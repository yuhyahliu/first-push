/* The third skill, made from nothing: three answers become five parts. The person's Claude writes the files, the skill's own Python runs on made up data.
   Fixed by us: scripts/run.py, assets/style.css, and references/answers.md, which holds the person's words exactly as they gave them. */
const OWNID = "own-skill", KINDW = {
  data:{part:"scripts", why:"A skill for numbers stands on its scripts, so your answer goes there.", stuff:"numbers", paste:"Paste a small piece of a table, with its first line", put:"The piece of a table you put in"},
  writing:{part:"references", why:"A skill for writing stands on good examples, so your answer goes there.", stuff:"messages", paste:"Paste two or three good ones you wrote", put:"The good ones you wrote"},
  judging:{part:"references", why:"A skill for judging stands on your standards, so your answer goes there.", stuff:"text to judge", paste:"Paste a text it should judge", put:"The text you put in"}};
const ASKQ = {do:"What do I do again and again, every week?", slow:"Which step takes me the longest?", right:"How do I make sure it's right?", stuff:"What does it practise on?"};
const line1 = t => String(t || "").replace(/[|\r\n]+/g, " ").replace(/\s+/g, " ").trim(), rulesOf = a => a.right.t.split("\n").map(line1).filter(Boolean);

/* the fixed words of the report, in the language of the answers: Chinese is here, any other language is asked for */
const ZHT = {"made_up": "跑在編出來的資料上", "pasted": "跑在你放進來的那一段上", "real": "跑在你的資料上", "checked": "你的規則查到什麼", "bad": "每條規則都拿故意弄壞的東西試過：{all} 條裡有 {n} 條抓得到。", "asleep": "還太弱、什麼都沒抓到：", "hidden": "故意藏了一個：", "since": "之後你改過資料。", "red": "紅", "look": "再看一眼", "ok": "沒問題", "red_line": "你的紅線", "answers_to": "回覆的是這一段", "original": "原文", "fine": "另外 {n} 段沒問題", "do": "改成"}, ZHS = {"made_up": "跑在编出来的资料上", "pasted": "跑在你放進来的那一段上", "real": "跑在你的资料上", "checked": "你的规则查到什么", "bad": "每条规则都拿故意弄坏的东西试过：{all} 条里有 {n} 条抓得到。", "asleep": "还太弱、什么都没抓到：", "hidden": "故意藏了一个：", "since": "之后你改过资料。", "red": "红", "look": "再看一眼", "ok": "没问题", "red_line": "你的红线", "answers_to": "回复的是这一段", "original": "原文", "fine": "另外 {n} 段没问题", "do": "改成"};
const saidAll = a => [a.do, a.slow, a.right].map(x => x?.t || "").join(" "), zh = a => { const t = saidAll(a); return /[\u4e00-\u9fff]/.test(t) && !/[\u3040-\u30ff\uac00-\ud7af]/.test(t); }, wordsOf = a => zh(a) ? (/[们这个来说对时会为么没过还发现样间题问数总应报错边动办点务检查资红线条规则]/.test(saidAll(a)) && !/[們這個來說對時會為麼沒過還發現樣間題問數總應報錯邊動辦點務檢資紅線條規則]/.test(saidAll(a)) ? ZHS : ZHT) : null;
const WORDS_ASK = " If the answers are not in English, add \"words\" with these in their language, same keys: {\"made_up\": \"Ran on made up data\", \"pasted\": \"Ran on the piece you put in\", \"real\": \"Ran on your data\", \"checked\": \"What your rules found\", \"bad\": \"Each rule was also tried on something broken on purpose: {n} of {all} noticed.\", \"asleep\": \"Still too weak, it noticed nothing:\", \"hidden\": \"Hidden on purpose:\", \"since\": \"You changed the data after that.\", \"red\": \"Red\", \"look\": \"Look at it\", \"ok\": \"Fine\", \"red_line\": \"Your red line\", \"answers_to\": \"What it answers\", \"original\": \"The original text\", \"fine\": \"{n} more are fine\", \"do\": \"Better\"}.";

/* ---------- what the person's Claude is asked for, one small thing at a time ---------- */
const FILES = t => [...t.matchAll(/<file path="([^"]+)">\r?\n?([\s\S]*?)\r?\n?<\/file>/g)].map(m => [m[1].replace(/^\.?\//, ""), m[2].replace(/^```\w*\n|\n```\s*$/g, "") + "\n"]);
const TAG = (t, n) => new RegExp(`<${n}>([\\s\\S]*?)</${n}>`).exec(t)?.[1]?.trim() || "", J1 = t => { try { return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); } catch { return null; } };
const DATAF = /^data\/[\w-]+\.(csv|txt|md|json)$/, UNSAFE = /\b(?:import|from)\s+(?:js|pyodide\w*|micropip|urllib|http|socket|subprocess|ctypes|os|shutil|pathlib)\b|__import__|\beval\(|\bexec\(|\bopen\(|\binput\(/;
const inTags = f => Object.entries(f).map(([k, t]) => `<file path="${k}">\n${t.trimEnd()}\n</file>`).join("\n");
const theirs = (job, side, a) => `They work as "${job}", and this skill is for the side "${side}" of their job. They answered three questions:

1. What do you do again and again, every week? """${a.do.t}"""
2. Which step takes you the longest? """${a.slow.t}"""
3. How do you make sure it's right?
${rulesOf(a).map(r => `- """${r}"""`).join("\n")}${a.more?.t ? `\n\nThen they were asked one more question, because of those answers:\n4. ${a.more.q} """${a.more.t}"""` : ""}`;
/* the fourth answer has to be seen in what comes out */
const FOURTH = a => a.more?.t ? `\nThe fourth answer decides something the first three left open. Put it into ${a.more.part}, and let it change what the skill really does: someone who had said "${(a.more.not || []).join('" or "') || "the opposite"}" must get a plainly different result from the same data. Put nothing of it in a place where it has no effect.\n` : "";
/* what to ask: the one thing only they know that would change the skill most */
const MOREPART = {references:"what it goes by", scripts:"what it works out", assets:"the form it comes in"};
const morePrompt = (job, side, a) => `A person is building their first own AI skill. ${theirs(job, side, {...a, more:null})}

Before the skill is written, ask them ONE more question. Pick the one whose answer would change what the skill does the most, and that only this person can answer: where their line is between fine and not fine, what they do when two things clash, who it is for, what comes first. Something their answers leave open, never something they already said.
- It picks up their own words, so that it plainly comes from what they told you. It fits nobody else's answers.
- It can be answered in a few seconds with one short sentence. No yes or no question, no list, nothing to look up.
- Not about files, tools, columns or how the skill is built. Nothing private: no names, no health, no pay.
- The three answers lead to skills that really behave differently, and each is likely for this person.
Answer with JSON only, in the language of their answers:
{"q": "the question, max 16 words", "from": "the words of theirs it comes from, copied exactly, max 10 words", "why": "one sentence, max 14 words: what the answer decides in the skill", "answers": [three answers, max 60 characters each], "part": "where it belongs: references (what it goes by), scripts (what it works out) or assets (the form it comes in)"}`;
function readMore(v, a){
  const q = line1(v?.q).slice(0, 180), answers = [...new Set((Array.isArray(v?.answers) ? v.answers : []).map(x => line1(x).slice(0, 110)).filter(Boolean))].slice(0, 3); if(!q || answers.length < 2) throw {code:"shape"};
  const f = line1(v.from).replace(/^["'\u201c\u300c]+|["'\u201d\u300d]+$/g, ""), at = f.length > 2 && ["do", "slow", "right"].find(k => line1(a[k].t).toLowerCase().includes(f.toLowerCase())); /* quoted only when they really said it */
  return {q, why:line1(v.why).slice(0, 160), answers, part:MOREPART[v.part] ? v.part : "references", ...(at ? {from:f, mine:a[at].from !== "example"} : {})};
}
const HOWDATA = `Its script gets every file in data/ by its name without the ending: a .csv as a list of rows (dicts, every value is a string), a .json as what it holds, any other file as its text.`;
/* the promise: said before the skill exists, held against the result afterwards */
const PROMISE = `<promise>{"does": "...", "out": "..."}</promise>
"does": one sentence, max 22 words: what the skill will do with this data. "out": one sentence, max 28 words: what will come out, so concrete that anyone can hold it against the result later: which name, piece or line will stand out, and that their rules find what is hidden in the data (say that something is hidden, not what or where). No total, share or count that would have to be worked out first. Both for someone who has never seen a skill: no file names, no word like script, check or column header.`;
const readPromise = t => { const p = J1(TAG(t, "promise")); return p && p.does && p.out ? {does:line1(p.does).slice(0, 260), out:line1(p.out).slice(0, 320)} : null; };

/* 1. the data, and what will come of it. Short, so that there is something to read early */
const isMine = (a, kind) => a.stuff.from === "mine" && a.stuff.t.trim() && kind !== "writing";
function dataPrompt(job, side, a, kind, more){
  const own = isMine(a, kind);
  return `A person is building their first own AI skill, from scratch. ${theirs(job, side, a)}

The skill itself is written later, for exactly this data. ${own ? `It practises on a small piece of the person's own material:\n"""\n${a.stuff.t.trim()}\n"""\nChange nothing in it. Only say what will come of it.` : `Now make up what it will practise on, and say what will come of it.

- data/: made up material, small and believable, with invented names: ${{data:"one .csv for each source the answer names (one to five files, 4 to 6 rows each)", writing:"two texts that need such an answer, and one .csv with the facts to look up", judging:"one text of 250 to 350 words, or one .csv, with 5 to 9 pieces"}[kind]}. ${{data:"Hide exactly one mistake in it that crosses one of their rules and that a small script can find.", writing:"One of the two should tempt a writer to break one of the person's rules.", judging:"Hide two or three traps in it that cross the person's rules."}[kind]} Nothing else in it is wrong: totals add up, dates and names fit together.${a.more?.t ? " It also holds one plain case that their fourth answer decides. That case is not hidden: data/about.md says nothing of it." : ""}
- data/about.md, exactly two lines: what was made up, then what is hidden in it on purpose and where.`}

Don't invent facts about the person or their company. Nothing about health or medicine. Everything people read is in the language of their answers. File names and column names stay in English.
${more || ""}
Answer in exactly this shape, nothing before or after it:
${own ? "" : `<file path="data/...">
...
</file>
(one <file> for each file, data/about.md last)
`}${PROMISE}`;
}
function readData(t, kind, a){
  const f = Object.fromEntries(FILES(t).filter(([k]) => DATAF.test(k))), promise = readPromise(t); if(isMine(a, kind)) return {files:{"data/pasted.txt":a.stuff.t.trim() + "\n"}, promise};
  if(!dataIn(f).length) return {bad:"there is no made up material in data/"}; return {files:f, promise};
}

/* 2. the skill, written for that data and that promise */
function makePrompt(job, side, a, kind, data, promise, more){
  const mine = a.stuff.from === "mine" && a.stuff.t.trim(), W = kind !== "data";
  return `A person is building their first own AI skill, from scratch. Write it for them: a folder of plain files that really runs. ${theirs(job, side, a)}

Everything in the skill comes from these answers. Don't invent facts about the person or their company: what you add is a sensible first suggestion, written so that they can change it. Nothing about health or medicine.
Language: everything people read (SKILL.md, references, texts in the code) is in the language of their answers. File names, code and column names stay in English.

${{data:`This is a DATA skill: its weight sits in scripts/work.py, which collects, cleans, counts and compares.`, writing:`This is a WRITING skill: its weight sits in references, in good examples and in rules for the tone. Claude writes the texts later, going by the files. The scripts only find what has to be answered and check the result.`, judging:`This is a JUDGING skill: its weight sits in references/my-rules.md, the standards, and in the red lines in checks/checks.py. Claude judges each piece later, going by the files. The scripts cut the material into pieces and hold the red lines, whatever Claude thinks.`}[kind]}

What it practises on is there already. Don't write it again:
${inTags(data)}
The person is looking at this data now and may change it before the skill runs: more rows, other values, another column. So count on no fixed number of rows and no name, week or figure from it, and skip what is empty.
${data["data/pasted.txt"] ? `data/pasted.txt is the person's own material. Read it with S["data"]["pasted"], a string.` : `The second line of data/about.md says what is hidden in it. ${W ? "Their rules" : "One of the checks"} must find that, and ${W ? "nothing in the skill may give it away" : "work.py must not quietly repair it"}.`}
${FOURTH(a)}${promise ? `They were told what will come of it, and will hold it against the result. Do exactly that, by really working it out from the data, never by writing the answer into a file:\n"""${promise.does} ${promise.out}"""\n` : ""}
How it runs: scripts/run.py is there already (don't write it). ${HOWDATA} It calls your functions with S = {"data": {...}, "form": what assets/form.json holds}.

Write these files. The person is waiting for them, so keep every one as short as it can be and still do its work, all together at most 7,000 characters:
1. SKILL.md, max 160 words. First frontmatter between --- lines: name (lower case, hyphens, max 30 characters), description (what it does and when to use it), version: 1. Then the plan as 4 to 6 numbered steps that name the files they use: ${W ? `among them: run "python3 scripts/run.py prepare", which writes out/ask.json; answer each piece in out/said.json as {"pieces": [${kind === "writing" ? `{"text": "..."}` : `{"mark": "red, look or ok", "why": "...", "do": "..."}`}, ...]} in the same order, going by references/my-rules.md${kind === "writing" ? " and references/good-ones.md" : ""}; run "python3 scripts/run.py"; look at the red checks.` : `among them: put the week's files into data/, run "python3 scripts/run.py", look at the red checks and mend them at the source, never by changing the check.`}
2. references/my-rules.md, max 130 words: ${{data:"what counts and how: one line for each term or number that people could read in two ways", writing:"the tone and what always and never stands in such a text, as short rules", judging:"the standards: for each thing to look at, what is fine, what to look at twice, what is never acceptable"}[kind]}.
${kind === "writing" && !mine ? "3. references/good-ones.md: two short made up texts in the right tone, each with one line on what makes it good.\n" : ""}- scripts/work.py, max 45 lines. ${W ? `One function prepare(S) that hands over the pieces to work on, as a list of {"title": max 60 characters, "text": the whole piece}${kind === "judging" ? ", by cutting the material in S[\"data\"]" : ". Where a text needs facts (a date, a state, a name), look them up in S[\"data\"] and add them to the piece's text, so that nothing has to be guessed"}. 2 to 9 pieces.` : `One function work(S) that hands over {"headline": the one thing to know, max 70 characters, with a number in it, "sub": one sentence on what it means, "blocks": [...], "facts": {anything checks.py needs}}. A block is {"kind": "table", "title": ..., "columns": [...], "rows": [[...], ...]}, {"kind": "bars", "title": ..., "bars": [{"name": ..., "value": a number, "shown": text}]}, {"kind": "list", "title": ..., "items": [texts]} or {"kind": "text", "title": ..., "text": ...}. Two or three blocks, tables with at most 4 columns, so that it reads on a phone.`}
- checks/checks.py, max 45 lines. One function check(R, S) that hands over a list of {"rule": the person's rule in their own words, "ok": True or False, "found": one short plain sentence on what it found, naming the place}. One entry for each of their rules under 3, none left out, each really tested by code. ${W ? `R["pieces"] is a list of {"title", "source": the piece's text, ${kind === "writing" ? `"text": what Claude wrote` : `"mark": "red", "look" or "ok", "why", "do"`}}. ${kind === "writing" ? `Also BAD = [...], a list with one short bad text for each rule, in the same order, that breaks exactly this rule. Each of them must turn its rule red.` : `Also one function red(text) that says in max 12 words why a piece crosses one of the person's red lines, or None. It must catch the traps in the material. And BAD = [...], a list with one short made up piece for each rule, in the same order, that crosses it: red() must answer to each.`}` : `R is what work(S) handed over. Compute the expected values again from S["data"], don't just trust R. Also one function spoil(n, R, S) that breaks rule number n (counted from 0) on purpose, by changing R or S in place, in the way it would most likely go wrong (an empty cell, a wrong sum, a row twice). After it, check(R, S) must say ok False for that rule. An empty cell is missing, never 0.`} Be careful that a rule doesn't go red for a harmless reason: look for whole words, allow for other ways to write a number.
- assets/form.json: {"title": the result's title, max 40 characters${W ? `, "headline": max 60 characters, with the placeholders {n}${kind === "judging" ? " for all pieces, {red} and {look}" : ""}, "sub": one plain sentence${kind === "judging" ? `, "block": a heading over the marked pieces` : ""}` : ""}}.${zh(a) ? "" : WORDS_ASK}

Python: standard library only, no network, no reading or writing of files, no input. It has to run at the first try: values from a .csv are strings, turn them into numbers with care.
${more || ""}
Answer in exactly this shape, nothing before or after it:
<card>{"sentence": "what the skill does, for a poster: starts with a verb in the third person, says my for the person, max 58 characters, in the language of their answers", "SKILL.md": "what this part holds, max 26 characters", "references": "same", "scripts": "same", "checks": "same", "assets": "same"}</card>
<file path="SKILL.md">
...
</file>
(one <file> for each file, in the order above)
<next>
three lines, each one thing that will most likely need changing once real data goes in, and why, the likeliest first. Max 18 words, for someone who doesn't read code: name what it is (your column names, the words for late, the tone), never a file, and say "your rules", not checks
</next>
<connect>
one to three lines, each one thing the skill needs from the person's own tools that this page can't reach, max 12 words, no file names
</connect>${a.more?.t ? `
<fourth>
one sentence, max 24 words, in the language of their answers, to them: what the skill does because of their fourth answer, and where in the result they can see it. Only what it really does with this data, no file names
</fourth>` : ""}`;
}

/* the answer -> files and the few words around them, or {bad}. The data stands beside it, in W.D */
function readMade(t, kind, mine){
  const files = Object.fromEntries(FILES(t)), tag = n => TAG(t, n), lines = s => s.split("\n").map(l => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim()).filter(Boolean).slice(0, 3);
  let c; try { c = JSON.parse(tag("card")); } catch { c = {}; }
  const need = ["SKILL.md", "references/my-rules.md", "scripts/work.py", "checks/checks.py", "assets/form.json", ...(kind === "writing" && !mine ? ["references/good-ones.md"] : [])], miss = need.filter(f => !files[f]?.trim()); if(miss.length) return {bad:`these files are missing: ${miss.join(", ")}`};
  for(const f of Object.keys(files)) if(!/^(SKILL\.md|references\/[\w-]+\.md|scripts\/work\.py|checks\/checks\.py|assets\/form\.json)$/.test(f)) delete files[f];
  for(const f of ["scripts/work.py", "checks/checks.py"]) if(UNSAFE.test(files[f])) return {bad:`${f} may not read files, use the network or start programs`};
  try { const g = JSON.parse(files["assets/form.json"]); if(typeof g !== "object" || !g) throw 0; } catch { return {bad:"assets/form.json is not valid JSON"}; }
  const txt = (x, m) => line1(x).slice(0, m); return {files, sentence:txt(c.sentence, 80).replace(/[.。]$/, "").replace(/^[A-Z](?=[a-z]+s\b)/, x => x.toLowerCase()), lines:Object.fromEntries(PARTS.map(p => [p, txt(c[p], 34)])), next:lines(tag("next")), connect:lines(tag("connect")), ...(tag("fourth") ? {more:txt(tag("fourth"), 260)} : {})};
}

/* ---------- the parts that hold the person's own words, always word for word ---------- */
/* whose words stand in which part: mine, example, or suggested (follows from the answers) */
function rowsFor(b){
  const m = b.made, k = m?.kind || b.kind, a = b.a || {}, main = k === "data" ? "count" : k ? "cares" : null, own = b.own || {}, L = m?.lines || {}, z = a.do && zh(a);
  const said = p => { const x = b.picks?.[p] === "own" ? own[p] : (b.extra || []).filter(x => x.part === p).at(-1); return x ? line1(x.says || x.label) : m?.said?.[p]; };
  const M = a.more?.t ? Object.keys(HOME).find(k => HOME[k] === a.more.part) : "", more = part => part === M ? line1(a.more.t) : ""; /* the fourth answer stands in the part it went to */
  const row = (part, q, x) => { const s = said(part), t = [x && line1(x.t.split("\n").join("; ")), more(part), s].filter(Boolean).join(". ").replace(/\.\. /g, ". "); return {part, q, t, said:s, whose:!t ? "" : s || x && x.from !== "example" ? "mine" : "example"}; };
  const sug = (part, q) => { const s = said(part), e = more(part); return s || e ? {part, q, t:[e, s].filter(Boolean).join(". ").replace(/\.\. /g, ". "), said:s, whose:"mine"} : {part, q, t:L[HOME[part]] || "", whose:L[HOME[part]] ? "suggested" : ""}; };
  return [row("plan", ASKQ.do, a.do), ...(main !== "count" ? [row("cares", ASKQ.slow, a.slow)] : [sug("cares", "Follows from my answers")]), ...(main === "count" ? [row("count", ASKQ.slow, a.slow)] : [sug("count", "Follows from my answers")]), row("refuses", ASKQ.right, a.right), sug("hands-over", "The form it comes in"),
    {part:"data", q:ASKQ.stuff, t:!a.stuff ? "" : a.stuff.from === "mine" ? KINDW[k].put : z ? "\u7de8\u51fa\u4f86\u7684\uff0c\u5148\u7df4\u7fd2" : "Made up, to practise on", whose:!a.stuff ? "" : a.stuff.from === "mine" ? "mine" : "example"}];
}
const nExamples = b => rowsFor(b).filter(r => r.whose === "example").length;
function ownFiles(b){
  const m = b.made; if(!m) return {}; const a = b.a, f = {...m.files}, R = rulesOf(a).join("; "), q = x => `"${x}"`, put = (p, line) => { if(f[p] && !f[p].includes(line)) f[p] = line + "\n" + f[p]; };
  f["SKILL.md"] = f["SKILL.md"].replace(/^(---\n[\s\S]*?\n---\n)?/, h => (h || "---\nname: my-skill\nversion: 1\n---\n") + (f["SKILL.md"].includes(`> ${ASKQ.do} ${q(line1(a.do.t))}`) ? "" : `\n> ${ASKQ.do} ${q(line1(a.do.t))}\n`));
  put("references/my-rules.md", `> ${m.kind === "data" ? ASKQ.right + " " + q(R) : ASKQ.slow + " " + q(line1(a.slow.t))}\n`);
  put("scripts/work.py", `# ${m.kind === "data" ? ASKQ.slow + " " + q(line1(a.slow.t)) : ASKQ.do + " " + q(line1(a.do.t))}`); put("checks/checks.py", `# ${ASKQ.right} ${q(R)}`);
  if(a.more?.t && a.more.part === "references") put("references/my-rules.md", `> ${line1(a.more.q)} ${q(line1(a.more.t))}`); if(a.more?.t && a.more.part === "scripts") put("scripts/work.py", `# ${line1(a.more.q)} ${q(line1(a.more.t))}`);
  try { f["assets/form.json"] = JSON.stringify({in_my_words:line1(a.do.t), ...(a.more?.t && a.more.part === "assets" ? {and_in_my_words:line1(a.more.t)} : {}), ...JSON.parse(f["assets/form.json"]), ...(wordsOf(a) ? {words:wordsOf(a)} : {})}, null, 1) + "\n"; } catch {}
  f["references/answers.md"] = `# My answers\n\nThis is where the skill comes from. "mine" is what I said, "suggested" follows from it, "example" is still an example: put mine in and it gets better.\n\n| part | question | answer | whose |\n|---|---|---|---|\n${rowsFor(b).map(r => `| ${r.part} | ${r.q} | ${line1(r.t) || "from your answers"} | ${r.whose || "suggested"} |`).join("\n")}\n${a.more?.t ? `| one more | ${line1(a.more.q)} | ${line1(a.more.t)} | mine |\n` : ""}`;
  if(a.stuff.from === "mine"){ if(m.kind === "writing") f["references/good-ones.md"] = `# Good ones I wrote\n\n${a.stuff.t.trim()}\n`; else f["data/pasted.txt"] = (m.pasted ?? a.stuff.t).trim() + "\n"; }
  if((m.first || m.touched) && f["data/about.md"]) f["data/about.md"] = f["data/about.md"].trim().split("\n").slice(0, 2).join("\n") + "\nChanged by me after that.\n";
  f["references/next-round.md"] = `# Next round\n\nA skill is built round by round. These places will most likely need changing once real data goes in. When one is done, take the line out. When none is left, raise the version in SKILL.md.\n\n${m.next.map((x, i) => `${i + 1}. ${line1(x)}`).join("\n")}\n\n## To connect in my own Claude\n\n${m.connect.map(x => "* " + line1(x)).join("\n")}\n`;
  return f;
}

/* 3. the person says what should be different: the data changes, the promise follows */
function tweakPrompt(b, W, said){
  const k = b.kind, f = W.D.files;
  return `Someone is building a small AI skill. ${theirs(S.job.title, b.side, b.a)}

This is the data it practises on:
${inTags(f)}
${W.promise ? `They were told what will come of it: "${W.promise.does} ${W.promise.out}"\n` : ""}
Now they looked at the data and say what should be different:
${said.map(t => `"""${t}"""`).join("\n")}

Change the data the way they mean it.
- What belongs together moves together: a total, the same thing in another file, a date that depends on another. The data has to stay believable, and what they asked for has to be plain to see.
- Everything else stays character for character, in the same order. Column names stay as they are, a new column gets a value in every row. A new file is fine when they ask for something that needs one (and to take one away, write <gone>data/its-name.csv</gone>): ${{data:"a .csv with the same columns as the others", writing:"one .txt for each text to answer", judging:"a .txt or a .csv"}[k]}.
- What is hidden in it on purpose stays hidden in it, unless their words are about just that. Put no other mistake in.
- ${f["data/about.md"] ? "data/about.md keeps exactly two lines: what was made up, then what is hidden and where. Hand it over only when a line isn't true any more." : "There is no data/about.md. Don't add one."}
- Do they ask for something the skill should do or show, and not for other data? Then change no file, and say in one line that this goes into the skill.
Nothing about health or medicine.

Answer in exactly this shape, nothing before or after it:
<said>one sentence, max 14 words, in the language of their words, to them: what is different now. No file names</said>
<file path="data/...">
the whole file
</file>
(one <file> for each file that changed, none that didn't)
${PROMISE}
The promise is for the data as it is now. Keep the old words wherever they are still true, and change only what has to change. Promise nothing new for a column, a row or a file they merely wanted to have in the data: only when their words say what they want to see come out.`;
}
function readTweak(t, old){
  const f = Object.fromEntries(FILES(t).filter(([k, x]) => DATAF.test(k) && x.trim() && (k !== "data/about.md" || old[k] != null)).slice(0, 9)), said = line1(TAG(t, "said")).slice(0, 220);
  if(!said) return {bad:"there is no <said>"}; if(f["data/about.md"]) f["data/about.md"] = f["data/about.md"].trim().split("\n").filter(l => l.trim()).slice(0, 2).join("\n") + "\n";
  const gone = [...t.matchAll(/<gone>\s*(data\/[\w.-]+)\s*<\/gone>/g)].map(m => m[1]).filter(k => old[k] != null && k !== "data/about.md" && !f[k]); if(!dataIn({...old, ...f}).some(k => !gone.includes(k))) return {bad:"no data would be left"};
  if(Object.entries(f).some(([k, x]) => /\.csv$/.test(k) && csvIn(x).some((r, _, R) => r.length !== R[0].length))) return {bad:"a .csv has rows of different length"};
  return {files:f, gone, said, promise:readPromise(t)};
}

/* 4. does this skill still fit? Looked at each time, on this skill and this change. No rule on the page decides it */
function fitPrompt(b, W, skill){
  const K = [...new Set([...Object.keys(W.base), ...Object.keys(W.D.files)])].filter(k => W.base[k] !== W.D.files[k]), pick = f => Object.fromEntries(K.filter(k => f[k] != null).map(k => [k, f[k]]));
  return `Someone is building a small AI skill. ${theirs(S.job.title, b.side, b.a)}

The skill, as it is:
${inTags(skill)}

How it runs: ${HOWDATA} scripts/run.py calls ${b.kind === "data" ? "work(S), then check(R, S)" : `prepare(S), which cuts the pieces. Claude then works on each piece, going by the files, and check(R, S) looks at the result`}. S = {"data": {...}, "form": ...}.${b.kind === "data" ? ` Kinds of block: table, bars, list, text.` : ""}

${K.length ? `It was written for this data:\n${inTags(pick(W.base)) || "(this file wasn't there)"}\n\nThe person changed it. Now it is:\n${inTags(pick(W.D.files)) || "(this file is gone)"}\n${Object.keys(W.D.files).filter(k => !K.includes(k)).length ? `\nUnchanged: ${Object.keys(W.D.files).filter(k => !K.includes(k)).join(", ")}\n` : ""}` : `The data didn't change.\n`}
What they said: ${(W.words || []).map(t => `"""${t}"""`).join(" ") || "nothing, they changed values by hand"}
${W.promise ? `What they were told will come out now: """${W.promise.out}"""\n` : ""}
Does the skill have to change too? There is no rule for this. A new column may mean nothing to one skill and everything to another, and so may a single new value. Go through this skill's own files in your head with the new data, line by line, and look at what this person needs it for.
It has to change when, left as it is, it would fail, read something wrong, say something that isn't true, leave out what they said they want to see, or not do what their words ask of it.
It doesn't have to when it runs as it is and what comes out is still right. Something they only wanted to have in the data doesn't have to show up in the result. Then leave the skill alone: don't improve it.

Answer in exactly this shape, nothing before or after it. First this line:
<fit>{"update": true or false, "why": "..."}</fit>
"why": one sentence, max 18 words, in the language of their answers, for someone who doesn't read code: name what changed, and say what this skill does with it. No file names, no word like script or function.
Only when "update" is true, the changes follow, as few as you can, because the person is waiting. The skill has to work this out from the data, not hold the answer. Every rule of theirs stays, and can still go red. Standard library only, no reading or writing of files, no network.
Each change like this, "old" word for word as it stands in the file, whole lines, and only once in it:
<edit path="scripts/work.py">
<old>
...
</old>
<new>
...
</new>
</edit>
Only where nearly all of a file changes, write it whole instead: <file path="...">...</file>`;
}
const readFitLine = t => { const j = J1(TAG(t, "fit")); return j && typeof j.update === "boolean" && j.why ? {update:j.update, why:line1(j.why).slice(0, 260)} : null; };
function readFit(t, skill){
  const v = readFitLine(t); if(!v) return {bad:"there is no <fit> line"}; if(!v.update) return {...v, files:{}};
  const f = Object.fromEntries(FILES(t).filter(([k, x]) => skill[k] != null && !k.startsWith("data/") && x.trim() && x.trim() !== skill[k].trim()));
  for(const [, k, a, z] of t.matchAll(/<edit path="([^"]+)">\s*<old>\r?\n?([\s\S]*?)\r?\n?<\/old>\s*<new>\r?\n?([\s\S]*?)\r?\n?<\/new>\s*<\/edit>/g)){ const x = f[k] ?? skill[k]; if(x == null || !a.trim() || x.split(a).length !== 2) return {bad:`the "old" text of a change in ${k} doesn't stand there exactly once. Write that file whole instead`}; f[k] = x.replace(a, () => z); } if(!Object.keys(f).length) return {bad:"it says the skill has to change, but no changed file follows"};
  if(Object.values(f).some(x => UNSAFE.test(x))) return {bad:"the skill may not read files, use the network or start programs"}; if(f["assets/form.json"] && !J1(f["assets/form.json"])) return {bad:"assets/form.json is not valid JSON"}; return {...v, files:f};
}

/* 5. what was said would come out, held against what came out */
function sawPrompt(b, promise, result, now){
  return `Before a small AI skill ran, its owner was told what would come out. Then it ran. Hold the one against the other. Be strict and honest: only what stands in the result counts, not what was meant. If the result is better or simply different, it still isn't what was said.
Told: """${promise.does} ${promise.out}${b.a.more?.t && b.made?.more && !b.made.touched ? ` Because they said "${b.a.more.t}": ${b.made.more}` : ""}"""
${now ? `After that they changed the data themselves: ${now}\n` : ""}The result:
"""
${result.slice(0, 7000)}
"""
"yes" when everything that was said would come out is there, "partly" when a part is, "no" when it isn't.
Answer with JSON only: {"kept": "yes, partly or no", "says": "one sentence, max 24 words, in the language of the result: where in the result it stands, or what came out instead"}`;
}

/* ---------- Claude's half: words and judgement, going by the finished files ---------- */
const HALF = /^(SKILL\.md|references\/(?!answers|next-round)[\w-]+\.md|assets\/form\.json)$/;
function halfPrompt(files, pieces, kind){
  return `Below is an AI skill, a folder of files, and the pieces it has to work on. Follow the skill exactly, as if the person had just called it. You can't run anything here: the script has already cut the pieces, so only do your own part of the work, for every piece, in the same order.
${Object.keys(files).filter(f => HALF.test(f)).map(f => `<file path="${f}">\n${files[f]}</file>`).join("\n")}
<pieces>
${JSON.stringify(pieces, null, 1)}
</pieces>
Use only facts from the pieces and the files. ${kind === "writing" ? "Write in the language of the piece it answers, or in the language of the skill where it says so." : `"why" is one or two plain sentences, max 30 words. "do" is the better wording or the next step, max 40 words, empty when the mark is ok. Judge honestly: most pieces are fine, unless the rules say otherwise.`}
Answer with JSON only: {"pieces": [${kind === "writing" ? `{"text": "the finished text"}` : `{"mark": "red, look or ok", "why": "...", "do": "..."}`}, ... ${pieces.length} in all]}`;
}
if(typeof module !== "undefined") module.exports = {dataPrompt, readData, makePrompt, readMade, tweakPrompt, readTweak, fitPrompt, readFit, readFitLine, sawPrompt, ownFiles, halfPrompt, KINDW, rowsFor};
