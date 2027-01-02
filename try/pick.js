/* The same sums as the skills' own scripts (next-skill/scripts/score.py), so that an answer is there before Python has started. Checked against the Python by site-build/check3.py */
const pct_ = x => Math.floor(100 * x + .5 + 1e-9), r1_ = x => Math.round(x * 10 + 1e-9) / 10, half_ = x => x % 1 === .25 ? r1_(x - .05) : r1_(x); /* half_: Python rounds 6.25 to 6.2 */
/* D.work: "title|side" -> five usual pieces of work; a side from another job borrows the list of the same ability */
function workOf(D, title, side, ability){ return D.work[`${title}|${side}`] || D.work[D.workOf[ability]] || []; }
function nextSkill(D, {title = "", sides, postings = 0, plan = 0, cares = 0, count = 0, refuses = 0, list = 2}){ /* list: the lists grew on Jan 1 2027; who picked a job before that keeps the ones they had, so that their answer stays */
  const w = [[1, 1, 1, 0], [1, 2, 4, 0], [3, 1, 1, 0], [1, 1, 0, 3]][cares], sum = w[0] + w[1] + w[2] + w[3];
  const speed = r => Math.log10(1 + r.week), fast = Math.max(...Object.values(D.repos).map(speed));
  const out = r => refuses === 1 && !r.licence ? "no clear licence on GitHub" : refuses === 2 && r.quiet > D.longest_quiet ? `nobody changed it for ${r.quiet} days` : refuses === 3 && r.how === "average" ? "nobody measured its rise" : null;
  const part = (todo, ids) => { let a = 0, all = 0; for(const t of todo){ const g = count === 2 ? t.minutes : 1, b = Math.max(0, ...ids.map(i => (t.skills[i] || 0) / 2)); all += g; a += g * (count === 1 ? Math.floor(b) : b); } return all ? a / all : 0; };
  const n = sides.map(s => s.n || 0), lo = Math.min(...n), hi = Math.max(...n);
  const all = sides.map(s => {
    const need = (list > 1 ? half_ : r1_)(hi > lo ? 10 * ((s.n || 0) - lo) / (hi - lo) : 5), F = (D.fits[s.ability] || []).filter(f => list >= (f[3] || 1)), todo = F.length ? workOf(D, title, s.name, s.ability) : [], bar = Object.fromEntries(F.map(([id]) => [id, out(D.repos[D.skills[id].repo])]));
    const reach = pct_(part(todo, F.map(f => f[0]).filter(id => !bar[id]))), gap = Math.max(0, reach - s.share) / 10;
    const skills = F.map(([id, , why]) => { const k = D.skills[id], r = D.repos[k.repo], pace = r1_(10 * speed(r) / fast * (r.how === "average" ? .5 : 1)), p = {need, gap, pace, proven:r.proven}, does = part(todo, [id]);
      return {...k, id, why, does:pct_(does), stars:r.stars, week:r.week, read_on:r.read_on, rise:r.rise, how:r.how, licence:r.licence, points:p, barred:bar[id], score:Math.round((w[0] * need + w[1] * gap + w[2] * pace + w[3] * r.proven) / sum * (.3 + .7 * does) * 100 + 1e-7) / 100}; })
      .sort((a, b) => !!a.barred - !!b.barred || b.score - a.score || b.stars - a.stars || (a.id < b.id ? -1 : 1));
    const pieces = todo.map(t => { let far = 0, by = null; for(const k of skills) if(!k.barred && (t.skills[k.id] || 0) / 2 > far){ far = t.skills[k.id] / 2; by = k.id; } return {work:t.work, minutes:t.minutes, how_far:far, by}; });
    return {side:s.name, share:s.share, reach, pieces, asked:s.n || 0, postings, skills, pick:skills.length && !skills[0].barred ? skills[0].id : null};
  });
  const open = all.filter(s => s.pick), first = {1:(a, b) => (a.share - a.reach) - (b.share - b.reach) || b.asked - a.asked, 2:(a, b) => b.asked - a.asked || a.share - b.share, 3:(a, b) => a.share - b.share || b.asked - a.asked}[plan];
  const s = first ? [...open].sort(first)[0] : [...open].sort((a, b) => b.skills[0].score - a.skills[0].score || b.asked - a.asked || b.skills[0].stars - a.skills[0].stars)[0];
  return {start_from:["anywhere", "gap", "asked", "weakest"][plan], estimate:["half", "whole", "hours"][count], weights:{need:w[0], gap:w[1], pace:w[2], proven:w[3]}, next:s ? {side:s.side, id:s.pick} : null, weakest:[...all].sort((a, b) => a.share - b.share || b.asked - a.asked)[0].side, sides:all};
}
if(typeof module !== "undefined") module.exports = {nextSkill, workOf};
