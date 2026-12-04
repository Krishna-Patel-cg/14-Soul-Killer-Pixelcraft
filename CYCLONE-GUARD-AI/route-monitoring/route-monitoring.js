// CYCLONE GUARD AI – shared data layer. Every page reads/writes the same localStorage key "cg_data".
const $ = id => document.getElementById(id);
let D = CG.load();
function save(){ CG.save(D); }
function used(s){ let u = s.occ; for (const v in D.alloc) for (const a of D.alloc[v]) if (a.s === s.id) u += a.n; return u; }
function rem(s){ return s.ok ? Math.max(0, s.cap - used(s)) : 0; }
function placed(v){ return (D.alloc[v.id] || []).reduce((t, a) => t + a.n, 0); }
function nm(id){ const x = D.villages.concat(D.shelters).find(n => n.id === id); return x ? x.name : id; }
function roadOf(a, b){ return D.roads.find(r => (r.a === a && r.b === b) || (r.a === b && r.b === a)); }
function km(a, b){ const dx = (a.lng - b.lng) * 105, dy = (a.lat - b.lat) * 111; return Math.sqrt(dx * dx + dy * dy); }
function newId(p, list){ return p + (Math.max(0, ...list.map(x => parseInt(x.id.slice(1)))) + 1); }
const colors = {open:"#22c55e", risk:"#facc15", blocked:"#E83F48"};
const riskCol = {Low:"#22c55e", Medium:"#facc15", High:"#fb923c", Critical:"#E83F48"};
function tag(r){ return "<span class='tag' style='background:" + riskCol[r] + "'>" + r + "</span>"; }
function stLabel(s){ const p = s.ok ? Math.round(used(s) / s.cap * 100) : 100; return !s.ok ? "Unavailable" : p >= 100 ? "Full" : p >= 80 ? "Almost Full" : "Available"; }
if ($("menuBtn")) $("menuBtn").addEventListener("click", () => $("links").classList.toggle("open"));
function show(){
 const all = D.villages.concat(D.shelters);
 $("tb").innerHTML = "<tr><th>From</th><th>To</th><th>Distance</th><th>Travel time</th><th>Status</th><th></th></tr>" + D.roads.map(r => {
  const a = all.find(x => x.id === r.a), b = all.find(x => x.id === r.b);
  const d = km(a, b), mins = Math.round(d / 30 * 60 * (r.st === "risk" ? 1.8 : 1));
  return "<tr><td>" + a.name + "</td><td>" + b.name + "</td><td>" + d.toFixed(1) + " km</td><td>" + (r.st === "blocked" ? "–" : mins + " min") + "</td><td style='color:" + colors[r.st] + "'>● " + (r.st === "open" ? "Open" : r.st === "risk" ? "High Risk" : "Blocked") + "</td><td>" +
   (r.st === "blocked" ? "<button class='btn sm' onclick=\"set('" + r.id + "','open')\">Reopen</button>" : "<button class='btn sm' onclick=\"set('" + r.id + "','blocked')\">Mark blocked</button> <button class='btn sm' onclick=\"set('" + r.id + "','risk')\">High risk</button>") + "</td></tr>"; }).join("");
 let w = "", alt = "";
 D.roads.forEach(r => { if (r.st === "blocked") w += "<div class='msg bad'> Blocked: " + nm(r.a) + " ↔ " + nm(r.b) + "</div>"; if (r.st === "risk") w += "<div class='msg warn'> High risk: " + nm(r.a) + " ↔ " + nm(r.b) + "</div>"; });
 D.villages.forEach(v => {
  if (!D.roads.some(r => r.st === "blocked" && (r.a === v.id || r.b === v.id))) return;
  const ok = D.shelters.filter(s => { const r = roadOf(v.id, s.id); return r && r.st === "open" && s.ok && rem(s) > 0; }).sort((a, b) => km(v, a) - km(v, b));
  alt += "<div class='msg'><b>" + v.name + "</b>: " + (ok.length ? ok.map(s => s.name + " (" + km(v, s).toFixed(1) + " km, " + rem(s) + " spaces)").join(", ") : "no open alternative – request rescue support") + "</div>";
 });
 $("warn").innerHTML = w || "<div class='msg'>No warnings.</div>"; $("alt").innerHTML = alt || "<p>No blocked roads – no alternatives needed.</p>";
}
function set(id, st){ D.roads.find(r => r.id === id).st = st; save(); show(); }
show();
