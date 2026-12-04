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
 const rows = D.shelters.filter(s => s.name.toLowerCase().includes(q) && (!f || stLabel(s) === f));
 $("tb").innerHTML = "<tr><th>Shelter</th><th>Capacity</th><th>Occupied</th><th>Available</th><th>Occupancy</th><th>Status</th><th></th></tr>" + rows.map(s => {
  const p = s.ok ? Math.round(used(s) / s.cap * 100) : 100, col = p >= 100 ? "#E83F48" : p >= 80 ? "#fb923c" : "#22c55e";
  return "<tr><td>" + s.name + "</td><td>" + s.cap + "</td><td>" + used(s) + "</td><td>" + rem(s) + "</td><td><div class='bar'><i style='width:" + p + "%;background:" + col + "'></i></div>" + p + "%</td><td style='color:" + col + "'>" + stLabel(s) + "</td><td><button class='btn sm' onclick=\"edit('" + s.id + "')\">Edit</button> <button class='btn sm' onclick=\"occ('" + s.id + "')\">Update occupancy</button> <button class='btn sm' onclick=\"tog('" + s.id + "')\">" + (s.ok ? "Mark unavailable" : "Restore") + "</button></td></tr>"; }).join("");
}
$("add").addEventListener("click", () => {
 const name = $("nName").value.trim(), cap = parseInt($("nCap").value);
 if (!name || !(cap > 0)) { $("err").textContent = "Enter a name and a capacity above 0."; return; }
 $("err").textContent = "";
 const s = {id:newId("S", D.shelters), name:name, cap:cap, occ:0, ok:true, lat:19.78 + Math.random() * 0.12, lng:85.78 + Math.random() * 0.12};
 D.shelters.push(s);
 D.villages.slice().sort((a, b) => km(a, s) - km(b, s)).slice(0, 2).forEach(v => D.roads.push({id:newId("R", D.roads), a:v.id, b:s.id, st:"open"}));
 save(); $("nName").value = ""; $("nCap").value = ""; show();
});
function edit(id){
 const s = D.shelters.find(x => x.id === id);
 const n = prompt("Shelter name", s.name); if (n) s.name = n;
 const c = parseInt(prompt("Total capacity", s.cap)); if (c >= used(s)) s.cap = c; else if (c) alert("Capacity cannot be below people already placed (" + used(s) + ").");
 save(); show();
}
function occ(id){
 const s = D.shelters.find(x => x.id === id), allocated = used(s) - s.occ;
 const o = parseInt(prompt("Current occupancy (people already inside, not counting planner allocations)", s.occ));
 if (o >= 0 && o + allocated <= s.cap) s.occ = o; else alert("Invalid: occupancy plus allocations would exceed capacity " + s.cap + ".");
 save(); show();
}
function tog(id){ const s = D.shelters.find(x => x.id === id); s.ok = !s.ok; if (!s.ok) { for (const v in D.alloc) D.alloc[v] = D.alloc[v].filter(a => a.s !== id); } save(); show(); }
$("q").addEventListener("input", show); $("f").addEventListener("change", show); show();
