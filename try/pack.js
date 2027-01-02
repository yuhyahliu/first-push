/* A whole skill as one text, and back. The same file runs on the page (pack) and on the small site (unpack, zip).
   Every file stands under a line with its number, size, checksum, way of writing and path, so a cut-off or edited paste is always noticed.
   Pack.pack(files, about) -> text.   Pack.unpack(text) -> {files, about, name} or {problem, say, file} */
const Pack = (() => {
  const START = "AI SKILL PACK 1", enc = new TextEncoder();
  const TAB = Array.from({length:256}, (_, n) => { for(let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crcOf = u => { let c = ~0; for(const x of u) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; }, hex = n => n.toString(16).padStart(8, "0"), sum = t => hex(crcOf(enc.encode(t)));
  const whole = t => t.toWellFormed ? t.toWellFormed() : t.replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, "\ufffd");
  /* a line of the skill that looks like one of ours gets a backslash in front, and so does one that starts with a backslash */
  const LOOKS = /^(\\|=== |AI SKILL PACK )/gm, hide = t => t.replace(LOOKS, "\\$1"), show = t => t.replace(/^\\/gm, "");
  /* what a paste box would change: lone carriage returns and invisible signs. A file with any of them is written with escapes */
  const ODD = /[\0-\x08\x0b-\x1f\x7f-\x9f\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/;
  const esc = t => t.replace(/\\/g, "\\\\").replace(new RegExp(ODD.source, "g"), c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")), unesc = t => t.replace(/\\(\\|u[0-9a-f]{4})/g, (_, x) => x === "\\" ? "\\" : String.fromCharCode(parseInt(x.slice(1), 16)));
  const write = t => { if(!ODD.test(t)) return ["plain", hide(t)]; const u = t.replace(/\r\n/g, "\n"); if(!ODD.test(u) && u.replace(/\n/g, "\r\n") === t) return ["windows", hide(u)]; return ["escaped", hide(esc(t))]; };
  const read = (how, t) => { t = show(t); return how === "windows" ? t.replace(/\n/g, "\r\n") : how === "escaped" ? unesc(t) : t; };
  const nameOf = files => /^name:[ \t]*["']?([^\r\n"']+)/m.exec(/^\ufeff?---\r?\n([\s\S]*?)\r?\n---/.exec(files["SKILL.md"] || "")?.[1] || "")?.[1].trim() || "";

  function pack(files, about = {}){
    const list = Object.entries(files), a = whole(JSON.stringify(about)), body = [];
    list.forEach(([p, t], i) => { if(typeof t !== "string") throw new Error(p + " isn't text"); if(/[\r\n]/.test(p)) throw new Error("a path with a line break"); t = whole(t); const [how, w] = write(t), u = enc.encode(t); body.push(`=== FILE ${i + 1}/${list.length} | ${u.length} | ${hex(crcOf(u))} | ${how} | ${p}`, w); });
    const b = body.join("\n");
    return `${START} | ${list.length} files | ${nameOf(files).replace(/\s*\|\s*/g, " ") || "skill"}\nThis is a whole AI skill in one text. Paste all of it, down to the last line, without changing anything.\nabout ${sum(a)} ${a}\n${b}\n=== END | ${list.length} files | ${sum(b)}\n`;
  }

  function one(L){ /* the lines from one start line on */
    const n = +/\| (\d+) files \|/.exec(L[0])?.[1], end = L.findIndex(l => /^=== END \| \d+ files \| [0-9a-f]{8}$/.test(l)), no = (problem, say, file) => ({problem, say, file});
    const heads = L.map((l, i) => [i, /^=== FILE (\d+)\/(\d+) \| (\d+) \| ([0-9a-f]{8}) \| (plain|windows|escaped) \| (.+)$/.exec(l)]).filter(x => x[1] && (end < 0 || x[0] < end));
    if(end < 0) return no("cut", `The end is missing. ${heads.length} of ${n || "its"} files arrived, the last one maybe not whole. Copy it again and paste all of it.`);
    const a = /^about ([0-9a-f]{8}) (.*)$/.exec(L[2] || ""); let about; try { if(sum(a[2]) !== a[1]) throw 0; about = JSON.parse(a[2]); } catch { return no("changed", "The first lines were changed on the way. Copy it again and paste it as it is."); }
    const files = Object.create(null);
    for(let k = 0; k < n; k++){
      const h = heads.find(x => +x[1][1] === k + 1), at = heads.indexOf(h); if(!h) return no("cut", `File ${k + 1} of ${n} is missing. Copy it again and paste all of it.`);
      const t = read(h[1][5], L.slice(h[0] + 1, heads[at + 1]?.[0] ?? end).join("\n")), u = enc.encode(t), p = h[1][6];
      if(u.length !== +h[1][3] || hex(crcOf(u)) !== h[1][4]) return no("changed", `${p} isn't the same as when it was copied. Copy the skill again and paste it as it is.`, p);
      if(p in files) return no("changed", `${p} is in there twice. Copy the skill again.`, p); files[p] = t;
    }
    if(heads.length !== n) return no("changed", "There are more files in it than it says. Copy the skill again and paste it as it is.");
    const b = L.slice(heads[0]?.[0] ?? end, end).join("\n"); if(sum(b) !== L[end].slice(-8)) return no("changed", "Something between the files was changed on the way. Copy the skill again and paste it as it is.");
    return {files:{...files}, about:about && typeof about === "object" && !Array.isArray(about) ? about : {}, name:nameOf(files), sum:L[end].slice(-8) + a[1]};
  }
  function unpack(text){
    const t = String(text).replace(/\r\n?/g, "\n"), L = t.split("\n"), at = L.flatMap((l, i) => l.trimStart().startsWith(START + " |") ? [i] : []);
    if(!t.trim()) return {problem:"empty", say:"There is nothing in the box yet."};
    if(!at.length) return L.some(l => l.startsWith("=== FILE ") || l.startsWith("=== END ")) ? {problem:"cut", say:"The beginning is missing. Copy the skill again and paste all of it."} : {problem:"other", say:/^\s*---\n[\s\S]*?name:/.test(t) ? "This is one file of a skill, not the whole skill. Copy it once more on the page where you built it, then paste it here." : "This isn't a skill. Copy it once more on the page where you built it, then paste it here."};
    const R = at.map((i, k) => { const x = L.slice(i, at[k + 1]); x[0] = x[0].trimStart(); return one(x); }), ok = R.filter(r => r.files);
    if(new Set(ok.map(r => r.sum)).size > 1) return {problem:"two", say:"There are two skills in the box. Empty it and paste one."};
    return ok[0] || R.at(-1);
  }

  /* a zip without compression, enough for a folder of text */
  function zip(files, top, when = new Date()){
    const le = (n, b) => Array.from({length:b}, (_, i) => (n >>> (8 * i)) & 255), time = when.getHours() << 11 | when.getMinutes() << 5 | when.getSeconds() >> 1, day = (when.getFullYear() - 1980) << 9 | (when.getMonth() + 1) << 5 | when.getDate(), out = [], dir = []; let at = 0, count = 0;
    for(const [p, text] of Object.entries(files)){
      const n = enc.encode((top ? top + "/" : "") + p), u = enc.encode(text), h = [...le(20, 2), ...le(0x800, 2), ...le(0, 2), ...le(time, 2), ...le(day, 2), ...le(crcOf(u), 4), ...le(u.length, 4), ...le(u.length, 4), ...le(n.length, 2), ...le(0, 2)];
      out.push(new Uint8Array([...le(0x04034b50, 4), ...h]), n, u); dir.push(new Uint8Array([...le(0x02014b50, 4), ...le(20, 2), ...h, ...le(0, 2), ...le(0, 2), ...le(0, 2), ...le(0, 4), ...le(at, 4)]), n); at += 30 + n.length + u.length; count++;
    }
    const size = dir.reduce((s, x) => s + x.length, 0), all = [...out, ...dir, new Uint8Array([...le(0x06054b50, 4), ...le(0, 4), ...le(count, 2), ...le(count, 2), ...le(size, 4), ...le(at, 4), 0, 0])], z = new Uint8Array(all.reduce((s, x) => s + x.length, 0)); let i = 0; for(const x of all){ z.set(x, i); i += x.length; } return z;
  }
  return {pack, unpack, zip, nameOf, START};
})();
if(typeof module !== "undefined") module.exports = Pack;
