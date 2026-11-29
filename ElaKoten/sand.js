(()=>{
const $=s=>document.querySelector(s);
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}if(!['en','tr','ru'].includes(lang))lang='en';
const D={'Sand':['Kum','Песок'],'sand':['kum','песок'],'Song name':['Şarkı adı','Название песни'],'Shake the plate':['Plakayı salla','Встряхнуть пластину'],'Save strip as PNG':['Şeridi PNG olarak kaydet','Сохранить полосу в PNG'],'Type a song name, then shake the plate.':['Bir şarkı adı yazın, sonra plakayı sallayın.','Введите название песни и встряхните пластину.'],'Type a song name first.':['Önce bir şarkı adı yazın.','Сначала введите название песни.'],'Shaking plate':['Plaka sallanıyor','Пластина вибрирует'],'Done:':['Bitti:','Готово:'],'plates':['plaka','пластин'],'Plate':['Plaka','Пластина'],'Sand settling on a vibrating plate':['Titreyen bir plakada çöken kum','Песок оседает на вибрирующей пластине'],'Listen with microphone':['Mikrofonla dinle','Слушать через микрофон'],'Stop listening':['Dinlemeyi durdur','Остановить прослушивание'],'Find on YouTube':['YouTube’da bul','Найти на YouTube'],'Audio is analysed in your browser. It is never recorded or uploaded.':['Ses tarayıcınızda analiz edilir; kaydedilmez ve yüklenmez.','Звук анализируется в браузере, не записывается и не загружается.'],'Microphone or sharing was blocked.':['Mikrofon veya paylaşım engellendi.','Микрофон или общий доступ заблокирован.'],'Listening… play the song now.':['Dinleniyor… şarkıyı şimdi çalın.','Слушаю… включите песню.'],'Stopped.':['Durduruldu.','Остановлено.'],'Type a song name. Its title shakes a plate and the sand settles on the quiet lines. Or play the song on YouTube and let the page listen to it.':['Bir şarkı adı yazın. Adı plakayı titretir, kum sessiz çizgilerde birikir. Ya da YouTube’da çalın ve sayfanın dinlemesini sağlayın.','Введите название песни. Оно заставит пластину вибрировать, а песок осядет. Или включите песню на YouTube.']};
const tr=en=>lang==='en'?en:(D[en]?.[lang==='tr'?0:1]||en);
let motion=true;const motionBtn=$('#motion');if(motionBtn){motionBtn.addEventListener('click',()=>{motion=!motion;motionBtn.textContent=motion?'Motion on':'Motion off';motionBtn.setAttribute('aria-pressed',motion)})}
const SAND={PARTICLES:7000,JITTER:.035,FLOOR:.04,SETTLE_S:3,SUBSTEPS:5,STATIC_STEPS:500,MAX_PLATES:8,CHARS_PER_PLATE:5,FMIN:60,FMAX:2000,SNAP:140,LIVE_MS:500,QUIET:.008,LISTEN_SNAP_S:6};
const PI=Math.PI;let sand=new Float32Array(SAND.PARTICLES*2),mode=[3,5];
const plateU=(x,y)=>Math.cos(mode[0]*PI*x)*Math.cos(mode[1]*PI*y)-Math.cos(mode[1]*PI*x)*Math.cos(mode[0]*PI*y);
function scatter(){for(let i=0;i<sand.length;i++)sand[i]=Math.random()}
function stepSand(){for(let i=0;i<sand.length;i+=2){const a=(Math.abs(plateU(sand[i],sand[i+1]))+SAND.FLOOR)*SAND.JITTER*2;let x=sand[i]+(Math.random()-.5)*a,y=sand[i+1]+(Math.random()-.5)*a;sand[i]=x<0?-x:x>1?2-x:x;sand[i+1]=y<0?-y:y>1?2-y:y}}
function hash(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function modesFromTitle(t){const c=t.trim().toLowerCase(),size=Math.max(SAND.CHARS_PER_PLATE,Math.ceil(c.length/SAND.MAX_PLATES)),out=[];
 for(let i=0,k=0;i<c.length;i+=size,k++){const s=c.slice(i,i+size),n=2+hash(s+k)%8,m=n+1+hash(k+s+'~')%6;out.push([n,m,s])}return out}
function fftMag(re){const n=re.length,im=new Float32Array(n);
 for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){const t=re[i];re[i]=re[j];re[j]=t}}
 for(let len=2;len<=n;len<<=1){const an=-2*PI/len,wr=Math.cos(an),wi=Math.sin(an);
  for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const a=i+k,b=a+len/2,xr=re[b]*cr-im[b]*ci,xi=re[b]*ci+im[b]*cr;re[b]=re[a]-xr;im[b]=im[a]-xi;re[a]+=xr;im[a]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}
 return re.map((r,i)=>Math.hypot(r,im[i]))}
function modeAt(ch,sr,t){const N=4096,st=Math.max(0,Math.min(ch.length-N,Math.floor(t*sr-N/2))),re=new Float32Array(N);
 const lo=Math.ceil(SAND.FMIN*N/sr),hi=Math.floor(SAND.FMAX*N/sr),L=Math.log(SAND.FMAX/SAND.FMIN),lvl=f=>Math.max(0,Math.min(1,Math.log(Math.max(f,SAND.FMIN)/SAND.FMIN)/L));
 for(let i=0;i<N;i++)re[i]=ch[st+i]*(.5-.5*Math.cos(2*PI*i/N));
 const mag=fftMag(re);let p1=lo;for(let i=lo;i<=hi;i++)if(mag[i]>mag[p1])p1=i;
 let p2=-1;for(let i=lo;i<=hi;i++)if(Math.abs(i-p1)>4&&(p2<0||mag[i]>mag[p2]))p2=i;if(p2<0)p2=p1+5;
 const n=2+Math.round(lvl(p1*sr/N)*9);let m=2+Math.round(lvl(p2*sr/N)*9);if(m===n)m=n+1;return[n,m,Math.round(p1*sr/N)+' Hz']}

const plate=$('#plate'),pg=plate.getContext('2d'),strip=$('#strip'),info=$('#sandinfo'),songIn=$('#song'),PW=plate.width,PH=plate.height;let runId=0;
function paintSand(){pg.fillStyle='#050505';pg.fillRect(0,0,PW,PH);pg.fillStyle='#e8e2cf';for(let i=0;i<sand.length;i+=2)pg.fillRect(sand[i]*PW|0,sand[i+1]*PH|0,1.6,1.6)}

/* ---- Modified run function: particles morph continuously from plate to plate ---- */
async function run(list,label){
 const id=++runId;strip.innerHTML='';$('#savestrip').hidden=true;
 scatter(); // Scatter only once at the beginning of the sequence
 
 for(let i=0;i<list.length;i++){
  mode=[list[i][0],list[i][1]];info.textContent=`${tr('Shaking plate')} ${i+1}/${list.length} (morphing)…`;
  
  if(motion)await new Promise(res=>{const t0=performance.now();(function f(){if(id!==runId)return res();for(let k=0;k<SAND.SUBSTEPS;k++)stepSand();paintSand();if(performance.now()-t0<SAND.SETTLE_S*1000)requestAnimationFrame(f);else res()})()});
  else{for(let k=0;k<SAND.STATIC_STEPS;k++)stepSand();paintSand()}
  
  if(id!==runId)return;
  const c=document.createElement('canvas');c.width=c.height=SAND.SNAP;c.getContext('2d').drawImage(plate,0,0,SAND.SNAP,SAND.SNAP);
  c.setAttribute('role','img');c.setAttribute('aria-label',`${tr('Plate')} ${i+1}: ${list[i][0]}, ${list[i][1]}`);strip.append(c)}
 info.textContent=`${tr('Done:')} ${label} · ${list.length} ${tr('plates')}`;$('#savestrip').hidden=false}

$('#shake').addEventListener('click',()=>{const t=songIn.value.trim();if(!t){info.textContent=tr('Type a song name first.');songIn.focus();return}stopListen();run(modesFromTitle(t),t)});
songIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#shake').click()}});

let ls=null;
function snapPlate(label){const c=document.createElement('canvas');c.width=c.height=SAND.SNAP;c.getContext('2d').drawImage(plate,0,0,SAND.SNAP,SAND.SNAP);c.setAttribute('role','img');c.setAttribute('aria-label',label);strip.append(c);$('#savestrip').hidden=false}
function stopListen(){
 if(!ls)return;
 if(ls.meyda)ls.meyda.stop();
 if(ls.stream)ls.stream.getTracks().forEach(t=>t.stop());
 if(ls.ac&&ls.ac.close)ls.ac.close();
 ls=null;$('#stoplisten').hidden=true
}
async function listen(){
 stopListen();runId++;let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
 catch(err){info.textContent=tr('Microphone or sharing was blocked.');return}
 const ac=new(window.AudioContext||window.webkitAudioContext)();await ac.resume();
 const src=ac.createMediaStreamSource(stream);
 strip.innerHTML='';$('#savestrip').hidden=true;$('#stoplisten').hidden=false;
 ls={ac,stream,last:0,snap:performance.now(),features:null,meyda:null,an:null,buf:null};

 if(window.Meyda){
  ls.meyda=Meyda.createMeydaAnalyzer({
   audioContext:ac,
   source:src,
   bufferSize:2048,
   featureExtractors:['rms','spectralCentroid','spectralFlatness'],
   callback:f=>{if(ls)ls.features=f}
  });
  ls.meyda.start();
 }else{
  const an=ac.createAnalyser();an.fftSize=4096;src.connect(an);
  ls.an=an;ls.buf=new Float32Array(4096);
 }
 listenLoop()
}
function listenLoop(){
 if(!ls)return;const n=performance.now(),sr=ls.ac.sampleRate;
 if(ls.meyda){
  const f=ls.features;
  if(!f||f.rms<SAND.QUIET)info.textContent=tr('Listening… play the song now.');
  else{
   if(n-ls.last>SAND.LIVE_MS){ls.last=n;
    const nyquistBins=1024;
    const normCentroid=Math.min(1,Math.max(0,(f.spectralCentroid||0)/(nyquistBins*0.45)));
    const flatness=Math.min(1,Math.max(0,f.spectralFlatness||0));
    const m1=2+Math.round(normCentroid*9);
    let m2=2+Math.round(flatness*9);
    if(m2===m1)m2=m1+1;
    if(m1!==mode[0]||m2!==mode[1]){mode=[m1,m2];if(!motion)for(let k=0;k<SAND.STATIC_STEPS/3;k++)stepSand()}
    const hz=Math.round((f.spectralCentroid/nyquistBins)*(sr/2));
    info.textContent=`${hz} Hz · ${mode[0]}, ${mode[1]}`;
   }
   if(n-ls.snap>SAND.LISTEN_SNAP_S*1000&&strip.children.length<SAND.MAX_PLATES){ls.snap=n;snapPlate(`${tr('Plate')} ${strip.children.length+1}: ${mode[0]}, ${mode[1]}`)}
  }
 }else{
  ls.an.getFloatTimeDomainData(ls.buf);
  let e=0;for(let i=0;i<ls.buf.length;i++)e+=ls.buf[i]*ls.buf[i];
  if(Math.sqrt(e/ls.buf.length)<SAND.QUIET)info.textContent=tr('Listening… play the song now.');
  else{
   if(n-ls.last>SAND.LIVE_MS){ls.last=n;const m=modeAt(ls.buf,sr,ls.buf.length/2/sr);
    if(m[0]!==mode[0]||m[1]!==mode[1]){mode=[m[0],m[1]];if(!motion)for(let k=0;k<SAND.STATIC_STEPS/3;k++)stepSand()}
    info.textContent=`${m[2]} · ${m[0]}, ${m[1]}`}
   if(n-ls.snap>SAND.LISTEN_SNAP_S*1000&&strip.children.length<SAND.MAX_PLATES){ls.snap=n;snapPlate(`${tr('Plate')} ${strip.children.length+1}: ${mode[0]}, ${mode[1]}`)}}
 }
 if(motion)for(let k=0;k<SAND.SUBSTEPS;k++)stepSand();
 paintSand();requestAnimationFrame(listenLoop)
}
$('#micbtn').addEventListener('click',()=>listen());
$('#findyt').addEventListener('click',e=>{
 const q=encodeURIComponent(songIn.value.trim());
 const queryUrl=q?'https://www.youtube.com/results?search_query='+q:'https://www.youtube.com/';
 if(confirm('Would you like to open the microphone to listen to the song while searching?')){
  listen();
 }
 window.open(queryUrl, '_blank');
});
$('#stoplisten').addEventListener('click',()=>{stopListen();info.textContent=tr('Stopped.')});
songIn.addEventListener('input',()=>{const q=encodeURIComponent(songIn.value.trim());$('#findyt').href=q?'https://www.youtube.com/results?search_query='+q:'https://www.youtube.com/'});
$('#savestrip').addEventListener('click',()=>{const cs=[...strip.children],o=document.createElement('canvas');o.width=SAND.SNAP;o.height=SAND.SNAP*cs.length;const x=o.getContext('2d');
 cs.forEach((c,i)=>x.drawImage(c,0,i*SAND.SNAP));const a=document.createElement('a');a.download='sand-strip.png';a.href=o.toDataURL('image/png');a.click()});
scatter();for(let k=0;k<SAND.STATIC_STEPS;k++)stepSand();paintSand();

const langSel=$('#lang');
const baseText=new WeakMap(),baseAttrs=new WeakMap();
function translatePage(){
 document.documentElement.lang=lang;
 document.querySelectorAll('body *').forEach(el=>{
  for(const node of el.childNodes){if(node.nodeType===3){if(!baseText.has(node))baseText.set(node,node.textContent);const savedText=baseText.get(node),original=savedText.trim();if(original&&D[original])node.textContent=savedText.replace(original,tr(original));}}
  for(const attr of ['placeholder','aria-label','title']){if(el.hasAttribute(attr)){if(!baseAttrs.has(el))baseAttrs.set(el,{});const saved=baseAttrs.get(el);if(!(attr in saved))saved[attr]=el.getAttribute(attr);const original=saved[attr];if(D[original])el.setAttribute(attr,tr(original));}}
 });
}
langSel.value=lang;translatePage();langSel.addEventListener('change',()=>{lang=langSel.value;try{localStorage.setItem('lang',lang)}catch(e){}translatePage()});
})();
