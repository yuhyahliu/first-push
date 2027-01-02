/* Draws the share cards as SVG, the same picture as share-card/v5, from what the person really decided.
   card({kind, title, sentence, lit, lines, name, invite, rows, now, blank}) -> svg text, 1080 x 1350.
   lit: a Set of part names. A part that isn't lit is drawn as a pale outline of itself. */
const PAPER = "#F6F4EF", INK = "#14130F", MUT = "#6B675E", PALE = "#DAD5C9", LINE = "#D5D0C4", ACC = "#F0431E", GO = "#1FA968", STOP = "#D9362B";
const X_ = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const _cv = document.createElement("canvas").getContext("2d");
const CJK = `"PingFang TC","Hiragino Sans","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif`;
const wide = (t, px, w, fam, ls = 0) => { _cv.font = `${w} ${px}px "${fam}", ${CJK}`; return _cv.measureText(t).width + ls * [...t].length; };

/* break a sentence into at most n lines of width W; the type gets smaller until it fits */
function wrap(text, W, px, w, fam, ls, n){
  if(n === 2 && String(text).trim().length > 22 && wide(text, px, w, fam, ls) <= W) W = Math.max(wide(text, px, w, fam, ls) * .72, 300); /* one long line reads better as two */
  const parts = String(text).trim().match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+|\s+/g) || [];
  for(let size = px; ; size -= 2){
    const k = ls * size / px, rows = [""];
    for(const p of parts){ const t = rows[rows.length - 1] + p; if(wide(t.trim(), size, w, fam, k) <= W || !rows[rows.length - 1].trim()) rows[rows.length - 1] = t; else rows.push(p.trim() ? p : ""); }
    const out = rows.map(r => r.trim()).filter(Boolean);
    if((out.length <= n && out.every(r => wide(r, size, w, fam, k) <= W)) || size < px * .45) {
      /* two even lines read better than one long and one short */
      if(out.length === 2){ const all = out.join(" ").split(" "); let best = out, gap = Math.abs(wide(out[0], size, w, fam, k) - wide(out[1], size, w, fam, k)); for(let i = 1; i < all.length; i++){ const a = all.slice(0, i).join(" "), b = all.slice(i).join(" "), A = wide(a, size, w, fam, k), B = wide(b, size, w, fam, k); if(A <= W && B <= W && Math.abs(A - B) < gap && A >= B * .8){ gap = Math.abs(A - B); best = [a, b]; } } return {size, rows:best, ls:k}; }
      return {size, rows:out.slice(0, n), ls:k};
    }
  }
}

function card(o){
  const lit = o.lit || new Set(["SKILL.md", "references", "scripts", "checks", "assets"]), on = p => lit.has(p), out = [];
  const col = (p, c) => on(p) ? c : PALE;
  const a = s => out.push(s);
  const t = (x, y, v, size, fill = INK, w = 400, fam = "Inter", ls = 0, anchor = "start") => a(`<text x="${x}" y="${y}" font-family="'${fam}',${CJK.replace(/"/g, "'")}" font-size="${size}" font-weight="${w}" fill="${fill}" letter-spacing="${ls}" text-anchor="${anchor}">${X_(v)}</text>`);
  const p = (d, c, w, cap = "butt", x = "") => a(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round" ${x}/>`);
  const g = (part, fn) => { a(`<g data-part="${part}">`); fn(); a("</g>"); };
  const lead = (part, q, y, X) => { const d = `M${q[0].toFixed(1)} ${q[1].toFixed(1)}L${(q[0] + Math.abs(y - q[1])).toFixed(1)} ${y}H${X - 18}`; p(d, PAPER, 9); p(d, col(part, INK), 2.6); };
  const dot = (part, x, y) => a(`<circle cx="${x}" cy="${y}" r="7.5" fill="${col(part, INK)}" stroke="${PAPER}" stroke-width="3"/>`);
  const label = (part, X, y, z = 34) => {
    t(X, y + 8, part, 45, on(part) ? INK : "#C4BEB0", 700, "Card Mono", -1.5);
    const v = (o.lines || {})[part];
    if(v){ const f = wrap(v, 1012 - X, z, 400, "Inter", -.6, 1); t(X, y + 53, f.rows[0], f.size, on(part) ? MUT : "#C4BEB0", 400, "Inter", f.ls); }
    else a(`<rect x="${X}" y="${y + 33}" width="250" height="14" rx="7" fill="${PALE}"/>`);
  };
  a(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" role="img" aria-label="${X_((o.title || "My first AI skill") + " " + (o.sentence || ""))}"><rect width="1080" height="1350" fill="${PAPER}"/>`);

  if(o.blank){
    t(68, 176, "Yours", 134, "#C9C3B5", 600, "Inter Display", -6); t(74, 262, "goes here", 58, "#C9C3B5", 600, "Inter Display", -1.5);
    for(const y of [540, 665, 790, 915, 1040]) a(`<rect x="600" y="${y - 26}" width="${[250, 170, 210, 190, 160][(y - 540) / 125]}" height="30" rx="8" fill="${PALE}"/><rect x="600" y="${y + 24}" width="330" height="14" rx="7" fill="#E6E2D8"/>`);
    a(`<circle cx="310" cy="790" r="220" fill="none" stroke="${PALE}" stroke-width="14" stroke-dasharray="34 26"/>`); t(310, 850, "+", 170, "#C9C3B5", 600, "Inter Display", 0, "middle");
    a("</svg>"); return out.join("");
  }

  const T = wrap(o.title || "My first AI skill", 944, 134, 600, "Inter Display", -6, 1); t(68, 176, T.rows[0], T.size, INK, 600, "Inter Display", T.ls);
  const H = wrap(o.sentence || "", 932, 58, 600, "Inter Display", -1.5, 2); H.rows.forEach((r, i) => t(74, 262 + i * 70, r, H.size, ACC, 600, "Inter Display", H.ls));
  ({metro, compass, hexagon, ladder}[o.kind] || metro)();
  p("M74 1246H1006", INK, 2);
  const N = o.name && wrap(o.name, 300, 34, 600, "Inter", -.4, 1), inv = wrap(o.invite || "Try it, link in the post", N ? 932 - wide(N.rows[0], N.size, 600, "Inter", N.ls) - 40 : 932, 34, 400, "Inter", -.4, 1);
  if(N){ t(74, 1300, N.rows[0], N.size, INK, 600, "Inter", N.ls); }
  t(1006, 1300, inv.rows[0] || "", inv.size, INK, 400, "Inter", inv.ls, "end");
  a("</svg>"); return out.join("");

  /* does the work: a metro line that ends in a report */
  function metro(){
    const A = 112, B = 222, M = 332, X = 490, top = 425, Y = {S:525, R:650, J:790, K:920, A:1060};
    g("SKILL.md", () => {
      p(`M${A} ${top}V${Y.R}`, on("SKILL.md") ? "#B9B3A6" : PALE, 34);
      p(`M${B} ${top}V666Q${B} 680 ${B + 10} 690L${M} ${Y.J}`, col("SKILL.md", ACC), 34); p(`M${M} ${top}V1000`, col("SKILL.md", ACC), 34);
      for(const x of [A, B, M]) p(`M${x - 24} ${top}h48`, col("SKILL.md", INK), 20, "round");
      lead("SKILL.md", [M, Y.S], Y.S, X); dot("SKILL.md", M, Y.S);
    });
    g("references", () => { lead("references", [M + 32, Y.R], Y.R, X);
      for(const [x, go] of [[A, 0], [B, 1], [M, 1]]) a(`<rect x="${x - 33}" y="${Y.R - 58}" width="66" height="116" rx="33" fill="${on("references") ? INK : "#EAE6DD"}" stroke="${PAPER}" stroke-width="7"/><circle cx="${x}" cy="${Y.R - 25}" r="19" fill="${on("references") ? (go ? "#4A4740" : STOP) : PALE}"/><circle cx="${x}" cy="${Y.R + 25}" r="19" fill="${on("references") ? (go ? GO : "#4A4740") : PALE}"/>`); });
    g("scripts", () => { lead("scripts", [M + 30, Y.J], Y.J, X); a(`<circle cx="${M}" cy="${Y.J}" r="30" fill="#fff" stroke="${col("scripts", INK)}" stroke-width="12"/>`); });
    g("checks", () => { const y = Y.K, x0 = M - 108, x1 = M + 78, c = on("checks") ? INK : PALE; lead("checks", [x1, y], y, X);
      a(`<rect x="${x0 - 34}" y="${y - 46}" width="52" height="112" rx="10" fill="${c}" stroke="${PAPER}" stroke-width="6"/><rect x="${x0 - 5}" y="${y - 22}" width="${x1 - x0 + 10}" height="44" rx="12" fill="${PAPER}"/><svg x="${x0}" y="${y - 17}" width="${x1 - x0}" height="34"><rect width="${x1 - x0}" height="34" fill="#fff"/>`);
      for(let i = -1; i < 6; i++) a(`<path d="M${i * 42} 34l24 -34h21l-24 34z" fill="${c}"/>`);
      a(`</svg><rect x="${x0}" y="${y - 17}" width="${x1 - x0}" height="34" rx="8" fill="none" stroke="${c}" stroke-width="5"/><circle cx="${x0 - 8}" cy="${y}" r="9" fill="${PAPER}"/>`); });
    g("assets", () => { const x = M - 66, y = 1000, w = 132, h = 166, c = col("assets", INK); lead("assets", [M + 72, Y.A], Y.A, X);
      a(`<path d="M${x} ${y + 12}Q${x} ${y} ${x + 12} ${y}H${x + w - 38}L${x + w} ${y + 38}V${y + h - 12}Q${x + w} ${y + h} ${x + w - 12} ${y + h}H${x + 12}Q${x} ${y + h} ${x} ${y + h - 12}Z" fill="${on("assets") ? "#fff" : PAPER}" stroke="${c}" stroke-width="12" stroke-linejoin="round" ${on("assets") ? "" : 'stroke-dasharray="26 18"'}/>`);
      if(on("assets")){ p(`M${x + w - 38} ${y}V${y + 38}H${x + w}`, INK, 9); p(`M${x + 26} ${y + 60}h54`, ACC, 15, "round"); [80, 80, 52].forEach((n, i) => p(`M${x + 26} ${y + 92 + i * 23}h${n}`, INK, 8, "round")); } });
    for(const [n, y] of [["SKILL.md", Y.S], ["references", Y.R], ["scripts", Y.J], ["checks", Y.K], ["assets", Y.A]]) label(n, X, y, 36);
  }

  /* helps me decide: a compass */
  function compass(){
    const cx = 330, cy = 790, R = 256, A = Math.PI * 32 / 180, X = 636, P = (r, n) => [cx + r * Math.sin(n), cy - r * Math.cos(n)], f = q => q.map(v => v.toFixed(1)).join(" ");
    const Y = {references:540, assets:665, "SKILL.md":790, scripts:915, checks:1040}, dx = (r, y) => [cx + Math.sqrt(r * r - (y - cy) ** 2), y];
    g("assets", () => a(`<circle cx="${cx}" cy="${cy}" r="${R - 13}" fill="${on("assets") ? "#fff" : PAPER}" stroke="${col("assets", INK)}" stroke-width="26"/>`));
    g("scripts", () => { for(let i = 0; i < 72; i++){ const n = Math.PI * i * 5 / 180 + A, mid = i % 6 === 0 && i % 18; p(`M${f(P(220, n))}L${f(P(220 - (mid ? 20 : 12), n))}`, col("scripts", INK), mid ? 4 : 2.4); } [..."ESW"].forEach((c, i) => { const q = P(168, A + (i + 1) * Math.PI / 2); t(q[0], q[1] + 15, c, 42, col("scripts", INK), 700, "Inter", 0, "middle"); }); });
    const l = P(36, A - Math.PI / 2), r = P(36, A + Math.PI / 2);
    g("checks", () => a(`<path d="M${f(P(146, A + Math.PI))}L${f(l)}L${f(r)}Z" fill="${col("checks", INK)}"/>`));
    g("references", () => { a(`<path d="M${f(P(146, A))}L${f(l)}L${f(r)}Z" fill="${col("references", ACC)}"/>`); const q = P(168, A); t(q[0], q[1] + 15, "N", 42, col("references", INK), 700, "Inter", 0, "middle"); });
    for(const [n, q] of [["references", P(205, A)], ["assets", dx(R - 13, 695)], ["SKILL.md", [cx, cy]], ["scripts", dx(212, 900)], ["checks", P(95, A + Math.PI)]]) g(n, () => { lead(n, q, Y[n], X); if(n !== "SKILL.md") dot(n, ...q); label(n, X, Y[n]); });
    g("SKILL.md", () => a(`<circle cx="${cx}" cy="${cy}" r="17" fill="${PAPER}" stroke="${col("SKILL.md", INK)}" stroke-width="8"/>`));
  }

  /* keeps watch: six sides, the best skill for each, and how far skills could go. rows: [{side, skill, pct}], now: my own six numbers 0 to 1, only when the person wants them on it */
  function hexagon(){
    const cx = 304, cy = 700, R = 208, X = 584, P = (r, i) => { const n = Math.PI * i / 3; return [cx + r * Math.sin(n), cy - r * Math.cos(n)]; }, f = q => q.map(v => v.toFixed(1)).join(" "), poly = rs => "M" + rs.map((r, i) => f(P(R * r, i))).join("L") + "Z", rows = o.rows || Array(6).fill({side:"", skill:"", pct:60});
    a(`<path d="${poly([1, 1, 1, 1, 1, 1])}" fill="#fff" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>`); for(const k of [.33, .66]) p(poly(Array(6).fill(k)), LINE, 4); for(let i = 0; i < 6; i++) p(`M${cx} ${cy}L${f(P(R - 10, i))}`, LINE, 4);
    a(`<path d="${poly(rows.map(r => .06 + .94 * r.pct / 100))}" fill="${ACC}" stroke="${ACC}" stroke-width="10" stroke-linejoin="round"/>`);
    if(o.now) a(`<path d="${poly(o.now)}" fill="${INK}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`);
    rows.forEach((r, i) => { const [x, y] = P(R, i); a(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="27" fill="${INK}" stroke="${PAPER}" stroke-width="7"/>`); t(x.toFixed(1), (y + 10).toFixed(1), i + 1, 29, PAPER, 700, "Inter", 0, "middle"); });
    /* a name ends well before its number, and all six names have one size, set by the longest. Only a very long one gets smaller still, or a second line */
    const room = r => 1006 - wide(r.pct + "%", 41, 600, "Inter Display", -1.5) - 26 - (X + 32), fit = (r, px) => wide(r.side, px, 600, "Inter", -.026 * px) * 1.03 <= room(r); let px = 31; while(px > 23 && !rows.every(r => fit(r, px))) px -= .5;
    rows.forEach((r, i) => { const y = 452 + i * 108; if(i) p(`M${X} ${y - 38}H1006`, LINE, 2); if(!r.side){ a(`<rect x="${X}" y="${y - 10}" width="${[250, 170, 210, 190, 160, 220][i]}" height="28" rx="8" fill="${PALE}"/>`); return; }
      const two = !fit(r, 22), nm = fit(r, px) ? {rows:[r.side], size:px, ls:-.026 * px} : wrap(r.side, room(r) / 1.03, two ? 25 : px, 600, "Inter", -.026 * px, two ? 2 : 1), none = !r.skill && !r.pct, sk = wrap(r.skill || (none ? "" : "no skill yet"), 372, 27, 700, "Card Mono", -.8, 1), up = nm.rows.length > 1 ? 12 : 0;
      t(X, y + 10 - up, i + 1, 27, MUT, 700, "Inter"); nm.rows.forEach((l, k) => t(X + 32, y + 10 - up + k * 27, l, nm.size, INK, 600, "Inter", nm.ls)); if(none) return; t(1006, y + 14, r.just ? "new" : r.pct + "%", 41, "#D93B17", 600, "Inter Display", -1.5, "end"); t(X + 32, y + 50, sk.rows[0], sk.size, MUT, 700, "Card Mono", sk.ls); });
    a(`<rect x="74" y="982" width="28" height="28" rx="7" fill="${ACC}"/>`); t(116, 1006, "What AI skills could do", 29, INK, 600, "Inter", -.5); t(116, 1042, o.now ? "an estimate" : "an estimate, from their own files", 25, MUT, 400, "Inter", -.3);
    if(o.now){ a(`<rect x="74" y="1064" width="28" height="28" rx="7" fill="${INK}"/>`); t(116, 1088, "What AI does for me today", 29, INK, 600, "Inter", -.5); }
    p("M74 1134H1006", LINE, 2); let x = 74; const names = ["SKILL.md", "references", "scripts", "checks", "assets"], W = names.reduce((s, n) => s + wide(n, 30, 700, "Card Mono", -.9) + 34, 0), g_ = (932 - W) / 4;
    for(const n of names) g(n, () => { a(`<circle cx="${(x + 11).toFixed(1)}" cy="1189" r="9" fill="${on(n) ? ACC : PAPER}" stroke="${col(n, ACC)}" stroke-width="4"/>`); t((x + 34).toFixed(1), 1199, n, 30, on(n) ? INK : "#C4BEB0", 700, "Card Mono", -.9); x += wide(n, 30, 700, "Card Mono", -.9) + 34 + g_; });
  }

  /* the bonus: a coach */
  function ladder(){
    const X = 622, L = 100, R = 270, m = 185, rungs = [620, 720, 820, 920, 1020, 1120];
    for(const y of rungs) p(`M${L} ${y}H${R}`, y >= 820 ? ACC : "#B9B3A6", 26);
    p(`M${L} 420V1185`, INK, 28, "round"); p(`M${R} 540V1185`, INK, 28, "round");
    a(`<path d="M${L + 14} 412H330L298 458L330 504H${L + 14}Z" fill="${ACC}"/>`);
    for(const y of rungs.slice(3)){ a(`<circle cx="${m}" cy="${y}" r="27" fill="#fff" stroke="${INK}" stroke-width="9"/>`); p(`M${m - 11} ${y + 1}l8 9l14 -18`, INK, 8, "round"); }
    p(`M${m} 800V764`, ACC, 14); a(`<path d="M${m - 24} 768L${m} 738L${m + 24} 768Z" fill="${ACC}"/>`);
    p(`M${R + 14} 806H322Q350 806 350 778V735`, INK, 12); p("M476 735V905", INK, 12); p(`M350 905V862Q350 834 322 834H${R + 40}`, INK, 12);
    a(`<path d="M${R + 46} 812L${R + 16} 834L${R + 46} 856Z" fill="${INK}"/><rect x="316" y="640" width="204" height="100" rx="16" fill="${INK}"/>`);
    [16, 27, 38, 49].forEach((h, i) => a(`<rect x="${342 + i * 41}" y="${726 - h}" width="27" height="${h}" rx="4" fill="#fff"/>`));
    a(`<path d="M336 662H500" stroke="${ACC}" stroke-width="7" stroke-dasharray="14 9"/><circle cx="476" cy="820" r="31" fill="#fff" stroke="${INK}" stroke-width="10"/>`); p("M465 809l22 22M487 809l-22 22", STOP, 9, "round");
    a(`<path d="M332 902H504Q520 902 520 918V986Q520 1002 504 1002H400L366 1034V1002H332Q316 1002 316 986V918Q316 902 332 902Z" fill="#fff" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`); p("M348 936H488M348 968H440", INK, 10, "round");
    for(const [n, q, y] of [["SKILL.md", [R, 562], 562], ["scripts", [522, 690], 690], ["checks", [510, 820], 820], ["assets", [526, 950], 950], ["references", [R - 24, 1120], 1120]]){ lead(n, q, y, X); if(n === "references" || n === "SKILL.md") dot(n, ...q); label(n, X, y); }
  }
}

/* the picture as a file: fonts travel inside the svg, because a canvas can't see the page's own */
async function cardPNG(svg){
  const full = svg.replace(/<svg /, '<svg width="1080" height="1350" ').replace(/(<svg[^>]*>)/, `$1<defs><style>${FONT_CSS}</style></defs>`);
  const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(full);
  await img.decode(); await new Promise(r => setTimeout(r, 60));
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const g = c.getContext("2d"); g.drawImage(img, 0, 0, 1080, 1350);
  await new Promise(r => setTimeout(r, 120)); g.drawImage(img, 0, 0, 1080, 1350); /* Safari draws the fonts only the second time */
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("no picture")), "image/png"));
}
