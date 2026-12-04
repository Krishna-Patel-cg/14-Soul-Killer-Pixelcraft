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
 let pop = 0, pl = 0, rm = 0, blk = 0;
 D.villages.forEach(v => { pop += v.pop; pl += placed(v); });
 D.shelters.forEach(s => { rm += rem(s); });
 D.roads.forEach(r => { if (r.st === "blocked") blk++; });
 const c = [["Affected villages", D.villages.length], ["People to evacuate", pop], ["Shelters", D.shelters.length], ["Available spaces", rm], ["Blocked roads", blk]];
 $("cards").innerHTML = c.map(x => "<div class='glass'><small>" + x[0] + "</small><br><b style='font-size:30px;color:#13BCE8'>" + x[1] + "</b></div>").join("");
 const pct = pop ? Math.round(pl / pop * 100) : 0;
 $("prog").style.width = pct + "%"; $("progTxt").textContent = pl + " of " + pop + " people allocated to shelters (" + pct + "%)";
 $("chart").innerHTML = D.shelters.map(s => { const p = s.ok ? Math.round(used(s) / s.cap * 100) : 100; const col = p >= 100 ? "#E83F48" : p >= 80 ? "#fb923c" : "#22c55e";
  return "<p>" + s.name + " – " + p + "%</p><div class='bar'><i style='width:" + p + "%;background:" + col + "'></i></div>"; }).join("");
 let a = "";
 D.roads.forEach(r => { if (r.st === "blocked") a += "<div class='msg bad'> Road " + nm(r.a) + " ↔ " + nm(r.b) + " is blocked.</div>"; });
 D.villages.forEach(v => { if (placed(v) < v.pop) a += "<div class='msg warn'> " + v.name + ": " + (v.pop - placed(v)) + " people not yet allocated.</div>"; });
 D.shelters.forEach(s => { if (!s.ok || used(s) >= s.cap) a += "<div class='msg bad'> " + s.name + " is full or unavailable.</div>"; });
 $("alerts").innerHTML = a || "<div class='msg'>No alerts.</div>";
}
show();

const PRE = [["GET","/api/summary"],["GET","/api/villages"],["GET","/api/shelters"],["GET","/api/alerts"],["GET","/api/log"],["POST","/api/allocations/auto"],["PUT","/api/roads/R3",'{"st":"blocked"}'],["PUT","/api/alerts/Odisha",'{"level":"red"}']];
$("presets").innerHTML = PRE.map((x, i) => "<button class='btn ghost sm' data-i='" + i + "'>" + x[0] + " " + x[1] + "</button>").join("");
$("presets").addEventListener("click", e => { const x = PRE[e.target.dataset.i]; if (!x) return; $("am").value = x[0]; $("ap").value = x[1]; $("ab").value = x[2] || ""; });
function send(){
 let body = null; try { body = $("ab").value.trim() ? JSON.parse($("ab").value) : null; } catch(e) { $("ares").textContent = "Body is not valid JSON."; return; }
 CGApi.request($("am").value, $("ap").value, body).then(r => {
  $("ares").textContent = r.status + (r.ok ? " OK" : " Error") + "\n" + JSON.stringify(r.data, null, 2);
  $("ahist").textContent = CGApi.history.slice(0, 6).map(h => h.time + " " + h.method + " " + h.path + " → " + h.status).join("   |   ");
  D = CG.load(); show();
 });
}
$("ago").addEventListener("click", send);
