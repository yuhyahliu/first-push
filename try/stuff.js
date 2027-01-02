/* What the third skill practises on: laid open before it runs, a figure or a line can be changed, and it stands beside the result afterwards. */
const dataIn = f => Object.keys(f).filter(k => k.startsWith("data/") && k !== "data/about.md");
const nameIn = k => k === "data/pasted.txt" ? "The piece you put in" : cap1(k.slice(5).replace(/\.\w+$/, "").replace(/[_-]+/g, " ").replace(/\b(nda|kpi|faq|crm|sla|rfp|sku)\b/gi, x => x.toUpperCase()));
function csvIn(t){ const out = [[]]; let v = "", q = false; const end = () => { out.at(-1).push(v); v = ""; };
  for(let i = 0; i < t.length; i++){ const c = t[i]; if(q){ if(c === '"'){ if(t[i + 1] === '"'){ v += c; i++; } else q = false; } else v += c; } else if(c === '"' && !v) q = true; else if(c === ",") end(); else if(c === "\n"){ end(); out.push([]); } else if(c !== "\r") v += c; }
  end(); return out.filter(r => r.length > 1 || r[0]); }
const csvOut = R => R.map(r => r.map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(",")).join("\n") + "\n";
/* a table where it is one, lines of text otherwise. A .json is shown, not changed */
function gridIn(k, t){
  if(/\.csv$/.test(k)) return csvIn(t); if(!/\.json$/.test(k)) return null;
  try { let j = JSON.parse(t); if(!Array.isArray(j)) j = [j]; const c = [...new Set(j.flatMap(x => Object.keys(x)))]; return [c, ...j.map(x => c.map(y => typeof x[y] === "object" && x[y] ? JSON.stringify(x[y]) : String(x[y] ?? "")))]; } catch { return null; }
}
/* what differs between two versions of one file. Rows are matched by what stands in them, columns by their name, so a new row or column doesn't make all that follows look changed */
const wordsIn = t => new Set(t.toLowerCase().match(/[a-z0-9]+|[\u3040-\u9fff\uac00-\ud7af]/g) || []);
function pairUp(A, Z, like){ /* for each row of Z its row in A, or -1 */
  const to = Z.map(() => -1), used = new Set(), same = x => JSON.stringify(x), at = new Map(); A.forEach((x, i) => { const k = same(x); at.has(k) ? at.get(k).push(i) : at.set(k, [i]); });
  Z.forEach((x, i) => { const l = at.get(same(x)); if(l?.length){ to[i] = l.shift(); used.add(to[i]); } });
  const C = []; Z.forEach((x, i) => { if(to[i] < 0) A.forEach((y, j) => { if(!used.has(j)){ const s = like(y, x); if(s > 0) C.push([s - Math.abs(i - j) * .001, i, j]); } }); });
  for(const [, i, j] of C.sort((p, q) => q[0] - p[0])) if(to[i] < 0 && !used.has(j)){ to[i] = j; used.add(j); } return {to, gone:A.length - used.size};
}
function diffIn(k, a, z){ /* {cell:{"r,c":{was} or {neu}}, rows:new ones, cols:new ones, gone} for a table (r from 1) or for lines (r from 0, c 0) */
  const cell = {}, A = a == null ? null : gridIn(k, a), Z = gridIn(k, z); if(a == null) return {cell, rows:[], cols:[], gone:0, neu:true};
  if(A && Z){ const old = Z[0].map(h => A[0].indexOf(h)), cols = old.flatMap((o, c) => o < 0 ? [c] : []), pick = r => old.filter(o => o >= 0).map(o => r[o] ?? ""), Z2 = Z.slice(1).map(r => r.filter((_, c) => old[c] >= 0)), A2 = A.slice(1).map(pick), n = A2[0]?.length || 0;
    /* a name says more about which row it is than a number, and a value every row shares says nothing */
    const weigh = Array.from({length:n}, (_, i) => { const v = A2.map(r => r[i]), u = new Set(v).size; return (u - 1) / Math.max(1, v.length - 1) * (v.some(x => x && !/^[\d.,%$€£+\s-]+$/.test(x)) ? 4 : 1) + .01; }), all = weigh.reduce((a, x) => a + x, 0);
    const {to, gone} = pairUp(A2, Z2, (x, y) => { const s = x.reduce((a, v, i) => a + (v && v === y[i] ? weigh[i] : 0), 0) / (all || 1); return s >= .3 ? s : 0; }), rows = [];
    Z.slice(1).forEach((r, i) => { if(to[i] < 0){ rows.push(i + 1); r.forEach((_, c) => cell[`${i + 1},${c}`] = {neu:1}); return; } r.forEach((v, c) => { if(old[c] < 0) cell[`${i + 1},${c}`] = {neu:1}; else { const w = A[to[i] + 1][old[c]] ?? ""; if(w !== v) cell[`${i + 1},${c}`] = {was:w}; } }); });
    return {cell, rows, cols, gone, lost:A[0].filter(h => !Z[0].includes(h))}; }
  const L = t => t.trimEnd().split("\n"), X = L(a), Y = L(z), {to, gone} = pairUp(X, Y, (x, y) => { if(!x.trim() || !y.trim()) return 0; const p = wordsIn(x), q = wordsIn(y), n = [...p].filter(w => q.has(w)).length / Math.max(1, Math.min(p.size, q.size)); return n >= .45 ? n : 0; }), rows = [];
  Y.forEach((v, r) => { if(!v.trim()) return; if(to[r] < 0){ rows.push(r); cell[`${r},0`] = {neu:1}; } else if(X[to[r]] !== v) cell[`${r},0`] = {was:X[to[r]]}; }); return {cell, rows, cols:[], gone:X.filter((x, i) => x.trim() && !to.includes(i)).length};
}
/* every value that differs from the first version, one by one */
const changesIn = (first, files) => dataIn(files).filter(k => first?.[k] != null && files[k] !== first[k]).flatMap(k => { const z = gridIn(k, files[k]); return Object.entries(diffIn(k, first[k], files[k]).cell).filter(([, x]) => x.was != null).map(([p, x]) => { const [r, c] = p.split(",").map(Number); return z ? {k, r, c, name:z[0][c].replace(/_/g, " "), of:z[r].filter((v, i) => i !== c && v && !/^[\d.,:;%$\s-]+$/.test(v)).slice(0, 2).join(", "), was:x.was, now:z[r][c]} : {k, r, c:0, name:"", was:x.was, now:files[k].split("\n")[r]}; }); });
const cutTo = (t, n) => t.length > n ? t.slice(0, n).trimEnd() + "…" : t;
const tellIn = L => L.length ? `You changed ${L.slice(0, 2).map(x => x.name ? `${x.name}${x.of ? ` for ${cutTo(x.of, 50)}` : ""} from ${x.was || "empty"} to ${x.now || "empty"}` : `a line, it now says "${cutTo(x.now, 60)}"`).join(", and ")}${L.length > 2 ? `, and ${L.length - 2} more` : ""}.` : "";
/* D = {first, files}. Paints the data into box; with can, a tap on a value opens it for typing and onEdit hears of it */
function layOut(box, D, {can = false, mine = false, onEdit} = {}){
  const about = (D.files["data/about.md"] || "").trim().split("\n"), was = D.first && Object.keys(D.first).length ? D.first : D.files;
  const val = (k, r, c, v, open, w) => { const inner = `${/^\S{1,12}$/.test(v) ? `<b>${esc(v)}</b>` : esc(v) || "<i>empty</i>"}${w?.was != null ? `<s>${esc(cutTo(w.was, 80)) || "empty"}</s>` : ""}`; return open ? `<button class="cel${w ? " ch" : ""}" data-k="${esc(k)}" data-r="${r}" data-c="${c}">${inner}</button>` : `<span class="cel${w ? " ch" : ""}">${inner}</span>`; };
  box.innerHTML = `${about[0] && !mine ? `<p class="small">${esc(about[0])}</p>` : ""}` + dataIn(D.files).map(k => { const g = gridIn(k, D.files[k]), own = k === "data/pasted.txt", open = can && !/\.json$/.test(k), d = was[k] === D.files[k] ? {cell:{}, rows:[], cols:[], gone:0} : diffIn(k, was[k], D.files[k]), lost = [d.gone ? `${d.gone} ${g ? (d.gone === 1 ? "row is" : "rows are") : d.gone === 1 ? "line is" : "lines are"} gone` : "", d.lost?.length ? `the column ${d.lost.map(x => x.replace(/_/g, " ")).join(", ")} is gone` : ""].filter(Boolean).join(", ");
    return `<section class="din${own ? " own" : ""}"><h4>${esc(nameIn(k))}<em class="${d.neu ? "nw" : ""}">${own ? "Yours" : d.neu ? "New" : "Example"}</em></h4>` + (g ? `<div class="scr"><table><thead><tr>${g[0].map((h, c) => `<th${d.cols.includes(c) ? ' class="nw"' : ""}>${esc(h.replace(/_/g, " "))}${d.cols.includes(c) ? " (new)" : ""}</th>`).join("")}</tr></thead><tbody>${g.slice(1).map((r, i) => `<tr${d.rows.includes(i + 1) ? ' class="nw"' : ""}>${r.map((v, c) => `<td>${val(k, i + 1, c, v, open, d.cell[`${i + 1},${c}`])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      : `<div class="txt">${D.files[k].trimEnd().split("\n").map((v, r) => v.trim() ? val(k, r, 0, v, open, d.cell[`${r},0`]) : "").join("")}</div>`) + (lost ? `<p class="small mut">${esc(cap1(lost))}.</p>` : "") + "</section>"; }).join("");
  const goneF = Object.keys(was).filter(k => k !== "data/about.md" && D.files[k] == null); if(goneF.length) box.insertAdjacentHTML("beforeend", `<p class="small mut">${esc(goneF.map(nameIn).join(", "))} ${goneF.length === 1 ? "is" : "are"} gone.</p>`);
  if(can) on(".cel", n => type(n), box);
  function type(n){
    const {k, r, c} = n.dataset, g = gridIn(k, D.files[k]), L = g ? null : D.files[k].split("\n"), v = g ? g[r][c] : L[r], f = document.createElement(g ? "input" : "textarea"); let over = false; f.className = "field cin"; f.value = v; f.setAttribute("aria-label", g ? g[0][c].replace(/_/g, " ") : "This line"); if(!g) f.rows = Math.min(8, Math.ceil(v.length / 38) + 1); else f.style.minWidth = Math.max(7, v.length + 2) + "ch";
    const done = keep => { if(over) return; over = true; const t = f.value.replace(/\s*\n\s*/g, " ").trim(); if(keep && t !== v){ if(g){ g[r][c] = t; D.files[k] = csvOut(g); } else { L[r] = t; D.files[k] = L.join("\n"); } } const sc = [...box.querySelectorAll(".scr")].map(x => x.scrollLeft); layOut(box, D, {can, mine, onEdit}); box.querySelectorAll(".scr").forEach((x, i) => x.scrollLeft = sc[i]); if(keep && t !== v) onEdit?.(changesIn(D.first, D.files)); };
    f.onkeydown = e => { if(e.key === "Enter" && !e.isComposing){ e.preventDefault(); done(true); } else if(e.key === "Escape") done(false); }; f.onblur = () => done(true); n.replaceWith(f); f.focus({preventScroll:false}); f.select?.();
  }
}
/* the data a skill holds: as it is, and as it was before the last change */
const dataOf = m => { const f = Object.fromEntries(Object.entries({...m.files, ...(m.pasted != null ? {"data/pasted.txt":m.pasted} : {})}).filter(([k]) => k.startsWith("data/"))), first = {...f, ...(m.first || {})}; for(const k of m.fresh || []) delete first[k]; return {first, files:{...f}}; };
/* the data goes into the skill, with the version before the last change kept beside it */
function putIn(m, D){ const {files:F, first:A} = D, files = Object.fromEntries(Object.entries(m.files).filter(([k]) => !k.startsWith("data/"))), first = {}, o = {...m, files}; for(const k in F) if(k !== "data/pasted.txt") files[k] = F[k]; for(const k in A) if(A[k] !== F[k] && k !== "data/about.md") first[k] = A[k]; o.fresh = Object.keys(F).filter(k => A[k] == null); if(!o.fresh.length) delete o.fresh; o.first = Object.keys(first).length ? first : undefined; if(F["data/pasted.txt"] != null) o.pasted = F["data/pasted.txt"]; return o; }
/* writing without the person's Claude: the prepared answers fit only the prepared messages */
const canType = b => !(canAsk === false && b.kind === "writing");
