/* A page made beforehand finds out who lives here: it reads the note the upload left beside the card. Everything from a person goes in as text. */
(async () => {
  const $ = s => document.querySelector(s), at = JSON.parse($("meta[name=at]").content), code = /\/s\/([a-z0-9]{5})\/?(?:index\.html)?$/.exec(location.pathname)?.[1], cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const empty = (h, p) => { const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex"; document.head.append(m); $(".wide").remove(); $("#by").remove(); $("#gh").remove(); $("#get").remove(); $("#t").textContent = h; $("#d").textContent = p; $(".offer p").textContent = "It takes a few answers about your own work."; };
  let r, s; try { r = await fetch(`${at.raw}cards/${code[0]}/${code}.json`); if(r.ok) s = await r.json(); } catch {}
  if(r?.status === 404) return empty("There is no skill here.", "It may have been taken down. Was it uploaded just now? Then try again in a minute.");
  if(!s || !/^skills(-\d+)?\/[a-z0-9-]+$/.test(s.dir)) return; /* GitHub didn't answer: the card and the way to GitHub stay */
  const t = cap(s.card?.sentence) || s.name; document.title = t + (s.card?.name ? `, an AI skill by ${s.card.name}` : ", an AI skill"); $("#pic").alt = t; $("#t").textContent = t; $("#d").textContent = s.does || ""; if(s.card?.name) $("#by").textContent = "An AI skill by " + s.card.name;
  $("#gh").href = `https://github.com/${at.repo}/tree/main/${s.dir}`; const g = $("#get"); g.href = `${at.site}/s/${s.slug}`; g.hidden = false;
})();
