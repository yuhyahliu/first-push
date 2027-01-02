/* The skill's side: loads the prepared cases, applies a person's changes to the real files, runs the skill's own Python, asks the person's Claude, packs the folder. */
const cap = {}; /* sample, db, downloads: null when this view can't run them */
const useCap = n => cap[n] ??= (async () => { try { return window.claude?.use ? await Promise.race([claude.use(n), new Promise(r => setTimeout(r, 20000, null))]) : null; } catch { return null; } })();

const CASES = {}, files_ = {}, runs_ = {}; let JOBDATA = null;
async function getJSON(u){ const r = await fetch(u); if(!r.ok) throw new Error(u + " " + r.status); return r.json(); }
async function loadCases(){ const [j, d, st, rd] = await Promise.all([getJSON("cases/cases.json"), getJSON("cases/next-skill/job-data.json"), getJSON("cases/own-skill/starts.json"), getJSON("cases/own-skill/ready.json")]); STARTS_ = st; READY_ = rd; JOBDATA = d; for(const c of j.cases) CASES[c.id] = c; return CASES; }
const skillFiles = id => files_[id] ??= getJSON(`cases/${id}/skill.json`).catch(e => { delete files_[id]; throw e; });
/* the prepared runs share one style sheet, so that they stay small */
async function wholePage(id, h){ const f = await skillFiles(id); return h.replace("{{STYLE}}", () => f["assets/style.css"]); }
const caseRuns = (id, who) => runs_[who] ??= getJSON(`cases/${id}/runs-${who}.json`).catch(e => { delete runs_[who]; throw e; });

/* the folder as this person has it: the prepared files, their own data, their decisions line by line, then what they added in their own words.
   lost: wishes that no longer fit, each left out whole. miss: decisions whose line isn't there */
async function folderOf(id, b){
  const f0 = await skillFiles(id), f = {...f0, ...(b.data?.files || {}), ...(b.data && OWN[id].files ? OWN[id].files(b.data, f0) : {}), ...(id === OWNID ? ownFiles(b) : {})}, changed = {}, lost = [], miss = [];
  if(id === "weekly-rivals" && b.who === "compete") f["references/what-matters.md"] = f["references/what-matters.md"].replace(/(\|\s*i_am\s*\|)[^|]*\|/, (_, a) => `${a} someone who competes with them |`);
  for(const d of CASES[id].decisions){
    const e = editOf(id, b, d.id); if(!e) continue;
    for(const x of [].concat(e)) { const t = f[x.file]; if(t == null || !t.includes(x.before)){ miss.push(d.id); continue; } f[x.file] = t.replace(x.before, () => x.after); (changed[x.file] ||= []).push(x); }
  }
  for(const [file, a, z] of [...(b.data?.tune || []), ...(b.data && OWN[id].tune?.(b.data) || [])]) if(f[file]?.includes(a)) f[file] = f[file].split(a).join(z);
  for(const w of new Set((b.extra || []).map(x => x.w))){
    const g = {}, es = b.extra.filter(x => x.w === w).flatMap(x => x.edit); if(!es.every(x => { const t = g[x.file] ?? f[x.file]; if(t == null || !t.includes(x.before)) return false; g[x.file] = t.replace(x.before, () => x.after); return true; })){ lost.push(w); continue; }
    Object.assign(f, g); for(const x of es) (changed[x.file] ||= []).push(x);
  }
  return {files:f, changed, lost, miss};
}
function editOf(id, b, dec){ const p = b.picks[dec]; if(!p) return null; if(p === "own") return b.own?.[dec]?.edit || null; const d = CASES[id].decisions.find(d => d.id === dec); return d.options.find(o => o.n === p)?.edit || null; }

/* Python, in a worker; on the page itself when a worker isn't allowed */
const Py = (() => {
  let worker, n = 0, onPage; const jobs = new Map(), base = new URL("py/", location.href).href;
  const fail = m => { for(const j of jobs.values()) j.no(new Error(m)); jobs.clear(); worker?.terminate(); worker = null; };
  const inWorker = (job, ms) => new Promise((ok, no) => {
    if(!worker){ worker = new Worker("pycore.js"); worker.onmessage = e => { const j = jobs.get(e.data.id); if(!j) return; jobs.delete(e.data.id); clearTimeout(j.t); e.data.fail ? j.no(new Error(e.data.fail)) : j.ok(e.data.res); }; worker.onerror = e => fail(e.message || "worker"); }
    const id = ++n; jobs.set(id, {ok, no, t:setTimeout(() => fail("too slow"), ms)}); worker.postMessage({id, base, job});
  });
  const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.append(s); });
  let started = false;
  return {warm(){ if(!onPage) inWorker(null, 120000).then(() => { started = true; }).catch(() => {}); }, async run(job){
    if(!onPage){ try { const r = await inWorker(job, started ? 60000 : 120000); started = true; return r; } catch(e){ if(started) throw e; } }
    onPage ||= (async () => { await script("py/stdlib.js"); await script("py/pyodide.js"); await script("pycore.js"); return makePy(base); })(); onPage.catch(() => { onPage = null; });
    return (await onPage).run(job);
  }};
})();

/* run the skill's own scripts on this person's folder: {html, json} */
async function runSkill(id, b){
  if(id === OWNID) return runOwn(b);
  const {files} = await folderOf(id, b), f = {...files};
  const res = await Py.run({root:"/skill/" + id, files:f, script:"scripts/run.py", args:[], read:["out/result.html", "out/result.json"]});
  if(res.err) throw new Error(res.err);
  return {html:res.files["out/result.html"], json:JSON.parse(res.files["out/result.json"] || "null")};
}

/* the person's own Claude */
async function askClaude(prompt, {json = false, search = false, signal, onText, tier = "complex", effort} = {}){
  const s = await useCap("sample"); if(!s) throw {code:"none"};
  const o = {modelTier:tier, ...(effort ? {effort} : {}), signal, ...(onText ? {onText} : {})};
  if(search){ const l = await s.limits?.().catch(() => null); if(!l?.webSearch) throw {code:"nosearch"}; o.webSearch = true; }
  const r = await s(prompt, o), t = r.text || "";
  if(!json) return {text:t.trim(), sources:r.sources || []};
  const a = t.indexOf("{"), z = t.lastIndexOf("}"); if(a < 0 || z < a) throw {code:"shape"};
  try { return {value:JSON.parse(t.slice(a, z + 1)), sources:r.sources || []}; } catch { throw {code:"shape"}; }
}
const whyNot = e => ({none:"This needs your own Claude. Open the page on claude.ai, signed in.", not_granted:"Claude wasn't allowed to answer on this page. Try again and choose Allow.", nosearch:"Your Claude can't search the web from here.", rate_limited:"Your Claude is at its limit for now. Try again later."})[e?.code] || "That didn't come back usable. Try again, or say it another way.";

/* a zip without compression, enough for a folder of text */
function zip(files){
  const enc = new TextEncoder(), tab = Array.from({length:256}, (_, n) => { for(let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = u => { let c = ~0; for(const x of u) c = tab[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; }, le = (n, b) => Array.from({length:b}, (_, i) => (n >>> (8 * i)) & 255);
  const d = new Date(), time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, day = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
  const out = [], dir = []; let at = 0, count = 0;
  for(const [name, text] of Object.entries(files)){
    const n = enc.encode(name), u = enc.encode(text), h = [...le(20, 2), ...le(0x800, 2), ...le(0, 2), ...le(time, 2), ...le(day, 2), ...le(crc(u), 4), ...le(u.length, 4), ...le(u.length, 4), ...le(n.length, 2), ...le(0, 2)];
    out.push(new Uint8Array([...le(0x04034b50, 4), ...h]), n, u); dir.push(new Uint8Array([...le(0x02014b50, 4), ...le(20, 2), ...h, ...le(0, 2), ...le(0, 2), ...le(0, 2), ...le(0, 4), ...le(at, 4)]), n);
    at += 30 + n.length + u.length; count++;
  }
  const size = dir.reduce((s, x) => s + x.length, 0);
  return new Blob([...out, ...dir, new Uint8Array([...le(0x06054b50, 4), ...le(0, 4), ...le(count, 2), ...le(count, 2), ...le(size, 4), ...le(at, 4), 0, 0])], {type:"application/zip"});
}
async function saveFile(name, blob){ const d = await useCap("downloads"); if(!d) return "none"; try { await d.save({filename:name, data:blob}); return "ok"; } catch { return "no"; } }
