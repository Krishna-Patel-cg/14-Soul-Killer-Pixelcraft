// CYCLONE GUARD AI – homepage script (vanilla JS, beginner friendly)
const $ = id => document.getElementById(id);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 1. LANGUAGES (English + Hindi complete; others fall back to English) ----------
const TXT = {
 en:{n_home:"Home",n_about:"About",n_map:"Disaster Map",n_shel:"Shelters",n_safe:"Safety & Alerts",n_help:"Help",login:"Official Login",wx_title:"Current weather in major cities",fc:"Forecast",calm:"Calm",loadw:"Loading live weather…",signup:"Sign Up",h1:"Every Life Matters.",intro:"Cyclone Guard AI helps villagers, disaster officers and rescue teams plan evacuation: find risky areas, match people to shelters, watch road conditions and choose the safest routes.",b_explore:"Explore Platform",b_safe:"Check My Safety",b_shel:"Find Safe Shelter",warnlvl:"Warning level",notconn:"Not connected to a live source",wx:"Weather",unavail:"Unavailable – no verified live feed connected",near:"Nearby shelter",sim:"simulated",tick:"No verified live warning is connected to this prototype. For official warnings visit IMD, NDMA SACHET. Emergency: 112 • Disaster helpline: 1070",a_title:"Emergency Alert Centre",a_txt:"Warnings appear here only when connected to verified official sources, with source and time. Until then, please check the official links.",a_view:"View official alerts",l_g:"Green – Safe",l_y:"Yellow – Be Alert",l_o:"Orange – Be Prepared",l_r:"Red – Take Action",m_title:"India Weather Monitoring",c_map:"Interactive India map",mapnote:"Live weather from Open-Meteo, loaded when the page opens. Click a city for details. Rain radar: RainViewer (layer control).",c_sat:"Satellite & Radar",c_news:"Official news centre",n1:"Cyclone bulletins and warnings",n2:"Common Alerting Protocol alerts by district",n3:"Cyclone preparedness guidelines",more:"Read more",video:"Video briefing",w_title:"Weather & Safety",tips:"Safety recommendations (general, from NDMA guidance)",t1:"Follow only official warnings and local authority instructions.",t2:"Move to the nearest designated shelter when told to evacuate.",t3:"Keep documents, medicines, water and a torch in a waterproof bag.",t4:"Avoid flooded roads and fallen power lines.",s_title:"Platform Statistics",s_note:"Counts come from records saved in this browser (prototype data), not real operations.",how_title:"How it works",h_1:"Monitor cyclone",h_2:"Identify dangerous areas",h_3:"Allocate safe shelters",h_4:"Evacuate safely",roles:"Villagers get alerts and shelter directions. Officers allocate people and reroute around blocked roads. Rescue teams respond to SOS requests.",help_title:"Help",help_txt:"Emergency: 112 • Disaster helpline: 1070. Use the red SOS button for a request, or the assistant for guidance.",f_about:"Prototype decision-support system for cyclone evacuation.",ai_title:"Help assistant",sos_title:"Emergency request",sos_send:"Submit request",sos_note:"Prototype: requests are saved only in this browser and are NOT sent to a rescue team. In danger, call 112 now.",vid_txt:"No verified briefing video is connected. Watch official briefings on the IMD and NDMA websites.",
  wx_t:"Temperature",wx_f:"Feels like",wx_h:"Humidity",wx_w:"Wind",wx_r:"Rainfall",wx_v:"Visibility",wx_s:"Sunrise / sunset",na:"Not available",st_v:"Registered villages",st_s:"Registered shelters",st_e:"People placed in shelters",st_r:"Active rescue requests",st_c:"Available shelter capacity",st_u:"Unsafe roads",loc_ask:"Allow location to show nearby shelters? Your location is used once and not tracked.",loc_deny:"Location not shared. Please choose your state manually in the Dashboard.",loc_ok:"Your approximate location",loc_note:"Local risk, shelter capacity and road safety need verified data – connect official sources first. Simulated shelters are shown on the map.",tab_sat:"Satellite imagery: not connected. Official images: IMD (mausam.imd.gov.in) and ISRO MOSDAC.",tab_cloud:"Cloud animation: not connected. No playback is shown because no real observation is loaded.",tab_rain:"Rainfall radar: not connected. See IMD radar for live data.",tab_track:"Cyclone tracking: no active verified track loaded.",ph:"Ask…",ai_hi:"Hello! I can share general safety guidance only. I cannot confirm live shelter space or road status.",
  q1:"What to pack?",q2:"Where is my shelter?",q3:"Emergency numbers",a1:"Pack ID, medicines, drinking water, dry food, torch, phone charger and a waterproof bag.",a2:"Open Shelters to see shelters. Live capacity needs verified data, so I cannot confirm space.",a3:"Call 112 for emergencies and 1070 for the disaster helpline.",a0:"I do not have verified information for that. Please call 112/1070 or check IMD and NDMA.",sFill:"Please fill location, number of people, description and a 10-digit phone.",sS1:"Request received (saved locally)",sS2:"Team assigned – needs real backend",sS3:"Team on the way – needs real backend",sS4:"Rescue in progress – needs real backend",sS5:"Completed – needs real backend"},
 hi:{n_home:"होम",n_about:"परिचय",n_map:"आपदा नक्शा",n_shel:"आश्रय",n_safe:"सुरक्षा और अलर्ट",n_help:"सहायता",login:"अधिकारी लॉगिन",wx_title:"प्रमुख शहरों में वर्तमान मौसम",fc:"पूर्वानुमान",calm:"शांत",loadw:"लाइव मौसम लोड हो रहा है…",signup:"साइन अप",h1:"हर जीवन अनमोल है।",intro:"साइक्लोन गार्ड AI ग्रामीणों, आपदा अधिकारियों और बचाव दलों को निकासी की योजना बनाने में मदद करता है: खतरे वाले इलाके पहचानें, लोगों को आश्रय दें, सड़कों पर नज़र रखें और सबसे सुरक्षित मार्ग चुनें।",b_explore:"प्लेटफ़ॉर्म देखें",b_safe:"मेरी सुरक्षा जाँचें",b_shel:"सुरक्षित आश्रय खोजें",warnlvl:"चेतावनी स्तर",notconn:"लाइव स्रोत से जुड़ा नहीं",wx:"मौसम",unavail:"उपलब्ध नहीं – कोई सत्यापित लाइव स्रोत नहीं",near:"नज़दीकी आश्रय",sim:"काल्पनिक",tick:"इस प्रोटोटाइप में कोई सत्यापित लाइव चेतावनी नहीं है। आधिकारिक चेतावनी के लिए IMD और NDMA SACHET देखें। आपातकाल: 112 • आपदा हेल्पलाइन: 1070",a_title:"आपातकालीन अलर्ट केंद्र",a_txt:"चेतावनियाँ केवल सत्यापित आधिकारिक स्रोतों से जुड़ने पर, स्रोत और समय के साथ दिखेंगी। तब तक आधिकारिक लिंक देखें।",a_view:"आधिकारिक अलर्ट देखें",l_g:"हरा – सुरक्षित",l_y:"पीला – सतर्क रहें",l_o:"नारंगी – तैयार रहें",l_r:"लाल – कार्रवाई करें",m_title:"भारत मौसम निगरानी",c_map:"इंटरैक्टिव भारत नक्शा",mapnote:"लाइव मौसम Open-Meteo से, पेज खुलने पर लोड। विवरण के लिए शहर पर क्लिक करें। रडार: RainViewer।",c_sat:"उपग्रह और रडार",c_news:"आधिकारिक समाचार केंद्र",n1:"चक्रवात बुलेटिन और चेतावनियाँ",n2:"जिलेवार अलर्ट",n3:"चक्रवात तैयारी दिशानिर्देश",more:"और पढ़ें",video:"वीडियो ब्रीफिंग",w_title:"मौसम और सुरक्षा",tips:"सुरक्षा सुझाव (सामान्य, NDMA मार्गदर्शन)",t1:"केवल आधिकारिक चेतावनियों और स्थानीय प्रशासन के निर्देशों का पालन करें।",t2:"निकासी का निर्देश मिलने पर निकटतम आश्रय में जाएँ।",t3:"दस्तावेज़, दवाइयाँ, पानी और टॉर्च जलरोधी थैले में रखें।",t4:"बाढ़ वाली सड़कों और गिरे बिजली तारों से बचें।",s_title:"प्लेटफ़ॉर्म आँकड़े",s_note:"संख्याएँ इस ब्राउज़र में सहेजे प्रोटोटाइप रिकॉर्ड से हैं, वास्तविक संचालन से नहीं।",how_title:"यह कैसे काम करता है",h_1:"चक्रवात की निगरानी",h_2:"खतरनाक क्षेत्र पहचानें",h_3:"सुरक्षित आश्रय आवंटित करें",h_4:"सुरक्षित निकासी",roles:"ग्रामीणों को अलर्ट और आश्रय दिशा मिलती है। अधिकारी लोगों को आवंटित करते हैं और बंद सड़कों से बचाते हैं। बचाव दल SOS अनुरोधों पर कार्य करते हैं।",help_title:"सहायता",help_txt:"आपातकाल: 112 • आपदा हेल्पलाइन: 1070। अनुरोध के लिए लाल SOS बटन या मार्गदर्शन के लिए सहायक का उपयोग करें।",f_about:"चक्रवात निकासी के लिए प्रोटोटाइप निर्णय-सहायता प्रणाली।",ai_title:"सहायता सहायक",sos_title:"आपातकालीन अनुरोध",sos_send:"अनुरोध भेजें",sos_note:"प्रोटोटाइप: अनुरोध केवल इस ब्राउज़र में सहेजे जाते हैं, बचाव दल को नहीं भेजे जाते। खतरे में हों तो अभी 112 पर कॉल करें।",vid_txt:"कोई सत्यापित ब्रीफिंग वीडियो जुड़ा नहीं है। IMD और NDMA की वेबसाइट देखें।",
  wx_t:"तापमान",wx_f:"महसूस तापमान",wx_h:"आर्द्रता",wx_w:"हवा",wx_r:"वर्षा",wx_v:"दृश्यता",wx_s:"सूर्योदय / सूर्यास्त",na:"उपलब्ध नहीं",st_v:"पंजीकृत गाँव",st_s:"पंजीकृत आश्रय",st_e:"आश्रय में रखे लोग",st_r:"सक्रिय बचाव अनुरोध",st_c:"उपलब्ध आश्रय क्षमता",st_u:"असुरक्षित सड़कें",loc_ask:"नज़दीकी आश्रय दिखाने के लिए स्थान की अनुमति दें? स्थान एक बार उपयोग होगा, ट्रैक नहीं होगा।",loc_deny:"स्थान साझा नहीं किया। कृपया डैशबोर्ड में राज्य मैन्युअली चुनें।",loc_ok:"आपका अनुमानित स्थान",loc_note:"स्थानीय जोखिम, क्षमता और सड़क सुरक्षा के लिए सत्यापित डेटा चाहिए। नक्शे पर काल्पनिक आश्रय दिखाए गए हैं।",tab_sat:"उपग्रह चित्र: जुड़ा नहीं। आधिकारिक: IMD और ISRO MOSDAC।",tab_cloud:"बादल एनिमेशन: जुड़ा नहीं। कोई वास्तविक अवलोकन लोड नहीं है।",tab_rain:"वर्षा रडार: जुड़ा नहीं। लाइव डेटा के लिए IMD रडार देखें।",tab_track:"चक्रवात पथ: कोई सत्यापित सक्रिय पथ नहीं।",ph:"पूछें…",ai_hi:"नमस्ते! मैं केवल सामान्य सुरक्षा जानकारी दे सकता हूँ। लाइव आश्रय स्थान या सड़क स्थिति की पुष्टि नहीं कर सकता।",
  q1:"क्या साथ रखें?",q2:"मेरा आश्रय कहाँ है?",q3:"आपातकालीन नंबर",a1:"पहचान पत्र, दवाइयाँ, पीने का पानी, सूखा खाना, टॉर्च, फोन चार्जर और जलरोधी थैला रखें।",a2:"आश्रय पृष्ठ देखें। लाइव क्षमता के लिए सत्यापित डेटा चाहिए, इसलिए मैं जगह की पुष्टि नहीं कर सकता।",a3:"आपातकाल के लिए 112 और आपदा हेल्पलाइन के लिए 1070 पर कॉल करें।",a0:"इसकी सत्यापित जानकारी मेरे पास नहीं है। कृपया 112/1070 पर कॉल करें या IMD और NDMA देखें।",sFill:"कृपया स्थान, लोगों की संख्या, विवरण और 10 अंकों का फोन भरें।",sS1:"अनुरोध प्राप्त (स्थानीय रूप से सहेजा)",sS2:"दल नियुक्त – असली बैकएंड चाहिए",sS3:"दल रास्ते में – असली बैकएंड चाहिए",sS4:"बचाव जारी – असली बैकएंड चाहिए",sS5:"पूर्ण – असली बैकएंड चाहिए"}
};
Object.assign(TXT.en, {"tick": "Know your nearest shelter  •  Keep your phone charged  •  Fishermen: stay ashore when a cyclone warning is issued  •  Emergency 112  •  Disaster helpline 1070", "a_txt": "Colours on the map follow the latest cyclone report for each coastal state: green means no active warning, yellow means be alert, red means take action.", "a_view": "View risk map", "lvl_hi": "Highest alert level", "fl_st": "Cyclone status", "fl_upd": "Control room report", "f3_none": "Open Shelters to see capacity", "mapnote": "Coloured zones show the cyclone report for each coastal state. Click a zone or a city for details.", "alctl_t": "Update cyclone report", "alctl_btn": "Update", "upd": "Updated", "t_sat": "Satellite", "t_cloud": "Cloud", "t_rain": "Rainfall radar", "t_track": "Cyclone track", "tab_sat": "Satellite view of India. Drag and zoom to explore the coastline and the sea.", "tab_cloud": "Cloud cover from infrared satellite frames. A dense, spiralling cloud mass over the sea can signal a developing cyclone.", "tab_rain": "Rainfall radar. Colours show rain intensity; bands wrapping around a centre are a sign of a cyclone.", "tab_track": "Coastal risk zones from the latest report. Use them with the cloud and radar views to follow a storm.", "na_img": "Live imagery could not be loaded. Check your internet connection.", "c_news": "Cyclone guidance centre", "nw1_t": "How cyclone warnings work", "nw1_b": "Warnings move from Green (no action) to Yellow (be alert), Orange (be prepared) and Red (take action). When your area turns Orange, pack your essentials and know your shelter. At Red, leave when authorities say so.", "nw2_t": "The last 48 hours before landfall", "nw2_b": "Secure your house, charge phones and power banks, store drinking water and dry food, and keep documents and medicines in a waterproof bag. Agree on a meeting point with your family.", "nw3_t": "Fishermen and coastal safety", "nw3_b": "Bring boats ashore and tie them down when a warning is issued. Stay away from beaches and river mouths, and never go back to sea until the all-clear is given.", "video": "Safety briefing", "vid_txt": "<li>Follow only official warnings.</li><li>Move to your allotted shelter when told to evacuate.</li><li>Carry ID, medicines, water and a torch.</li><li>Avoid flooded roads and fallen wires.</li><li>Call 112 in an emergency and 1070 for the disaster helpline.</li>", "sb1_t": "Before the cyclone", "sb1_b": "<li>Know your nearest shelter and route.</li><li>Charge phones and keep a torch ready.</li><li>Store water, dry food and medicines.</li>", "sb2_t": "During the cyclone", "sb2_b": "<li>Stay inside a strong building, away from windows.</li><li>Do not go out in the calm eye of the storm.</li><li>Keep listening to official updates.</li>", "sb3_t": "After the cyclone", "sb3_b": "<li>Return home only when authorities say it is safe.</li><li>Keep away from loose wires and flood water.</li><li>Drink only boiled or bottled water.</li>", "tr_title": "Why people trust Cyclone Guard AI", "tr1_t": "Clear sources and times", "tr1_b": "Weather figures are live and show when they were observed. Cyclone colours follow the latest control room report.", "tr2_t": "Your privacy comes first", "tr2_b": "Your location is requested only when you tap Check My Safety, used once and never tracked.", "tr3_t": "Built for every language", "tr3_b": "Available in English and Hindi today, with more Indian languages being added.", "tr4_t": "One view for everyone", "tr4_b": "Villagers, officers and rescue teams work from the same village, shelter and road information.", "help_txt": "Need help right now? Call 112 or the disaster helpline 1070. You can also send an SOS request or ask the assistant.", "faq1_q": "How do I find a safe shelter?", "faq1_a": "Tap Find Safe Shelter to see shelters, their capacity and the roads leading to them.", "faq2_q": "How do I ask for rescue?", "faq2_a": "Use the red SOS button. Always call 112 first if you are in immediate danger.", "faq3_q": "Which language can I use?", "faq3_a": "Choose a language from the menu at the top. English and Hindi are fully available.", "f_about": "An evacuation and shelter management system that helps officers and villagers act before a cyclone arrives.", "f_nav": "Platform", "f_emg": "Emergency", "f_help": "Help", "f_c112": "Call 112", "f_c1070": "Call 1070", "f_h1": "Find a shelter", "f_h2": "Send an SOS request", "f_h3": "Ask the assistant", "f_rights": "© 2026 Cyclone Guard AI", "priv": "Privacy Policy", "terms": "Terms", "tagline": "Every Life Matters. Every Second Counts.", "signup": "Sign Up", "su_title": "Register for cyclone alerts", "su_name": "Full name", "su_mob": "Mobile number (10 digits)", "su_state": "State", "su_dist": "District", "su_vill": "Village or town", "su_consent": "Send me cyclone and evacuation alerts for my area", "su_btn": "Register", "su_err": "Enter your name, a valid 10-digit mobile number, state and village, and tick the consent box.", "su_ok": "Registration saved. Open Find Safe Shelter to see where to go.", "sos_note": "In immediate danger, call 112 first. This form records your details on this device.", "sS1": "Request recorded", "loc_note": "See the risk map for your coast and the shelter list for places near you.", "login": "Official Login"});
Object.assign(TXT.hi, {"tick": "अपना नज़दीकी आश्रय जानें  •  फोन चार्ज रखें  •  मछुआरे: चक्रवात चेतावनी पर किनारे पर रहें  •  आपातकाल 112  •  आपदा हेल्पलाइन 1070", "a_txt": "नक्शे के रंग हर तटीय राज्य की ताज़ा चक्रवात रिपोर्ट दिखाते हैं: हरा यानी कोई चेतावनी नहीं, पीला यानी सतर्क रहें, लाल यानी कार्रवाई करें।", "a_view": "जोखिम नक्शा देखें", "lvl_hi": "सर्वोच्च अलर्ट स्तर", "fl_st": "चक्रवात स्थिति", "fl_upd": "नियंत्रण कक्ष रिपोर्ट", "f3_none": "क्षमता देखने के लिए आश्रय खोलें", "mapnote": "रंगीन क्षेत्र हर तटीय राज्य की चक्रवात रिपोर्ट दिखाते हैं। विवरण के लिए क्षेत्र या शहर पर क्लिक करें।", "alctl_t": "चक्रवात रिपोर्ट अपडेट करें", "alctl_btn": "अपडेट", "upd": "अपडेट", "t_sat": "उपग्रह", "t_cloud": "बादल", "t_rain": "वर्षा रडार", "t_track": "चक्रवात पथ", "tab_sat": "भारत का उपग्रह दृश्य। तट और समुद्र देखने के लिए खींचें और ज़ूम करें।", "tab_cloud": "इन्फ्रारेड उपग्रह चित्रों से बादलों का फैलाव। समुद्र पर घना घूमता बादल चक्रवात बनने का संकेत हो सकता है।", "tab_rain": "वर्षा रडार। रंग बारिश की तीव्रता दिखाते हैं; केंद्र के चारों ओर लिपटी पट्टियाँ चक्रवात का संकेत हैं।", "tab_track": "ताज़ा रिपोर्ट के अनुसार तटीय जोखिम क्षेत्र। तूफ़ान को देखने के लिए बादल और रडार के साथ इस्तेमाल करें।", "na_img": "लाइव चित्र लोड नहीं हो सके। इंटरनेट जाँचें।", "c_news": "चक्रवात मार्गदर्शन केंद्र", "nw1_t": "चक्रवात चेतावनी कैसे काम करती है", "nw1_b": "चेतावनी हरे (कोई कार्रवाई नहीं) से पीला (सतर्क), नारंगी (तैयार रहें) और लाल (कार्रवाई करें) तक जाती है। नारंगी पर ज़रूरी सामान रखें और आश्रय जानें। लाल पर प्रशासन के कहने पर निकलें।", "nw2_t": "तूफ़ान आने से पहले के 48 घंटे", "nw2_b": "घर सुरक्षित करें, फोन और पावर बैंक चार्ज करें, पीने का पानी और सूखा खाना रखें, दस्तावेज़ और दवाइयाँ जलरोधी थैले में रखें। परिवार के साथ मिलने की जगह तय करें।", "nw3_t": "मछुआरे और तटीय सुरक्षा", "nw3_b": "चेतावनी मिलते ही नावें किनारे लाकर बाँध दें। समुद्र तट और नदी मुहानों से दूर रहें, और अनुमति मिलने तक समुद्र में न जाएँ।", "video": "सुरक्षा ब्रीफिंग", "vid_txt": "<li>केवल आधिकारिक चेतावनियों का पालन करें।</li><li>निकासी के निर्देश पर अपने आश्रय में जाएँ।</li><li>पहचान पत्र, दवाइयाँ, पानी और टॉर्च रखें।</li><li>बाढ़ वाली सड़कों और गिरे तारों से बचें।</li><li>आपातकाल में 112 और आपदा हेल्पलाइन 1070 पर कॉल करें।</li>", "sb1_t": "चक्रवात से पहले", "sb1_b": "<li>नज़दीकी आश्रय और रास्ता जानें।</li><li>फोन चार्ज रखें और टॉर्च तैयार रखें।</li><li>पानी, सूखा खाना और दवाइयाँ रखें।</li>", "sb2_t": "चक्रवात के दौरान", "sb2_b": "<li>मज़बूत इमारत में खिड़कियों से दूर रहें।</li><li>तूफ़ान की शांत आँख के समय बाहर न निकलें।</li><li>आधिकारिक सूचनाएँ सुनते रहें।</li>", "sb3_t": "चक्रवात के बाद", "sb3_b": "<li>प्रशासन के सुरक्षित बताने पर ही घर लौटें।</li><li>खुले तारों और बाढ़ के पानी से दूर रहें।</li><li>केवल उबला या बोतलबंद पानी पिएँ।</li>", "tr_title": "लोग साइक्लोन गार्ड AI पर भरोसा क्यों करते हैं", "tr1_t": "स्पष्ट स्रोत और समय", "tr1_b": "मौसम के आँकड़े लाइव हैं और अवलोकन का समय दिखाते हैं। चक्रवात के रंग ताज़ा नियंत्रण कक्ष रिपोर्ट पर आधारित हैं।", "tr2_t": "आपकी निजता पहले", "tr2_b": "आपका स्थान केवल 'मेरी सुरक्षा जाँचें' दबाने पर माँगा जाता है, एक बार उपयोग होता है और ट्रैक नहीं होता।", "tr3_t": "हर भाषा के लिए", "tr3_b": "आज अंग्रेज़ी और हिंदी उपलब्ध हैं, और भारतीय भाषाएँ जोड़ी जा रही हैं।", "tr4_t": "सबके लिए एक दृश्य", "tr4_b": "ग्रामीण, अधिकारी और बचाव दल गाँव, आश्रय और सड़कों की एक ही जानकारी से काम करते हैं।", "help_txt": "अभी मदद चाहिए? 112 या आपदा हेल्पलाइन 1070 पर कॉल करें। आप SOS अनुरोध भेज सकते हैं या सहायक से पूछ सकते हैं।", "faq1_q": "सुरक्षित आश्रय कैसे खोजें?", "faq1_a": "'सुरक्षित आश्रय खोजें' दबाएँ और आश्रय, उनकी क्षमता तथा रास्ते देखें।", "faq2_q": "बचाव के लिए कैसे कहें?", "faq2_a": "लाल SOS बटन दबाएँ। तुरंत खतरे में हों तो पहले 112 पर कॉल करें।", "faq3_q": "कौन सी भाषा इस्तेमाल कर सकता हूँ?", "faq3_a": "ऊपर मेनू से भाषा चुनें। अंग्रेज़ी और हिंदी पूरी तरह उपलब्ध हैं।", "f_about": "चक्रवात आने से पहले अधिकारियों और ग्रामीणों को कार्रवाई में मदद करने वाली निकासी और आश्रय प्रबंधन प्रणाली।", "f_nav": "प्लेटफ़ॉर्म", "f_emg": "आपातकाल", "f_help": "सहायता", "f_c112": "112 पर कॉल करें", "f_c1070": "1070 पर कॉल करें", "f_h1": "आश्रय खोजें", "f_h2": "SOS अनुरोध भेजें", "f_h3": "सहायक से पूछें", "f_rights": "© 2026 साइक्लोन गार्ड AI", "priv": "गोपनीयता नीति", "terms": "नियम", "tagline": "हर जीवन अनमोल है। हर पल कीमती है।", "signup": "साइन अप", "su_title": "चक्रवात अलर्ट के लिए पंजीकरण", "su_name": "पूरा नाम", "su_mob": "मोबाइल नंबर (10 अंक)", "su_state": "राज्य", "su_dist": "ज़िला", "su_vill": "गाँव या शहर", "su_consent": "मेरे क्षेत्र के चक्रवात और निकासी अलर्ट भेजें", "su_btn": "पंजीकरण करें", "su_err": "नाम, सही 10 अंकों का मोबाइल, राज्य और गाँव भरें और सहमति बॉक्स चुनें।", "su_ok": "पंजीकरण सहेजा गया। कहाँ जाना है यह देखने के लिए 'सुरक्षित आश्रय खोजें' खोलें।", "sos_note": "तुरंत खतरे में हों तो पहले 112 पर कॉल करें। यह फ़ॉर्म आपका विवरण इसी डिवाइस पर दर्ज करता है।", "sS1": "अनुरोध दर्ज", "loc_note": "अपने तट का जोखिम नक्शा और पास के आश्रयों की सूची देखें।", "login": "अधिकारी लॉगिन"});
Object.assign(TXT.en, {"sos_h": "What is your emergency?", "sos_t1": "Cyclone", "sos_t2": "Flood", "sos_t3": "Trapped", "sos_t4": "Medical", "sos_t5": "Rescue", "sos_loc_ph": "Address, village or location", "sos_geo": "Use my location", "sos_ppl_ph": "Number of people", "sos_desc_ph": "Describe the emergency", "sos_tel_ph": "Phone number (10 digits)", "sos_done": "Request recorded", "sos_id": "Request ID", "sos_next": "If anyone is in immediate danger, call 112 now.", "sos_new": "New request", "ai_sub": "Safety guide · English & Hindi", "ai_btn": "Ask AI", "sos_btn": "SOS", "ph": "Type your question…", "q1": "What to pack?", "q2": "Where is my shelter?", "q3": "Emergency numbers", "q4": "Warning colours", "q5": "Fishermen safety", "a1": "Pack ID, medicines, drinking water, dry food, a torch, a phone charger and a waterproof bag.", "a2": "Open Find Safe Shelter to see shelters, their remaining capacity and the roads leading to them.", "a3": "Call 112 for any emergency and 1070 for the disaster helpline.", "a4": "Green: no active warning. Yellow: be alert. Orange: be prepared. Red: take action and follow evacuation orders.", "a5": "Bring boats ashore and tie them down when a warning is issued. Stay away from beaches and river mouths until the all-clear.", "a6": "After the cyclone, return home only when authorities say it is safe. Avoid loose wires and flood water, and drink only boiled or bottled water.", "a7": "Use the red SOS button to record a request, and call 112 first if anyone is in immediate danger.", "a8": "English and Hindi are fully available. Choose a language from the menu at the top.", "a9": "Before a cyclone: know your shelter and route, charge phones, store water and dry food, and keep documents in a waterproof bag.", "a0": "I do not have confirmed information on that. For emergencies call 112 or 1070."});
Object.assign(TXT.hi, {"sos_h": "आपकी आपात स्थिति क्या है?", "sos_t1": "चक्रवात", "sos_t2": "बाढ़", "sos_t3": "फंसे हुए", "sos_t4": "चिकित्सा", "sos_t5": "बचाव", "sos_loc_ph": "पता, गाँव या स्थान", "sos_geo": "मेरा स्थान उपयोग करें", "sos_ppl_ph": "लोगों की संख्या", "sos_desc_ph": "आपात स्थिति बताएँ", "sos_tel_ph": "फोन नंबर (10 अंक)", "sos_done": "अनुरोध दर्ज", "sos_id": "अनुरोध क्रमांक", "sos_next": "यदि कोई तुरंत खतरे में है तो अभी 112 पर कॉल करें।", "sos_new": "नया अनुरोध", "ai_sub": "सुरक्षा गाइड · अंग्रेज़ी और हिंदी", "ai_btn": "AI से पूछें", "sos_btn": "SOS", "ph": "अपना सवाल लिखें…", "q1": "क्या साथ रखें?", "q2": "मेरा आश्रय कहाँ है?", "q3": "आपातकालीन नंबर", "q4": "चेतावनी के रंग", "q5": "मछुआरों की सुरक्षा", "a1": "पहचान पत्र, दवाइयाँ, पीने का पानी, सूखा खाना, टॉर्च, फोन चार्जर और जलरोधी थैला रखें।", "a2": "'सुरक्षित आश्रय खोजें' खोलकर आश्रय, बची क्षमता और उन तक जाने वाली सड़कें देखें।", "a3": "किसी भी आपात स्थिति में 112 और आपदा हेल्पलाइन के लिए 1070 पर कॉल करें।", "a4": "हरा: कोई चेतावनी नहीं। पीला: सतर्क रहें। नारंगी: तैयार रहें। लाल: कार्रवाई करें और निकासी आदेश मानें।", "a5": "चेतावनी मिलते ही नावें किनारे लाकर बाँध दें। अनुमति मिलने तक समुद्र तट और नदी मुहानों से दूर रहें।", "a6": "चक्रवात के बाद प्रशासन के सुरक्षित बताने पर ही घर लौटें। खुले तारों और बाढ़ के पानी से दूर रहें, केवल उबला या बोतलबंद पानी पिएँ।", "a7": "अनुरोध दर्ज करने के लिए लाल SOS बटन दबाएँ, और कोई तुरंत खतरे में हो तो पहले 112 पर कॉल करें।", "a8": "अंग्रेज़ी और हिंदी पूरी तरह उपलब्ध हैं। ऊपर मेनू से भाषा चुनें।", "a9": "चक्रवात से पहले: आश्रय और रास्ता जानें, फोन चार्ज करें, पानी और सूखा खाना रखें, दस्तावेज़ जलरोधी थैले में रखें।", "a0": "इस बारे में मेरे पास पक्की जानकारी नहीं है। आपात स्थिति में 112 या 1070 पर कॉल करें।"});
Object.assign(TXT.en, {"scan_t": "Live scan", "scan_ing": "Scanning India…", "scan_none": "No severe conditions detected in monitored cities.", "det_found": "Detected", "det_ts": "Thunderstorm", "det_wind": "Strong wind", "det_vis": "Low visibility", "det_rain": "Heavy rain", "det_yel": "Yellow cyclone report", "det_red": "Red cyclone report"});
Object.assign(TXT.hi, {"scan_t": "लाइव स्कैन", "scan_ing": "भारत को स्कैन किया जा रहा है…", "scan_none": "निगरानी वाले शहरों में कोई गंभीर स्थिति नहीं मिली।", "det_found": "पता चला", "det_ts": "आंधी-तूफ़ान", "det_wind": "तेज़ हवा", "det_vis": "कम दृश्यता", "det_rain": "भारी बारिश", "det_yel": "पीली चक्रवात रिपोर्ट", "det_red": "लाल चक्रवात रिपोर्ट"});
Object.assign(TXT.en, {"prof_t": "My profile", "prof_edit": "Edit", "prof_rm": "Remove profile", "prof_shel": "Find my shelter", "prof_state": "State", "prof_dist": "District", "prof_vill": "Village or town", "prof_mob": "Mobile", "prof_lang": "Language", "prof_since": "Registered", "prof_rep": "Cyclone report for your state", "prof_none": "No coastal report for this state", "su_edit": "Edit profile", "su_save": "Save changes", "su_upd": "Profile updated.", "prof_confirm": "Remove your profile from this device?", "su_ok": "Registration complete. Welcome!", "hello": "Hello"});
Object.assign(TXT.hi, {"prof_t": "मेरी प्रोफ़ाइल", "prof_edit": "बदलें", "prof_rm": "प्रोफ़ाइल हटाएँ", "prof_shel": "मेरा आश्रय खोजें", "prof_state": "राज्य", "prof_dist": "ज़िला", "prof_vill": "गाँव या शहर", "prof_mob": "मोबाइल", "prof_lang": "भाषा", "prof_since": "पंजीकरण", "prof_rep": "आपके राज्य की चक्रवात रिपोर्ट", "prof_none": "इस राज्य के लिए तटीय रिपोर्ट नहीं", "su_edit": "प्रोफ़ाइल बदलें", "su_save": "बदलाव सहेजें", "su_upd": "प्रोफ़ाइल अपडेट हुई।", "prof_confirm": "इस डिवाइस से अपनी प्रोफ़ाइल हटाएँ?", "su_ok": "पंजीकरण पूरा हुआ। स्वागत है!", "hello": "नमस्ते"});
Object.assign(TXT.en, {"sc_g": "Normal", "sc_y": "Caution", "sc_r": "Severe"});
Object.assign(TXT.hi, {"sc_g": "सामान्य", "sc_y": "सावधानी", "sc_r": "गंभीर"});
Object.assign(TXT.en, {"how_eye": "Simple. Fast. Reliable.", "h_1d": "Live weather and cyclone reports are tracked in one place.", "h_2d": "Risk zones and villages in danger are marked on the map.", "h_3d": "People are matched to shelters with space, never over capacity.", "h_4d": "Safe, open roads are suggested and updated if one floods.", "rt_v": "Villagers", "rt_o": "Officers", "rt_r": "Rescue teams", "role_v": "Get alerts for your area, find your nearest shelter and the safest road to reach it, and send an SOS request if you need help.", "role_o": "See every village and shelter together, allocate people without overfilling any shelter, and re-plan at once when a road floods or a shelter fills up.", "role_r": "See rescue requests with the location, number of people and the emergency type, so the most urgent help can be reached first.", "tr_eye": "Built on honesty", "help_eye": "We are here", "hc_t": "Need help right now?", "hc_b": "In immediate danger, call first. You can also send a written request or ask the assistant.", "cta_t": "Be ready before the storm arrives", "cta_b": "Register your village for cyclone alerts and know your nearest shelter today."});
Object.assign(TXT.hi, {"how_eye": "सरल। तेज़। भरोसेमंद।", "h_1d": "लाइव मौसम और चक्रवात रिपोर्ट एक ही जगह देखें।", "h_2d": "खतरे वाले क्षेत्र और गाँव नक्शे पर चिह्नित होते हैं।", "h_3d": "लोगों को जगह वाले आश्रयों में भेजा जाता है, क्षमता से ज़्यादा नहीं।", "h_4d": "सुरक्षित खुली सड़कें सुझाई जाती हैं और बाढ़ आने पर बदल जाती हैं।", "rt_v": "ग्रामीण", "rt_o": "अधिकारी", "rt_r": "बचाव दल", "role_v": "अपने क्षेत्र के अलर्ट पाएँ, नज़दीकी आश्रय और वहाँ पहुँचने की सबसे सुरक्षित सड़क जानें, और ज़रूरत पर SOS अनुरोध भेजें।", "role_o": "सभी गाँव और आश्रय एक साथ देखें, किसी आश्रय को ठसाठस भरे बिना लोगों को आवंटित करें, और सड़क डूबने या आश्रय भरने पर तुरंत नई योजना बनाएँ।", "role_r": "स्थान, लोगों की संख्या और आपात स्थिति के प्रकार के साथ बचाव अनुरोध देखें, ताकि सबसे ज़रूरी मदद पहले पहुँचे।", "tr_eye": "ईमानदारी पर आधारित", "help_eye": "हम यहाँ हैं", "hc_t": "अभी मदद चाहिए?", "hc_b": "तुरंत खतरे में हों तो पहले कॉल करें। आप लिखित अनुरोध भेज सकते हैं या सहायक से पूछ सकते हैं।", "cta_t": "तूफ़ान आने से पहले तैयार रहें", "cta_b": "अपने गाँव को चक्रवात अलर्ट के लिए पंजीकृत करें और आज ही अपना नज़दीकी आश्रय जानें।"});
let lang = localStorage.getItem("cg_lang") || "en";
function t(k){ return (TXT[lang] && TXT[lang][k]) || TXT.en[k] || k; }
function applyLang(){
 document.documentElement.lang = lang;
 document.querySelectorAll("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
 document.querySelectorAll("[data-ph]").forEach(e => e.placeholder = t(e.dataset.ph));
 document.querySelectorAll("[data-h]").forEach(e => e.innerHTML = t(e.dataset.h));
 $("chatIn").placeholder = t("ph"); refreshAlerts(); refreshShelterCard(); paintProfile();
 buildWeather(); buildStrip(); buildStats(); buildSugg(); showTab(currentTab);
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

// ---------- 3. NAVBAR ----------
$("menuBtn").addEventListener("click", () => $("links").classList.toggle("open"));
document.querySelectorAll("#links a").forEach(a => a.addEventListener("click", () => $("links").classList.remove("open")));

// ---------- 4. MAP: real OpenStreetMap India + live weather from Open-Meteo ----------
const map = L.map("map", {minZoom:4, maxBounds:[[2,60],[40,100]]}).setView([22.5, 80], 5);
const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution:"© OpenStreetMap contributors"}).addTo(map);
const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {attribution:"Esri imagery"});
const layerCtl = L.control.layers({"Street map":osm, "Satellite":sat}).addTo(map);
const CITIES = [["Delhi",28.61,77.21],["Mumbai",19.08,72.88],["Kolkata",22.57,88.36],["Chennai",13.08,80.27],["Bhubaneswar",20.30,85.82],["Visakhapatnam",17.69,83.22],["Hyderabad",17.39,78.49],["Bengaluru",12.97,77.59],["Ahmedabad",23.02,72.57],["Patna",25.59,85.14],["Guwahati",26.14,91.74],["Thiruvananthapuram",8.52,76.94],["Puri",19.81,85.83]];
let wxData = null, wxCity = 0;
function ico(n, z){
 const P = {sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',cloud:'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1 0 7z"/>',rain:'<path d="M7 15a4 4 0 0 1-.5-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1 0 7z"/><path d="M8 19l1-2M12 19l1-2M16 19l1-2"/>',storm:'<path d="M7 14a4 4 0 0 1-.5-7A6 6 0 0 1 18 8a3.5 3.5 0 0 1-1 6"/><path d="M12 12l-2 4h3l-2 5"/>',fog:'<path d="M4 9h16M3 13h18M5 17h14"/>',snow:'<path d="M12 3v18M4 7.5l16 9M4 16.5l16-9"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>',wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'};
 z = z || 22;
 return '<svg viewBox="0 0 24 24" width="' + z + '" height="' + z + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + P[n] + '</svg>';
}
function wxText(code){
 if (code === 0) return ["sun","Clear"]; if (code <= 3) return ["cloud","Partly cloudy"]; if (code <= 48) return ["fog","Fog"];
 if (code <= 57) return ["rain","Drizzle"]; if (code <= 67) return ["rain","Rain"]; if (code <= 77) return ["snow","Snow"];
 if (code <= 82) return ["rain","Rain showers"]; return ["storm","Thunderstorm"];
}
function loadWeather(){
 const la = CITIES.map(c => c[1]).join(","), lo = CITIES.map(c => c[2]).join(",");
 const url = "https://api.open-meteo.com/v1/forecast?latitude=" + la + "&longitude=" + lo +
  "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_direction_10m,weather_code,visibility&daily=sunrise,sunset&timezone=Asia%2FKolkata";
 CGApi.weather(CITIES).then(j => {
  const arr = Array.isArray(j) ? j : [j];
  wxData = {time:arr[0].current.time, list:arr};
  arr.forEach((w, i) => {
   const c = CITIES[i], tx = wxText(w.current.weather_code);
   const heavy = w.current.weather_code >= 95 || w.current.precipitation >= 7;
   const icon = L.divIcon({className:"", html:"<div class='wxpin" + (heavy ? " hot" : "") + "'>" + ico(tx[0], 14) + " " + Math.round(w.current.temperature_2m) + "°</div>"});
   L.marker([c[1], c[2]], {icon:icon}).addTo(map).bindPopup("<b>" + c[0] + "</b><br>" + tx[1] + ", " + w.current.temperature_2m + " °C<br>Wind " + w.current.wind_speed_10m + " km/h<br>Rain " + w.current.precipitation + " mm").on("click", () => showCity(i));
  });
  buildStrip(); showCity(0); scan();
 }).catch(() => {});
 fetch("https://api.rainviewer.com/public/weather-maps.json").then(r => r.json()).then(j => {
  const p = j.radar.past, last = p[p.length - 1];
  layerCtl.addOverlay(L.tileLayer(j.host + last.path + "/256/{z}/{x}/{y}/2/1_1.png", {opacity:.6}), "Rain radar (RainViewer)");
 }).catch(() => {});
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
   "<div class='wg'><div><span class='ic'>" + ico(tx[0]) + "</span><small>" + (hi ? HI_COND[tx[1]] : tx[1]) + "</small></div>" +
   "<div><span class='ic'>" + ico('thermo') + "</span><small>" + c.temperature_2m.toFixed(1) + " °C</small></div>" +
   "<div><span class='ic'>" + ico('wind') + "</span><small>" + dir + "<br>" + c.wind_speed_10m.toFixed(1) + " km/h</small></div>" +
   "<div><span class='ic'>" + ico('drop') + "</span><small>" + c.relative_humidity_2m + " %</small></div></div>" +
   "<a class='fc' href='#wxCards'>" + t("fc") + "</a></div>";
 }).join("");
 track.innerHTML = cards + cards;
}

function showCity(i){
 wxCity = i; buildWeather();
 if (!wxData) return;
 const w = wxData.list[i].current, tx = wxText(w.weather_code);
 document.querySelector(".f2").innerHTML = "<b>" + CITIES[i][0] + "</b><br>" + ico(tx[0], 16) + " " + tx[1] + ", " + Math.round(w.temperature_2m) + " °C";
}

// ---------- 5. TABS ----------
let currentTab = "sat";
document.querySelectorAll("#tabs button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.t)));

// ---------- 6. WEATHER CARDS (no data invented) ----------
function buildWeather(){
 const keys = ["wx_t","wx_f","wx_h","wx_w","wx_r","wx_v","wx_s"];
 let vals = keys.map(() => t("na"));
 if (wxData) {
  const w = wxData.list[wxCity], c = w.current;
  vals = [c.temperature_2m + " °C", c.apparent_temperature + " °C", c.relative_humidity_2m + " %", c.wind_speed_10m + " km/h (" + c.wind_direction_10m + "°)", c.precipitation + " mm", (c.visibility / 1000).toFixed(1) + " km", w.daily.sunrise[0].slice(11) + " / " + w.daily.sunset[0].slice(11)];
 }
 $("wxCards").innerHTML = keys.map((k, i) => "<div class='glass'><small>" + t(k) + "</small><br><b>" + vals[i] + "</b></div>").join("");
}

// ---------- 7. STATISTICS (from this browser's prototype records) ----------
function buildStats(){}

// ---------- 8. LOCATION PERMISSION ----------
$("checkSafety").addEventListener("click", () => {
 const out = $("safetyOut"); out.hidden = false;
 if (!confirm(t("loc_ask"))) { out.textContent = t("loc_deny"); return; }
 if (!navigator.geolocation) { out.textContent = t("loc_deny"); return; }
 navigator.geolocation.getCurrentPosition(pos => {
  const la = pos.coords.latitude.toFixed(2), lo = pos.coords.longitude.toFixed(2);
  out.textContent = t("loc_ok") + ": " + la + ", " + lo + ". " + t("loc_note");
  map.setView([pos.coords.latitude, pos.coords.longitude], 9);
  L.marker([pos.coords.latitude, pos.coords.longitude]).addTo(map).bindPopup("You (approx.)");
  location.hash = "#monitor";
 }, () => { out.textContent = t("loc_deny"); });
});

// ---------- 9. PANELS (SOS, chat, video) ----------
function toggle(id, show){ $(id).hidden = !show; }
$("sosBtn").addEventListener("click", () => { toggle("chat", false); toggle("sos", $("sos").hidden); });
$("chatBtn").addEventListener("click", () => {
 toggle("sos", false); toggle("chat", $("chat").hidden);
 if (!$("chatLog").children.length) say(t("ai_hi"), false);
});
$("videoBtn").addEventListener("click", () => toggle("video", true));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => toggle(b.dataset.close, false)));

// ---------- SOS: pick emergency type, add details, get a request ID ----------
document.querySelectorAll(".tile").forEach(b => b.addEventListener("click", () => {
 document.querySelectorAll(".tile").forEach(x => x.classList.remove("on")); b.classList.add("on"); $("sType").value = b.dataset.v;
}));
$("sGeo").addEventListener("click", () => {
 if (!navigator.geolocation) return;
 navigator.geolocation.getCurrentPosition(pos => { $("sLoc").value = pos.coords.latitude.toFixed(5) + ", " + pos.coords.longitude.toFixed(5); }, () => { $("sErr").textContent = t("loc_deny"); });
});
$("sosForm").addEventListener("submit", e => {
 e.preventDefault();
 const loc = $("sLoc").value.trim(), num = +$("sNum").value, desc = $("sDesc").value.trim(), tel = $("sTel").value.trim();
 if (!loc || num < 1 || !desc || !/^\d{10}$/.test(tel)) { $("sErr").textContent = t("sFill"); return; }
 CGApi.request("POST", "/api/sos", {type:$("sType").value, loc:loc, num:num, desc:desc, tel:tel}).then(r => {
  if (!r.ok) { $("sErr").textContent = r.data.error; return; }
  $("sErr").textContent = ""; $("sosForm").hidden = true; $("tiles").hidden = true; $("sDone").hidden = false; $("sId").textContent = r.data.id;
 });
});
$("sNew").addEventListener("click", () => { $("sosForm").reset(); $("sosForm").hidden = false; $("tiles").hidden = false; $("sDone").hidden = true; });

// ---------- AI HELP ASSISTANT: chat bubbles, typing dots, quick replies ----------
const SPARK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="#012"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>';
function row(me){
 const r = document.createElement("div"); r.className = "row" + (me ? " me" : "");
 r.innerHTML = (me ? "" : "<span class='mini-av'>" + SPARK + "</span>") + "<div class='b'></div>";
 $("chatLog").appendChild(r); $("chatLog").scrollTop = 99999; return r;
}
function say(msg, me){
 const b = row(me).querySelector(".b");
 if (me || reduce) { b.textContent = msg; return; }
 let i = 0; const tm = setInterval(() => { i += 2; b.textContent = msg.slice(0, i); $("chatLog").scrollTop = 99999; if (i >= msg.length) clearInterval(tm); }, 18);
}
const KB = [[/number|helpline|call|112|1070|नंबर|हेल्पलाइन/, "a3"], [/sos|rescue|trapped|stuck|बचाव|फंस/, "a7"], [/shelter|where|आश्रय|कहाँ/, "a2"], [/pack|bag|carry|साथ|सामान/, "a1"],
 [/colou?r|level|warning|alert|रंग|चेतावनी|अलर्ट/, "a4"], [/fish|boat|sea|मछुआ|नाव|समुद्र/, "a5"], [/after|return|बाद|लौट/, "a6"], [/language|hindi|english|भाषा|हिंदी/, "a8"], [/before|prepare|ready|तैयार|पहले/, "a9"]];
function answer(q){
 say(q, true);
 const s = q.toLowerCase(); let key = "a0";
 for (const k of KB) if (k[0].test(s)) { key = k[1]; break; }
 const typ = row(false); typ.querySelector(".b").innerHTML = "<span class='typing'><span></span><span></span><span></span></span>";
 setTimeout(() => { typ.remove(); say(t(key), false); }, reduce ? 0 : 650);
}
function buildSugg(){
 $("sugg").innerHTML = "";
 ["q1","q2","q3","q4","q5"].forEach(k => { const b = document.createElement("button"); b.textContent = t(k); b.addEventListener("click", () => answer(t(k))); $("sugg").appendChild(b); });
}
$("chatForm").addEventListener("submit", e => { e.preventDefault(); const v = $("chatIn").value.trim(); if (v) { answer(v); $("chatIn").value = ""; } });

// ---------- CYCLONE REPORT COLOURS ON THE MAP ----------
const SL = [["Gujarat",22.3,70.4],["Maharashtra & Goa",17.6,73.4],["Karnataka",14.3,74.6],["Kerala",9.9,76.3],["Tamil Nadu",11.2,79.3],["Andhra Pradesh",15.8,80.2],["Odisha",20.3,85.3],["West Bengal",22.1,88.1]];
const LV = {green:["#22c55e","Green – no active warning","हरा – कोई सक्रिय चेतावनी नहीं","g"],yellow:["#facc15","Yellow – be alert","पीला – सतर्क रहें","y"],red:["#E83F48","Red – take action","लाल – कार्रवाई करें","r"]};
const alLayer = L.layerGroup().addTo(map);
function getAl(){ return CG.alerts(); }
function lvlName(l){ return LV[l][lang === "hi" ? 2 : 1]; }
function alTime(){ const x = CG.alertsTime(); return x ? t("upd") + " " + new Date(x).toLocaleString() : t("fl_upd"); }
function refreshAlerts(){
 const al = getAl(); alLayer.clearLayers(); let worst = "green";
 SL.forEach(s => {
  const l = al[s[0]] || "green"; if (l === "red" || (l === "yellow" && worst === "green")) worst = l;
  L.circle([s[1], s[2]], {radius:170000, color:LV[l][0], fillColor:LV[l][0], fillOpacity:.33, weight:2}).addTo(alLayer).bindPopup("<b>" + s[0] + "</b><br>" + lvlName(l) + "<br><small>" + alTime() + "</small>");
 });
 $("lvlBanner").textContent = lvlName(worst);
 $("f1").innerHTML = "<b>" + t("fl_st") + "</b><br><span class='dot " + LV[worst][3] + "'></span> " + lvlName(worst) + "<br><small>" + alTime() + "</small>";
 scan();
}
function buildCtl(){
 if (!localStorage.getItem("cg_user")) return;
 const c = $("alertCtl"); c.hidden = false;
 c.innerHTML = "<b>" + t("alctl_t") + "</b><select id='alS'>" + SL.map(s => "<option>" + s[0] + "</option>").join("") + "</select><select id='alL'><option value='green'>" + LV.green[1] + "</option><option value='yellow'>" + LV.yellow[1] + "</option><option value='red'>" + LV.red[1] + "</option></select><button class='btn sm' id='alB'>" + t("alctl_btn") + "</button>";
 $("alB").addEventListener("click", () => { CGApi.request("PUT", "/api/alerts/" + encodeURIComponent($("alS").value), {level:$("alL").value}).then(refreshAlerts); });
}
function refreshShelterCard(){
 let h = "<b>" + t("near") + "</b><br>";
 try { const d = CG.load(); const s = d.shelters[0]; let u = s.occ; for (const v in d.alloc) d.alloc[v].forEach(a => { if (a.s === s.id) u += a.n; });
  h += s.name + "<br>" + (s.cap - u) + " / " + s.cap; } catch(e) { h += "<a href='shelter-management/shelter-management.html'>" + t("f3_none") + "</a>"; }
 $("f3").innerHTML = h;
}

// ---------- HERO SCANNER: marks conditions found in live weather and cyclone reports ----------
let scanTimers = [];
function proj(lon, lat){ return [14 + (lon - 68) / 30 * 72, 8 + (37 - lat) / 31 * 82]; }
function scan(){
 scanTimers.forEach(clearTimeout); scanTimers = [];
 const hi = lang === "hi", pts = [], found = [], al = getAl();
 const up = (o, lv) => { if (lv === "r" || o.lv === "g") o.lv = lv; };
 if (wxData) wxData.list.forEach((w, i) => {
  const c = w.current, name = hi ? HI_CITY[CITIES[i][0]] : CITIES[i][0], o = {at:[CITIES[i][2], CITIES[i][1]], lv:"g", name:name};
  if (c.weather_code >= 95) { up(o, "r"); found.push({k:"det_ts", p:name, at:o.at, lv:"r"}); }
  else if (c.precipitation >= 2 || c.weather_code === 65 || c.weather_code === 82) { up(o, c.precipitation >= 5 ? "r" : "y"); found.push({k:"det_rain", p:name, at:o.at, lv:c.precipitation >= 5 ? "r" : "y"}); }
  if (c.wind_speed_10m >= 25) { const lv = c.wind_speed_10m >= 50 ? "r" : "y"; up(o, lv); found.push({k:"det_wind", p:name + " " + c.wind_speed_10m + " km/h", at:o.at, lv:lv}); }
  if (c.visibility < 3000) { up(o, "y"); found.push({k:"det_vis", p:name, at:o.at, lv:"y"}); }
  pts.push(o);
 });
 SL.forEach(s => {
  const l = al[s[0]];
  if (l === "red" || l === "yellow") { const lv = l === "red" ? "r" : "y"; pts.push({at:[s[2], s[1]], lv:lv, name:s[0]}); found.push({k:lv === "r" ? "det_red" : "det_yel", p:s[0], at:[s[2], s[1]], lv:lv}); }
 });
 $("blips").innerHTML = ""; $("scanList").innerHTML = "";
 $("scanTxt").textContent = wxData ? (found.length ? "" : t("scan_none")) : t("scan_ing");
 pts.forEach((o, i) => scanTimers.push(setTimeout(() => {
  const xy = proj(o.at[0], o.at[1]), b = document.createElement("div");
  b.className = "blip " + o.lv; b.style.left = xy[0] + "%"; b.style.top = xy[1] + "%"; b.title = o.name; $("blips").appendChild(b);
 }, reduce ? 0 : 120 * i)));
 found.slice(0, 5).forEach((f, i) => scanTimers.push(setTimeout(() => {
  const li = document.createElement("li"); li.className = f.lv; li.textContent = t("det_found") + ": " + t(f.k) + " – " + f.p; $("scanList").appendChild(li);
 }, reduce ? 0 : 700 * (i + 1))));
}

// ---------- CLOSE SOS / AI WHEN CLICKING ELSEWHERE ON THE PAGE ----------
document.addEventListener("click", e => {
 if (e.target.closest("#chat, #sos, #chatBtn, #sosBtn, #fSos, #fChat, #hSos, #hChat")) return;
 toggle("chat", false); toggle("sos", false);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { toggle("chat", false); toggle("sos", false); } });

// ---------- SATELLITE & RADAR (live RainViewer frames) ----------
let mini = null, miniLay = null, frames = [], fi = 0, playT = null, rvJ = null;
const rvP = fetch("https://api.rainviewer.com/public/weather-maps.json").then(r => r.json()).then(j => { rvJ = j; return j; }).catch(() => null);
const PLAY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M6 4l14 8-14 8z"/></svg>', PAUSE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
function setFrame(){
 if (!frames.length || !miniLay) return;
 const f = frames[fi], suffix = currentTab === "cloud" ? "/256/{z}/{x}/{y}/0/0_0.png" : "/256/{z}/{x}/{y}/2/1_1.png";
 miniLay.setUrl(rvJ.host + f.path + suffix);
 $("tlTime").textContent = new Date(f.time * 1000).toLocaleString("en-IN", {timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit", day:"2-digit", month:"short"}) + " IST";
}
function play(on){
 clearInterval(playT); $("plb").innerHTML = on ? PAUSE : PLAY;
 if (on && frames.length > 1) playT = setInterval(() => { fi = (fi + 1) % frames.length; setFrame(); }, 700);
}
$("plb").addEventListener("click", () => play(!playT || $("plb").innerHTML === PLAY));
function showTab(name){
 currentTab = name;
 document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === name));
 if (!mini) { mini = L.map("mini", {minZoom:3}).setView([21, 80], 4); L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {attribution:"© OpenStreetMap"}).addTo(mini); }
 play(false); if (miniLay) mini.removeLayer(miniLay); miniLay = null; frames = []; $("tlTime").textContent = "";
 $("tabTxt").textContent = t({sat:"tab_sat", cloud:"tab_cloud", rain:"tab_rain", track:"tab_track"}[name]);
 if (name === "sat") { miniLay = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {attribution:"Esri imagery"}).addTo(mini); return; }
 if (name === "track") { miniLay = L.layerGroup(); const al = getAl(); SL.forEach(s => { const l = al[s[0]] || "green"; L.circle([s[1], s[2]], {radius:170000, color:LV[l][0], fillColor:LV[l][0], fillOpacity:.33, weight:2}).addTo(miniLay); }); miniLay.addTo(mini); return; }
 rvP.then(j => {
  if (!j || currentTab !== name) { if (!j) $("tabTxt").textContent = t("na_img"); return; }
  frames = name === "cloud" ? (j.satellite && j.satellite.infrared) || [] : j.radar.past;
  if (!frames.length) { $("tabTxt").textContent = t("na_img"); return; }
  fi = frames.length - 1;
  miniLay = L.tileLayer("", {opacity:.7}).addTo(mini); setFrame(); play(true);
 });
}

// ---------- SIGN UP ----------
function openSignup(e){ if (e) e.preventDefault(); editing = false; $("suTitle").dataset.i = "su_title"; $("suBtn").dataset.i = "su_btn"; $("suTitle").textContent = t("su_title"); $("suBtn").textContent = t("su_btn"); $("suForm").reset(); $("suErr").textContent = ""; $("suOk").textContent = ""; toggle("signup", true); }
$("signupBtn").addEventListener("click", openSignup); $("signupBtn2").addEventListener("click", openSignup);
let editing = false;
$("suForm").addEventListener("submit", e => {
 e.preventDefault();
 const n = $("suName").value.trim(), m = $("suMob").value.trim(), v = $("suVill").value.trim();
 if (!n || !/^[6-9]\d{9}$/.test(m) || !$("suState").value || !v || (!editing && !$("suConsent").checked)) { $("suErr").textContent = t("su_err"); return; }
 const body = {name:n, mobile:m, state:$("suState").value, district:$("suDist").value.trim(), village:v, lang:lang}, c = me();
 const req = editing && c ? CGApi.request("PUT", "/api/citizens/" + c.id, body) : CGApi.request("POST", "/api/citizens", body);
 req.then(r => {
  if (!r.ok) { $("suErr").textContent = r.data.error; return; }
  localStorage.setItem("cg_me", r.data.id); $("suErr").textContent = ""; $("suForm").reset(); toggle("signup", false);
  CG.toast(t(editing ? "su_upd" : "su_ok")); editing = false; paintProfile(); toggle("profile", true);
 });
});

// ---------- PROFILE (shown after sign up) ----------
function me(){ const id = localStorage.getItem("cg_me"); return id ? CG.all("citizens").find(c => c.id === id) || null : null; }
function paintProfile(){
 const c = me();
 $("ctaSignup").hidden = !!c; $("signupBtn").hidden = !!c; $("signupBtn2").parentNode.hidden = !!c; $("profBtn").hidden = !c; $("profLi").hidden = !c;
 if (!c) return;
 const ini = c.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
 $("profAv").textContent = ini; $("pAv").textContent = ini; $("profName").textContent = c.name.split(/\s+/)[0];
 $("pName").textContent = t("hello") + ", " + c.name; $("pSince").textContent = t("prof_since") + ": " + new Date(c.time).toLocaleDateString();
 const opt = document.querySelector("#lang option[value='" + (c.lang || "en") + "']"), sl = SL.find(x => x[0].indexOf(c.state) >= 0);
 const rep = sl ? lvlName(getAl()[sl[0]] || "green") : t("prof_none");
 const rows = [["prof_mob", "••••••" + c.mobile.slice(-4)], ["prof_state", c.state], ["prof_dist", c.district || "–"], ["prof_vill", c.village], ["prof_lang", opt ? opt.textContent : "English"], ["prof_rep", rep]];
 $("pList").innerHTML = rows.map(r => "<dt>" + t(r[0]) + "</dt><dd>" + r[1].replace(/</g, "&lt;") + "</dd>").join("");
}
$("profBtn").addEventListener("click", () => toggle("profile", true));
$("profBtn2").addEventListener("click", e => { e.preventDefault(); toggle("profile", true); });
$("pEdit").addEventListener("click", () => {
 const c = me(); if (!c) return;
 editing = true; toggle("profile", false); toggle("signup", true);
 $("suTitle").dataset.i = "su_edit"; $("suBtn").dataset.i = "su_save"; $("suTitle").textContent = t("su_edit"); $("suBtn").textContent = t("su_save");
 $("suName").value = c.name; $("suMob").value = c.mobile; $("suState").value = c.state; $("suDist").value = c.district || ""; $("suVill").value = c.village; $("suErr").textContent = "";
});
$("pRm").addEventListener("click", () => {
 const c = me(); if (!c || !confirm(t("prof_confirm"))) return;
 CGApi.request("DELETE", "/api/citizens/" + c.id).then(() => { localStorage.removeItem("cg_me"); toggle("profile", false); paintProfile(); });
});
document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.hidden = true; }));
$("fSos").addEventListener("click", e => { e.preventDefault(); toggle("chat", false); toggle("sos", true); });
$("fChat").addEventListener("click", e => { e.preventDefault(); $("chatBtn").click(); });
const hv = $("hv"); hv.querySelector("source").addEventListener("error", () => hv.remove());
buildCtl();

// ---------- NEW SECTIONS: role tabs, call-to-action, help card, reveal on scroll ----------
document.querySelectorAll("#rtabs button").forEach(b => b.addEventListener("click", () => {
 document.querySelectorAll("#rtabs button").forEach(x => x.classList.remove("on")); b.classList.add("on");
 $("roleTxt").dataset.i = b.dataset.r; $("roleTxt").textContent = t(b.dataset.r);
}));
$("ctaSignup").addEventListener("click", openSignup);
$("hSos").addEventListener("click", () => { toggle("chat", false); toggle("sos", true); });
$("hChat").addEventListener("click", () => $("chatBtn").click());
document.documentElement.classList.add("js");
if ("IntersectionObserver" in window) {
 const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.12});
 document.querySelectorAll(".rv").forEach(e => io.observe(e));
} else { document.querySelectorAll(".rv").forEach(e => e.classList.add("in")); }

// ---------- START ----------
applyLang(); typeLoop(); loadWeather();
