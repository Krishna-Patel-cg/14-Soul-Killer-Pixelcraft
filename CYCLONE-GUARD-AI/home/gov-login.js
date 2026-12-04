// Government services login (prototype, no real authentication)
const $ = id => document.getElementById(id);
const SERVICES = [
 {k:"police", n:"Police", c:"#3b82f6", d:"Traffic control, road closures and evacuation security", idl:"Badge / PIS number", go:"../route-monitoring/route-monitoring.html"},
 {k:"ndrf", n:"NDRF / SDRF Rescue", c:"#f97316", d:"Rescue requests and emergency reports", idl:"Team / personnel ID", go:"../emergency-reports/emergency-reports.html"},
 {k:"fire", n:"Fire & Emergency Services", c:"#ef4444", d:"Hazard map, flooded and blocked areas", idl:"Station / employee ID", go:"../disaster-map/disaster-map.html"},
 {k:"health", n:"Health & Ambulance", c:"#22c55e", d:"Shelter capacity and medical support", idl:"Employee ID", go:"../shelter-management/shelter-management.html"},
 {k:"relief", n:"Revenue & Relief (SDMA)", c:"#a855f7", d:"Village records and evacuation planning", idl:"Officer ID", go:"../evacuation-planner/evacuation-planner.html"},
 {k:"district", n:"District Administration", c:"#13BCE8", d:"Command dashboard for collectors and control rooms", idl:"Officer ID", go:"../dashboard/dashboard.html"}
];
let chosen = null;
SERVICES.forEach(s => {
 const b = document.createElement("button");
 b.style.setProperty("--c", s.c);
 b.innerHTML = "<b>" + s.n + "</b><small>" + s.d + "</small>";
 b.addEventListener("click", () => {
  chosen = s;
  document.querySelectorAll(".svc button").forEach(x => x.classList.remove("on")); b.classList.add("on");
  $("form").hidden = false; $("role").textContent = s.n + " login"; $("role").style.color = s.c;
  $("uid").placeholder = s.idl; $("err").textContent = ""; $("uid").focus();
 });
 $("svc").appendChild(b);
});
$("form").addEventListener("submit", e => {
 e.preventDefault();
 const id = $("uid").value.trim(), pw = $("pw").value, dist = $("dist").value.trim();
 if (id.length < 4 || pw.length < 6 || !dist) { $("err").textContent = "Enter an ID (4+ characters), a password (6+ characters) and your district or unit."; return; }
 CGApi.request("POST", "/api/login", {role:chosen.k, name:chosen.n, id:id, district:dist});
 $("err").className = "err ok"; $("err").textContent = "Signed in as " + chosen.n + ". Opening your workspace…";
 setTimeout(() => { location.href = chosen.go; }, 700);
});

$("menuBtn").addEventListener("click", () => $("links").classList.toggle("open"));
