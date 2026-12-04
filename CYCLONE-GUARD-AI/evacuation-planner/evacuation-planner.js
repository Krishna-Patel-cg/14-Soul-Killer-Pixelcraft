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
const order = {Critical:0, High:1, Medium:2, Low:3};
function options(v){
 const out = [];
 D.shelters.forEach(s => { const r = roadOf(v.id, s.id); if (r && r.st !== "blocked" && s.ok) out.push({s:s, r:r, cost:km(v, s) * (r.st === "risk" ? 2.5 : 1)}); });
 return out.sort((a, b) => a.cost - b.cost);
}
function need(v){ return v.pop - placed(v); }
function give(v, sid, n){
 const a = D.alloc[v.id] = D.alloc[v.id] || [], f = a.find(x => x.s === sid);
 if (f) f.n += n; else a.push({s:sid, n:n});
}
function show(){
 const sel = $("vSel"), keep = sel.value;
 sel.innerHTML = D.villages.map(v => "<option value='" + v.id + "'>" + v.name + "</option>").join(""); if (keep) sel.value = keep;
 const v = D.villages.find(x => x.id === sel.value); if (!v) return;
 $("info").innerHTML = "<b>" + v.name + "</b> – population " + v.pop + " – " + tag(v.risk) + " – allocated " + placed(v) + " – still to place <b>" + need(v) + "</b>";
 const op = options(v);
 $("tb").innerHTML = "<tr><th>Shelter</th><th>Road</th><th>Distance</th><th>Remaining capacity</th><th>Allocated here</th></tr>" + D.shelters.map(s => {
  const r = roadOf(v.id, s.id), al = (D.alloc[v.id] || []).filter(a => a.s === s.id).reduce((t, a) => t + a.n, 0);
  return "<tr><td>" + s.name + (s.ok ? "" : " (unavailable)") + "</td><td style='color:" + (r ? colors[r.st] : "#888") + "'>" + (r ? r.st : "no road") + "</td><td>" + km(v, s).toFixed(1) + " km</td><td>" + rem(s) + "</td><td>" + al + "</td></tr>"; }).join("");
 const best = op.find(o => rem(o.s) > 0), total = op.reduce((t, o) => t + rem(o.s), 0);
 let m = "", cls = "msg";
 if (need(v) === 0) m = " Fully allocated.";
 else if (!op.length) { m = " No reachable shelter (roads blocked or shelters unavailable). Reopen a road or request rescue."; cls = "msg bad"; }
 else if (!best) { m = " All reachable shelters are full."; cls = "msg bad"; }
 else { m = "Recommended: <b>" + best.s.name + "</b> (" + rem(best.s) + " spaces left)."; if (total < need(v)) { m += " Reachable shelters can hold only " + total + " of " + need(v) + " people – " + (need(v) - total) + " will remain unplaced."; cls = "msg warn"; } }
 $("rec").className = cls; $("rec").innerHTML = m;
 $("pick").innerHTML = op.map(o => "<option value='" + o.s.id + "'" + (best && o.s.id === best.s.id ? " selected" : "") + ">" + o.s.name + " (" + rem(o.s) + " left)</option>").join("");
 $("amt").value = best ? Math.min(need(v), rem(best.s)) : "";
}
$("approve").addEventListener("click", () => {
 const v = D.villages.find(x => x.id === $("vSel").value), s = D.shelters.find(x => x.id === $("pick").value), n = parseInt($("amt").value);
 if (!s || !(n > 0)) { $("err").textContent = "Pick a shelter and number of people."; return; }
 if (n > need(v)) { $("err").textContent = "Only " + need(v) + " people still need a shelter."; return; }
 if (n > rem(s)) { $("err").textContent = "Over-allocation blocked: " + s.name + " has only " + rem(s) + " spaces left."; return; }
 $("err").textContent = ""; give(v, s.id, n); save(); show();
});
$("auto").addEventListener("click", () => {
 D.alloc = {};
 D.villages.slice().sort((a, b) => order[a.risk] - order[b.risk]).forEach(v => {
  options(v).forEach(o => { const n = Math.min(rem(o.s), need(v)); if (n > 0) give(v, o.s.id, n); });
 });
 save(); show();
});
$("clear").addEventListener("click", () => { D.alloc = {}; save(); show(); });
$("vSel").addEventListener("change", show); show();
