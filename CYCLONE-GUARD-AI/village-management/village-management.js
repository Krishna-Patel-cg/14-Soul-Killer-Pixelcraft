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
 const q = $("q").value.toLowerCase(), f = $("f").value;
 const rows = D.villages.filter(v => v.name.toLowerCase().includes(q) && (!f || v.risk === f));
 $("tb").innerHTML = "<tr><th>Village</th><th>Population</th><th>Risk</th><th>Need evacuation</th><th>Allocated</th><th></th></tr>" + rows.map(v =>
  "<tr><td>" + v.name + "</td><td>" + v.pop + "</td><td>" + tag(v.risk) + "</td><td>" + (v.risk === "Low" ? "Monitor" : v.pop) + "</td><td>" + placed(v) + "</td><td><button class='btn sm' onclick=\"edit('" + v.id + "')\">Edit</button> <button class='btn sm' onclick=\"del('" + v.id + "')\">Delete</button></td></tr>").join("");
}
$("add").addEventListener("click", () => {
 const name = $("nName").value.trim(), pop = parseInt($("nPop").value);
 if (!name || !(pop > 0)) { $("err").textContent = "Enter a name and a population above 0."; return; }
 $("err").textContent = "";
 const v = {id:newId("V", D.villages), name:name, pop:pop, risk:$("nRisk").value, lat:19.8 + Math.random() * 0.15, lng:85.75 + Math.random() * 0.2};
 D.villages.push(v);
 let best = D.shelters[0]; D.shelters.forEach(s => { if (km(v, s) < km(v, best)) best = s; });
 if (best) D.roads.push({id:newId("R", D.roads), a:v.id, b:best.id, st:"open"});
 save(); $("nName").value = ""; $("nPop").value = ""; show();
});
function edit(id){
 const v = D.villages.find(x => x.id === id);
 const n = prompt("Village name", v.name); if (n) v.name = n;
 const p = parseInt(prompt("Population", v.pop)); if (p > 0) v.pop = p;
 const r = prompt("Risk (Low, Medium, High, Critical)", v.risk); if (riskCol[r]) v.risk = r;
 save(); show();
}
function del(id){
 if (!confirm("Delete this village?")) return;
 D.villages = D.villages.filter(v => v.id !== id); D.roads = D.roads.filter(r => r.a !== id && r.b !== id); delete D.alloc[id];
 save(); show();
}
$("q").addEventListener("input", show); $("f").addEventListener("change", show); show();
