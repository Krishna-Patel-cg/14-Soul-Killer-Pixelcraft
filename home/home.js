// CYCLONE GUARD AI – homepage script (vanilla JS, beginner friendly)
const $ = id => document.getElementById(id);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 1. LANGUAGES (English + Hindi complete; others fall back to English) ----------
const TXT = {
 en:{n_home:"Home",n_about:"About",n_map:"Disaster Map",n_shel:"Shelters",n_safe:"Safety & Alerts",n_help:"Help",login:"Official Login",wx_title:"Current weather in major cities",fc:"Forecast",calm:"Calm",loadw:"Loading live weather…",signup:"Sign Up",h1:"Every Life Matters.",intro:"Cyclone Guard AI helps villagers, disaster officers and rescue teams plan evacuation: find risky areas, match people to shelters, watch road conditions and choose the safest routes.",b_explore:"Explore Platform",b_safe:"Check My Safety",b_shel:"Find Safe Shelter",warnlvl:"Warning level",notconn:"Review the latest district bulletin",wx:"Weather",unavail:"Check rainfall, wind speed and coastal conditions",near:"Nearby shelter",sim:"local guidance",tick:"CYCLONE READINESS • Follow district authority instructions • Keep medicines, documents and drinking water ready • Avoid coastal roads during severe weather • Emergency: 112 • Disaster helpline: 1070",a_title:"Emergency Alert Centre",a_txt:"Understand the alert level announced for your district and follow instructions from local authorities.",a_view:"View official alerts",l_g:"Green – Safe",l_y:"Yellow – Be Alert",l_o:"Orange – Be Prepared",l_r:"Red – Take Action",m_title:"India Cyclone Monitoring",c_map:"Interactive India alert map",mapnote:"Illustrative starting levels. Update each zone after reviewing the latest IMD bulletin; map colors are not an official warning.",c_sat:"Satellite & Radar Guide",c_news:"Official News Centre",n1:"Cyclone bulletins and warnings",n2:"Common Alerting Protocol alerts by district",n3:"Cyclone preparedness guidelines",more:"Read more",video:"Video briefing",w_title:"Weather & Safety",tips:"Cyclone safety",t1:"Follow only official warnings and local authority instructions.",t2:"Move to the nearest designated shelter when told to evacuate.",t3:"Keep documents, medicines, water and a torch in a waterproof bag.",t4:"Avoid flooded roads and fallen power lines.",s_title:"Platform Statistics",s_note:"",how_title:"How it works",h_1:"Monitor cyclone",h_2:"Identify dangerous areas",h_3:"Allocate safe shelters",h_4:"Evacuate safely",roles:"Villagers get alerts and shelter directions. Officers allocate people and reroute around blocked roads. Rescue teams respond to SOS requests.",help_title:"Help",help_txt:"Emergency: 112 • Disaster helpline: 1070. Use the red SOS button for a request, or the assistant for guidance.",f_about:"Smarter cyclone readiness, clearer evacuation planning and safer communities.",ai_title:"Help assistant",sos_title:"Emergency request",sos_send:"Submit request",sos_note:"For immediate rescue or life-threatening danger, call 112 directly. Share your exact location and the number of people needing help.",vid_txt:"Review the latest IMD bulletin and district authority instructions before evacuation.",
  wx_t:"Temperature",wx_f:"Feels like",wx_h:"Humidity",wx_w:"Wind",wx_r:"Rainfall",wx_v:"Visibility",wx_s:"Sunrise / sunset",na:"Not available",st_v:"Registered villages",st_s:"Registered shelters",st_e:"People placed in shelters",st_r:"Active rescue requests",st_c:"Available shelter capacity",st_u:"Unsafe roads",loc_ask:"Allow location to show nearby shelters? Your location is used once and not tracked.",loc_deny:"Location not shared. Please choose your state manually in the Dashboard.",loc_ok:"Your approximate location",loc_note:"Check the latest district bulletin and confirm shelter access with local authorities before travelling.",tab_sat:"Satellite imagery helps identify the storm centre, spiral cloud bands and the direction of cloud movement. Compare successive official observations to understand how the system is changing.",tab_cloud:"Cloud bands wrapping around the storm centre can indicate circulation and organization. Watch for expanding cloud shields and changing movement in successive observations.",tab_rain:"Radar reflectivity shows where rain is falling and where intense rain bands are developing. Stronger echoes can indicate heavier rainfall; follow official rainfall warnings for your district.",tab_track:"A cyclone track bulletin includes the storm centre, forecast positions, expected movement and uncertainty area. Always check the issue time and the latest official forecast before acting.",ph:"Ask…",ai_hi:"Hello! I can share general safety guidance only. I cannot confirm live shelter space or road status.",
  q1:"What to pack?",q2:"Where is my shelter?",q3:"Emergency numbers",a1:"Pack ID, medicines, drinking water, dry food, torch, phone charger and a waterproof bag.",a2:"Open the Shelters section and contact the listed local authority to confirm which shelter is designated for your area and whether it is accepting evacuees.",a3:"Call 112 for emergencies and 1070 for the disaster helpline.",a0:"For urgent help, call 112. For district disaster support, call 1070. Follow the latest instructions from your district administration.",sFill:"Please fill location, number of people, description and a 10-digit phone.",sS1:"Your details have been recorded on this device. Call 112 now for immediate rescue assistance."},
 hi:{n_home:"होम",n_about:"परिचय",n_map:"आपदा नक्शा",n_shel:"आश्रय",n_safe:"सुरक्षा और अलर्ट",n_help:"सहायता",login:"अधिकारी लॉगिन",wx_title:"प्रमुख शहरों में वर्तमान मौसम",fc:"पूर्वानुमान",calm:"शांत",loadw:"लाइव मौसम लोड हो रहा है…",signup:"साइन अप",h1:"हर जीवन अनमोल है।",intro:"साइक्लोन गार्ड AI ग्रामीणों, आपदा अधिकारियों और बचाव दलों को निकासी की योजना बनाने में मदद करता है: खतरे वाले इलाके पहचानें, लोगों को आश्रय दें, सड़कों पर नज़र रखें और सबसे सुरक्षित मार्ग चुनें।",b_explore:"प्लेटफ़ॉर्म देखें",b_safe:"मेरी सुरक्षा जाँचें",b_shel:"सुरक्षित आश्रय खोजें",warnlvl:"चेतावनी स्तर",notconn:"जिले की नवीनतम चेतावनी देखें",wx:"मौसम",unavail:"वर्षा, हवा की गति और तटीय स्थिति देखें",near:"नज़दीकी आश्रय",sim:"स्थानीय मार्गदर्शन",tick:"चक्रवात तैयारी • जिला प्रशासन के निर्देशों का पालन करें • दवाइयाँ, दस्तावेज़ और पीने का पानी तैयार रखें • खराब मौसम में तटीय सड़कों से बचें • आपातकाल: 112 • आपदा हेल्पलाइन: 1070",a_title:"आपातकालीन अलर्ट केंद्र",a_txt:"अपने जिले के लिए घोषित चेतावनी स्तर समझें और स्थानीय प्रशासन के निर्देशों का पालन करें।",a_view:"आधिकारिक अलर्ट देखें",l_g:"हरा – सुरक्षित",l_y:"पीला – सतर्क रहें",l_o:"नारंगी – तैयार रहें",l_r:"लाल – कार्रवाई करें",m_title:"भारत चक्रवात निगरानी",c_map:"इंटरैक्टिव भारत चेतावनी नक्शा",mapnote:"ये प्रारंभिक उदाहरण स्तर हैं। नवीनतम IMD बुलेटिन देखकर प्रत्येक क्षेत्र अपडेट करें; नक्शे के रंग आधिकारिक चेतावनी नहीं हैं।",c_sat:"उपग्रह और रडार मार्गदर्शिका",c_news:"आधिकारिक समाचार केंद्र",n1:"चक्रवात बुलेटिन और चेतावनियाँ",n2:"जिलेवार अलर्ट",n3:"चक्रवात तैयारी दिशानिर्देश",more:"और पढ़ें",video:"वीडियो ब्रीफिंग",w_title:"मौसम और सुरक्षा",tips:"चक्रवात सुरक्षा",t1:"केवल आधिकारिक चेतावनियों और स्थानीय प्रशासन के निर्देशों का पालन करें।",t2:"निकासी का निर्देश मिलने पर निकटतम आश्रय में जाएँ।",t3:"दस्तावेज़, दवाइयाँ, पानी और टॉर्च जलरोधी थैले में रखें।",t4:"बाढ़ वाली सड़कों और गिरे बिजली तारों से बचें।",s_title:"प्लेटफ़ॉर्म आँकड़े",s_note:"",how_title:"यह कैसे काम करता है",h_1:"चक्रवात की निगरानी",h_2:"खतरनाक क्षेत्र पहचानें",h_3:"सुरक्षित आश्रय आवंटित करें",h_4:"सुरक्षित निकासी",roles:"ग्रामीणों को अलर्ट और आश्रय दिशा मिलती है। अधिकारी लोगों को आवंटित करते हैं और बंद सड़कों से बचाते हैं। बचाव दल SOS अनुरोधों पर कार्य करते हैं।",help_title:"सहायता",help_txt:"आपातकाल: 112 • आपदा हेल्पलाइन: 1070। अनुरोध के लिए लाल SOS बटन या मार्गदर्शन के लिए सहायक का उपयोग करें।",f_about:"बेहतर चक्रवात तैयारी, स्पष्ट निकासी योजना और सुरक्षित समुदाय।",ai_title:"सहायता सहायक",sos_title:"आपातकालीन अनुरोध",sos_send:"अनुरोध भेजें",sos_note:"तत्काल बचाव या जान के खतरे में सीधे 112 पर कॉल करें। अपना सही स्थान और सहायता चाहने वाले लोगों की संख्या बताएं।",vid_txt:"निकासी से पहले नवीनतम IMD बुलेटिन और जिला प्रशासन के निर्देश देखें।",
  wx_t:"तापमान",wx_f:"महसूस तापमान",wx_h:"आर्द्रता",wx_w:"हवा",wx_r:"वर्षा",wx_v:"दृश्यता",wx_s:"सूर्योदय / सूर्यास्त",na:"उपलब्ध नहीं",st_v:"पंजीकृत गाँव",st_s:"पंजीकृत आश्रय",st_e:"आश्रय में रखे लोग",st_r:"सक्रिय बचाव अनुरोध",st_c:"उपलब्ध आश्रय क्षमता",st_u:"असुरक्षित सड़कें",loc_ask:"नज़दीकी आश्रय दिखाने के लिए स्थान की अनुमति दें? स्थान एक बार उपयोग होगा, ट्रैक नहीं होगा।",loc_deny:"स्थान साझा नहीं किया। कृपया डैशबोर्ड में राज्य मैन्युअली चुनें।",loc_ok:"आपका अनुमानित स्थान",loc_note:"यात्रा से पहले जिले की नवीनतम चेतावनी देखें और स्थानीय प्रशासन से आश्रय की उपलब्धता की पुष्टि करें।",tab_sat:"उपग्रह चित्र तूफान के केंद्र, सर्पिल बादलों और बादलों की दिशा पहचानने में मदद करते हैं। प्रणाली में बदलाव समझने के लिए लगातार आधिकारिक चित्रों की तुलना करें।",tab_cloud:"तूफान के केंद्र के चारों ओर घूमती बादल पट्टियाँ उसके परिसंचरण और संगठन का संकेत दे सकती हैं। लगातार अवलोकनों में बादलों के फैलाव और दिशा पर ध्यान दें।",tab_rain:"रडार से पता चलता है कि वर्षा कहाँ हो रही है और तेज वर्षा पट्टियाँ कहाँ बन रही हैं। अपने जिले की आधिकारिक वर्षा चेतावनियों का पालन करें।",tab_track:"चक्रवात पथ बुलेटिन में तूफान का केंद्र, अनुमानित स्थिति, दिशा और अनिश्चितता क्षेत्र होता है। कार्रवाई से पहले नवीनतम आधिकारिक पूर्वानुमान देखें।",ph:"पूछें…",ai_hi:"नमस्ते! मैं केवल सामान्य सुरक्षा जानकारी दे सकता हूँ। लाइव आश्रय स्थान या सड़क स्थिति की पुष्टि नहीं कर सकता।",
  q1:"क्या साथ रखें?",q2:"मेरा आश्रय कहाँ है?",q3:"आपातकालीन नंबर",a1:"पहचान पत्र, दवाइयाँ, पीने का पानी, सूखा खाना, टॉर्च, फोन चार्जर और जलरोधी थैला रखें।",a2:"Shelters अनुभाग देखें और स्थानीय प्रशासन से पुष्टि करें कि आपके क्षेत्र के लिए कौन-सा आश्रय निर्धारित है और वहाँ लोगों को लिया जा रहा है या नहीं।",a3:"आपातकाल के लिए 112 और आपदा हेल्पलाइन के लिए 1070 पर कॉल करें।",a0:"तत्काल सहायता के लिए 112 और जिला आपदा सहायता के लिए 1070 पर कॉल करें। जिला प्रशासन के नवीनतम निर्देशों का पालन करें।",sFill:"कृपया स्थान, लोगों की संख्या, विवरण और 10 अंकों का फोन भरें।",sS1:"अनुरोध प्राप्त (स्थानीय रूप से सहेजा)"}
};
let lang = localStorage.getItem("cg_lang") || "en";
function t(k){ return (TXT[lang] && TXT[lang][k]) || TXT.en[k] || k; }
function applyLang(){
 document.documentElement.lang = lang;
 document.querySelectorAll("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
 $("chatIn").placeholder = t("ph");
 buildWeather(); buildStrip(); buildSugg(); showTab(currentTab);
}
$("lang").value = lang;
$("lang").addEventListener("change", e => { lang = e.target.value; localStorage.setItem("cg_lang", lang); applyLang(); });
// ---------- 2. TYPING ANIMATION ----------
const phrases = ["Second Counts","Moment Matters","Warning Matters","Decision Matters","Rescue Matters"];
let pi = 0, ci = 0, del = false;
function typeLoop(){
 const word = phrases[pi], el = $("typed");
 if (reduce) { el.textContent = word; return; }
 ci += del ? -1 : 1;
 el.textContent = word.slice(0, ci);
 let wait = del ? 50 : 100;
 if (!del && ci === word.length) { del = true; wait = 1400; }
 else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 300; }
 setTimeout(typeLoop, wait);
}
//---------- 3. NAVBAR ----------
$("menuBtn").addEventListener("click", () => $("links").classList.toggle("open"));
document.querySelectorAll("#links a").forEach(a => a.addEventListener("click", () => $("links").classList.remove("open")));
// ---------- 4. INTERACTIVE INDIA CYCLONE ALERT MAP ----------
const map = L.map("map", {minZoom:4, maxBounds:[[2,60],[40,100]]}).setView([21.2,82], 5);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution:"©️ OpenStreetMap contributors"}).addTo(map);
const CITIES = [["Delhi",28.61,77.21],["Mumbai",19.08,72.88],["Kolkata",22.57,88.36],["Chennai",13.08,80.27],["Bhubaneswar",20.30,85.82],["Visakhapatnam",17.69,83.22],["Hyderabad",17.39,78.49],["Bengaluru",12.97,77.59],["Ahmedabad",23.02,72.57],["Patna",25.59,85.14],["Guwahati",26.14,91.74],["Thiruvananthapuram",8.52,76.94],["Puri",19.81,85.83]];
const ZONES = [
 {id:"kutch",name:"Kutch coast",lat:22.9,lng:69.5,level:"green"},
 {id:"mumbai",name:"Mumbai coast",lat:19.1,lng:72.8,level:"yellow"},
 {id:"goa",name:"Goa coast",lat:15.3,lng:73.9,level:"green"},
 {id:"karnataka",name:"Karnataka coast",lat:13.0,lng:74.8,level:"green"},
 {id:"kerala",name:"Kerala coast",lat:10.2,lng:76.2,level:"green"},
 {id:"tamilnadu",name:"Tamil Nadu coast",lat:11.0,lng:80.0,level:"yellow"},
 {id:"andhra",name:"Andhra coast",lat:16.7,lng:82.2,level:"yellow"},
 {id:"odisha",name:"Odisha coast",lat:19.8,lng:86.7,level:"red"},
 {id:"bengal",name:"West Bengal coast",lat:21.8,lng:88.3,level:"yellow"}
];
const LEVELS = {green:{color:"#22c55e",label:"Normal"},yellow:{color:"#facc15",label:"Watch"},red:{color:"#E83F48",label:"High alert"}};
const zoneLayers = {};
try {
 const savedLevels=JSON.parse(localStorage.getItem("cg_zone_alerts")||"{}");
 ZONES.forEach(z=>{if(LEVELS[savedLevels[z.id]]) z.level=savedLevels[z.id];});
} catch(error) {}
function drawZones(){
 Object.values(zoneLayers).forEach(item=>map.removeLayer(item.group));
 ZONES.forEach(z=>{
  const info=LEVELS[z.level];
  const group=L.layerGroup().addTo(map);
  L.circle([z.lat,z.lng],{radius:65000,color:info.color,weight:1,fillColor:info.color,fillOpacity:.17}).addTo(group);
  const marker=L.circleMarker([z.lat,z.lng],{radius:12,color:"#ffffff",weight:2,fillColor:info.color,fillOpacity:.98}).addTo(group);
  marker.bindPopup(`<b>${z.name}</b><br><span style="color:${info.color};font-weight:700">${info.label}</span><br><label>Set alert level: <select onchange="setZoneStatus('${z.id}',this.value)"><option value="green" ${z.level==='green'?'selected':''}>Green – Normal</option><option value="yellow" ${z.level==='yellow'?'selected':''}>Yellow – Watch</option><option value="red" ${z.level==='red'?'selected':''}>Red – High alert</option></select></label>`);
  zoneLayers[z.id]={group,marker};
 });
 buildZoneControls();
}
window.setZoneStatus=function(id,level){
 const zone=ZONES.find(z=>z.id===id); if(!zone||!LEVELS[level]) return;
 zone.level=level;
 try {localStorage.setItem("cg_zone_alerts",JSON.stringify(Object.fromEntries(ZONES.map(z=>[z.id,z.level]))));} catch(error) {}
 drawZones(); zoneLayers[id].marker.openPopup();
};
function buildZoneControls(){
 const host=$("zoneControls");
 host.innerHTML=ZONES.map(z=>`<label class="zone-control"><span><i class="legend-dot ${z.level}"></i>${z.name}</span><select aria-label="${z.name} alert level" onchange="setZoneStatus('${z.id}',this.value)"><option value="green" ${z.level==='green'?'selected':''}>Green</option><option value="yellow" ${z.level==='yellow'?'selected':''}>Yellow</option><option value="red" ${z.level==='red'?'selected':''}>Red</option></select></label>`).join("");
}
drawZones();
function wxText(code){
 if (code === 0) return ["sun","Clear"]; if (code <= 3) return ["cloud-sun","Partly cloudy"]; if (code <= 48) return ["cloud-fog","Fog"];
 if (code <= 57) return ["cloud-drizzle","Drizzle"]; if (code <= 67) return ["cloud-rain","Rain"]; if (code <= 77) return ["snowflake","Snow"];
 if (code <= 82) return ["cloud-rain","Rain showers"]; return ["cloud-lightning","Thunderstorm"];
}
function iconSvg(name){
 const paths={sun:'<circle cx="24" cy="24" r="8"/><path d="M24 3v6m0 30v6M3 24h6m30 0h6M9 9l4 4m22 22 4 4M39 9l-4 4M13 35l-4 4"/>',"cloud-sun":'<path d="M15 34h21a8 8 0 0 0 0-16 12 12 0 0 0-23-2 9 9 0 0 0 2 18Z"/><path d="M10 7v5m-7 5h5m0-12 4 4"/>',"cloud-fog":'<path d="M12 27h23a7 7 0 0 0 0-14 11 11 0 0 0-21-2 8 8 0 0 0-2 16Z"/><path d="M8 34h30M12 41h24"/>',"cloud-drizzle":'<path d="M12 26h23a7 7 0 0 0 0-14 11 11 0 0 0-21-2 8 8 0 0 0-2 16Z"/><path d="m17 32-2 5m12-5-2 5m12-5-2 5"/>',"cloud-rain":'<path d="M12 25h23a7 7 0 0 0 0-14 11 11 0 0 0-21-2 8 8 0 0 0-2 16Z"/><path d="m17 31-3 8m13-8-3 8m13-8-3 8"/>',snowflake:'<path d="M24 4v40M7 14l34 20M7 34l34-20M18 9l6-5 6 5m-12 30 6 5 6-5M8 22l-1-8 8-1m18 22 8 1-1-8M8 26l-1 8 8 1m18-22 8-1-1 8"/>',"cloud-lightning":'<path d="M12 27h23a7 7 0 0 0 0-14 11 11 0 0 0-21-2 8 8 0 0 0-2 16Z"/><path d="m26 29-7 10h7l-2 7 9-12h-7l3-5"/>'};
 return `<svg class="line-icon" viewBox="0 0 48 48" aria-hidden="true">${paths[name]||paths.sun}</svg>`;
}
let wxData = null, wxCity = 0;
function loadWeather(){
 const la=CITIES.map(c=>c[1]).join(","), lo=CITIES.map(c=>c[2]).join(",");
 const url="https://api.open-meteo.com/v1/forecast?latitude="+la+"&longitude="+lo+"&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_direction_10m,weather_code,visibility&daily=sunrise,sunset&timezone=Asia%2FKolkata";
 fetch(url).then(r=>r.json()).then(j=>{const arr=Array.isArray(j)?j:[j];wxData={time:arr[0].current.time,list:arr};buildStrip();showCity(0);}).catch(()=>{$("track").innerHTML="<p class='weather-message'>Weather details are temporarily unavailable. Please review the latest IMD bulletin for official warnings.</p>";});
}
// ---------- 4b. SCROLLING CITY WEATHER STRIP (live data from Open-Meteo) ----------
const HI_CITY = {Delhi:"दिल्ली",Mumbai:"मुंबई",Kolkata:"कोलकाता",Chennai:"चेन्नई",Bhubaneswar:"भुवनेश्वर",Visakhapatnam:"विशाखापत्तनम",Hyderabad:"हैदराबाद",Bengaluru:"बेंगलुरु",Ahmedabad:"अहमदाबाद",Patna:"पटना",Guwahati:"गुवाहाटी",Thiruvananthapuram:"तिरुवनंतपुरम",Puri:"पुरी"};
const HI_COND = {"Clear":"साफ़ आसमान","Partly cloudy":"आंशिक बादल","Fog":"धुंध","Drizzle":"बूंदाबांदी","Rain":"बारिश","Snow":"बर्फबारी","Rain showers":"बारिश की बौछारें","Thunderstorm":"आंधी-तूफ़ान"};
const DIR_EN = ["North","North-East","East","South-East","South","South-West","West","North-West"];
const DIR_HI = ["उत्तर","उत्तर-पूर्व","पूर्व","दक्षिण-पूर्व","दक्षिण","दक्षिण-पश्चिम","पश्चिम","उत्तर-पश्चिम"];
function buildStrip(){
 const track = $("track");
 if (!wxData) { track.innerHTML = "<p style='padding:10px 20px'>" + t("loadw") + "</p>"; return; }
 const hi = lang === "hi";
 const cards = wxData.list.map((w, i) => {
  const c = w.current, tx = wxText(c.weather_code);
  const dir = c.wind_speed_10m < 1 ? t("calm") : (hi ? DIR_HI : DIR_EN)[Math.round(c.wind_direction_10m / 45) % 8];
  return "<div class='wc' onclick='showCity(" + i + ")'><h4>" + (hi ? HI_CITY[CITIES[i][0]] : CITIES[i][0]) + "</h4>" +
   "<div class='wg'><div><span class='ic'>" + iconSvg(tx[0]) + "</span><small>" + (hi ? HI_COND[tx[1]] : tx[1]) + "</small></div>" +
   "<div><span class='ic'>" + iconSvg("sun") + "</span><small>" + c.temperature_2m.toFixed(1) + " °C</small></div>" +
   "<div><span class='ic'>" + iconSvg("cloud-lightning") + "</span><small>" + dir + "<br>" + c.wind_speed_10m.toFixed(1) + " km/h</small></div>" +
   "<div><span class='ic'>" + iconSvg("cloud-rain") + "</span><small>" + c.relative_humidity_2m + " %</small></div></div>" +
   "<a class='fc' target='_blank' rel='noopener' href='https://mausam.imd.gov.in' onclick='event.stopPropagation()'>" + t("fc") + "</a></div>";
 }).join("");
 track.innerHTML = cards + cards;
}

function showCity(i){
 wxCity = i; buildWeather();
 if (!wxData) return;
 const w = wxData.list[i].current, tx = wxText(w.weather_code);
 document.querySelector(".f2").innerHTML = "<b>" + CITIES[i][0] + "</b><br>" + iconSvg(tx[0]) + " " + tx[1] + ", " + Math.round(w.temperature_2m) + " °C";
}
//---------- 5. TABS ----------
let currentTab = "sat";
function showTab(name){
 currentTab = name;
 document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === name));
 const content={
  sat:{title:"Reading satellite imagery",copy:t("tab_sat"),art:"<div class='weather-art satellite-art'><span></span><span></span><span></span><b>STORM CLOUD SYSTEM</b></div>"},
  cloud:{title:"Understanding cloud bands",copy:t("tab_cloud"),art:"<div class='weather-art cloud-art'><i></i><i></i><i></i><b>CLOUD MOVEMENT</b></div>"},
  rain:{title:"Interpreting rainfall radar",copy:t("tab_rain"),art:"<div class='weather-art radar-art'><i></i><i></i><i></i><b>RAINFALL INTENSITY</b></div>"},
  track:{title:"Following the cyclone track",copy:t("tab_track"),art:"<div class='weather-art track-art'><i></i><i></i><i></i><b>FORECAST PATH</b></div>"}
 }[name];
 $("tabBody").innerHTML = content.art+"<h4>"+content.title+"</h4><p>"+content.copy+"</p><small>For current observations and official forecasts, use the latest IMD bulletin.</small>";
}
document.querySelectorAll("#tabs button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.t)));




