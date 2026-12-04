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
const rows = [];
let pop = 0, pl = 0;
D.villages.forEach(v => { pop += v.pop; pl += placed(v);
 if (placed(v) < v.pop) rows.push(["Alert", v.name + ": " + (v.pop - placed(v)) + " of " + v.pop + " people not allocated (" + v.risk + " risk)"]); });
D.shelters.forEach(s => rows.push(["Shelter", s.name + ": capacity " + s.cap + ", used " + used(s) + ", remaining " + rem(s) + " – " + stLabel(s)]));
D.roads.forEach(r => { if (r.st !== "open") rows.push(["Road", nm(r.a) + " ↔ " + nm(r.b) + " is " + (r.st === "blocked" ? "BLOCKED" : "high risk")]); });
const sos = CG.all("sos");
sos.forEach(s => rows.push(["SOS", s.type + " at " + s.loc + " (" + s.num + " people) – saved locally, not dispatched"]));
const blk = D.roads.filter(r => r.st === "blocked").length;
$("sum").innerHTML = [["People allocated", pl], ["Remaining population", pop - pl], ["Shelters", D.shelters.length], ["Blocked roads", blk], ["SOS requests", sos.length]].map(x => "<div class='glass'><small>" + x[0] + "</small><br><b style='font-size:28px;color:#13BCE8'>" + x[1] + "</b></div>").join("");
$("prog").style.width = (pop ? Math.round(pl / pop * 100) : 0) + "%";
function show(){
 const q = $("q").value.toLowerCase(), f = $("f").value;
 const r = rows.filter(x => (!f || x[0] === f) && x[1].toLowerCase().includes(q));
 $("tb").innerHTML = "<tr><th>Type</th><th>Details</th></tr>" + (r.map(x => "<tr><td>" + x[0] + "</td><td>" + x[1] + "</td></tr>").join("") || "<tr><td colspan='2'>No matching reports.</td></tr>");
}
$("q").addEventListener("input", show); $("f").addEventListener("change", show); $("print").addEventListener("click", () => window.print()); show();
