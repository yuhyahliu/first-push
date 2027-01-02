/* The Publish button for "Your first push 11". Needs pack.js and the page's own app.js, engine.js, own.js, make.js, scratch.js before it. See README.md for the lines to add.
   One press copies the whole skill as one text. Then a plain link opens the small site in a new tab. Nothing is public until the person presses Upload over there. */
const PUBLISH_AT = "https://first-push.yuhyahliu.workers.dev"; /* the small site's https address. While it's empty, no button shows */
const canPublish = id => !!publishAt() && !!S.built[id]?.done && !(id === OWNID && (!S.built[id].made || S.built[id].ready)); /* a ready example that was only walked through isn't theirs to publish */
const publishAt = () => window.PUBLISH_AT_TEST || PUBLISH_AT;
const publishWay = id => canPublish(id) ? `<button id="pb"><b>Share the skill itself</b><span>It gets a public page, and a link for LinkedIn</span></button>` : "";
/* the files that hold the person's own words, so that the small site opens with those */
async function ownWordsIn(id, b, f){
  if(id === OWNID){ const m = b.made; return ["references/answers.md", ...(b.a.stuff?.from === "mine" ? [m.kind === "writing" ? "references/good-ones.md" : "data/pasted.txt"] : []), ...Object.keys(m.first || {})].filter((p, i, L) => p in f && L.indexOf(p) === i); }
  const f0 = await skillFiles(id); return Object.keys(f).filter(p => f[p] !== f0[p]);
}
async function packOf(id){
  const b = B(id), {files} = await folderOf(id, b), j = id === "next-skill" ? hexNow() : null;
  const post = (b.post || (id === OWNID ? postsOwn() : postsOf(id, null))[0] || "").split("\n\n").filter(p => !p.includes(LINK)).join("\n\n"); /* the link to this page makes room for the link to the skill */
  return {n:Object.keys(files).length, text:Pack.pack(files, {card:{kind:KIND[id], title:titleOf(id), sentence:sentence(id), lines:linesOf(id), name:S.name, ...(j ? {rows:rowsOf(j), now:twoOn(id) ? S.sides.map(lv) : null} : {})}, tell:id === OWNID ? tellOwn(b) : TELL[id], mine:await ownWordsIn(id, b, files), post})};
}
/* the clipboard first, the old way second, the text to copy by hand last */
async function copyWhole(text){
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = document.createElement("textarea"), box = $("#dlg").open ? $("#dlg") : document.body; t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0"; box.append(t); t.focus(); t.select(); let y = false; try { y = document.execCommand("copy"); } catch {} t.remove(); return y;
}
function wirePublish(id){
  const n = $("#pb"); if(!n) return; let ready = null; packOf(id).then(p => ready = p, () => {}); /* made beforehand, so that the press itself copies */
  n.onclick = async () => {
    let p = ready; if(!p) try { p = await packOf(id); } catch { return say("The files couldn't be loaded. Try again."); }
    const ok = await copyWhole(p.text), at = publishAt();
    const box = `<textarea class="field" id="pbT" rows="5" readonly aria-label="Your whole skill as one text"></textarea>`;
    pop("Your skill's own page", `<div class="stackcol"><div class="stackcol g6"><h3>${ok ? `Copied: your whole skill, all ${p.n} files` : "Copy your skill here"}</h3><p>${ok ? "Its card and your post are in there too. Paste it all on the next page, press Upload, and share." : "This view doesn't let a button copy. Press in the box, select all, copy. Then paste it on the next page."}</p></div>
    ${ok ? "" : box}<p><b>Upload makes it public at once.</b> Anyone can read and use every file in it. You can take it down later, but GitHub keeps the history.</p><a class="btn" id="pbGo" href="${esc(at)}" target="_blank" rel="noopener">Go and paste it</a><p class="small mut">It opens in a new tab and shows you everything before you upload. No account needed.</p>
    <details class="fold"><summary>It didn't open, or nothing was copied</summary><div class="stackcol"><p>Open this address in your browser: <b>${esc(at)}</b></p>${ok ? `<label class="stackcol g6"><span>Or copy your skill from this box:</span>${box}</label>` : ""}</div></details></div>`, r => { const T = r.querySelector("#pbT"); T.value = p.text; T.onfocus = () => T.select(); });
  };
}
