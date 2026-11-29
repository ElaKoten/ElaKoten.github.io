(()=>{
/* ---- rules and numbers: change them here ---- */
const CFG={
 DWELL_FULL_SECONDS:90,
 RETURN_BOOST:.15,
 RETURN_BOOST_MAX:.5,
 RIPPLE_LIFE:2.4,
 RIPPLE_SPEED:320,
 RIPPLE_WIDTH:70,
 MAX_RIPPLES:8,
 EMIT_GAP_MS:110,
 MOVE_MIN_PX:6,
 RINGS:22,
 SPEC_SCROLL:1,
 CARD_S:.35,
 FOLDER_S:.55,
 MILESTONES:[[0,'The page is plain now. It warms up the longer you stay.'],[.3,'Colour is starting to come in.'],[.65,'Warm. Pull a file from the folder.'],[1,'Fully warm. Thanks for staying.']]
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D={"About me": ["Hakkımda", "Обо мне"], "about me": ["hakkımda", "обо мне"], "Projects": ["Projeler", "Проекты"], "Photos": ["Fotoğraf", "Фото"], "Art": ["Resim", "Искусство"], "Blog": ["Blog", "Блог"], "Contact": ["İletişim", "Контакты"], "Skip to the work": ["İşlere geç", "К работам"], "Stay a while.": ["Biraz kal.", "Останьтесь ненадолго."], "Hide intro": ["Girişi gizle", "Скрыть вступление"], "Show intro": ["Girişi göster", "Показать вступление"], "I make things that change the longer you look. Move across this page and watch what comes back. The page starts black and white and gains colour as you stay.": ["Uzun baktıkça değişen şeyler yapıyorum. Sayfada gezinin ve neyin geri geldiğini izleyin. Sayfa siyah beyaz başlar, siz kaldıkça renklenir.", "Я делаю вещи, которые меняются, пока на них смотришь, и отвечают на прикосновение. Двигайтесь по странице и смотрите, что получится. Страница начинается чёрно-белой и обретает цвет, пока вы остаётесь."], "Send a ripple": ["Dalga gönder", "Пустить волну"], "Trace of your visit. Time runs left, height is how hard you moved in the hero above.": ["Ziyaretinizin izi. Zaman sola akar, yükseklik yukarıda ne kadar hızlı hareket ettiğinizi gösterir.", "След вашего визита. Время идёт влево, высота показывает, как сильно вы двигались на экране выше."], "Trace of your visit": ["Ziyaretinizin izi", "След вашего визита"], "I make small systems that notice you.": ["Sizi fark eden küçük sistemler yapıyorum.", "Я делаю небольшие системы, которые замечают вас."], "I'm Ela Köten, a student studying New Media and Communication. I explore how code, sound, and imagery can meet. I'm interested in generative experiments, photography, geometric abstraction paintings, eye-strain op digital art, and experimentative mixed media. Through my projects, I’m a creator who bridges the digital and the tangible, building interactive experiences where visitors shape the outcome.": ["Ben Ela Köten, Yeni Medya ve İletişim öğrencisiyim. Kod, ses ve görüntünün nasıl buluşabileceğini keşfediyorum. Üretken deneyler, fotoğrafçılık, geometrik soyutlama resimleri, göz yoran op dijital sanat ve deneysel karışık medya ile ilgileniyorum. Projelerim aracılığıyla dijital ve somut olanı birleştiren, ziyaretçilerin sonucu şekillendirdiği etkileşimli deneyimler inşa eden bir yaratıcıyım.", "Я — Эла Котен, студентка факультета новых медиа и коммуникаций. Я исследую, как могут пересекаться код, звук и образы. Меня интересуют генеративные эксперименты, фотография, геометрическая абстрактная живопись, оптическое цифровое искусство, вызывающее напряжение глаз, и экспериментальная смешанная техника. В своих проектах я выступаю как автор, соединяющий цифровое и осязаемое, создавая интерактивный опыт, где посетители сами формируют результат."], "Folders": ["Klasörler", "Папки"], "Four folders: interactive projects, photography, art, and blog. Pick a tab of your interest.": ["Dört klasör: etkileşimli projeler, fotoğraf, sanat ve blog. İlginizi çeken bir sekme seçin.", "Четыре папки: интерактивные проекты, фотография, искусство и блог. Выберите интересующую вас вкладку."], "Photography": ["Fotoğrafçılık", "Фотография"], "Interactive projects": ["Etkileşimli projeler", "Интерактивные проекты"], "Small experiments in agency, reciprocity, feedback and time. Each opens in its own page.": ["Eyleyicilik, karşılıklılık, geri bildirim ve zaman üzerine küçük deneyler. Her biri kendi sayfasında açılır.", "Небольшие эксперименты со свободой действия, взаимностью, обратной связью и временем. Каждый открывается на своей странице."], "Night's Diary": ["Night's Diary", "Night's Diary"], "A collection of thoughts, diary entries, and personal reflections.": ["Düşünceler, günlük girdileri ve kişisel yansımalardan oluşan bir koleksiyon.", "Коллекция мыслей, дневниковых записей и личных размышлений."], "Visit full blog": ["Tam blogu ziyaret et", "Перейти в блог"], "Explore the full collection of thoughts and diary posts.": ["Düşünce ve günlük yazılarına göz atın.", "Исследуйте полную коллекцию мыслей и записей в блоге."], "Reflections": ["Yansımalar", "Размышления"], "Agency": ["Eyleyicilik", "Агентность"], "Reciprocity": ["Karşılıklılık", "Взаимность"], "Feedback": ["Geri bildirim", "Обратная связь"], "Temporality": ["Zamansallık", "Временность"], "Little game": ["Küçük oyun", "Маленькая игра"], "Temporality × Feedback": ["Zamansallık × Geri bildirim", "Временность × Обратная связь"], "Steer a lens across an image. Move too fast and it fogs.": ["Bir merceği görüntü üzerinde gezdirin. Çok hızlı hareket ederseniz buğulanır.", "Ведите линзу по изображению. Если двигаться слишком быстро, она запотевает."], "Move smoothly to attract. Shake it and the system resists.": ["Çekmek için yumuşakça hareket edin. Sallarsanız sistem direnir.", "Двигайтесь плавно, чтобы притянуть. Если трясти, система сопротивляется."], "Stop a pendulum near the centre with more or less information.": ["Bir sarkacı az ya da çok bilgiyle merkeze yakın durdurun.", "Остановите маятник у центра, имея больше или меньше информации."], "Release colour pulses that fade but leave residue behind.": ["Solan ama iz bırakan renk darbeleri salın.", "Запускайте цветные импульсы, которые угасают, но оставляют след."], "A cosy game: relight a dim forest with the Night Cat.": ["Sıcak bir oyun: Gece Kedisi ile loş bir ormanı yeniden aydınlatın.", "Уютная игра: вместе с Ночным Котом зажгите свет в тёмном лесу."], "Trigger waves that fade and leave smudged trails.": ["Solan ve bulanık izler bırakan dalgaları tetikleyin.", "Запускайте волны, которые угасают и оставляют размытые следы."], "Open project": ["Projeyi aç", "Открыть проект"], "Click a photo to enlarge it.": ["Büyütmek için bir fotoğrafa tıklayın.", "Нажмите на фото, чтобы увеличить."], "Click a piece to enlarge it.": ["Büyütmek için bir esere tıklayın.", "Нажмите на работу, чтобы увеличить."], "Say something.": ["Bir şey söyle.", "Напишите мне."], "Copy email": ["E-postayı kopyala", "Скопировать e-mail"], "Copied": ["Kopyalandı", "Скопировано"], "Select and copy:": ["Seçip kopyalayın:", "Выделите и скопируйте:"], "© 2026 Ela Köten. Built with GSAP (animation, GreenSock standard licence), Meyda (audio feature extraction, MIT licence), Unbounded and Schibsted Grotesk (Google Fonts, OFL). Premises from the NMED 3203 lab: Temporality, Reciprocity, Agency. Add credits for any lab experiment you adapt.": ["© 2026 Ela Köten. GSAP (animasyon, GreenSock standart lisansı), Meyda (ses özellik çıkarımı, MIT lisansı), Unbounded ve Schibsted Grotesk (Google Fonts, OFL) ile yapıldı. NMED 3203 laboratuvarından ilkeler: Zamansallık, Karşılıklılık, Eyleyicilik. Uyarladığınız her laboratuvar deneyi için künye ekleyin.", "© 2026 Ela Köten. Сделано с GSAP (анимация, стандартная лицензия GreenSock), Meyda (извлечение аудиопризнаков, лицензия MIT), Unbounded и Schibsted Grotesk (Google Fonts, OFL). Принципы из лаборатории NMED 3203: временность, взаимность, агентность. Добавьте благодарности за каждый адаптированный эксперимент лаборатории."], "Back to top": ["Başa dön", "Наверх"], "now": ["şimdi", "сейчас"], "on site": ["sitede", "на сайте"], "visit": ["ziyaret", "визит"], "at": ["bölüm", "раздел"], "warmth": ["sıcaklık", "тепло"], "Motion on": ["Hareket açık", "Движение вкл."], "Motion off": ["Hareket kapalı", "Движение выкл."], "hero": ["giriş", "главная"], "folders": ["klasörler", "папки"], "blog": ["blog", "блог"], "contact": ["iletişim", "контакты"], "late night": ["gece geç saat", "поздняя ночь"], "morning": ["sabah", "утро"], "afternoon": ["öğleden sonra", "день"], "evening": ["akşam", "вечер"], "first visit.": ["ilk ziyaret.", "первый визит."], "it started warmer because you came back.": ["daha sıcak başladı çünkü geri geldiniz.", "стало теплее с самого начала, потому что вы вернулись."], "The page is plain now. It warms up the longer you stay.": ["Sayfa şimdi sade. Kaldıkça ısınır.", "Сейчас страница простая. Чем дольше вы здесь, тем она теплее."], "Colour is starting to come in.": ["Renk gelmeye başlıyor.", "Появляется цвет."], "Warm. Pull a file from the folder.": ["Sıcak. Klasörden bir dosya çekin.", "Тепло. Достаньте файл из папки."], "Fully warm. Thanks for staying.": ["Tamamen ısındı. Kaldığınız için teşekkürler.", "Совсем тепло. Спасибо, что остались."], "Main": ["Ana menü", "Главное меню"], "Now bar": ["Şimdi çubuğu", "Панель «сейчас»"], "Enlarged image": ["Büyütülmüş görsel", "Увеличенное изображение"], "Ela Köten, back to the start": ["Ela Köten, başa dön", "Ela Köten, в начало"], "Close": ["Kapat", "Закрыть"], "Foggy lens over scattered dots": ["Dağınık noktalar üzerinde buğulu mercek", "Запотевшая линза над рассыпанными точками"], "Rings of white dots": ["Beyaz nokta halkaları", "Кольца из белых точек"], "Pendulum swinging with ghost trails": ["İz bırakan sallanan sarkaç", "Качающийся маятник со следами"], "Colourful spiral pattern": ["Renkli spiral desen", "Разноцветная спираль"], "Dark forest with glowing lanterns": ["Parlayan fenerli karanlık orman", "Тёмный лес со светящимися фонарями"], "Heat-coloured trace fading over time": ["Zamanla sönen ısı renkli iz", "Тепловой след, угасающий со временем"], "Ela Köten": ["Ela Köten", "Ela Köten"], "Sand": ["Kum", "Песок"], "sand": ["kum", "песок"], "Song name": ["Şarkı adı", "Название песни"], "Shake the plate": ["Plakayı salla", "Встряхнуть пластину"], "Save strip as PNG": ["Şeridi PNG olarak kaydet", "Сохранить полосу в PNG"], "Type a song name, then shake the plate.": ["Bir şarkı adı yazın, sonra plakayı sallayın.", "Введите название песни и встряхните пластину."], "Type a song name first.": ["Önce bir şarkı adı yazın.", "Сначала введите название песни."], "Shaking plate": ["Plaka sallanıyor", "Пластина вибрирует"], "Done:": ["Bitti:", "Готово:"], "plates": ["plaka", "пластин"], "Plate": ["Plaka", "Пластина"], "Sand settling on a vibrating plate": ["Titreyen bir plakada çöken kum", "Песок оседает на вибрирующей пластине"], "Listen with microphone": ["Mikrofonla dinle", "Слушать через микрофон"], "Stop listening": ["Dinlemeyi durdur", "Остановить прослушивание"], "Find on YouTube": ["YouTube’da bul", "Найти на YouTube"], "Audio is analysed in your browser. It is never recorded or uploaded.": ["Ses tarayıcınızda analiz edilir; kaydedilmez ve yüklenmez.", "Звук анализируется в вашем браузере и не записывается и не загружается."], "Microphone or sharing was blocked.": ["Mikrofon veya paylaşım engellendi.", "Микрофон или общий доступ заблокирован."], "Listening… play the song now.": ["Dinleniyor… şarkıyı şimdi çalın.", "Слушаю… включите песню."], "Stopped.": ["Durduruldu.", "Остановлено."], "Type a song name. Its title shakes a plate and the sand settles on the quiet lines. Or play the song on YouTube and let the page listen to it.": ["Bir şarkı adı yazın. Adı bir plakayı titretir ve kum sessiz çizgilerde birikir. Ya da şarkıyı YouTube’da çalın ve sayfanın dinlemesini sağlayın.", "Введите название песни. Оно заставит пластину вибрировать, и песок осядет на неподвижных линиях. Или включите песню на YouTube и дайте странице её послушать."]};
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}if(!['en','tr','ru'].includes(lang))lang='en';
const tr=en=>{if(lang==='en')return en;const e=D[en];if(e)return e[lang==='tr'?0:1];const m=/^Empty frame (\d+)$/.exec(en);return m?(lang==='tr'?'Boş çerçeve ':'Пустая рамка ')+m[1]:en};
const BONE=[232,226,207],STOPS=[[8,4,20],[60,10,100],[190,30,120],[255,90,30],[255,225,90]];
const ramp=v=>{v=Math.max(0,Math.min(1,v))*4;const i=Math.min(3,v|0),f=v-i,a=STOPS[i],b=STOPS[i+1];return a.map((x,j)=>x+(b[j]-x)*f)};
const mix=(a,b,t)=>a.map((x,j)=>Math.round(x+(b[j]-x)*t)),rgb=c=>`rgb(${c[0]},${c[1]},${c[2]})`;
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,dwell=0,heat=0,lut=[],lutHeat=-1;
let visits=1;try{visits=(+localStorage.getItem('visits')||0)+1;localStorage.setItem('visits',visits)}catch(e){}
const start=Math.min(CFG.RETURN_BOOST_MAX,(visits-1)*CFG.RETURN_BOOST);heat=start;
function buildLut(){lutHeat=heat;lut=Array.from({length:32},(_,i)=>{const v=i/31;return rgb(mix(BONE.map(x=>x*v),ramp(v),heat))});
 document.documentElement.style.setProperty('--accent',rgb(mix(BONE,ramp(.78),heat)))}
buildLut();

const hero=$('#hero'),field=$('#field'),g=field.getContext('2d'),spec=$('#spec'),sx=spec.getContext('2d');
let w=0,h=0,sw=0,sh=96,pts=[],ripples=[],burst=0,loud=0,lastEmit=0,heroVis=true;
const now=()=>performance.now()/1000;
function build(){pts=[];for(let k=0;k<CFG.RINGS;k++){const n=6+k*7,f=(k+1)/CFG.RINGS;for(let i=0;i<n;i++){const a=i/n*6.283+(k%2)*.3;pts.push({x:w/2+Math.cos(a)*w*.5*f,y:h/2+Math.sin(a)*h*.5*f,a,k,s:Math.random()*6})}}}
function size(){const r=hero.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;field.width=w*d;field.height=h*d;g.setTransform(d,0,0,d,0,0);g.fillStyle='#050505';g.fillRect(0,0,w,h);build();spec.width=sw=Math.max(60,w/2|0);spec.height=sh;for(let i=0;i<sw;i++)specStep();draw(now())}
function draw(t){
 g.fillStyle=motion?'rgba(5,5,5,.18)':'#050505';g.fillRect(0,0,w,h);
 ripples=ripples.filter(r=>t-r.t0<CFG.RIPPLE_LIFE);loud=0;ripples.forEach(r=>loud+=r.amp*(1-(t-r.t0)/CFG.RIPPLE_LIFE));
 for(const p of pts){
  const n=.5+.25*Math.sin(p.a*5+p.k*.9+t*.4)+.25*Math.sin(p.a*11-p.k*1.7-t*.27+p.s);
  let e=0,dx=0,dy=0;
  for(const r of ripples){const age=t-r.t0,d=Math.hypot(p.x-r.x,p.y-r.y)||1,u=(d-age*CFG.RIPPLE_SPEED)/CFG.RIPPLE_WIDTH,wv=Math.exp(-u*u)*r.amp*(1-age/CFG.RIPPLE_LIFE);e+=wv;dx+=(p.x-r.x)/d*wv*18;dy+=(p.y-r.y)/d*wv*18}
  const v=n*.85+e;if(v<.55)continue;
  g.fillStyle=lut[Math.max(14,Math.min(31,14+(v-.55)*16|0))];const s=1.5+(v-.55)*5;g.fillRect(p.x+dx,p.y+dy,s,s*1.5)}
}
function specStep(){
 sx.drawImage(spec,-CFG.SPEC_SCROLL,0);burst*=.9;const col=sw-CFG.SPEC_SCROLL;
 for(let y=0;y<sh;y++){const f=1-y/sh,q=Math.random();
  const v=.55*Math.exp(-f*5)*(.6+.4*q)+.08*q*(1-f)+loud*.35*Math.exp(-((f-.3)**2)/.06)*(.5+.5*q)+burst*(f<.85?1:0)*(.3+.5*q);
  sx.fillStyle=lut[Math.max(0,Math.min(31,v*31|0))];sx.fillRect(col,y,CFG.SPEC_SCROLL,1)}
}
function emit(x,y,amp){const m=performance.now();if(m-lastEmit<CFG.EMIT_GAP_MS)return;lastEmit=m;
 ripples.push({x,y,t0:now(),amp});if(ripples.length>CFG.MAX_RIPPLES)ripples.shift();burst=Math.max(burst,amp*.8);
 if(!motion)draw(ripples[ripples.length-1].t0+.5)}

let audioCtx=null,lastHoverSound=0;
function waterSound(strength=0.35,click=false){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!audioCtx)audioCtx=new AC();if(audioCtx.state==='suspended')audioCtx.resume();
  const t=audioCtx.currentTime,tail=6.0;
  const level=(click?0.022:0.007)*Math.max(.22,strength);
  const master=audioCtx.createGain();master.gain.setValueAtTime(0.0001,t);
  master.gain.exponentialRampToValueAtTime(level,t+.06);
  master.gain.exponentialRampToValueAtTime(0.0001,t+tail);master.connect(audioCtx.destination);
  const base=click?520:640,partials=[1,1.49,2.03,2.71];
  partials.forEach((ratio,i)=>{
   const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
   osc.type='sine';osc.frequency.setValueAtTime(base*ratio*(1+(Math.random()-.5)*.025),t);
   const partLevel=[.34,.22,.13,.08][i];
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(partLevel,t+.012+i*.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+tail*(.55+i*.12));
   osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+tail);
  });
  const dur=Math.min(1.2,tail),len=Math.floor(audioCtx.sampleRate*dur),buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*(1-i/len);
  const noise=audioCtx.createBufferSource();noise.buffer=buf;
  const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(1800,t);filter.frequency.exponentialRampToValueAtTime(500,t+dur);
  const ng=audioCtx.createGain();ng.gain.setValueAtTime(click?.045:.025,t);ng.gain.exponentialRampToValueAtTime(.0001,t+dur);
  noise.connect(filter);filter.connect(ng);ng.connect(master);noise.start(t);noise.stop(t+dur);
 }catch(e){}
}
let lx=NaN,ly=NaN;
const pos=e=>{const r=field.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const onCardControl=e=>!!e.target.closest('#card button, #card a, #card select');
hero.addEventListener('pointermove',e=>{const[x,y]=pos(e),d=Math.hypot(x-lx,y-ly);lx=x;ly=y;if(d>CFG.MOVE_MIN_PX){emit(x,y,Math.min(1.2,d/40));const t=performance.now();if(!onCardControl(e)&&t-lastHoverSound>260){lastHoverSound=t;waterSound(Math.min(1,d/80),false)}}});
hero.addEventListener('pointerdown',e=>{const[x,y]=pos(e);emit(x,y,1.2);if(!onCardControl(e))waterSound(1,true)});
$('#ping').addEventListener('click',()=>{emit(w/2,h/2,1.2)});
const card=$('#card'),cb=$('#cbody'),fold=$('#fold');
fold.addEventListener('click',()=>{const next=fold.getAttribute('aria-expanded')!=='true';
 fold.setAttribute('aria-expanded',next);fold.textContent=next?'×':'＋';fold.setAttribute('aria-label',tr(next?'Hide intro':'Show intro'));fold.title=tr(next?'Hide intro':'Show intro');card.classList.toggle('min',!next);
 if(window.gsap&&motion){
  if(next){cb.hidden=false;gsap.fromTo(cb,{height:0,opacity:0},{height:'auto',opacity:1,duration:CFG.CARD_S,onComplete:()=>{cb.style.height='';cb.style.opacity=''}})}
  else gsap.to(cb,{height:0,opacity:0,duration:CFG.CARD_S,onComplete:()=>{cb.hidden=true;cb.style.height='';cb.style.opacity=''}})
 }else cb.hidden=!next});
addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&!e.metaKey&&!e.ctrlKey&&heroVis&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))emit(w/2,h/2,1.2)});
new ResizeObserver(size).observe(hero);
new IntersectionObserver(([e])=>heroVis=e.isIntersecting).observe(hero);
let specVis=true;new IntersectionObserver(([e])=>specVis=e.isIntersecting).observe(spec);
(function loop(ts){requestAnimationFrame(loop);if(!motion)return;if(heroVis)draw(ts/1000);else loud*=.9;if(heroVis||specVis)specStep()})(0);

const mmss=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const hr=new Date().getHours(),part=hr<5?'late night':hr<12?'morning':hr<18?'afternoon':'evening';
let ms=-1;const greet=$('#greet');$('#vis').textContent=visits;
function tick(){
 heat=Math.min(1,start+dwell/CFG.DWELL_FULL_SECONDS);if(Math.abs(heat-lutHeat)>.02)buildLut();
 $('#el').textContent=mmss(dwell);$('#warm').textContent=Math.round(heat*100)+'%';
 const f=$('#fill');f.style.width=heat*100+'%';f.style.setProperty('--bw',(100/Math.max(heat,.01))+'%');
 $('#clock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
 let i=0;CFG.MILESTONES.forEach((m,k)=>{if(heat>=m[0])i=k});
 if(i!==ms){ms=i;const pre=visits>1?`${tr('visit')} ${visits}, ${tr('it started warmer because you came back.')} `:tr('first visit.')+' ';greet.textContent=`${tr(part)}. ${pre}${tr(CFG.MILESTONES[i][1])}`}}
setInterval(()=>{if(document.visibilityState==='visible'){dwell++;tick()}},1000);tick();
const names={hero:'hero',about:'about me',folder:'folders',blog:'blog',contact:'contact'};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('#where').textContent=tr(names[e.target.id])}),{rootMargin:'-40% 0px -40% 0px'});
['hero','about','folder','blog','contact'].forEach(id=>so.observe($('#'+id)));

const mb=$('#motion');mb.addEventListener('click',()=>{motion=!motion;mb.setAttribute('aria-pressed',motion);mb.textContent=tr(motion?'Motion on':'Motion off');if(!motion)draw(now())});
if(!motion){mb.setAttribute('aria-pressed',false);mb.textContent=tr('Motion off')}

const stack=$('#stack'),files=$$('.file'),mq=matchMedia('(max-width:820px)');stack.classList.add('on');
function openFile(f,instant){
 files.forEach(x=>{const o=x===f;x.classList.toggle('open',o);x.querySelector('.tab').setAttribute('aria-expanded',o)});
 if(window.gsap&&motion&&!instant){
  if(mq.matches)gsap.fromTo(f.querySelector('.body'),{opacity:0,y:-10},{opacity:1,y:0,duration:.4});
  else files.forEach(x=>gsap.to(x,{flexGrow:x===f?1:0,duration:CFG.FOLDER_S,ease:'power3.inOut'}))
 }else files.forEach(x=>x.style.flexGrow=x===f?1:0)}
files.forEach((f,i)=>{const t=f.querySelector('.tab');t.addEventListener('click',()=>openFile(f));
 t.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(d){e.preventDefault();files[(i+d+files.length)%files.length].querySelector('.tab').focus()}})});
$$('[data-open]').forEach(a=>a.addEventListener('click',()=>openFile($('.'+a.dataset.open))));
openFile(files[0],true);

const GALLERY = {
  photography: [
    {
      src: "photography/photo1.jpg",
      title: "Chris Isaak - June 16, 2026",
    },
    {
      src: "photography/photo2.jpeg",
      title: "Glimmer of Waves",
    },
    {
      src: "photography/photo3.jpg",
      title: "The Prodigy - August 7, 2026",
      alt: "Tribute to Keith Flint",
    },
    {
      src: "photography/photo4.jpeg",
      title: "Mahmut Orhan - June 22, 2024",
    },
    {
      src: "photography/photo5.jpeg",
      title: "Memories with the Beloved",
    },
    {
      src: "photography/photo6.jpeg",
      title: "The Double",
    },
    {
      src: "photography/photo7.jpeg",
      title: "One Last Time",
    },
    {
      src: "photography/photo8.jpeg",
      title: "Orbit Culture - July 24, 2026",
    }
  ],
  art: [
    {
      src: "art/art1.jpg",
      title: "Linery - April 17, 2024",
    },
    {
      src: "art/art2.jpg",
      "title": "Blooming - November 5, 2023",
    },
    {
      src: "art/art3.jpg",
      title: "Blossoming Soul - November 5, 2023",
    },
    {
      src: "art/art4.jpg",
      title: "Mazing - May 26, 2023",
    },
    {
      src: "art/art5.jpg",
      title: "Cycling Through the Mind - May 1, 2023",
    },
    {
      src: "art/art6.jpg",
      title: "A Different Angle - June 20, 2022",
    },
    {
      src: "art/art7.jpg",
      title: "Seeing Through the Crystal - August 13, 2023",
    },
    {
      src: "art/art8.jpg",
      title: "Crahing - November 3, 2022",
    },
    {
      src: "art/art9.jpg",
      title: "Pieces - August 28, 2022",
    },
    {
      src: "art/art10.jpg",
      title: "Lensed - April 27, 2023",
    }
  ]
}
const lb=$('#lb');
Object.keys(GALLERY).forEach(k=>{const box=$('#gal-'+k),list=GALLERY[k];
 if(!list.length){box.innerHTML=Array.from({length:6},(_,i)=>`<figure><canvas class="thumb" data-kind="frame" role="img" aria-label="Empty frame ${i+1}"></canvas><figcaption>Empty frame ${i+1}</figcaption></figure>`).join('');return}
 list.forEach(p=>{const f=document.createElement('figure'),b=document.createElement('button'),im=new Image(),cap=document.createElement('figcaption');
  b.type='button';b.className='shot';im.src=p.src;im.alt=p.alt||p.title||'';im.loading='lazy';b.append(im);cap.textContent=p.title||'';f.append(b,cap);box.append(f);
  b.addEventListener('click',()=>{const li=lb.querySelector('img');li.src=p.src;li.alt=im.alt;lb.querySelector('p').textContent=p.title||'';lb.showModal()})})});
lb.querySelector('button').addEventListener('click',()=>lb.close());

const R=s=>()=>(s=s*16807%2147483647)/2147483647;
const thumbs={
 ripple(c,W,H){const r=R(7);for(let k=1;k<15;k++){const n=k*10,rx=W*.5*k/15,ry=H*.5*k/15;for(let i=0;i<n;i++){if(r()<.5)continue;const a=i/n*6.283;c.fillStyle=`rgba(232,226,207,${.4+r()*.6})`;c.fillRect(W/2+Math.cos(a)*rx,H/2+Math.sin(a)*ry,2+r()*4,3+r()*5)}}},
 spec(c,W,H){const r=R(11);for(let x=0;x<W;x+=2)for(let y=0;y<H;y+=3){const f=1-y/H,v=.7*Math.exp(-f*4)*(.5+r()*.5)+(Math.abs(Math.sin(x/37))>.96&&f<.8?.5:0);c.fillStyle=rgb(ramp(v));c.fillRect(x,y,2,3)}},
 spiral(c,W,H){for(let i=0;i<1600;i++){const a=i*.11,d=i*.12;c.fillStyle=`hsl(${[355,140,175,50][i%4]},85%,${45+(i%7)*3}%)`;c.beginPath();c.arc(W/2+Math.cos(a)*d*W/H*.8,H/2+Math.sin(a)*d*.8,1+i/500,0,6.283);c.fill()}},
 lens(c,W,H){const r=R(5);for(let i=0;i<500;i++){c.fillStyle=`rgba(232,226,207,${r()*.5})`;c.fillRect(r()*W,r()*H,3,3)}const q=c.createRadialGradient(W/2,H/2,20,W/2,H/2,110);q.addColorStop(0,'rgba(232,226,207,.9)');q.addColorStop(1,'rgba(232,226,207,0)');c.fillStyle=q;c.fillRect(0,0,W,H);c.strokeStyle='#e8e2cf';c.lineWidth=3;c.beginPath();c.arc(W/2,H/2,110,0,6.283);c.stroke()},
 pendulum(c,W,H){c.strokeStyle=c.fillStyle='#e8e2cf';c.setLineDash([6,8]);c.beginPath();c.moveTo(W/2,20);c.lineTo(W/2,H-10);c.stroke();c.setLineDash([]);for(let i=0;i<9;i++){const a=.8-i*.1,x=W/2+Math.sin(a)*250,y=30+Math.cos(a)*250;c.globalAlpha=.1+i*.1;c.lineWidth=2;c.beginPath();c.moveTo(W/2,30);c.lineTo(x,y);c.stroke();c.beginPath();c.arc(x,y,18,0,6.283);c.fill()}c.globalAlpha=1},
 forest(c,W,H){const r=R(9);c.fillStyle='#0b1a12';c.fillRect(0,0,W,H);for(let i=0;i<9;i++){const x=30+r()*(W-60),y=H*.45+r()*H*.5;c.fillStyle='#1f4d33';c.beginPath();c.moveTo(x,y-90);c.lineTo(x-38,y);c.lineTo(x+38,y);c.fill()}for(let i=0;i<14;i++){const x=r()*W,y=r()*H,q=c.createRadialGradient(x,y,0,x,y,26);q.addColorStop(0,'rgba(255,225,90,.95)');q.addColorStop(1,'rgba(255,225,90,0)');c.fillStyle=q;c.fillRect(x-26,y-26,52,52)}},
 frame(c,W,H){c.strokeStyle='#4a463f';c.lineWidth=2;c.setLineDash([8,8]);c.strokeRect(14,14,W-28,H-28);c.beginPath();c.moveTo(14,14);c.lineTo(W-14,H-14);c.moveTo(W-14,14);c.lineTo(14,H-14);c.stroke()},
 blogprev(c,W,H){c.fillStyle='#14161c';c.fillRect(0,0,W,H);c.fillStyle='#e8e2cf';c.font='bold 24px Unbounded, sans-serif';c.fillText("Night's Diary",40,70);c.fillStyle='#a39e92';c.font='16px Schibsted Grotesk, sans-serif';c.fillText("Thoughts, reflections & personal entries",40,110);c.fillStyle='#2a2724';c.fillRect(40,150,W-80,2);c.fillStyle='#e8e2cf';c.fillRect(40,180,200,14);c.fillRect(40,210,320,10);c.fillRect(40,235,260,10)}
};
$$('canvas.thumb').forEach(c=>{c.width=480;c.height=360;const x=c.getContext('2d');x.fillStyle='#050505';x.fillRect(0,0,480,360);thumbs[c.dataset.kind](x,480,360)});

const cc=$('#chords'),cg=cc.getContext('2d'),ang=Array.from({length:180},(_,i)=>i/180*6.283);let cw,ch,mx=-999,my=-999,pend=false;
function chords(){pend=false;cw=cc.width=cc.clientWidth;ch=cc.height=cc.clientHeight;cg.clearRect(0,0,cw,ch);
 const cx=cw*.3,cy=ch/2,rad=Math.min(cw*.28,ch*.42),hubs=[.3,.5,.7].map(f=>[cw*.82,ch*f]);
 ang.forEach((a,i)=>{const x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad,hb=hubs[i%3],near=Math.max(0,1-Math.hypot(mx-x,my-y)/180);
  cg.strokeStyle=`rgba(${ramp(.3+(i%3)*.25).map(Math.round)},${.16+.8*near})`;cg.lineWidth=.8+near*1.4;cg.beginPath();cg.moveTo(x,y);cg.lineTo(hb[0],hb[1]);cg.stroke()})}
const ask=()=>{if(!pend){pend=true;requestAnimationFrame(chords)}};
$('#contact').addEventListener('pointermove',e=>{const r=cc.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;ask()});
addEventListener('resize',ask);chords();
$('#copy').addEventListener('click',()=>{const m=$('.mail').textContent.trim(),o=$('#copied');
 (navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(()=>o.textContent=tr('Copied')+' '+m,()=>o.textContent=tr('Select and copy:')+' '+m)});

const sel=$('#lang');sel.value=lang;
function applyLang(){
 document.documentElement.lang=lang;document.title=tr('Ela Köten');
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let n;n=w.nextNode();){const pn=n.parentNode.nodeName;if(pn==='SCRIPT'||pn==='STYLE')continue;
  const en=n.__en||n.data.trim();if(!en)continue;const out=tr(en);
  if(out!==en||n.__en){n.__en=en;n.data=n.data.replace(n.data.trim(),()=>out)}}
 $$('[aria-label]').forEach(e=>{if(e.id==='lang')return;const en=e.__al||e.getAttribute('aria-label'),out=tr(en);if(out!==en||e.__al){e.__al=en;e.setAttribute('aria-label',out)}});
 mb.textContent=tr(motion?'Motion on':'Motion off');const introOpen=fold.getAttribute('aria-expanded')==='true';fold.textContent=introOpen?'×':'＋';fold.setAttribute('aria-label',tr(introOpen?'Hide intro':'Show intro'));fold.title=tr(introOpen?'Hide intro':'Show intro');
 ms=-1;tick()}
sel.addEventListener('change',()=>{lang=sel.value;try{localStorage.setItem('lang',lang)}catch(e){}applyLang()});
if(lang!=='en')applyLang();
})();