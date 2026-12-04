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
const map = L.map("map").setView([19.83, 85.85], 10);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution:"© OpenStreetMap"}).addTo(map);
const pts = id => { const n = D.villages.concat(D.shelters).find(x => x.id === id); return [n.lat, n.lng]; };
D.roads.forEach(r => L.polyline([pts(r.a), pts(r.b)], {color:colors[r.st], weight:6, dashArray:r.st === "blocked" ? "4 8" : null}).addTo(map).bindPopup(nm(r.a) + " ↔ " + nm(r.b) + ": " + r.st));
D.villages.forEach(v => L.circleMarker([v.lat, v.lng], {radius:11, color:"#fff", fillColor:riskCol[v.risk], fillOpacity:1}).addTo(map)
 .bindPopup("<b>" + v.name + "</b><br>Population: " + v.pop + "<br>Risk: " + v.risk + "<br>Allocated: " + placed(v)));
D.shelters.forEach(s => L.marker([s.lat, s.lng], {icon:L.divIcon({className:"", html:"<div style='background:#13BCE8;color:#012;padding:2px 6px;border-radius:6px;font-weight:700'> " + rem(s) + "</div>"})}).addTo(map)
 .bindPopup("<b>" + s.name + "</b><br>Capacity: " + s.cap + "<br>Remaining: " + rem(s) + "<br>Status: " + stLabel(s)));
