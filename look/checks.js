/* What the small site lets in, and what it shows a person before it becomes public. The same file runs in the browser and on the server, and the server has the last word. */
const Checks = (() => {
  const MAX = {files:60, file:400e3, all:1e6, text:2.4e6}, KINDS = /\.(md|txt|csv|tsv|json|ya?ml|toml|xml|py|js|mjs|ts|sh|css|html|svg)$/i, enc = new TextEncoder(), size = t => enc.encode(t).length;
  function badPath(p){
    if(p.length > 120 || p !== p.normalize("NFC") || !/^[\p{L}\p{N}_\-. ()+/]+$/u.test(p)) return "has a name that isn't allowed";
    const s = p.split("/"); if(s.length > 6 || s.some(x => !x || x.startsWith(".") || x.endsWith(".") || x !== x.trim() || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(x))) return "has a name that isn't allowed";
    return KINDS.test(p) || /^LICEN[CS]E$/.test(p) ? "" : "isn't a kind of file this site takes. It takes text files only";
  }
  /* the head of SKILL.md: its name and what it does */
  function head(files){
    const h = /^\ufeff?---\r?\n([\s\S]*?)\r?\n---/.exec(files["SKILL.md"] || "")?.[1] || "", L = h.split(/\r?\n/), at = L.findIndex(l => /^description:/.test(l)); let d = at < 0 ? "" : L[at].slice(12).trim();
    if(at >= 0){ if(/^[>|][+-]?$/.test(d)) d = ""; for(let i = at + 1; i < L.length && /^\s+\S/.test(L[i]); i++) d += " " + L[i].trim(); } const q = v => v.trim().replace(/^"([\s\S]*)"$|^'([\s\S]*)'$/, (_, a, b) => a ?? b).trim();
    return {name:q(/^name:(.*)$/m.exec(h)?.[1] || ""), description:q(d)};
  }
  /* reasons it can't be published at all */
  function refuse(files){
    const P = Object.keys(files), low = new Set(), h = head(files);
    if(!("SKILL.md" in files)) return "SKILL.md is missing. Without it this isn't a skill.";
    if(P.length > MAX.files) return `It has ${P.length} files. Up to ${MAX.files} fit.`;
    for(const p of P){ const b = badPath(p); if(b) return `${p.slice(0, 80)} ${b}.`; const l = p.toLowerCase(); if(low.has(l)) return `${p} is in there twice.`; low.add(l); if(size(files[p]) > MAX.file) return `${p} is too big. Up to 400 KB for each file.`; if(files[p].includes("\0")) return `${p} isn't a text file.`; }
    for(const l of low) for(const m of low) if(m.startsWith(l + "/")) return `${l} is a file and a folder at the same time.`;
    if(P.reduce((s, p) => s + size(files[p]), 0) > MAX.all) return "It is too big. Up to 1 MB in all.";
    if(!/^[\p{L}\p{N}][\p{L}\p{N}_ -]{0,63}$/u.test(h.name)) return "SKILL.md doesn't say the skill's name in its first lines."; if(!h.description) return "SKILL.md doesn't say what the skill does in its first lines.";
    return "";
  }
  const luhn = s => { let n = 0; [...s.replace(/\D/g, "")].reverse().forEach((c, i) => { let d = +c; if(i % 2) d = d * 2 > 9 ? d * 2 - 9 : d * 2; n += d; }); return n % 10 === 0; };
  /* hard: can only be blanked. The others are shown, and the person says keep or blank */
  const LOOK = [
    ["a private key", 1, /-----BEGIN [A-Z ]*PRIVATE KEY-----(?:[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----)?/g],
    ["a key to an account", 1, /\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|AIza[\w-]{35}|xox[abprs]-[\w-]{10,}|glpat-[\w-]{20,}|[rs]k_live_\w{16,}|eyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,})/g],
    ["a password in an address", 1, /\bhttps?:\/\/[^\s\/:@"'<>]+:[^\s\/@"'<>]+@[^\s"'<>]+/g],
    ["a password or key", 1, /(?:pass(?:word|wd)|\bpwd|secret|api[_-]?key|access[_-]?token|密碼|密码)["']?\s*[:=：]\s*(?:"[^"\s]{6,}"|'[^'\s]{6,}'|(?![\w.]*\()(?=[^\s,;|]*\d)[^\s,;|"'(){}]{6,})/gi],
    ["a card number", 1, /(?<![\d.-])\d(?:[ -]?\d){12,18}(?![\d.-])/g, s => luhn(s) && !/^(\d)\1+$/.test(s.replace(/\D/g, ""))],
    ["an ID number", 1, /(?<![A-Za-z0-9])[A-Z][12]\d{8}(?![A-Za-z0-9])/g],
    ["an e-mail address", 0, /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, s => !/@(?:[\w-]+\.)*example(?:\.\w+)?$/i.test(s) && !/\.(png|jpg|svg)$/i.test(s)],
    ["a phone number", 0, /(?<![\w.+-])(?:\+\d{1,3}[ -]?(?:\(?\d{1,4}\)?[ -]?){2,4}\d{2,4}|\(0?\d{2,3}\) ?\d{3,4}[ -]\d{3,4}|09\d{2}[ -]?\d{3}[ -]?\d{3}|0\d{1,2}-\d{3,4}-\d{3,4}|\d{3}-\d{3}-\d{4})(?![\w-])/g, s => { const n = s.replace(/\D/g, "").length; return n >= 9 && n <= 15; }]];
  function find(files){
    const got = new Map();
    for(const [p, t] of Object.entries(files)) for(const [what, hard, re, ok] of LOOK) for(const m of t.matchAll(re)){ const s = m[0]; if(ok && !ok(s)) continue; const x = got.get(s) || {hit:s, what, hard:!!hard, at:[]}; if(!got.has(s)) got.set(s, x); x.at.push({file:p, line:t.slice(0, m.index).split("\n").length}); }
    return [...got.values()].sort((a, z) => z.hard - a.hard);
  }
  const GONE = "[removed]", blank = (files, hits) => { const L = [...hits].sort((a, z) => z.length - a.length), go = v => typeof v === "string" ? L.reduce((t, h) => t.split(h).join(GONE), v) : Array.isArray(v) ? v.map(go) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, go(x)])) : v; return go(files); };

  /* what comes with the files: only what the card and the page use, each cut to size. Nothing else is kept */
  const line = (s, n) => typeof s === "string" ? s.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069\s]+/g, " ").trim().slice(0, n) : "", num = v => Math.max(0, Math.min(100, Math.round(+v) || 0)), PARTS = ["SKILL.md", "references", "scripts", "checks", "assets"];
  function tidy(a){
    const c = a?.card || {}, k = ["metro", "compass", "hexagon"].includes(c.kind) ? c.kind : "metro", o = {kind:k, title:line(c.title, 40) || "My AI skill", sentence:line(c.sentence, 90), name:line(c.name, 28), lines:Object.fromEntries(PARTS.map(p => [p, line(c.lines?.[p], 60)])), invite:"Your first push"};
    if(k === "hexagon"){ if(!Array.isArray(c.rows) || c.rows.length !== 6) o.kind = "metro"; else { o.rows = c.rows.map(r => ({side:line(r?.side, 40), skill:line(r?.skill, 40), pct:num(r?.pct)})); if(Array.isArray(c.now) && c.now.length === 6) o.now = c.now.map(v => Math.max(.06, Math.min(1, +v || 0))); } }
    return {card:o, tell:line(a?.tell, 200)};
  }
  return {MAX, badPath, head, refuse, find, blank, tidy, GONE, size};
})();
if(typeof module !== "undefined") module.exports = Checks;
