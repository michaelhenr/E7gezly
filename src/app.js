
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L={
sameH:['Same Hagez every time','نفس الحاجز كل مرة'],sameT:['When a Hagez accepts, they take the whole schedule. No more hoping someone answers every morning.','لما حاجز يقبل، بياخد الجدول كله. مش هتقلق كل يوم إن محدش يرد.'],
sched:['My regular schedule','جدولي الثابت'],schedDays:['Sun–Thu','الأحد للخميس'],schedWeek:['Every week','كل أسبوع'],schedFixed:['Your regular Hagez: {h}','حاجزك الثابت: {h}'],schedFinding:['Finding one Hagez for the whole schedule…','بندوّر على حاجز واحد للجدول كله…'],schedLeft:['{n} coming up','فاضل {n} مرات'],
skipNext:['Skip next time','تخطّي المرة الجاية'],stopSched:['Stop schedule','وقّف الجدول'],tSkip:['Skipped {d}','اتخطّينا {d}'],tStop:['Schedule stopped','الجدول وقف'],
schedJob:['Schedule · {n} days','جدول · {n} أيام'],acceptAll:['Accept the whole schedule · +{p} EGP','اقبل الجدول كله · +{p} ج'],tAcceptAll:['You hold it every day. Same person, same place.','انت حاجزه كل يوم. نفس الشخص ونفس المكان.'],
nearH:['You\'re already here!','انت هنا أصلاً!'],nearT:['A request {d} from you · +{p} EGP · about 5 min','طلب على بُعد {d} منك · +{p} ج · حوالي ٥ دقايق'],min2:['2 min','دقيقتين'],quick:['⚡ 5 min','⚡ ٥ دقايق'],
locating:['Finding where you are…','بندوّر على مكانك…'],nearYou:['Closest to you: {p}','أقرب مكان ليك: {p}'],
live:['Live','مباشر'],hagThere:['{h} is holding it now','{h} ماسك المكان دلوقتي'],hagGoing:['{h} accepted · on the way','{h} قبل الطلب · في الطريق'],etaL:['You · {m} min left','انت · فاضل {m} دقيقة'],etaGo:['You · on your way','انت · في الطريق'],late10:['I\'m late · +10 min','متأخر · +١٠ دقايق'],tLate10:['Added 10 min. {h} keeps holding.','زودنا ١٠ دقايق. {h} هيفضل ماسك.'],
photo:['Photo proof from the Hagez','صورة إثبات من الحاجز'],photoAdd:['📷 Snap the ticket or spot','📷 صوّر الرقم أو المكان'],photoOk:['Photo sent to {n}','الصورة وصلت لـ{n}'],
inv:['Invite friends','ادعي صحابك'],invT:['They get 20 EGP, you get 20 EGP after their first hold.','هو ياخد ٢٠ ج، وانت تاخد ٢٠ ج بعد أول حجز ليه.'],invCode:['Your code','كودك'],invShare:['Send on WhatsApp','ابعت على واتساب'],invHave:['Have a code?','معاك كود؟'],invUse:['Use','استخدم'],
invMsg:['Try E7gezly: someone nearby holds your place, or you earn by holding one. Use my code {c} for 20 EGP.','جرّب احجزلي: حد قريب يمسكلك مكانك، أو اكسب وانت بتحجز. استخدم كودي {c} وخد ٢٠ ج.'],invDone:['+20 EGP added','اتضافلك ٢٠ ج'],invBad:['That code isn\'t valid','الكود ده مش صحيح'],invUsed:['You already used a code','انت استخدمت كود قبل كده'],
lb:['Top Hagezeen this week · {p}','أبطال الأسبوع · {p}'],lbYou:['You','انت'],lbSample:['Sample names until real users join.','أسماء تجريبية لحد ما المستخدمين الحقيقيين يشتركوا.'],lbHolds:['{n} holds','{n} حجز'],
partH:['For restaurants, clinics and garages','للمطاعم والعيادات والجراجات'],partT:['Give your customers official held slots through E7gezly. Partner places get a badge and their own booking page. Coming soon.','خلّي عملاءك يحجزوا أماكن رسمية من احجزلي. المكان الشريك ياخد علامة وصفحة حجز خاصة بيه. قريباً.'],partBtn:['Register your place','سجّل مكانك'],partMsg:['Hi, I\'d like my place to be an E7gezly partner.','أهلاً، عايز مكاني يبقى شريك في احجزلي.'],
req:['Requester','صاحب الطلب'],hag:['Hagez','حاجز'],home:['Home','الرئيسية'],map:['Map','الخريطة'],request:['Request','اطلب'],cal:['Calendar','التقويم'],wal:['Wallet','المحفظة'],jobs:['Jobs','الطلبات'],holding:['Holding','بحجز'],earn:['Earnings','الأرباح'],
leadReq:["Someone you trust goes early and holds your place: a parking spot, a hospital registration, a busy table, a queue. You arrive to a spot that's already yours.",'حد موثوق يروح بدري ويحجزلك مكانك: ركنة، دور في مستشفى، ترابيزة في مطعم زحمة، أو طابور. توصل تلاقي مكانك مستنيك.'],
leadHag:["Go early, hold someone's place, hand it over when they arrive and get paid. You choose the jobs.",'روح بدري، احجز مكان لحد، سلّمه أول ما يوصل وخد فلوسك. انت اللي بتختار الشغل.'],
ctaReq:['Request in 3 taps','اطلب في 3 خطوات'],ctaEarn:['Earn as a Hagez','اكسب كحاجز'],ctaNeed:['I need a place held','عايز حد يحجزلي'],
yourHolds:['Your holds','حجوزاتك'],noHolds:['No active holds. Tap "Request in 3 taps".','مفيش حجوزات دلوقتي. دوس "اطلب في 3 خطوات".'],toRate:['Rate your last hold','قيّم آخر حجز'],
nearby:['Nearby requests','طلبات قريبة منك'],noOpen:['No open requests nearby right now.','مفيش طلبات قريبة دلوقتي.'],
f0:['Requested','اتطلب'],f1:['Matched','اتقبل'],f2:['Holding','بيحجز'],f3:['Handed over','اتسلّم'],f4:['Paid','اتدفع'],
parking:['Parking spot','ركنة عربية'],table:['Restaurant table','ترابيزة مطعم'],hospital:['Hospital queue','دور مستشفى'],line:['Store line','طابور محل'],
perHour:['EGP/hour','ج/ساعة'],egp:['EGP','ج'],
step:['Request · step {n} of 3','الطلب · خطوة {n} من 3'],where:['Where?','فين؟'],placePh:['e.g. Office parking, B2','مثلاً: جراج الشغل، B2'],saved:['Saved places','أماكن محفوظة'],
day:['Day','اليوم'],holdFrom:['Hold from','احجز من'],arriveAt:["I'll arrive at",'هوصل الساعة'],repeat:['Repeat','تكرار'],once:['Once','مرة واحدة'],weekdays:['Sun to Thu','الأحد للخميس'],weekly:['Weekly','كل أسبوع'],count:['How many times','كام مرة'],remind:['Remind me before','فكّرني قبلها'],min:['min','دقيقة'],
next:['Next','التالي'],back:['Back','رجوع'],send:['Send request','ابعت الطلب'],payBy:['Pay the Hagez by','الدفع للحاجز'],cash:['Cash','كاش'],onHand:['on handover','عند التسليم'],visa:['Visa','فيزا'],fromWal:['from wallet','من المحفظة'],
sub:['Hold','الحجز'],fee:['Service fee','رسوم الخدمة'],total:['Total','الإجمالي'],each:['each time, {n} bookings','لكل مرة، {n} حجوزات'],freeCancel:['Free cancellation until a Hagez accepts.','الإلغاء مجاني لحد ما حاجز يقبل الطلب.'],
holdLine:['hold {a}, you arrive {b}','الحجز {a}، وصولك {b}'],finding:['Finding a Hagez…','بندوّر على حاجز…'],
arrived:["I've arrived, swap",'وصلت، بدّل'],payX:['Pay {p} EGP ({m})','ادفع {p} ج ({m})'],cancel:['Cancel','إلغاء'],late:['Running late +15 min','هتأخر ربع ساعة'],
rateN:['How was {n}?','{n} كان عامل إزاي؟'],tip:['Tip','بقشيش'],done:['Done','تمام'],
gcal:['Google Calendar','تقويم جوجل'],
month:['Month','شهر'],week:['Week','أسبوع'],agenda:['Agenda','جدول'],today:['Today','النهارده'],tomorrow:['Tomorrow','بكرة'],all:['All','الكل'],
nothingDay:['Nothing booked on this day.','مفيش حجوزات في اليوم ده.'],bookDay:['Book this day','احجز اليوم ده'],next30:['Next 30 days','الـ30 يوم الجايين'],
sync:['Sync with Google Calendar','مزامنة مع تقويم جوجل'],syncTxt:['Add one booking with its Google Calendar button, or export everything as one .ics file and import it in Google Calendar (Settings, Import & export). Reminders come with it.','ضيف حجز واحد من زرار تقويم جوجل بتاعه، أو صدّر كل الحجوزات في ملف ‎.ics واستورده في تقويم جوجل (الإعدادات، استيراد وتصدير). التنبيهات بتيجي معاه.'],
exportAll:['Export all (.ics)','صدّر الكل (.ics)'],copyIcs:['Copy .ics','انسخ ‎.ics'],copied:['Copied. Save it as a .ics file to import.','اتنسخ. احفظه كملف ‎.ics واستورده.'],savedF:['Calendar file saved','ملف التقويم اتحفظ'],
liveSync:['Automatic two-way sync (your Google busy times shown here) comes with account sign-in in the production app.','المزامنة التلقائية في الاتجاهين هتيجي مع تسجيل الدخول في نسخة الإنتاج.'],
conflict:['Overlaps another booking','متعارض مع حجز تاني'],booked:['{n} bookings','{n} حجوزات'],
balance:['Balance','الرصيد'],topup:['Top up 200','اشحن 200'],reset:['Reset demo data','رجّع بيانات التجربة'],sample:['Sample data, saved on this device only.','بيانات تجريبية، محفوظة على الجهاز ده بس.'],
earned:['Earned so far','كسبت لحد دلوقتي'],finish:['Finish a handover to get paid.','سلّم مكان علشان تقبض.'],
placesHolding:["Places you're holding",'الأماكن اللي بتحجزها'],forW:['For {n}','لـ{n}'],imHere:["I'm at the place",'أنا في المكان'],handOver:['Hand over','سلّم'],waitPay:['Waiting for payment…','مستني الدفع…'],acceptFirst:['Accept a request from Jobs to start holding.','اقبل طلب من "الطلبات" علشان تبدأ.'],accept:['Accept','اقبل'],
mapReq:['Hagezeen near you','حاجزين قريبين منك'],mapHag:['Requests near you','طلبات قريبة منك'],mapNote:['Sample map. Live locations would come from the Hagez app.','خريطة تجريبية. المواقع الحية هتيجي من تطبيق الحاجز.'],you:['You','انت'],
tSent:['Request sent. Finding a Hagez…','الطلب اتبعت. بندوّر على حاجز…'],tCancel:['Request cancelled','الطلب اتلغى'],tAccepted:['Accepted. Go hold the place!','اتقبل. روح احجز المكان!'],tPaid:['Paid. Thanks!','اتدفع. شكراً!'],tTopup:['Top up your wallet first','اشحن المحفظة الأول'],tAfter:['Arrival must be after the hold starts','وقت الوصول لازم يكون بعد بداية الحجز'],tBusy:['You already have a job at that time','عندك شغل في نفس الوقت'],tRated:['Thanks for rating!','شكراً على التقييم!'],tLate:['Hold extended 15 min','الحجز اتمدّ ربع ساعة'],tPlace:['Add where to hold','اكتب المكان'],
notif:['Notifications','الإشعارات'],noNotes:['No notifications','مفيش إشعارات'],series:['Repeats','متكرر'],
gov:['Government office','مصلحة حكومية'],
mostReq:['Most requested here','الأكثر طلباً هنا'],req7:['requests, 7 days','طلب في 7 أيام'],avgHold:['avg hold','متوسط الحجز'],hzNear:['Hagezeen near','حاجزين قريبين'],venues:['Popular spots','أماكن مشهورة'],reqHere:['Request here','اطلب هنا'],jobsHere:['Work here','اشتغل هنا'],directions:['Directions','الاتجاهات'],sampleDemand:['Demand figures are sample data.','أرقام الطلب بيانات تجريبية.'],
vDefault:['Default','افتراضي'],vSatellite:['Satellite','قمر صناعي'],vTerrain:['Terrain','تضاريس'],mapType:['Map type','نوع الخريطة'],mapDetails:['Map details','تفاصيل الخريطة'],ovHeat:['Demand heat','حرارة الطلب'],ovLive:['Live','مباشر'],ovMine:['My bookings','حجوزاتي'],mineShort:['Mine','حجزي'],searchPh:['Search districts and places','دوّر على منطقة أو مكان'],noMatch:['No match','مفيش نتايج'],noLoc:["Location isn't available here. Showing Cairo.",'الموقع مش متاح هنا. بنعرض القاهرة.'],
offlineNote:["Offline sketch map: map imagery can't load inside this preview. Open the app from GitHub Pages or your Desktop for full Default, Satellite and Terrain maps.",'خريطة مبسطة: صور الخريطة مش بتفتح جوه المعاينة دي. افتح التطبيق من GitHub Pages أو من الديسكتوب علشان الخرايط الكاملة.'],
pin:['Handover PIN','رقم التسليم'],pinTell:['Tell your Hagez this PIN only when you arrive.','قول الرقم للحاجز لما توصل بس.'],enterPin:['PIN from {n}','الرقم من {n}'],wrongPin:['Wrong PIN. Ask the requester again.','الرقم غلط. اسأل صاحب الطلب تاني.'],demoPin:['demo PIN {p}','رقم تجريبي {p}'],
surge:['Busy area (+{p}%)','منطقة زحمة (+{p}%)'],surgeNote:['Busy areas pay Hagezeen more so someone accepts fast.','المناطق الزحمة بتدفع للحاجز أكتر علشان حد يقبل بسرعة.'],
bestEarn:['Best places to earn now','أحسن أماكن للشغل دلوقتي'],openMap:['Open map','افتح الخريطة'],verified:['ID verified','هوية متأكدة'],holdsN:['{n} holds','{n} حجز'],pickMap:['Pick on map','اختار من الخريطة'],
openGM:['Google Maps','خرائط جوجل'],streetView:['Street View','التجوّل الافتراضي'],req7area:['requests here, 7 days','طلب هنا في 7 أيام'],estHold:['est. hold','الحجز المتوقع'],holdHere:['Hold a place here','احجز مكان هنا'],placeSrc:['Place from OpenStreetMap. Demand and wait are sample estimates.','المكان من OpenStreetMap. الطلب والانتظار تقديرات تجريبية.'],realPlaces:['Real places here','أماكن حقيقية هنا'],ovPlaces:['Places','الأماكن'],liveMap:['Open the live map','افتح الخريطة الحية'],
share:['Share on WhatsApp','شارك على واتساب'],shareTxt:['My E7gezly hold: {p}, {d} at {t}. Hagez: {h}.','حجزي على احجزلي: {p}، {d} الساعة {t}. الحاجز: {h}.'],nav:['Directions','الاتجاهات'],
typical:['Usually busiest for','الأكثر طلباً عادةً'],live7:['live requests, 7 days','طلب حقيقي في 7 أيام'],live7type:['live requests here, 7 days','طلب حقيقي هنا في 7 أيام'],local7:['requests on this device','طلب على الجهاز ده'],
liveNote:['Live counts from every E7gezly user in the last 7 days.','أرقام حقيقية من كل مستخدمي احجزلي في آخر 7 أيام.'],localNote:["Live counts can't load here, so these are this device's requests.",'الأرقام الحية مش بتفتح هنا، فدي طلبات الجهاز ده.'],
liveBar:['Live: {n} requests in 7 days · {t}','مباشر: {n} طلب في 7 أيام · {t}'],localBar:['This device: {n} requests','الجهاز ده: {n} طلب'],
friend:['Friend','صاحبك'],freeFriend:['free, a favour','ببلاش، جدعنة'],askFriend:['Ask my friends first (WhatsApp)','اسأل صحابي الأول (واتساب)'],askTxt:['Is anyone going to {p} early on {d}? Hold me a place from {f} until I arrive at {a}. I pay {n} EGP through E7gezly: {u}','حد فيكم رايح {p} بدري يوم {d}؟ احجزلي مكان من {f} لحد ما أوصل {a}. هدفعلك {n} ج عن طريق احجزلي: {u}'],
pitchH:['Coming early anyway? Get paid for it.','جاي بدري كده كده؟ اكسب منها.'],pitchT:["You don't need to be a driver or a worker. You're already going there: hold a spot for someone for a few minutes and get paid when they arrive.",'مش لازم تبقى سواق ولا شغلانتك كده. انت رايح المكان كده كده: احجز مكان لحد كام دقيقة وخد فلوسك أول ما يوصل.'],
route:['My route today','طريقي النهارده'],goingTo:["I'm going to",'أنا رايح'],arriveAround:['Arriving around','هوصل حوالي'],saveRoute:['Show requests on my way','وريني الطلبات اللي في طريقي'],onWay:['On your way: {n} requests near {p} around {t}','في طريقك: {n} طلبات جنب {p} حوالي الساعة {t}'],noneWay:['No requests on your way yet. We will tell you when one comes.','مفيش طلبات في طريقك لسه. هنبلغك أول ما يجي طلب.'],hereNow:["I'm here now",'أنا هنا دلوقتي'],hereOn:["You're visible to requesters near {p}",'انت ظاهر لأصحاب الطلبات جنب {p}'],hereOff:['Tap when you arrive early: requests near you show first','دوس أول ما توصل بدري: الطلبات اللي جنبك هتظهر الأول'],
calcH:['How much could you earn?','ممكن تكسب كام؟'],calcDays:['Days a week you arrive early','أيام في الأسبوع بتوصل بدري'],calcMin:['Minutes early each time','دقايق بدري كل مرة'],calcRes:['about {n} EGP a month, for time you spend waiting anyway','حوالي {n} ج في الشهر، من وقت انت كده كده مستني فيه'],calcNote:['Estimate at parking rates, after fees.','تقدير بأسعار الركن، بعد الرسوم.'],
install:['Install the app','نزّل التطبيق'],installed:['Added to your home screen','اتضاف على الشاشة الرئيسية'],installHint:['On iPhone: Share, then Add to Home Screen.','على الآيفون: مشاركة، وبعدين إضافة إلى الشاشة الرئيسية.'],
dl:[['Sa','Su','Mo','Tu','We','Th','Fr'],['سبت','حد','اتنين','تلات','أربع','خميس','جمعة']]
};
const TYPES={parking:{i:'P',rate:40,c:'var(--cP)'},table:{i:'T',rate:60,c:'var(--cT)'},hospital:{i:'+',rate:80,c:'var(--cH)'},line:{i:'L',rate:70,c:'var(--cL)'},gov:{i:'G',rate:60,c:'var(--cG)'}};
const HAGEZ=E7DATA.hagezeen;
const HOT=E7DATA.hotspots;
const hsTotal=h=>Object.values(h.d).reduce((a,b)=>a+b,0);
const hsFind=d=>{if(d.hs)return HOT.find(h=>h.id===d.hs);const p=(d.place||'').toLowerCase();if(!p)return null;return HOT.find(h=>p.includes(h.en.toLowerCase().split(' ')[0])||h.venues.some(v=>p.includes(v.toLowerCase().split(' ')[0]))||p.includes(h.ar))||null};
const surgeP=d=>{const h=hsFind(d);if(!h)return 0;const n=h.d[d.type]||0;return n>=50?20:n>=30?10:0};
const pinGen=()=>String(1000+Math.floor(Math.random()*9000));
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const addD=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return dkey(d)};
const today=new Date(),TK=dkey(today),TOM=addD(TK,1);
const nextDow=w=>{const d=new Date(today);d.setDate(d.getDate()+((w-d.getDay()+7)%7||7));return dkey(d)};
const tadd=(t,m)=>{let[x,y]=t.split(':').map(Number);x=x*60+y+m;x=Math.min(x,23*60+59);return pad(Math.floor(x/60))+':'+pad(x%60)};
const mins=t=>{const[x,y]=t.split(':').map(Number);return x*60+y};
const hours=(a,b)=>Math.max(1,Math.ceil((mins(b)-mins(a))/60));
const bill=d=>{if(d.pay==='Friend')return{raw:0,surge:0,sp:0,base:0,fee:0,total:0};const raw=TYPES[d.type].rate*hours(d.from,d.arrive),sp=surgeP(d),surge=Math.round(raw*sp/100),base=raw+surge,fee=Math.max(5,Math.round(base*.1));return{raw,surge,sp,base,fee,total:base+fee}};

function mk(id,type,place,day,from,arrive,pay,hz,st,extra){const b=bill(Object.assign({type,from,arrive,place,pay},extra||{}));const h=hz?HAGEZ.find(x=>x.n===hz):null;return Object.assign({id,type,place,day,from,arrive,pay,price:b.total,base:b.base,fee:b.fee,hagez:h?h.n:null,rate:h?h.r:null,st,remind:30,log:[],pin:pinGen()},extra||{})}
function seed(){const sun=nextDow(0),fri=nextDow(5),mon=nextDow(1);const holds=[];
 let k=TK;const series=[];for(let i=0;series.length<5&&i<10;i++){const g=new Date(k+'T12:00').getDay();if(g!==5&&g!==6)series.push(k);k=addD(k,1)}
 series.forEach((d,i)=>holds.push(mk(60+i,'parking','Office parking, Smart Village',d,'08:30','10:00','Cash','Omar',1,{hs:'smart',series:'s1',log:[{t:'21:40',en:'Omar booked for the whole series',ar:'عمر اتحجز للسلسلة كلها'}]})));
 holds.push(mk(56,'table','Zooba, Zamalek',fri,'19:00','20:00','Visa','Sara',1,{hs:'zamalek',log:[{t:'12:10',en:'Sara confirmed the Friday table',ar:'سارة أكدت ترابيزة الجمعة'}]}));
 holds.push(...[mk(57,'hospital','Kasr El Aini, outpatient clinic',mon,'07:00','09:00','Visa','Mona',1,{hs:'garden'}),mk(59,'gov','Nasr City traffic unit, license renewal',addD(TK,2),'07:30','09:30','Cash','Hana',1,{hs:'nasr'})]);
 holds.push(mk(58,'line','City Stars, phone launch',sun,'06:00','08:00','Cash',null,0,{hs:'nasr'}));
 holds.push(mk(45,'table','Abou El Sid, Zamalek',addD(TK,-3),'20:00','21:00','Visa','Youssef',4,{hs:'zamalek'}));
 return{v:3,lang:'en',role:'req',tab:'home',balance:350,earn:0,seq:70,unread:2,
 notes:[{t:'12:10',en:'Sara confirmed your Friday table',ar:'سارة أكدت ترابيزة الجمعة'},{t:'07:31',en:'Omar booked for your weekday parking',ar:'عمر اتحجز لركنة أيام الشغل'}],
 saved:[{p:'Office parking, Smart Village',type:'parking',hs:'smart'},{p:'Zooba, Zamalek',type:'table',hs:'zamalek'},{p:'Kasr El Aini, outpatient clinic',type:'hospital',hs:'garden'}],
 holds,open:[{id:901,who:'Karim',hs:'garden',type:'hospital',place:'Kasr El Aini, Clinic 3',day:TOM,from:'08:00',arrive:'10:30',pay:'Visa'},{id:902,who:'Nour',hs:'nasr',type:'line',place:'City Stars, phone launch',day:fri,from:'06:00',arrive:'09:00',pay:'Cash'},{id:903,who:'Hany',hs:'smart',type:'parking',place:'Smart Village, Building 12',day:TOM,from:'08:30',arrive:'09:30',pay:'Cash'},{id:904,who:'Dina',hs:'heliopolis',type:'table',place:'Sachi, Heliopolis',day:fri,from:'20:00',arrive:'21:00',pay:'Visa'},{id:905,who:'Ahmed',hs:'giza',type:'gov',place:'Giza civil registry, new ID card',day:TOM,from:'07:00',arrive:'09:00',pay:'Cash'}].map(o=>Object.assign(o,bill(o),{price:bill(o).total,pin:pinGen()})),
 jobs:[Object.assign({id:880,who:'Laila',hs:'festival',type:'parking',place:'Cairo Festival City, P3',pin:pinGen(),day:TOM,from:'07:00',arrive:'08:30',pay:'Cash',st:1},bill({type:'parking',from:'07:00',arrive:'08:30',hs:'festival'}))].map(j=>(j.price=j.total,j)),
 tx:[{m:'Top-up',a:300},{m:'Hold #45',a:-66}],cal:{view:'month',sel:TK,ym:TK.slice(0,7),f:'all'}}}
function migrate(o){const s=seed();if(!o||!o.holds)return s;
 o.holds.forEach(h=>{if(h.base==null){const b=bill(h);h.base=b.base;h.fee=b.fee;h.price=b.total}h.log=h.log||[];h.remind=h.remind||30;if(h.st===4)h.rated=true});
 (o.jobs||[]).forEach(j=>{if(j.base==null){const b=bill(j);j.base=b.base;j.fee=b.fee}});
 (o.open||[]).forEach(j=>{if(j.base==null){const b=bill(j);j.base=b.base;j.fee=b.fee;j.price=b.total}});
 (o.notes||[]).forEach(n=>{if(n.m&&!n.en){n.en=n.m;n.ar=n.m}});
 [...o.holds,...(o.jobs||[]),...(o.open||[])].forEach(h=>{h.pin=h.pin||pinGen()});
 return Object.assign({},s,o,{v:3,cal:o.cal||s.cal,saved:o.saved||s.saved,lang:o.lang||'en'})}
function seedSched(){if(!S||!S.open||S.open.some(o=>o.days))return;const days=[];let k=addD(TK,1);while(days.length<5){const g=new Date(k+'T12:00').getDay();if(g!==5&&g!==6)days.push(k);k=addD(k,1)}S.open.unshift({id:910,who:'Mariam',hs:'smart',type:'parking',place:'Smart Village, B2 parking',day:days[0],from:'08:45',arrive:'09:30',pay:'Cash',series:'os1',days,base:36})}
let S;try{S=JSON.parse(localStorage.getItem('e7gezly-v3'))}catch(e){}
if(!S||S.v!==3){let o=null;try{o=JSON.parse(localStorage.getItem('e7gezly-v2'))||JSON.parse(localStorage.getItem('e7gezly-v1'))}catch(e){}S=migrate(o)}
S.cal=S.cal||seed().cal;
seedSched();
const save=()=>{try{localStorage.setItem('e7gezly-v3',JSON.stringify(S))}catch(e){}};
const AR=()=>S.lang==='ar';
const t=(k,p)=>{let s=(L[k]||[k,k])[AR()?1:0];if(p)for(const x in p)s=s.split('{'+x+'}').join(p[x]);return s};
const loc=()=>AR()?'ar-EG-u-nu-latn':'en-GB';
const tn=k=>t(k);
const payName=p=>t(p==='Visa'?'visa':p==='Friend'?'friend':'cash');
const freshDraft=()=>({step:1,type:'parking',place:'',day:TOM,from:'10:00',arrive:'11:00',pay:'Cash',rep:'once',count:4,remind:30,hs:null});
let draft=freshDraft();
const dayLabel=k=>k===TK?t('today'):k===TOM?t('tomorrow'):new Date(k+'T12:00').toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
const QUICK=['hospital','line','table','gov'];const quick=o=>QUICK.includes(o.type)?`<span class="pill q">${t('quick')}</span>`:'';
function nearList(){const r=S.route||{hs:'smart',time:'08:30'};const h=HOT.find(x=>x.id===r.hs)||HOT[0];return {h,near:S.open.filter(o=>{const oh=hsFind(o);return oh&&(oh.id===h.id||E7Map.dist(oh.ll,h.ll)<3)&&Math.abs(mins(o.from)-mins(r.time))<=90})}}
function pingNear(o){S.pinged=S.pinged||[];if(S.pinged.includes(o.id))return;S.pinged.push(o.id);try{if('Notification' in window&&Notification.permission==='granted')new Notification(t('nearH'),{body:t('nearT',{d:t('min2'),p:o.base})+' · '+o.place,icon:'icon-192.png'})}catch(e){}}
function alertCard(){if(!S.here)return '';const {near}=nearList();const o=near[0];if(!o)return '';pingNear(o);return `<div class="card alert"><div class="row"><span class="pin">📍</span><div class="grow"><strong>${t('nearH')}</strong><div>${t('nearT',{d:t('min2'),p:o.base})}</div><div class="mut">${esc(o.place)} · ${o.from}→${o.arrive}</div></div></div><div class="acts"><button class="btn y" data-act="accept" data-id="${o.id}">${t('accept')} · +${o.base} ${t('egp')}</button>${quick(o)}</div></div>`}
function trackStrip(h){if(!h.hagez||h.st<1||h.st>2)return '';let pct=h.st===2?55:20,eta=null;if(h.day===TK){const n=mins(now()),a=mins(h.from),b=mins(h.arrive);if(b>a){pct=Math.max(4,Math.min(96,(n-a)/(b-a)*100));eta=Math.max(0,b-n)}}
 return `<div class="track"><div class="trow"><span class="lv">● ${t('live')}</span><span>${h.st===2?t('hagThere',{h:esc(h.hagez)}):t('hagGoing',{h:esc(h.hagez)})}</span></div><div class="tbar"><i style="width:${pct.toFixed(0)}%"></i><b style="inset-inline-start:${pct.toFixed(0)}%"></b><em>📍</em></div><div class="mut">${eta!=null&&eta>0?t('etaL',{m:eta}):t('etaGo')}</div></div>`}
function schedCard(){const groups={};S.holds.filter(h=>h.series&&h.st<4&&h.day>=TK).forEach(h=>{(groups[h.series]=groups[h.series]||[]).push(h)});const ids=Object.keys(groups);if(!ids.length)return '';
 return `<div class="sec"><h2>📅 ${t('sched')}</h2>${ids.map(id=>{const g=groups[id].sort((a,b)=>a.day.localeCompare(b.day));const f=g[0];const weekly=g.length>1&&addD(g[0].day,7)===g[1].day;
 return `<div class="card sched"><div class="row">${icon(f.type)}<div class="grow"><strong>${esc(f.place)}</strong><div class="mut">${weekly?t('schedWeek'):t('schedDays')} · ${f.from} → ${f.arrive} · ${t('schedLeft',{n:g.length})}</div><div class="${f.hagez?'fix':'mut'}">${f.hagez?'⭐ '+t('schedFixed',{h:esc(f.hagez)+' ★'+f.rate}):t('schedFinding')}</div></div></div><div class="days">${g.slice(0,5).map(h=>`<span class="dchip">${dayLabel(h.day)}</span>`).join('')}</div><div class="acts"><button class="btn gh sm" data-act="skipnext" data-sid="${id}">${t('skipNext')}</button><button class="btn w sm" data-act="stopsched" data-sid="${id}">${t('stopSched')}</button></div></div>`}).join('')}</div>`}
function lbCard(){const {h}=nearList();const mine=S.jobs.filter(j=>j.st===4).length;const rows=[['منى','Mona',14],['كريم','Karim',11],['أحمد','Ahmed',9],['سارة','Sara',7],['يوسف','Youssef',5]].map(r=>({n:AR()?r[0]:r[1],c:r[2]}));rows.push({n:t('lbYou'),c:mine,me:1});rows.sort((a,b)=>b.c-a.c);
 return `<div class="sec"><h2>${t('lb',{p:esc(AR()?h.ar:h.en)})}</h2><div class="card lb">${rows.slice(0,6).map((r,i)=>`<div class="row lbr ${r.me?'me':''}"><span class="rank">${['🥇','🥈','🥉'][i]||i+1}</span><span class="grow">${esc(r.n)}</span><span class="pill ${r.me?'':'b'}">${t('lbHolds',{n:r.c})}</span></div>`).join('')}<p class="mut" style="font-size:12px;margin:8px 0 0">${t('lbSample')}</p></div></div>`}
function invCard(){if(!S.code){const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789';S.code='E7-'+Array.from({length:4},()=>c[Math.floor(Math.random()*c.length)]).join('')}
 return `<div class="sec"><h2>${t('inv')}</h2><div class="card"><p class="mut" style="margin-top:0">${t('invT')}</p><div class="row"><span class="mut">${t('invCode')}</span><b class="code grow">${S.code}</b><a class="btn g sm" href="https://wa.me/?text=${encodeURIComponent(t('invMsg',{c:S.code}))}" target="_blank" rel="noopener">${t('invShare')}</a></div>${S.invUsed?'':`<div class="row" style="margin-top:10px"><input id="invIn" placeholder="${t('invHave')}" style="flex:1" autocomplete="off"><button class="btn y sm" data-act="invuse">${t('invUse')}</button></div>`}</div></div>`}
function partCard(){return `<div class="sec"><div class="card part"><h2>🏪 ${t('partH')}</h2><p class="mut">${t('partT')}</p><a class="btn w sm" href="https://wa.me/?text=${encodeURIComponent(t('partMsg'))}" target="_blank" rel="noopener">${t('partBtn')}</a></div></div>`}
function shrink(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.6))};im.src=r.result};r.readAsDataURL(file)}
const now=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
function note(en,ar,h){const n={t:now(),en,ar};S.notes.unshift(n);S.unread++;if(h)h.log.unshift(n)}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('show'),2400)}
const nm=x=>AR()?x.ar:x.en;
const flow=st=>t('f'+st);
const ov=(a,b)=>a!==b&&a.day===b.day&&a.from<b.arrive&&b.from<a.arrive;
const icon=type=>`<div class="ic" style="background:${TYPES[type].c}">${TYPES[type].i}</div>`;

/* Google Calendar + ICS */
const dt=(d,tm)=>d.replace(/-/g,'')+'T'+tm.replace(':','')+'00';
function evInfo(h){const req=S.role==='req'||!h.who;const title=req?`E7gezly: ${tn(h.type)}, ${h.place}`:`E7gezly: hold ${h.place} for ${h.who}`;
 const det=req?`${h.hagez?'Hagez: '+h.hagez+'. ':''}Hold starts ${h.from}, you arrive ${h.arrive}. ${h.price} EGP, ${h.pay}.`:`Hold from ${h.from} until ${h.who} arrives at ${h.arrive}. ${h.base} EGP, ${h.pay}.`;
 return{title,det}}
function gcalUrl(h){const e=evInfo(h);return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.title)+'&dates='+dt(h.day,h.from)+'/'+dt(h.day,h.arrive)+'&ctz=Africa%2FCairo&location='+encodeURIComponent(h.place)+'&details='+encodeURIComponent(e.det)}
const GSVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>';
const gcBtn=h=>`<a class="gc" href="${esc(gcalUrl(h))}" target="_blank" rel="noopener">${GSVG}${t('gcal')}</a>`;
const ie=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
function ics(){const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//E7gezly//Holds//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:E7gezly','X-WR-TIMEZONE:Africa/Cairo'];
 calList().filter(h=>h.st<4).forEach(h=>{const e=evInfo(h);out.push('BEGIN:VEVENT','UID:e7gezly-'+S.role+'-'+h.id+'@e7gezly.app','DTSTAMP:'+st,'DTSTART;TZID=Africa/Cairo:'+dt(h.day,h.from),'DTEND;TZID=Africa/Cairo:'+dt(h.day,h.arrive),'SUMMARY:'+ie(e.title),'LOCATION:'+ie(h.place),'DESCRIPTION:'+ie(e.det),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+ie(e.title),'TRIGGER:-PT'+(h.remind||30)+'M','END:VALARM','END:VEVENT')});
 out.push('END:VCALENDAR');return out.join('\r\n')}
let DL=null;if(window.claude&&claude.use)claude.use('downloads').then(d=>{DL=d}).catch(()=>{});

/* nav + header */
const ICON={home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',req:'<path d="M4 12a8 8 0 0 1 16 0v6H4zM12 4v2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',wal:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18"/>'};
function renderNav(){const tabs=S.role==='req'?[['home','home'],['map','map'],['req','request'],['cal','cal'],['wal','wal']]:[['home','jobs'],['map','map'],['req','holding'],['cal','cal'],['wal','earn']];
 const badge=S.role==='req'?S.holds.filter(h=>h.st>=2&&h.st<4).length:S.open.length;
 $('#nav').innerHTML=tabs.map(([k,l])=>`<button data-tab="${k}" class="${S.tab===k?'on':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${ICON[k]}</svg>${t(l)}${k==='home'&&badge?`<b>${badge}</b>`:''}</button>`).join('')}
function renderHead(){document.documentElement.lang=S.lang;document.documentElement.dir=AR()?'rtl':'ltr';document.body.classList.toggle('lalez',AR());
 $('#rReq').textContent=t('req');$('#rHag').textContent=t('hag');$('#lang').textContent=AR()?'EN':'ع';$('#lang').setAttribute('aria-label',AR()?'English':'العربية');
 $('#rReq').classList.toggle('on',S.role==='req');$('#rHag').classList.toggle('on',S.role==='hag');$('#nCount').textContent=S.unread;$('#nCount').style.display=S.unread?'':'none';
 $('#notes').innerHTML=`<h3>${t('notif')}</h3>`+(S.notes.slice(0,7).map(n=>`<p><time>${esc(n.t)}</time><span>${esc(nm(n))}</span></p>`).join('')||`<p>${t('noNotes')}</p>`)}

/* requester */
function holdCard(h){const acts=[];
 if(h.st===2)acts.push(`<button class="btn y" data-act="arrive" data-id="${h.id}">${t('arrived')}</button>`);if((h.st===1||h.st===2)&&h.hagez)acts.push(`<button class="btn gh" data-act="late" data-id="${h.id}">${t('late10')}</button>`);
 if(h.st===3)acts.push(`<button class="btn y" data-act="pay" data-id="${h.id}">${t('payX',{p:h.price,m:payName(h.pay)})}</button>`);
 if(h.st<2)acts.push(`<button class="btn w" data-act="cancel" data-id="${h.id}">${t('cancel')}</button>`);
 if(h.st<4)acts.push(gcBtn(h));
 if(h.st<4){const hh=hsFind(h);const q=encodeURIComponent(h.place+', Cairo');acts.push(`<a class="gc" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">${t('nav')}</a>`);acts.push(`<a class="gc" href="https://wa.me/?text=${encodeURIComponent(t('shareTxt',{p:h.place,d:dayLabel(h.day),t:h.from,h:h.hagez||'-'}))}" target="_blank" rel="noopener">${t('share')}</a>`)}
 const last=h.log&&h.log[0];const clash=S.holds.some(o=>o.st<4&&ov(h,o));
 return `<div class="card"><div class="row">${icon(h.type)}<div class="grow"><strong>${esc(h.place)}</strong><div class="mut">${tn(h.type)} · ${dayLabel(h.day)} · ${t('holdLine',{a:h.from,b:h.arrive})}</div><div class="mut">${h.hagez?`${t('hag')}: ${esc(h.hagez)} ★${h.rate} · <span class="vf">✓ ${t('verified')}</span>`:t('finding')} · ${h.price} ${t('egp')}${h.series?` · ${t('series')}`:''}</div></div><span class="pill ${h.st>=2?'g':''}">${flow(h.st)}</span></div>
 <div class="steps">${[0,1,2,3,4].map(i=>`<i class="${i<=h.st?'on':''}"></i>`).join('')}</div>${trackStrip(h)}${h.photo?`<div class="proof"><img src="${h.photo}" alt="${esc(t('photo'))}"><span class="mut">📷 ${t('photo')}</span></div>`:''}${last?`<div class="log">${esc(last.t)} · ${esc(nm(last))}</div>`:''}${clash?`<div class="acts"><span class="pill x">${t('conflict')}</span></div>`:''}${acts.length?`<div class="acts">${acts.join('')}</div>`:''}</div>`}
function rateCard(h){return `<div class="card"><div class="row">${icon(h.type)}<div class="grow"><strong>${t('rateN',{n:esc(h.hagez)})}</strong><div class="mut">${esc(h.place)} · ${dayLabel(h.day)}</div></div></div>
 <div class="stars">${[1,2,3,4,5].map(n=>`<button data-star="${n}" data-id="${h.id}" class="${(h.stars||0)>=n?'on':''}" aria-label="${n}">★</button>`).join('')}</div>
 <div class="acts"><span class="mut">${t('tip')}</span>${[0,10,20,50].map(v=>`<button class="chip ${(h.tipv||0)===v?'on':''}" data-tipv="${v}" data-id="${h.id}">${v?v+' '+t('egp'):'0'}</button>`).join('')}<button class="btn y" data-act="rated" data-id="${h.id}">${t('done')}</button></div></div>`}
function vHomeReq(){const live=S.holds.filter(h=>h.st<4).sort((a,b)=>(a.day+a.from).localeCompare(b.day+b.from));const act=live.find(h=>h.st===2)||live[0];const rate=S.holds.find(h=>h.st===4&&!h.rated&&h.hagez);
 const shown=[];const seen={};live.forEach(h=>{if(h.series){if(seen[h.series])return;seen[h.series]=1}shown.push(h)});
 return `<section class="hero"><p class="ar">احجزلي</p><p class="lead">${t('leadReq')}</p>
 <div class="stack"><button class="btn y" data-go="req">${t('ctaReq')}</button><button class="btn w" data-role="hag">${t('ctaEarn')}</button></div>
 ${act?`<div class="ticket"><div class="k">${AR()?'تذكرة دور':'Queue ticket'} · ${esc(act.place.split(',').pop().trim())}</div>${act.st>=1?`<div class="stamp">${act.st>=2?'HELD':'BOOKED'}</div>`:''}<div class="num">${String(act.id).padStart(3,'0')}</div><div class="foot"><span>${dayLabel(act.day)} · ${act.from}</span><span>${act.hagez?esc(act.hagez)+' ★'+act.rate:t('finding')}</span></div>${act.st>=1?`<div class="pinrow"><span>${t('pin')}</span><b>${esc(act.pin)}</b></div><div class="pintell">${t('pinTell')}</div>`:''}</div>`:''}</section>
 ${rate?`<div class="sec"><h2>${t('toRate')}</h2>${rateCard(rate)}</div>`:''}
 ${schedCard()}<div class="sec"><h2>${t('yourHolds')}</h2>${shown.map(holdCard).join('')||`<div class="empty">${t('noHolds')}</div>`}</div>${partCard()}`}

function vReq(){const d=draft;const s=d.step;const b=bill(d);
 const head=`<div class="sec"><h2>${t('step',{n:s})}</h2><div class="steps" style="margin-bottom:16px"><i class="on"></i><i class="${s>1?'on':''}"></i><i class="${s>2?'on':''}"></i></div>`;
 if(s===1)return head+`<div class="opts">${Object.keys(TYPES).map(k=>`<button class="opt ${d.type===k?'on':''}" data-type="${k}"><strong><span style="color:${TYPES[k].c}">●</span> ${tn(k)}</strong><span class="mut">${TYPES[k].rate} ${t('perHour')}</span></button>`).join('')}</div>
 <div class="sheet"><label for="place">${t('where')}</label><input id="place" placeholder="${esc(t('placePh'))}" value="${esc(d.place)}" autocomplete="off"><label>${t('saved')}</label><div class="chips"><button class="chip pick" data-pickmap="1">⌖ ${t('pickMap')}</button>${S.saved.map((p,i)=>`<button class="chip" data-saved="${i}"><i style="background:${TYPES[p.type].c}"></i>${esc(p.p)}</button>`).join('')}</div></div><div class="acts"><button class="btn y" data-step="2">${t('next')}</button></div></div>`;
 if(s===2)return head+`<div class="sheet"><label for="day">${t('day')}</label><input type="date" id="day" value="${d.day}" min="${TK}"><div class="two"><div><label for="from">${t('holdFrom')}</label><input type="time" id="from" value="${d.from}"></div><div><label for="arrive">${t('arriveAt')}</label><input type="time" id="arrive" value="${d.arrive}"></div></div>
 <label>${t('repeat')}</label><div class="opts three">${['once','weekdays','weekly'].map(r=>`<button class="opt ${d.rep===r?'on':''}" data-rep="${r}"><strong>${t(r)}</strong></button>`).join('')}</div>
 ${d.rep!=='once'?`<div class="card same"><div class="row"><span class="star">⭐</span><div class="grow"><strong>${t('sameH')}</strong><div class="mut">${t('sameT')}</div></div></div></div>`:''}
 <div class="two">${d.rep!=='once'?`<div><label for="count">${t('count')}</label><select id="count">${[2,4,5,8,10].map(n=>`<option ${d.count==n?'selected':''}>${n}</option>`).join('')}</select></div>`:''}<div><label for="remind">${t('remind')}</label><select id="remind">${[15,30,60,120].map(n=>`<option value="${n}" ${d.remind==n?'selected':''}>${n} ${t('min')}</option>`).join('')}</select></div></div></div>
 <div class="acts"><button class="btn w" data-step="1">${t('back')}</button><button class="btn y" data-step="3">${t('next')}</button></div></div>`;
 const n=d.rep==='once'?1:d.count;
 return head+`<div class="card"><div class="row">${icon(d.type)}<div class="grow"><strong>${esc(d.place||tn(d.type))}</strong><div class="mut">${tn(d.type)} · ${dayLabel(d.day)} · ${d.from} → ${d.arrive} (${hours(d.from,d.arrive)} h)${n>1?` · ${t(d.rep)}`:''}</div></div></div>
 <div class="bill"><span>${t('sub')}</span><span>${b.raw} ${t('egp')}</span>${b.sp?`<span class="surge">${t('surge',{p:b.sp})}</span><span class="surge">+${b.surge} ${t('egp')}</span>`:''}<span>${t('fee')}</span><span>${b.fee} ${t('egp')}</span><span class="tot">${t('total')}${n>1?` <span class="mut">(${t('each',{n})})</span>`:''}</span><b class="tot">${b.total} ${t('egp')}</b></div></div>
 <div class="sheet"><label>${t('payBy')}</label><div class="opts"><button class="opt ${d.pay==='Cash'?'on':''}" data-pay="Cash"><strong>${t('cash')}</strong><span class="mut">${t('onHand')}</span></button><button class="opt ${d.pay==='Visa'?'on':''}" data-pay="Visa"><strong>${t('visa')}</strong><span class="mut">${t('fromWal')}</span></button><button class="opt ${d.pay==='Friend'?'on':''}" data-pay="Friend"><strong>${t('friend')}</strong><span class="mut">${t('freeFriend')}</span></button></div></div>
 <div class="acts"><a class="gc wa" href="https://wa.me/?text=${encodeURIComponent(t('askTxt',{p:d.place||tn(d.type),d:dayLabel(d.day),f:d.from,a:d.arrive,n:b.base,u:'https://michaelhenr.github.io/E7gezly/'}))}" target="_blank" rel="noopener">${t('askFriend')}</a></div>
 ${b.sp?`<p class="mut">${t('surgeNote')}</p>`:''}<p class="mut">${t('freeCancel')}</p><div class="acts"><button class="btn w" data-step="2">${t('back')}</button><button class="btn y" data-act="submit">${t('send')}</button></div></div>`}

/* hagez */
function routeCard(){const r=S.route||{hs:'smart',time:'08:30'};const h=HOT.find(x=>x.id===r.hs)||HOT[0];const near=S.open.filter(o=>{const oh=hsFind(o);return oh&&(oh.id===h.id||E7Map.dist(oh.ll,h.ll)<3)&&Math.abs(mins(o.from)-mins(r.time))<=90});
 return `<div class="sec"><div class="card route"><h2>${t('route')}</h2><div class="two"><div><label class="lbl" for="rtHs">${t('goingTo')}</label><select id="rtHs">${HOT.map(x=>`<option value="${x.id}" ${x.id===h.id?'selected':''}>${esc(AR()?x.ar:x.en)}</option>`).join('')}</select></div><div><label class="lbl" for="rtTime">${t('arriveAround')}</label><input type="time" id="rtTime" value="${r.time}"></div></div>
 <div class="acts"><button class="btn y" data-act="route">${t('saveRoute')}</button><button class="btn ${S.here?'g':'gh'}" data-act="here">${S.here?'● ':''}${t('hereNow')}</button></div>
 <p class="mut">${S.here?t('hereOn',{p:esc(AR()?h.ar:h.en)}):t('hereOff')}</p>
 ${S.route?`<div class="onway"><b>${near.length?t('onWay',{n:near.length,p:esc(AR()?h.ar:h.en),t:r.time}):t('noneWay')}</b>${near.map(o=>`<div class="row owr">${icon(o.type)}<span class="grow">${esc(o.place)}<span class="mut"> · ${o.from}→${o.arrive}</span> ${quick(o)}</span><button class="btn y sm" data-act="accept" data-id="${o.id}">+${o.base} ${t('egp')}</button></div>`).join('')}</div>`:''}</div></div>`}
function calcCard(){const c=S.calc||{d:4,m:30};const per=Math.max(1,c.m/60)*TYPES.parking.rate*.9;const n=Math.round(per*c.d*4.3/5)*5;
 return `<div class="sec"><div class="card"><h2>${t('calcH')}</h2><label class="lbl" for="cD">${t('calcDays')}: <b id="cDv">${c.d}</b></label><input type="range" id="cD" min="1" max="6" value="${c.d}" data-calc="d"><label class="lbl" for="cM">${t('calcMin')}: <b id="cMv">${c.m}</b></label><input type="range" id="cM" min="15" max="120" step="15" value="${c.m}" data-calc="m"><div class="big" id="cRes" style="margin-top:10px">${n} ${t('egp')}</div><p class="mut" id="cTxt">${t('calcRes',{n})}</p><p class="mut" style="font-size:12px">${t('calcNote')}</p></div></div>`}
function vHomeHag(){return `<section class="hero"><p class="ar">احجزلي</p><p class="lead"><b>${t('pitchH')}</b><br>${t('pitchT')}</p><div class="stack"><button class="btn w" data-role="req">${t('ctaNeed')}</button></div></section>
 ${alertCard()}
 ${routeCard()}
 <div class="sec"><h2>${t('bestEarn')}</h2><div class="best">${E7Map.hotspots().slice(0,4).map((h,i)=>{const tp=E7Map.top(h);return `<button class="bestc" data-hsfocus="${h.id}"><span class="rank">${i+1}</span>${icon(tp)}<span class="grow"><b>${esc(AR()?h.ar:h.en)}</b><span class="mut">${tn(tp)} · ${E7Map.liveTotal(h)} ${t(liveState().ok?'live7':'local7')}</span></span></button>`}).join('')}</div></div>
 ${lbCard()}
 ${calcCard()}
 <div class="sec"><h2>${t('nearby')}</h2>${S.open.map(o=>{const busy=S.jobs.some(j=>j.st<4&&ov(o,j));return `<div class="card"><div class="row">${icon(o.type)}<div class="grow"><strong>${esc(o.place)}</strong><div class="mut">${tn(o.type)} · ${t('forW',{n:esc(o.who)})} · ${dayLabel(o.day)} · ${o.from} → ${o.arrive}</div></div><span class="pill">${o.base} ${t('egp')}</span></div>${o.days?`<div class="days"><span class="pill">📅 ${t('schedJob',{n:o.days.length})}</span>${o.days.map(d=>`<span class="dchip">${dayLabel(d)}</span>`).join('')}</div>`:''}<div class="acts"><button class="btn y" data-act="accept" data-id="${o.id}">${o.days?t('acceptAll',{p:o.base*o.days.length}):t('accept')}</button><span class="mut">${payName(o.pay)}</span>${quick(o)}${busy?`<span class="pill x">${t('conflict')}</span>`:''}</div></div>`}).join('')||`<div class="empty">${t('noOpen')}</div>`}</div>`}
function vHolding(){const mine=S.jobs.filter(j=>j.st<4);return `<div class="sec"><h2>${t('placesHolding')}</h2>${mine.map(j=>`<div class="card"><div class="row">${icon(j.type)}<div class="grow"><strong>${esc(j.place)}</strong><div class="mut">${t('forW',{n:esc(j.who)})} · ${dayLabel(j.day)} · ${j.from} → ${j.arrive} · ${j.base} ${t('egp')} ${payName(j.pay)}</div></div><span class="pill ${j.st>=2?'g':''}">${flow(j.st)}</span></div><div class="acts">${j.st===1?`<button class="btn y" data-act="checkin" data-id="${j.id}">${t('imHere')}</button>`:''}${j.st===2?`<div class="pinin"><input id="pin-${j.id}" inputmode="numeric" maxlength="4" placeholder="${esc(t('enterPin',{n:j.who}))}" aria-label="${esc(t('enterPin',{n:j.who}))}"><button class="btn y" data-act="handover" data-id="${j.id}">${t('handOver')}</button></div><span class="mut">${t('demoPin',{p:esc(j.pin)})}</span>`:''}${j.st===2?`<label class="btn gh photo">${j.photo?'✓ ':''}${t('photoAdd')}<input type="file" accept="image/*" capture="environment" data-photo="${j.id}" hidden></label>`:''}${j.photo?`<div class="proof"><img src="${j.photo}" alt="${esc(t('photo'))}"></div>`:''}${j.st===3?`<span class="mut">${t('waitPay')}</span>`:''}${j.st<3?gcBtn(j):''}</div></div>`).join('')||`<div class="empty">${t('acceptFirst')}</div>`}</div>`}

/* map: see map.js */
/* calendar */
function calList(){return (S.role==='req'?S.holds:S.jobs)}
const passF=h=>S.cal.f==='all'||h.type===S.cal.f;
const sow=k=>{const d=new Date(k+'T12:00');return addD(k,-((d.getDay()+1)%7))}; /* week starts Saturday */
function dayItems(k){return calList().filter(h=>h.day===k&&passF(h)).sort((a,b)=>a.from.localeCompare(b.from))}
function itemCard(h){const clash=calList().some(o=>o.st<4&&h.st<4&&ov(h,o));const who=S.role==='req'?(h.hagez?esc(h.hagez)+' ★'+h.rate:t('finding')):t('forW',{n:esc(h.who)});
 return `<div class="card" style="--c:${TYPES[h.type].c};${h.st>=4?'opacity:.55':''}"><div class="row"><div class="grow"><strong>${esc(h.place)}</strong><div class="mut">${tn(h.type)} · ${h.from} → ${h.arrive} · ${who}</div></div><span class="pill ${h.st>=2?'g':'b'}">${flow(h.st)}</span></div>${clash?`<div class="acts"><span class="pill x">${t('conflict')}</span></div>`:''}${h.st<4?`<div class="acts">${gcBtn(h)}</div>`:''}</div>`}
function timeline(list){return list.map(h=>`<div class="tl"><div class="tm">${h.from}</div>${itemCard(h)}</div>`).join('')}
function vCal(){const C=S.cal;const [Y,M]=C.ym.split('-').map(Number);const first=new Date(Y,M-1,1);
 const title=C.view==='week'?(()=>{const a=sow(C.sel),b=addD(a,6);const f=k=>new Date(k+'T12:00').toLocaleDateString(loc(),{day:'numeric',month:'short'});return f(a)+' – '+f(b)})():first.toLocaleDateString(loc(),{month:'long',year:'numeric'});
 const filt=`<div class="chips" style="margin-bottom:12px"><button class="chip ${C.f==='all'?'on':''}" data-cf="all">${t('all')}</button>${Object.keys(TYPES).map(k=>`<button class="chip ${C.f===k?'on':''}" data-cf="${k}"><i style="background:${TYPES[k].c}"></i>${tn(k)}</button>`).join('')}</div>`;
 let body='';
 if(C.view==='month'){const off=(first.getDay()+1)%7;const n=new Date(Y,M,0).getDate();let cells=L.dl[AR()?1:0].map(x=>`<em>${x}</em>`).join('');for(let i=0;i<off;i++)cells+='<span></span>';
  for(let d=1;d<=n;d++){const k=C.ym+'-'+pad(d);const it=dayItems(k);const ty=[...new Set(it.map(h=>h.type))].slice(0,3);
   cells+=`<button data-cd="${k}" class="${k===C.sel?'sel':''} ${k===TK?'today':''} ${k<TK?'past':''}" aria-label="${k}${it.length?', '+t('booked',{n:it.length}):''}">${d}<span class="dots">${ty.map(x=>`<i style="background:${TYPES[x].c}"></i>`).join('')}</span></button>`}
  const sel=dayItems(C.sel);
  body=`<div class="cal">${cells}</div><div class="ctop" style="margin-top:20px"><h2>${dayLabel(C.sel)}</h2>${C.sel>=TK?`<button class="btn y" data-book="${C.sel}" style="font-size:15px;padding:9px 14px;min-height:44px;border-radius:14px">${t('bookDay')}</button>`:''}</div>${timeline(sel)||`<div class="empty">${t('nothingDay')}</div>`}`}
 else if(C.view==='week'){const a=sow(C.sel);const days=[...Array(7)].map((_,i)=>addD(a,i));const H0=6;
  let g=`<div class="hd"></div>`+days.map((k,i)=>`<button class="hd ${k===C.sel?'sel':''}" data-cd="${k}" style="border-radius:0">${L.dl[AR()?1:0][i]}<span>${+k.slice(8)}</span></button>`).join('');
  g+=`<div class="tcol">${[...Array(18)].map((_,i)=>i?`<span style="top:${i*32}px">${pad(H0+i)}</span>`:'').join('')}</div>`;
  g+=days.map(k=>`<div class="wcol">${dayItems(k).map(h=>{const top=Math.max(0,(mins(h.from)-H0*60)/60*32),ht=Math.max(18,(mins(h.arrive)-Math.max(mins(h.from),H0*60))/60*32);return `<button class="ev ${h.st>=4?'done':''}" data-cd="${k}" style="top:${top}px;height:${ht}px;background:${TYPES[h.type].c}" title="${esc(h.place)}">${h.from}<br>${esc(h.place.split(',')[0])}</button>`}).join('')}</div>`).join('');
  body=`<div class="wk">${g}</div><h2 style="margin-top:20px">${dayLabel(C.sel)}</h2>${timeline(dayItems(C.sel))||`<div class="empty">${t('nothingDay')}</div>`}`}
 else{const end=addD(TK,30);const list=calList().filter(h=>h.day>=TK&&h.day<=end&&passF(h)).sort((a,b)=>(a.day+a.from).localeCompare(b.day+b.from));let last='';
  body=`<p class="mut" style="margin-top:0">${t('next30')}</p>`+(list.map(h=>{const g=h.day!==last?`<div class="grp">${dayLabel(h.day)}</div>`:'';last=h.day;return g+`<div class="tl"><div class="tm">${h.from}</div>${itemCard(h)}</div>`}).join('')||`<div class="empty">${t('nothingDay')}</div>`)}
 return `<div class="sec"><div class="vseg">${['month','week','agenda'].map(v=>`<button data-cv="${v}" class="${C.view===v?'on':''}">${t(v)}</button>`).join('')}</div>
 <div class="ctop"><h2>${title}</h2>${C.view!=='agenda'?`<button class="nb" data-cm="-1" aria-label="Previous">${AR()?'›':'‹'}</button><button class="nb" data-cm="1" aria-label="Next">${AR()?'‹':'›'}</button>`:''}<button class="chip" data-cm="0">${t('today')}</button></div>
 ${filt}${body} <div class="sync" style="margin-top:20px"><h2 style="font-size:22px">${t('sync')}</h2><p class="mut" style="margin-top:0">${t('syncTxt')}</p><div class="acts"><button class="btn y" data-act="ics">${t('exportAll')}</button><button class="btn gh" data-act="copyics">${t('copyIcs')}</button></div><p class="mut">${t('liveSync')}</p></div></div>`}

/* wallet */
function vWal(){return vWal0()+invCard()}
function vWal0(){if(S.role==='hag')return `<div class="sec"><h2>${t('earn')}</h2><div class="card"><div class="mut">${t('earned')}</div><div class="big">${S.earn} ${t('egp')}</div><div class="acts"><button class="btn y" data-act="install">${t('install')}</button></div></div>${S.jobs.filter(j=>j.st===4).map(j=>`<div class="card row">${icon(j.type)}<div class="grow">${esc(j.place)}<div class="mut">${esc(j.who)} · ${payName(j.pay)}</div></div><strong style="color:#5ee0a0">+${j.base}</strong></div>`).join('')||`<div class="empty">${t('finish')}</div>`}</div>`;
 return `<div class="sec"><h2>${t('wal')}</h2><div class="card"><div class="mut">${t('balance')}</div><div class="big">${S.balance} ${t('egp')}</div><div class="acts"><button class="btn y" data-act="topup">${t('topup')}</button></div></div>${S.tx.map(x=>`<div class="card row"><div class="grow">${esc(x.m)}</div><strong style="color:${x.a<0?'#ff8a80':'#5ee0a0'};direction:ltr">${x.a>0?'+':''}${x.a}</strong></div>`).join('')}<button class="btn y" data-act="install" style="margin:8px 8px 0 0;font-size:15px">${t('install')}</button><button class="btn w" data-act="reset" style="margin-top:8px;font-size:15px">${t('reset')}</button><p class="mut">${t('sample')}</p></div>`}

function render(){renderHead();renderNav();const tb=S.tab;let h;
 if(tb==='home')h=S.role==='req'?vHomeReq():vHomeHag();else if(tb==='map')h='';else if(tb==='req')h=S.role==='req'?vReq():vHolding();else if(tb==='cal')h=vCal();else h=vWal();
 const isMap=tb==='map';$('#view').hidden=isMap;$('#mapwrap').hidden=!isMap;document.body.classList.toggle('onmap',isMap);
 if(isMap){paintMapUI();E7Map.show()}else{E7Map.hide();$('#view').innerHTML=h}save()}
function readDraft(){const pe=document.getElementById('place');if(pe&&pe.value!==draft.place)draft.hs=null;['place','day','from','arrive','count','remind'].forEach(k=>{const e=document.getElementById(k);if(e&&e.value!=='')draft[k]=(k==='count'||k==='remind')?+e.value:e.value})}

function submit(){const d=draft;const n=d.rep==='once'?1:d.count;const sid=n>1?'s'+S.seq:null;const days=[];let k=d.day;
 while(days.length<n){const g=new Date(k+'T12:00').getDay();if(d.rep!=='weekdays'||(g!==5&&g!==6))days.push(k);k=addD(k,d.rep==='weekly'?7:1)}
 const made=days.map(day=>mk(S.seq++,d.type,d.place||tn(d.type),day,d.from,d.arrive,d.pay,null,0,{series:sid,remind:d.remind,hs:d.hs||(hsFind(d)||{}).id||null}));
 S.holds.unshift(...made);const place=made[0].place;
 if(!S.saved.some(x=>x.p===place)&&d.place){S.saved.unshift({p:place,type:d.type,hs:d.hs});S.saved=S.saved.slice(0,5)}
 made.forEach(h=>{h.created=Date.now()});Promise.all(made.map(h=>E7Live.add({type:h.type,hs:h.hs||'other',place:h.place,day:h.day}))).then(()=>E7Live.refresh());
 draft=freshDraft();S.tab='home';toast(t('tSent'));render();
 setTimeout(()=>{const m=HAGEZ[Math.floor(Math.random()*HAGEZ.length)];made.forEach(h=>{if(!S.holds.includes(h))return;h.hagez=m.n;h.rate=m.r;h.st=1});
  note(`${m.n} accepted your ${tn(d.type).toLowerCase()}${n>1?' ('+n+' bookings)':''}`,`${m.n} قبل طلبك${n>1?' ('+n+' حجوزات)':''}`,made[0]);render();
  setTimeout(()=>{const h=made[0];if(!S.holds.includes(h)||h.st!==1)return;h.st=2;note(`${m.n} is holding your place at ${h.place}`,`${m.n} حاجزلك مكانك في ${h.place}`,h);render()},4000)},2500)}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='bell'){$('#notes').classList.toggle('open');S.unread=0;renderHead();save();return}
 $('#notes').classList.remove('open');
 if(b.id==='lang'){S.lang=AR()?'en':'ar';return render()}
 if(b.id==='rReq'||b.id==='rHag'||b.dataset.role){S.role=b.dataset.role||(b.id==='rReq'?'req':'hag');S.tab='home';scrollTo(0,0);return render()}
 if(b.dataset.tab){S.tab=b.dataset.tab;scrollTo(0,0);return render()}
 if(b.dataset.go){S.tab=b.dataset.go;draft.step=1;scrollTo(0,0);return render()}
 if(b.dataset.book){if(S.role!=='req'){S.role='req'}draft=freshDraft();draft.day=b.dataset.book;S.tab='req';scrollTo(0,0);return render()}
 if(b.dataset.type){readDraft();draft.type=b.dataset.type;return render()}
 if(b.dataset.saved){const p=S.saved[+b.dataset.saved];draft.place=p.p;draft.type=p.type;draft.hs=p.hs||null;return render()}
 if(b.dataset.hsfocus){const h=HOT.find(x=>x.id===b.dataset.hsfocus);S.tab='map';render();setTimeout(()=>E7Map.focus(h),120);return}
 if(b.dataset.pickmap){readDraft();S.tab='map';return render()}
 if(b.dataset.rep){readDraft();draft.rep=b.dataset.rep;return render()}
 if(b.dataset.pay){draft.pay=b.dataset.pay;return render()}
 if(b.dataset.step){readDraft();const to=+b.dataset.step;if(to===2&&draft.step===1&&!draft.place.trim())return toast(t('tPlace'));if(to===3&&mins(draft.arrive)<=mins(draft.from))return toast(t('tAfter'));draft.step=to;scrollTo(0,0);return render()}
 if(b.dataset.cv){S.cal.view=b.dataset.cv;return render()}
 if(b.dataset.cf){S.cal.f=b.dataset.cf;return render()}
 if(b.dataset.cd){S.cal.sel=b.dataset.cd;S.cal.ym=b.dataset.cd.slice(0,7);return render()}
 if(b.dataset.cm!=null){const m=+b.dataset.cm;if(m===0){S.cal.sel=TK;S.cal.ym=TK.slice(0,7)}else if(S.cal.view==='week'){S.cal.sel=addD(S.cal.sel,7*m);S.cal.ym=S.cal.sel.slice(0,7)}else{const[y,mo]=S.cal.ym.split('-').map(Number);const d=new Date(y,mo-1+m,1);S.cal.ym=d.getFullYear()+'-'+pad(d.getMonth()+1);S.cal.sel=S.cal.ym===TK.slice(0,7)?TK:S.cal.ym+'-01'}return render()}
 const id=+b.dataset.id,a=b.dataset.act;const h=S.holds.find(x=>x.id===id);
 if(b.dataset.star&&h){h.stars=+b.dataset.star;return render()}
 if(b.dataset.tipv&&h){h.tipv=+b.dataset.tipv;return render()}
 if(a==='submit')return submit();
 if(a==='arrive'&&h){h.st=3;note(`Swap done at ${h.place}. Pay ${h.hagez}`,`التبديل تم في ${h.place}. ادفع لـ${h.hagez}`,h);return render()}
 if(a==='late'&&h){h.arrive=tadd(h.arrive,10);const nb=bill(h);h.base=nb.base;h.fee=nb.fee;h.price=nb.total;note(`${h.hagez} will hold until ${h.arrive}`,`${h.hagez} هيفضل حاجز لحد ${h.arrive}`,h);toast(t('tLate10',{h:h.hagez}));return render()}
 if(a==='pay'&&h){if(h.pay==='Visa'&&h.price>0){if(S.balance<h.price)return toast(t('tTopup'));S.balance-=h.price;S.tx.unshift({m:'Hold #'+h.id+' · '+tn(h.type),a:-h.price})}h.st=4;toast(t('tPaid'));return render()}
 if(a==='rated'&&h){const tip=h.tipv||0;if(tip&&h.pay==='Visa'){if(S.balance<tip)return toast(t('tTopup'));S.balance-=tip;S.tx.unshift({m:'Tip · '+h.hagez,a:-tip})}h.rated=true;toast(t('tRated'));return render()}
 if(a==='skipnext'||a==='stopsched'){const sid=b.dataset.sid;const g=S.holds.filter(x=>x.series===sid&&x.st<4&&x.day>=TK).sort((x,y)=>x.day.localeCompare(y.day));if(!g.length)return;if(a==='skipnext'){S.holds=S.holds.filter(x=>x!==g[0]);toast(t('tSkip',{d:dayLabel(g[0].day)}))}else{S.holds=S.holds.filter(x=>!g.includes(x)||x.st>=2);toast(t('tStop'))}return render()}
 if(a==='cancel'&&h){S.holds=S.holds.filter(x=>x!==h);toast(t('tCancel'));return render()}
 if(a==='accept'){const o=S.open.find(x=>x.id===id);if(!o)return;if(o.days){S.open=S.open.filter(x=>x!==o);o.days.slice().reverse().forEach((d,i)=>S.jobs.unshift({...o,id:9100+i+Math.floor(Math.random()*800),day:d,days:undefined,st:1}));S.tab='req';toast(t('tAcceptAll'));return render()}if(S.jobs.some(j=>j.st<4&&ov(o,j)))return toast(t('tBusy'));S.open=S.open.filter(x=>x!==o);S.jobs.unshift({...o,st:1});S.tab='req';toast(t('tAccepted'));return render()}
 const j=S.jobs.find(x=>x.id===id);
 if(a==='checkin'&&j){j.st=2;note(`You checked in at ${j.place}`,`سجّلت وصولك في ${j.place}`);return render()}
 if(a==='handover'&&j){const v=(document.getElementById('pin-'+j.id)||{}).value||'';if(v.trim()!==j.pin)return toast(t('wrongPin'));j.st=3;render();setTimeout(()=>{j.st=4;S.earn+=j.base;note(`${j.who} paid you ${j.base} EGP`,`${j.who} دفعلك ${j.base} ج`);render()},2500);return}
 if(a==='route'){S.route={hs:$('#rtHs').value,time:$('#rtTime').value||'08:30'};return render()}
 if(a==='invuse'){const v=(($('#invIn')||{}).value||'').trim().toUpperCase();if(S.invUsed)return toast(t('invUsed'));if(!/^E7-[A-Z0-9]{4}$/.test(v)||v===S.code)return toast(t('invBad'));S.invUsed=v;S.balance=(S.balance||0)+20;note('Invite code used: +20 EGP','استخدمت كود دعوة: +٢٠ ج');toast(t('invDone'));return render()}
 if(a==='here'){S.here=!S.here;if(!S.route)S.route={hs:$('#rtHs').value,time:$('#rtTime').value||'08:30'};if(S.here){try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}if(navigator.geolocation){toast(t('locating'));navigator.geolocation.getCurrentPosition(p=>{const me=[p.coords.latitude,p.coords.longitude];let best=null,bd=1e9;HOT.forEach(x=>{const d=E7Map.dist(me,x.ll);if(d<bd){bd=d;best=x}});if(best&&bd<8){S.route.hs=best.id;toast(t('nearYou',{p:AR()?best.ar:best.en}));render()}},()=>{},{timeout:8000,maximumAge:60000})}}return render()}
 if(a==='install'){doInstall();return}
 if(a==='topup'){S.balance+=200;S.tx.unshift({m:'Top-up',a:200});return render()}
 if(a==='reset'){const l=S.lang;S=seed();S.lang=l;draft=freshDraft();return render()}
 if(a==='ics'){const txt=ics();if(DL){DL.save({filename:'e7gezly-holds.ics',data:new Blob([txt],{type:'text/calendar'})}).then(()=>toast(t('savedF'))).catch(()=>{})}else copyText(txt);return}
 if(a==='copyics'){copyText(ics());return}
});
document.addEventListener('change',e=>{const inp=e.target.closest('[data-photo]');if(!inp||!inp.files||!inp.files[0])return;const j=S.jobs.find(x=>x.id===+inp.dataset.photo);if(!j)return;shrink(inp.files[0],u=>{j.photo=u;const h=S.holds.find(x=>x.place===j.place&&x.day===j.day&&x.st<4);if(h)h.photo=u;note(`Photo proof sent to ${j.who}`,`بعت صورة إثبات لـ${j.who}`);toast(t('photoOk',{n:j.who}));render()})});
document.addEventListener('input',e=>{const r=e.target.closest('[data-calc]');if(!r)return;S.calc=Object.assign({d:4,m:30},S.calc||{},{[r.dataset.calc]:+r.value});const c=S.calc;const per=Math.max(1,c.m/60)*TYPES.parking.rate*.9;const n=Math.round(per*c.d*4.3/5)*5;$('#cDv').textContent=c.d;$('#cMv').textContent=c.m;$('#cRes').textContent=n+' '+t('egp');$('#cTxt').textContent=t('calcRes',{n});save()});
let deferredInstall=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;if(S.tab==='wal')render()});
function doInstall(){if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.then(c=>{if(c.outcome==='accepted')toast(t('installed'));deferredInstall=null;render()})}else toast(t('installHint'))}
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.host))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
function copyText(s){if(navigator.clipboard)navigator.clipboard.writeText(s).then(()=>toast(t('copied'))).catch(()=>toast('Copy failed'));}
function liveState(){const L=E7Live.state;if(L.ok)return L;const c={};let n=0;const since=Date.now()-7*864e5;S.holds.forEach(h=>{if(!h.created||h.created<since||!h.hs)return;(c[h.hs]=c[h.hs]||{})[h.type]=((c[h.hs]||{})[h.type]||0)+1;n++});return{ok:false,counts:c,total:n,at:null}}
const HEX={parking:'#ffd23f',table:'#ff8a3d',hospital:'#5ee0a0',line:'#7cc4ff',gov:'#c58cff'};
function paintMapUI(){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
 $('#msearch').placeholder=t('searchPh');set('lbType',t('mapType'));set('lbDet',t('mapDetails'));set('mnote',t('offlineNote'));
 document.querySelectorAll('[data-mview] .vt').forEach(e=>{e.textContent=t({default:'vDefault',satellite:'vSatellite',terrain:'vTerrain'}[e.parentNode.dataset.mview])});
 set('ovHeat',t('ovHeat'));set('ovLive',S.role==='req'?t('ovLive')+' · '+t('hag'):t('ovLive')+' · '+t('jobs'));set('ovMine',t('ovMine'));set('ovPlaces',t('ovPlaces'));set('mlive',t('liveMap'));
 $('#mtypes').innerHTML=`<button class="chip ${E7Map.state.type==='all'?'on':''}" data-mtype="all">${t('all')}</button>`+Object.keys(TYPES).map(k=>`<button class="chip ${E7Map.state.type===k?'on':''}" data-mtype="${k}"><i style="background:${HEX[k]}"></i>${tn(k)}</button>`).join('')}
render();
E7Map.init({t,toast,live:liveState,role:()=>S.role,color:k=>HEX[k],letter:k=>TYPES[k].i,typeName:k=>tn(k),name:h=>AR()?h.ar:h.en,pname:p=>AR()&&p.ar?p.ar:p.en,
 open:()=>S.open,mine:()=>S.role==='req'?S.holds.filter(h=>h.st<4&&h.day>=TK).slice(0,12):S.jobs.filter(j=>j.st<4),
 where:o=>{const h=hsFind(o);if(!h)return null;const j=(o.id%7-3)*.0012;return[h.ll[0]+j,h.ll[1]-j]},
 requestHere:(h,tp,nm)=>{draft=freshDraft();draft.place=nm||((h.venues[0]||h.en)+', '+h.en);draft.hs=h.id;draft.type=tp;S.role='req';S.tab='req';scrollTo(0,0);render()},
 earnHere:h=>{const n=S.open.filter(o=>o.hs===h.id).length;S.tab='home';render();toast(n?(AR()?`${n} طلبات في ${h.ar}`:`${n} open requests in ${h.en}`):(AR()?'مفيش طلبات هنا دلوقتي':'No open requests here right now'))},
 focusJob:id=>{S.tab='home';render();const e=document.querySelector(`[data-act=accept][data-id="${id}"]`);if(e){e.scrollIntoView({block:'center'});e.focus()}}});
E7Live.on(()=>{E7Map.refresh();if(S.tab==='home'&&S.role==='hag')render()});E7Live.refresh();setInterval(()=>{if(!document.hidden)E7Live.refresh()},60000);
if(S.tab==='map'){paintMapUI();E7Map.show()}
}
