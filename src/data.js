/* E7gezly sample geography and demand for Greater Cairo.
   Coordinates of districts and venues are real (approximate centres).
   Demand numbers are SAMPLE data until the backend counts real requests.
   The offline sketch (river, islands, roads) is simplified geometry used only
   when map tiles cannot load (for example inside the claude.ai preview). */
window.E7DATA = {
  center: [30.045, 31.27],
  zoom: 11,
  /* d = requests in the last 7 days per type; wait = average minutes a Hagez holds */
  hotspots: [
    {id:'downtown', en:'Downtown', ar:'وسط البلد', ll:[30.0478,31.2400], d:{parking:64,table:18,hospital:9,line:22,gov:31}, wait:55, venues:['Talaat Harb garage','Tahrir Square parking']},
    {id:'garden', en:'Garden City · Kasr El Aini', ar:'جاردن سيتي · القصر العيني', ll:[30.0310,31.2310], d:{parking:21,table:6,hospital:72,line:4,gov:12}, wait:95, venues:['Kasr El Aini hospital','Garden City clinics']},
    {id:'zamalek', en:'Zamalek', ar:'الزمالك', ll:[30.0626,31.2197], d:{parking:38,table:69,hospital:7,line:8,gov:3}, wait:50, venues:['26th of July St. restaurants','Zamalek street parking']},
    {id:'dokki', en:'Dokki', ar:'الدقي', ll:[30.0384,31.2109], d:{parking:30,table:15,hospital:48,line:10,gov:20}, wait:70, venues:['Dokki clinics','Mesaha Square']},
    {id:'mohandessin', en:'Mohandessin', ar:'المهندسين', ll:[30.0566,31.2003], d:{parking:41,table:46,hospital:19,line:27,gov:9}, wait:45, venues:['Gameat El Dowal St.','Shehab St.']},
    {id:'giza', en:'Giza Square', ar:'ميدان الجيزة', ll:[30.0131,31.2089], d:{parking:12,table:5,hospital:22,line:9,gov:44}, wait:85, venues:['Giza civil registry','Giza traffic unit']},
    {id:'heliopolis', en:'Heliopolis', ar:'مصر الجديدة', ll:[30.0911,31.3227], d:{parking:33,table:52,hospital:17,line:14,gov:11}, wait:50, venues:['Korba','Baron Palace area']},
    {id:'abbasiya', en:'Abbasiya', ar:'العباسية', ll:[30.0720,31.2830], d:{parking:10,table:3,hospital:58,line:6,gov:39}, wait:110, venues:['Ain Shams University hospitals','Passport office']},
    {id:'nasr', en:'Nasr City · City Stars', ar:'مدينة نصر · سيتي ستارز', ll:[30.0730,31.3460], d:{parking:29,table:24,hospital:12,line:61,gov:26}, wait:120, venues:['City Stars mall','Nasr City traffic unit']},
    {id:'shubra', en:'Shubra', ar:'شبرا', ll:[30.1100,31.2450], d:{parking:8,table:4,hospital:27,line:11,gov:30}, wait:80, venues:['Shubra civil registry','Shubra clinics']},
    {id:'maadi', en:'Maadi', ar:'المعادي', ll:[29.9602,31.2569], d:{parking:26,table:44,hospital:23,line:9,gov:5}, wait:45, venues:['Road 9','Maadi clinics']},
    {id:'newcairo', en:'New Cairo · 5th Settlement', ar:'التجمع الخامس', ll:[30.0074,31.4913], d:{parking:35,table:57,hospital:21,line:30,gov:8}, wait:55, venues:['90th Street','Point 90 mall']},
    {id:'festival', en:'Cairo Festival City', ar:'كايرو فستيفال سيتي', ll:[30.0287,31.4086], d:{parking:47,table:22,hospital:3,line:40,gov:2}, wait:60, venues:['CFC mall parking','IKEA']},
    {id:'smart', en:'Smart Village', ar:'القرية الذكية', ll:[30.0717,31.0170], d:{parking:54,table:6,hospital:2,line:3,gov:4}, wait:65, venues:['Building parking','Etisalat buildings']},
    {id:'zayed', en:'Sheikh Zayed', ar:'الشيخ زايد', ll:[30.0444,30.9760], d:{parking:20,table:31,hospital:11,line:36,gov:7}, wait:50, venues:['Arkan Plaza','Mall of Arabia area']},
    {id:'october', en:'6th of October', ar:'6 أكتوبر', ll:[29.9722,30.9441], d:{parking:18,table:12,hospital:25,line:19,gov:29}, wait:75, venues:['October traffic unit','Al Hosary']},
    {id:'pyramids', en:'Pyramids · Haram', ar:'الهرم', ll:[29.9900,31.1500], d:{parking:22,table:16,hospital:8,line:7,gov:6}, wait:40, venues:['Grand Egyptian Museum area','Pyramids gate']}
  ],
  /* Real places: names and coordinates from OpenStreetMap (Nominatim), Dec 2026. ODbL. */
  places: [{"id": "p0", "type": "hospital", "en": "Dar Al Fouad Hospital, Nasr City", "ar": "مستشفى دار الفؤاد", "ll": [30.06579, 31.31963], "addr": "Youssef Abbas Bridge"}, {"id": "p1", "type": "hospital", "en": "Cleopatra Hospital", "ar": "مستشفى كليوباترا", "ll": [30.09316, 31.32974], "addr": "Cleopatra Street, Heliopolis"}, {"id": "p2", "type": "hospital", "en": "As-Salam International Hospital", "ar": "مستشفى السلام الدولي", "ll": [29.98507, 31.23094], "addr": "Corniche, Maadi"}, {"id": "p3", "type": "hospital", "en": "Saudi German Hospital", "ar": "المستشفى السعودي الألماني", "ll": [30.13304, 31.38412], "addr": "Taha Hussein Axis"}, {"id": "p4", "type": "hospital", "en": "Air Force Specialized Hospital", "ar": "المستشفى الجوي التخصصي", "ll": [30.01625, 31.43389], "addr": "90th South St, Fifth Settlement"}, {"id": "p5", "type": "hospital", "en": "Nasser Institute", "ar": "معهد ناصر", "ll": [30.0967, 31.24003], "addr": "Yosry St, El Sahel"}, {"id": "p6", "type": "hospital", "en": "Children's Cancer Hospital 57357", "ar": "مستشفى سرطان الأطفال 57357", "ll": [30.02318, 31.23783], "addr": "Zenhom, Sayeda Zeinab"}, {"id": "p7", "type": "hospital", "en": "Ain Shams Specialized Hospital", "ar": "المستشفى التخصصي عين شمس", "ll": [30.07643, 31.29045], "addr": "Abbasiya"}, {"id": "p8", "type": "hospital", "en": "Sheikh Zayed Specialized Hospital", "ar": "مستشفى الشيخ زايد التخصصي", "ll": [30.03211, 31.00332], "addr": "Sheikh Zayed"}, {"id": "p9", "type": "hospital", "en": "Dar El Shefa Hospital", "ar": "مستشفى دار الشفا", "ll": [30.07136, 31.27866], "addr": "Fahmy St, Abbasiya"}, {"id": "p10", "type": "hospital", "en": "Anglo-American Hospital", "ar": "مستشفى الأنجلو أمريكان", "ll": [30.04613, 31.22178], "addr": "Al Borg St, Zamalek"}, {"id": "p11", "type": "line", "en": "City Stars", "ar": "سيتي ستارز", "ll": [30.07332, 31.34424], "addr": "Omar Ibn El Khattab, Nasr City"}, {"id": "p12", "type": "line", "en": "Cairo Festival City Mall", "ar": "كايرو فستيفال سيتي مول", "ll": [30.02814, 31.40767], "addr": "Ring Road, New Cairo"}, {"id": "p13", "type": "line", "en": "Mall of Arabia", "ar": "مول العرب", "ll": [30.00676, 30.97611], "addr": "26th of July Axis, October"}, {"id": "p14", "type": "line", "en": "Mall of Egypt", "ar": "مول مصر", "ll": [29.97213, 31.01706], "addr": "Wahat Road, October"}, {"id": "p15", "type": "line", "en": "Point 90 Mall", "ar": "بوينت 90 مول", "ll": [30.02026, 31.49472], "addr": "AUC Axis, New Cairo"}, {"id": "p16", "type": "line", "en": "Arkan Plaza", "ar": "أركان بلازا", "ll": [30.0199, 31.00533], "addr": "Sheikh Zayed"}, {"id": "p17", "type": "line", "en": "Downtown Mall", "ar": "داون تاون مول", "ll": [30.0161, 31.41173], "addr": "Fifth Settlement"}, {"id": "p18", "type": "line", "en": "Genena Mall", "ar": "جنينة مول", "ll": [30.06093, 31.33215], "addr": "Al Batrawi St, Nasr City"}, {"id": "p19", "type": "line", "en": "Tivoli Dome", "ar": "تيفولي دوم", "ll": [30.08617, 31.34799], "addr": "Heliopolis"}, {"id": "p20", "type": "line", "en": "Sun City Mall", "ar": "سن سيتي مول", "ll": [30.10271, 31.38628], "addr": "Sheraton"}, {"id": "p21", "type": "gov", "en": "Abbasiya Passport Department", "ar": "الجوازات بالعباسية", "ll": [30.06649, 31.28601], "addr": "Shafik St, Abbasiya"}, {"id": "p22", "type": "gov", "en": "New Cairo Traffic Unit", "ar": "مرور التجمع الخامس", "ll": [29.98179, 31.42064], "addr": "El Mostaqbal St, Third Settlement"}, {"id": "p23", "type": "gov", "en": "Heliopolis Real Estate Registry Office", "ar": "مكتب توثيق الشهر العقاري مصر الجديدة", "ll": [30.10393, 31.3301], "addr": "Al Hegaz St, Heliopolis"}, {"id": "p24", "type": "gov", "en": "Foreign Affairs Documents Office", "ar": "مكتب التصديقات بوزارة الخارجية", "ll": [30.05795, 31.23829], "addr": "Wabour El Turgoman St"}, {"id": "p25", "type": "parking", "en": "Opera Garage", "ar": "جراج الأوبرا", "ll": [30.05076, 31.24814], "addr": "Ataba"}, {"id": "p26", "type": "parking", "en": "Smart Village Parking", "ar": "القرية الذكية", "ll": [30.07194, 31.01853], "addr": "Cairo–Alex Desert Rd"}, {"id": "p27", "type": "parking", "en": "Al Shohadaa Garage", "ar": "جراج الشهداء", "ll": [30.06185, 31.24602], "addr": "Ramses"}, {"id": "p28", "type": "table", "en": "Zööba Zamalek", "ar": "زوبا الزمالك", "ll": [30.061, 31.21928], "addr": "Saleh Ayoub St, Zamalek"}, {"id": "p29", "type": "table", "en": "Abou El Sid Zamalek", "ar": "أبو السيد الزمالك", "ll": [30.05944, 31.22425], "addr": "Zamalek"}, {"id": "p30", "type": "table", "en": "Sequoia", "ar": "سيكويا", "ll": [30.07331, 31.2225], "addr": "Abu El Feda St, Zamalek"}, {"id": "p31", "type": "table", "en": "Felfela", "ar": "فلفلة", "ll": [30.04658, 31.2382], "addr": "Hoda Shaarawy St, Downtown"}, {"id": "p32", "type": "table", "en": "Koshary Abou Tarek", "ar": "كشري أبو طارق", "ll": [30.05025, 31.23773], "addr": "Champollion St, Downtown"}, {"id": "p33", "type": "table", "en": "Café Riche", "ar": "مقهى ريش", "ll": [30.04697, 31.23824], "addr": "Talaat Harb St, Downtown"}],
  /* Hagezeen online now (sample) */
  hagezeen: [
    {n:'Omar',r:4.9,ll:[30.060,31.230],holds:312},{n:'Sara',r:4.8,ll:[30.064,31.215],holds:188},
    {n:'Youssef',r:4.7,ll:[30.040,31.205],holds:97},{n:'Mona',r:5.0,ll:[30.033,31.236],holds:241},
    {n:'Karim',r:4.6,ll:[30.088,31.318],holds:66},{n:'Hana',r:4.9,ll:[30.071,31.350],holds:154},
    {n:'Tarek',r:4.8,ll:[30.010,31.485],holds:120},{n:'Nada',r:4.7,ll:[29.962,31.260],holds:73}
  ],
  sketch: {
    nile: [[29.90,31.262],[29.93,31.255],[29.955,31.243],[29.975,31.232],[29.995,31.227],[30.015,31.226],[30.033,31.229],[30.047,31.231],[30.062,31.229],[30.078,31.232],[30.095,31.238],[30.115,31.242],[30.14,31.243],[30.17,31.236]],
    nileWest: [[30.042,31.224],[30.055,31.215],[30.068,31.212],[30.082,31.220],[30.092,31.232]],
    islands: [
      [[30.044,31.224],[30.052,31.219],[30.064,31.216],[30.077,31.219],[30.083,31.226],[30.072,31.229],[30.058,31.228],[30.047,31.229]],
      [[29.997,31.225],[30.010,31.222],[30.026,31.224],[30.030,31.228],[30.015,31.229],[30.001,31.229]]
    ],
    roads: [
      {n:'Ring Road', p:[[30.128,31.19],[30.138,31.25],[30.135,31.30],[30.115,31.36],[30.07,31.41],[30.02,31.425],[29.985,31.37],[29.955,31.30],[29.955,31.24],[29.97,31.18],[30.01,31.135],[30.06,31.125],[30.105,31.15],[30.128,31.19]]},
      {n:'26th of July Axis', p:[[30.052,31.245],[30.060,31.215],[30.057,31.17],[30.055,31.10],[30.06,31.02],[30.045,30.975]]},
      {n:'Salah Salem', p:[[30.030,31.255],[30.045,31.27],[30.065,31.285],[30.085,31.31],[30.10,31.335]]},
      {n:'Autostrad', p:[[29.965,31.255],[29.995,31.275],[30.03,31.29],[30.06,31.305],[30.075,31.32]]},
      {n:'Suez Road', p:[[30.075,31.33],[30.055,31.37],[30.035,31.41],[30.015,31.46],[30.0,31.52]]},
      {n:'Pyramids Rd', p:[[30.018,31.209],[30.005,31.18],[29.99,31.15],[29.98,31.13]]},
      {n:'Cairo–Alex Desert Rd', p:[[29.98,31.13],[30.02,31.05],[30.07,31.02],[30.11,30.98]]},
      {n:'Corniche', p:[[29.95,31.25],[29.99,31.232],[30.03,31.232],[30.06,31.233],[30.10,31.242]]}
    ],
    hills: [{c:[30.022,31.292],r:[2200,1500,900]},{c:[29.98,31.31],r:[1800,1100]}],
    desert: [[29.85,30.85],[30.25,31.60]],
    pyramids: [29.9792,31.1342]
  }
};
