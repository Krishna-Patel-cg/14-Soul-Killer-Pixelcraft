// LocalBase – the website's database. Records live in the browser (localStorage) in named collections,
// with a Localbase-style API: db.collection("villages").add / get / doc(id).get / set / update / delete
(function (root) {
 var NS = "cglb:", store = root.localStorage;
 var NAMES = ["villages", "shelters", "roads", "alloc", "alerts", "sos", "citizens", "users", "log", "cache"];
 function rd(c) { try { return JSON.parse(store.getItem(NS + c)) || []; } catch (e) { return []; } }
 function wr(c, a) { store.setItem(NS + c, JSON.stringify(a)); }
 function seedData() { return {
  villages: [{id:"V1",name:"Kendra",lat:19.90,lng:85.85,pop:1800,risk:"Critical"},{id:"V2",name:"Nuagaon",lat:19.84,lng:85.93,pop:1200,risk:"High"},{id:"V3",name:"Sahi",lat:19.78,lng:85.80,pop:900,risk:"Medium"},{id:"V4",name:"Chandan",lat:19.72,lng:85.90,pop:1500,risk:"Critical"},{id:"V5",name:"Balipur",lat:19.93,lng:85.76,pop:700,risk:"Low"}],
  shelters: [{id:"S1",name:"Govt High School",lat:19.87,lng:85.80,cap:1500,occ:200,ok:true},{id:"S2",name:"Cyclone Centre",lat:19.81,lng:85.86,cap:1000,occ:0,ok:true},{id:"S3",name:"Community Hall",lat:19.75,lng:85.84,cap:800,occ:100,ok:true}],
  roads: [{id:"R1",a:"V5",b:"S1",st:"open"},{id:"R2",a:"V1",b:"S1",st:"open"},{id:"R3",a:"V1",b:"S2",st:"risk"},{id:"R4",a:"V2",b:"S2",st:"open"},{id:"R5",a:"V3",b:"S2",st:"open"},{id:"R6",a:"V3",b:"S3",st:"open"},{id:"R7",a:"V4",b:"S3",st:"open"},{id:"R8",a:"V4",b:"S2",st:"risk"},{id:"R9",a:"V3",b:"S1",st:"open"}], alloc: {}}; }
 function init() {
  if (store.getItem(NS + "_init")) return;
  var old = null; try { old = JSON.parse(store.getItem("cg_data")); } catch (e) {}
  var d = old && old.villages ? old : seedData();
  wr("villages", d.villages); wr("shelters", d.shelters); wr("roads", d.roads);
  wr("alloc", Object.keys(d.alloc || {}).map(function (k) { return {id:k, items:d.alloc[k]}; }));
  try { wr("sos", JSON.parse(store.getItem("cg_sos")) || []); } catch (e) {}
  store.setItem(NS + "_init", "1");
 }
 init();
 function toast(msg) {
  if (typeof document === "undefined" || !document.body) return;
  var d = document.createElement("div"); d.className = "cgtoast"; d.textContent = msg; document.body.appendChild(d);
  setTimeout(function () { d.remove(); }, 1800);
 }
 var db = { collection: function (c) { return {
  add: function (o, key) { var a = rd(c), r = Object.assign({}, o, {id: key || o.id || c.charAt(0) + Date.now()}); a.push(r); wr(c, a); return Promise.resolve(r); },
  get: function () { return Promise.resolve(rd(c)); },
  delete: function () { wr(c, []); return Promise.resolve(); },
  doc: function (id) { return {
   get: function () { return Promise.resolve(rd(c).find(function (x) { return x.id === id; }) || null); },
   set: function (o) { var a = rd(c).filter(function (x) { return x.id !== id; }); a.push(Object.assign({}, o, {id: id})); wr(c, a); return Promise.resolve(); },
   update: function (o) { var a = rd(c); a.forEach(function (x, i) { if (x.id === id) a[i] = Object.assign({}, x, o); }); wr(c, a); return Promise.resolve(); },
   delete: function () { wr(c, rd(c).filter(function (x) { return x.id !== id; })); return Promise.resolve(); } }; } }; } };
 var CG = {
  db: db, all: rd, put: wr, toast: toast, NAMES: NAMES,
  load: function () { var al = {}; rd("alloc").forEach(function (x) { al[x.id] = x.items; }); return {villages: rd("villages"), shelters: rd("shelters"), roads: rd("roads"), alloc: al}; },
  save: function (D) {
   wr("villages", D.villages); wr("shelters", D.shelters); wr("roads", D.roads);
   wr("alloc", Object.keys(D.alloc).map(function (k) { return {id:k, items:D.alloc[k]}; }));
   toast("Saved to LocalBase");
  },
  alerts: function () { var o = {}; rd("alerts").forEach(function (x) { o[x.id] = x.level; }); return o; },
  alertsTime: function () { var t = null; rd("alerts").forEach(function (x) { if (!t || x.time > t) t = x.time; }); return t; },
  log: function (m) { var a = rd("log"); a.unshift({id:"L" + Date.now() + Math.random().toString(36).slice(2, 5), time:new Date().toISOString(), msg:m}); wr("log", a.slice(0, 100)); },
  exportAll: function () { var o = {}; NAMES.forEach(function (n) { o[n] = rd(n); }); return JSON.stringify(o, null, 1); },
  importAll: function (txt) { var o = JSON.parse(txt); NAMES.forEach(function (n) { if (Array.isArray(o[n])) wr(n, o[n]); }); },
  reset: function () { Object.keys(store).forEach(function (k) { if (k.indexOf(NS) === 0) store.removeItem(k); }); init(); },
  count: function () { return NAMES.filter(function (n) { return n !== "cache"; }).reduce(function (t, n) { return t + rd(n).length; }, 0); }
 };
 root.CG = CG;
 if (typeof document === "undefined") return;
 document.addEventListener("DOMContentLoaded", function () {
  var chip = document.createElement("button"); chip.className = "cgchip"; document.body.appendChild(chip);
  var pan = document.createElement("div"); pan.className = "cgpanel"; pan.hidden = true; document.body.appendChild(pan);
  function paint() {
   chip.textContent = "LocalBase · " + CG.count() + " records";
   pan.innerHTML = "<b>LocalBase</b><br>" + CG.NAMES.filter(function (n) { return n !== "cache"; }).map(function (n) { return n + ": " + rd(n).length; }).join(" · ") +
    "<div class='tools'><button class='btn sm' id='cgx'>Export JSON</button><label class='btn sm ghost'>Import<input id='cgi' type='file' accept='.json' hidden></label><button class='btn sm' id='cgr'>Reset data</button></div>";
   pan.querySelector("#cgx").onclick = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([CG.exportAll()], {type:"application/json"})); a.download = "cyclone-guard-data.json"; a.click(); };
   pan.querySelector("#cgi").onchange = function (e) { var f = e.target.files[0]; if (!f) return; f.text().then(function (t) { try { CG.importAll(t); location.reload(); } catch (x) { toast("Invalid file"); } }); };
   pan.querySelector("#cgr").onclick = function () { if (confirm("Reset all saved data?")) { CG.reset(); location.reload(); } };
  }
  chip.onclick = function () { paint(); pan.hidden = !pan.hidden; };
  paint();
 });
})(typeof window !== "undefined" ? window : globalThis);
