/* A page made beforehand finds out who lives here: it reads the note the upload left beside the card, and draws the card large from it. */
(async () => {
  const $ = s => document.querySelector(s), at = JSON.parse($("meta[name=at]").content), code = /\/s\/([a-z0-9]{5})\/?(?:index\.html)?$/.exec(location.pathname)?.[1], box = $("#pic");
  let r, s; try { r = await fetch(`${at.raw}cards/${code[0]}/${code}.json`); if(r.ok) s = await r.json(); } catch {}
  if(r?.status === 404){ /* never used, taken down, or up a second ago */
    const m = document.createElement("meta"), p = document.createElement("p"); m.name = "robots"; m.content = "noindex"; document.head.append(m); box.remove(); $("#more").remove(); $(".land").classList.add("none"); $("#t").textContent = "There is no skill here."; p.className = "lead"; p.textContent = "It may have been taken down. Was it uploaded just now? Then try again in a minute."; $("#t").after(p); return;
  }
  const small = () => { const i = new Image(); i.alt = "The card of this skill"; i.src = $("meta[property='og:image']").content; box.style.aspectRatio = "1200/630"; box.replaceChildren(i); };
  if(!s || !/^skills(-\d+)?\/[a-z0-9-]+$/.test(s.dir) || !/^[a-z0-9-]+$/.test(s.slug)) return small(); /* the note didn't come: the picture LinkedIn shows stands in */
  const c = Checks.tidy({card:s.card}).card, draw = () => { box.innerHTML = card(c); }; box.setAttribute("role", "img"); box.setAttribute("aria-label", [c.title, c.sentence, c.name && "by " + c.name].filter(Boolean).join(", "));
  $("#gh").href = `https://github.com/${at.repo}/tree/main/${s.dir}`; $("#get").href = `${at.site}/s/${s.slug}`; $("#more").hidden = false;
  try { draw(); await Promise.all(['600 20px "Inter Display"', "400 20px Inter", "600 20px Inter", "700 20px Inter", '700 20px "Card Mono"'].map(f => document.fonts?.load(f))).catch(() => {}); draw(); } catch { small(); } /* the card is measured with its own letters */
})();
