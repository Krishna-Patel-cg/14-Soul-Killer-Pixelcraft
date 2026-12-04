// CGApi – a REST-style API over LocalBase. Usage: CGApi.request("GET", "/api/villages").then(res => res.data)
(function (root) {
 var CG = root.CG, routes = [], history = [];
 var RISK = ["Low", "Medium", "High", "Critical"], LEVELS = ["green", "yellow", "red"];
 var STATES = ["Gujarat", "Maharashtra & Goa", "Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh", "Odisha", "West Bengal"];
 function route(m, p, h) { routes.push({m: m, re: new RegExp("^" + p.replace(/:\w+/g, "([^/]+)") + "$"), h: h}); }
 function R(status, data) { return {status: status, ok: status < 400, data: data}; }
 function bad(s, msg) { return R(s, {error: msg}); }
 function km(a, b) { var dx = (a.lng - b.lng) * 105, dy = (a.lat - b.lat) * 111; return Math.sqrt(dx * dx + dy * dy); }
 function newId(p, list) { return p + (Math.max.apply(null, [0].concat(list.map(function (x) { return parseInt(x.id.slice(1)) || 0; }))) + 1); }
 function used(D, s) { var u = s.occ; for (var v in D.alloc) D.alloc[v].forEach(function (a) { if (a.s === s.id) u += a.n; }); return u; }
 function rem(D, s) { return s.ok ? Math.max(0, s.cap - used(D, s)) : 0; }
 function placed(D, v) { return (D.alloc[v.id] || []).reduce(function (t, a) { return t + a.n; }, 0); }
 function roadOf(D, a, b) { return D.roads.find(function (r) { return (r.a === a && r.b === b) || (r.a === b && r.b === a); }); }
 function opts(D, v) {
  var out = [];
  D.shelters.forEach(function (s) { var r = roadOf(D, v.id, s.id); if (r && r.st !== "blocked" && s.ok) out.push({s: s, cost: km(v, s) * (r.st === "risk" ? 2.5 : 1)}); });
  return out.sort(function (a, b) { return a.cost - b.cost; });
 }
 function give(D, v, sid, n) { var a = D.alloc[v.id] = D.alloc[v.id] || [], f = a.find(function (x) { return x.s === sid; }); if (f) f.n += n; else a.push({s: sid, n: n}); }
 function shelterView(D, s) { return Object.assign({}, s, {used: used(D, s), remaining: rem(D, s)}); }

 route("GET", "/api/summary", function () {
  var D = CG.load(), pop = 0, pl = 0, rm = 0;
  D.villages.forEach(function (v) { pop += v.pop; pl += placed(D, v); }); D.shelters.forEach(function (s) { rm += rem(D, s); });
  return R(200, {villages: D.villages.length, shelters: D.shelters.length, population: pop, allocated: pl, unallocated: pop - pl, remainingCapacity: rm, blockedRoads: D.roads.filter(function (r) { return r.st === "blocked"; }).length, sosRequests: CG.all("sos").length});
 });
 route("GET", "/api/villages", function () { var D = CG.load(); return R(200, D.villages.map(function (v) { return Object.assign({}, v, {allocated: placed(D, v)}); })); });
 route("GET", "/api/villages/:id", function (b, p) { var v = CG.load().villages.find(function (x) { return x.id === p[0]; }); return v ? R(200, v) : bad(404, "Village not found"); });
 route("POST", "/api/villages", function (b) {
  var D = CG.load();
  if (!b || !String(b.name || "").trim()) return bad(422, "name is required");
  if (!(parseInt(b.pop) > 0)) return bad(422, "pop must be above 0");
  if (RISK.indexOf(b.risk) < 0) return bad(422, "risk must be one of " + RISK.join(", "));
  var v = {id: newId("V", D.villages), name: String(b.name).trim(), pop: parseInt(b.pop), risk: b.risk, lat: b.lat || 19.8 + Math.random() * 0.15, lng: b.lng || 85.75 + Math.random() * 0.2};
  D.villages.push(v);
  var best = D.shelters.slice().sort(function (x, y) { return km(v, x) - km(v, y); })[0];
  if (best) D.roads.push({id: newId("R", D.roads), a: v.id, b: best.id, st: "open"});
  CG.save(D); CG.log("Village added: " + v.name); return R(201, v);
 });
 route("PUT", "/api/villages/:id", function (b, p) {
  var D = CG.load(), v = D.villages.find(function (x) { return x.id === p[0]; });
  if (!v) return bad(404, "Village not found");
  if (b.name !== undefined) { if (!String(b.name).trim()) return bad(422, "name is required"); v.name = String(b.name).trim(); }
  if (b.pop !== undefined) { if (!(parseInt(b.pop) > 0)) return bad(422, "pop must be above 0"); v.pop = parseInt(b.pop); }
  if (b.risk !== undefined) { if (RISK.indexOf(b.risk) < 0) return bad(422, "invalid risk"); v.risk = b.risk; }
  CG.save(D); CG.log("Village updated: " + v.name); return R(200, v);
 });
 route("DELETE", "/api/villages/:id", function (b, p) {
  var D = CG.load(), v = D.villages.find(function (x) { return x.id === p[0]; }); if (!v) return bad(404, "Village not found");
  D.villages = D.villages.filter(function (x) { return x.id !== v.id; }); D.roads = D.roads.filter(function (r) { return r.a !== v.id && r.b !== v.id; }); delete D.alloc[v.id];
  CG.save(D); CG.log("Village deleted: " + v.name); return R(200, {deleted: v.id});
 });
 route("GET", "/api/shelters", function () { var D = CG.load(); return R(200, D.shelters.map(function (s) { return shelterView(D, s); })); });
 route("POST", "/api/shelters", function (b) {
  var D = CG.load();
  if (!b || !String(b.name || "").trim()) return bad(422, "name is required");
  if (!(parseInt(b.cap) > 0)) return bad(422, "cap must be above 0");
  var s = {id: newId("S", D.shelters), name: String(b.name).trim(), cap: parseInt(b.cap), occ: 0, ok: true, lat: 19.78 + Math.random() * 0.12, lng: 85.78 + Math.random() * 0.12};
  D.shelters.push(s);
  D.villages.slice().sort(function (x, y) { return km(x, s) - km(y, s); }).slice(0, 2).forEach(function (v) { D.roads.push({id: newId("R", D.roads), a: v.id, b: s.id, st: "open"}); });
  CG.save(D); CG.log("Shelter added: " + s.name); return R(201, shelterView(D, s));
 });
 route("PUT", "/api/shelters/:id", function (b, p) {
  var D = CG.load(), s = D.shelters.find(function (x) { return x.id === p[0]; }); if (!s) return bad(404, "Shelter not found");
  var alloc = used(D, s) - s.occ;
  if (b.name !== undefined && String(b.name).trim()) s.name = String(b.name).trim();
  if (b.cap !== undefined) { if (parseInt(b.cap) < s.occ + alloc) return bad(409, "capacity is below people already placed (" + (s.occ + alloc) + ")"); s.cap = parseInt(b.cap); }
  if (b.occ !== undefined) { if (!(parseInt(b.occ) >= 0) || parseInt(b.occ) + alloc > s.cap) return bad(409, "occupancy plus allocations would exceed capacity " + s.cap); s.occ = parseInt(b.occ); }
  if (b.ok !== undefined) { s.ok = !!b.ok; if (!s.ok) for (var v in D.alloc) D.alloc[v] = D.alloc[v].filter(function (a) { return a.s !== s.id; }); }
  CG.save(D); CG.log("Shelter updated: " + s.name); return R(200, shelterView(D, s));
 });
 route("GET", "/api/roads", function () { return R(200, CG.load().roads); });
 route("PUT", "/api/roads/:id", function (b, p) {
  var D = CG.load(), r = D.roads.find(function (x) { return x.id === p[0]; }); if (!r) return bad(404, "Road not found");
  if (["open", "risk", "blocked"].indexOf(b.st) < 0) return bad(422, "st must be open, risk or blocked");
  r.st = b.st; CG.save(D); CG.log("Road " + r.id + " set to " + r.st); return R(200, r);
 });
 route("GET", "/api/allocations", function () { return R(200, CG.load().alloc); });
 route("POST", "/api/allocations", function (b) {
  var D = CG.load(), v = D.villages.find(function (x) { return x.id === b.village; }), s = D.shelters.find(function (x) { return x.id === b.shelter; }), n = parseInt(b.people);
  if (!v || !s) return bad(404, "village or shelter not found");
  if (!(n > 0)) return bad(422, "people must be above 0");
  var r = roadOf(D, v.id, s.id);
  if (!r || r.st === "blocked") return bad(409, "no usable road between " + v.name + " and " + s.name);
  if (!s.ok) return bad(409, s.name + " is unavailable");
  if (n > v.pop - placed(D, v)) return bad(409, "only " + (v.pop - placed(D, v)) + " people still need a shelter");
  if (n > rem(D, s)) return bad(409, "over-allocation blocked: " + s.name + " has " + rem(D, s) + " spaces left");
  give(D, v, s.id, n); CG.save(D); CG.log("Allocated " + n + " from " + v.name + " to " + s.name); return R(201, {village: v.id, shelter: s.id, people: n, remaining: rem(D, s)});
 });
 route("POST", "/api/allocations/auto", function () {
  var D = CG.load(), order = {Critical: 0, High: 1, Medium: 2, Low: 3}; D.alloc = {};
  D.villages.slice().sort(function (a, b) { return order[a.risk] - order[b.risk]; }).forEach(function (v) {
   opts(D, v).forEach(function (o) { var n = Math.min(rem(D, o.s), v.pop - placed(D, v)); if (n > 0) give(D, v, o.s.id, n); });
  });
  CG.save(D); CG.log("All allocations recalculated"); return R(200, D.alloc);
 });
 route("DELETE", "/api/allocations", function () { var D = CG.load(); D.alloc = {}; CG.save(D); CG.log("Allocations cleared"); return R(200, {cleared: true}); });
 route("GET", "/api/alerts", function () { return R(200, STATES.map(function (s) { return {state: s, level: CG.alerts()[s] || "green"}; })); });
 route("PUT", "/api/alerts/:state", function (b, p) {
  var st = decodeURIComponent(p[0]);
  if (STATES.indexOf(st) < 0) return bad(404, "unknown state"); if (LEVELS.indexOf(b.level) < 0) return bad(422, "level must be green, yellow or red");
  var a = CG.all("alerts").filter(function (x) { return x.id !== st; }); a.push({id: st, level: b.level, time: new Date().toISOString()}); CG.put("alerts", a);
  CG.log("Cyclone report: " + st + " is " + b.level); return R(200, {state: st, level: b.level});
 });
 route("GET", "/api/sos", function () { return R(200, CG.all("sos")); });
 route("POST", "/api/sos", function (b) {
  if (!b || !String(b.loc || "").trim() || !(parseInt(b.num) > 0) || !String(b.desc || "").trim() || !/^\d{10}$/.test(String(b.tel || ""))) return bad(422, "loc, num, desc and a 10-digit tel are required");
  var rec = {id: "SOS-" + Date.now(), type: b.type || "Rescue assistance", loc: b.loc, num: parseInt(b.num), desc: b.desc, tel: b.tel, status: "recorded", time: new Date().toISOString()};
  var a = CG.all("sos"); a.push(rec); CG.put("sos", a); CG.log("SOS recorded: " + rec.type + " at " + rec.loc); return R(201, rec);
 });
 route("POST", "/api/citizens", function (b) {
  if (!b || !String(b.name || "").trim() || !/^[6-9]\d{9}$/.test(String(b.mobile || "")) || !b.state || !String(b.village || "").trim()) return bad(422, "name, a valid 10-digit mobile, state and village are required");
  var a = CG.all("citizens"); if (a.some(function (x) { return x.mobile === b.mobile; })) return bad(409, "this mobile number is already registered");
  var rec = Object.assign({}, b, {id: "C" + Date.now(), time: new Date().toISOString()}); a.push(rec); CG.put("citizens", a); CG.log("Citizen registered: " + b.village); return R(201, rec);
 });
 route("GET", "/api/citizens", function () { return R(200, CG.all("citizens")); });
 route("GET", "/api/citizens/:id", function (b, p) { var c = CG.all("citizens").find(function (x) { return x.id === p[0]; }); return c ? R(200, c) : bad(404, "Profile not found"); });
 route("PUT", "/api/citizens/:id", function (b, p) {
  var a = CG.all("citizens"), c = a.find(function (x) { return x.id === p[0]; }); if (!c) return bad(404, "Profile not found");
  if (!String(b.name || "").trim() || !/^[6-9]\d{9}$/.test(String(b.mobile || "")) || !b.state || !String(b.village || "").trim()) return bad(422, "name, a valid 10-digit mobile, state and village are required");
  if (a.some(function (x) { return x.id !== c.id && x.mobile === b.mobile; })) return bad(409, "this mobile number is already registered");
  Object.assign(c, {name: b.name.trim(), mobile: b.mobile, state: b.state, district: b.district || "", village: b.village.trim(), lang: b.lang || c.lang}); CG.put("citizens", a); CG.log("Profile updated: " + c.village); return R(200, c);
 });
 route("DELETE", "/api/citizens/:id", function (b, p) { CG.put("citizens", CG.all("citizens").filter(function (x) { return x.id !== p[0]; })); CG.log("Profile removed"); return R(200, {deleted: p[0]}); });
 route("POST", "/api/login", function (b) {
  if (!b || String(b.id || "").length < 4 || !b.role || !String(b.district || "").trim()) return bad(422, "id (4+ characters), role and district are required");
  var u = {id: b.id, role: b.role, name: b.name, district: b.district, time: new Date().toISOString()};
  var a = CG.all("users").filter(function (x) { return x.id !== b.id; }); a.push(u); CG.put("users", a);
  root.localStorage.setItem("cg_user", JSON.stringify(u)); CG.log("Login: " + b.name); return R(200, u);
 });
 route("GET", "/api/log", function () { return R(200, CG.all("log")); });

 function request(method, path, body) {
  var clean = path.split("?")[0], res = null;
  for (var i = 0; i < routes.length && !res; i++) {
   var m = routes[i].m === method && routes[i].re.exec(clean);
   if (m) { try { res = routes[i].h(body || {}, m.slice(1)); } catch (e) { res = bad(500, String(e.message || e)); } }
  }
  if (!res) res = bad(404, "No route for " + method + " " + clean);
  history.unshift({time: new Date().toLocaleTimeString(), method: method, path: path, status: res.status});
  history.length = Math.min(history.length, 30);
  return Promise.resolve(res);
 }
 // Weather endpoint: live Open-Meteo data, cached for 10 minutes in LocalBase (works offline from cache)
 function weather(cities) {
  var key = "weather:" + cities.length, hit = CG.all("cache").find(function (x) { return x.id === key; });
  if (hit && Date.now() - hit.t < 600000) return Promise.resolve(hit.data);
  var url = "https://api.open-meteo.com/v1/forecast?latitude=" + cities.map(function (c) { return c[1]; }).join(",") + "&longitude=" + cities.map(function (c) { return c[2]; }).join(",") +
   "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_direction_10m,weather_code,visibility&daily=sunrise,sunset&timezone=Asia%2FKolkata";
  return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
   var c = CG.all("cache").filter(function (x) { return x.id !== key; }); c.push({id: key, t: Date.now(), data: j}); CG.put("cache", c); return j;
  }).catch(function (e) { if (hit) return hit.data; throw e; });
 }
 root.CGApi = {request: request, weather: weather, history: history, routes: routes.map(function (r) { return r.m + " " + r.re.source; })};
})(typeof window !== "undefined" ? window : globalThis);
