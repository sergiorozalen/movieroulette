{
const $=i=>document.getElementById(i),KEY='movieroulette-1';
const T={
en:{desc:'Film charades. Say who is playing, pull the lever, and mime a film that everyone should know.',lang:'Language',lever:'Pull the lever',
 ages:'How old is everyone? Tick all that apply',lands:'Where did you all grow up?',time:'How long to guess?',
 age:{k:'6–11',t:'12–17',a:'18–34',m:'35–54',s:'55+'},land:{S:'Spain',U:'UK',X:'Somewhere else'},mins:{.5:'30 sec',1:'1 min',1.5:'1½ min',2:'2 min'},
 count:(n,p)=>`<b>${n}</b> films ${p?'you should all know':'in the machine'}.`,spin:'Spin',spinning:'Spinning…',secret:'Top secret',
 pass:'Pass the phone to the actor',away:'Everyone else, look away.',hold:'Hold here to see the film',forgot:'I forgot it',swap:'I don’t know it. Give me another',start:'Start miming',
 act:'Not a word!',up:'Time’s up!',got:'They got it!',give:'We give up',won:s=>s?`Guessed in ${s}!`:'Guessed!',lost:'Nobody got it. It was…',also:{es:'In Spanish: ',en:'In English: '},words:n=>n===1?'1 word':n+' words',
 next:'Next film',change:'Change who’s playing',signs:'Signs to agree on before you start',
 list:[['Fingers up','How many words the title has. Then, which word you are miming.'],['Fingers on your forearm','How many syllables that word has.'],['A big circle in the air','You are miming the whole title at once.'],['Tug your ear','It sounds like the thing you mime next.'],['Finger and thumb close together','A tiny word: “the”, “of”, “and”.'],['Finger on your nose, pointing at someone','They got it.'],['Not allowed','Talking, mouthing words, or pointing at things in the room.']]},
es:{desc:'Películas con mímica. Di quién juega, tira de la palanca y representa una película que todos deberíais conocer.',lang:'Idioma',lever:'Tirar de la palanca',
 ages:'¿Qué edades tenéis? Marcad todas',lands:'¿Dónde os criasteis?',time:'¿Cuánto tiempo para adivinar?',
 age:{k:'6–11',t:'12–17',a:'18–34',m:'35–54',s:'55+'},land:{S:'España',U:'Reino Unido',X:'Otro país'},mins:{.5:'30 s',1:'1 min',1.5:'1½ min',2:'2 min'},
 count:(n,p)=>`<b>${n}</b> películas ${p?'que deberíais conocer todos':'en la máquina'}.`,spin:'Girar',spinning:'Girando…',secret:'Alto secreto',
 pass:'Pasa el móvil a quien actúa',away:'Los demás, mirad a otro lado.',hold:'Mantén pulsado aquí para ver la película',forgot:'Se me ha olvidado',swap:'No la conozco. Dame otra',start:'Empezar la mímica',
 act:'¡Ni una palabra!',up:'¡Se acabó el tiempo!',got:'¡La han adivinado!',give:'Nos rendimos',won:s=>s?`¡Adivinada en ${s}!`:'¡Adivinada!',lost:'No la ha sacado nadie. Era…',also:{es:'En español: ',en:'En inglés: '},words:n=>n===1?'1 palabra':n+' palabras',
 next:'Otra película',change:'Cambiar quién juega',signs:'Gestos que conviene acordar antes de empezar',
 list:[['Dedos en alto','Cuántas palabras tiene el título. Después, qué palabra vas a representar.'],['Dedos sobre el antebrazo','Cuántas sílabas tiene esa palabra.'],['Un círculo grande en el aire','Vas a representar el título entero de una vez.'],['Tirarse de la oreja','Suena parecido a lo que representes ahora.'],['Índice y pulgar casi juntos','Una palabra pequeña: «el», «de», «y».'],['Dedo en la nariz y señalar a alguien','Esa persona ha acertado.'],['Prohibido','Hablar, mover los labios o señalar objetos de la habitación.']]}};
const all=FILMS.trim().split('\n').map(l=>{const[en,es,year,where,ages]=l.split('|');return{en,es:es||en,year,where,ages}});
const AGES=[...'ktams'],LANDS=[...'SUX'],MINS=['0.5','1','1.5','2'];
let S={ages:['a','m','s'],lands:['S','U'],mins:'2',lang:'en',used:[]};
try{const o=JSON.parse(localStorage[KEY]);const sub=(v,all)=>Array.isArray(v)&&v.filter(x=>all.includes(x));S.ages=sub(o.ages,AGES)||S.ages;S.lands=sub(o.lands,LANDS)||S.lands;if(MINS.includes(o.mins))S.mins=o.mins;if(T[o.lang])S.lang=o.lang;if(Array.isArray(o.used))S.used=o.used}catch(e){}
const ask=new URLSearchParams(location.search).get('lang');if(ask==='en'||ask==='es')S.lang=ask;
const save=()=>{try{localStorage[KEY]=JSON.stringify(S)}catch(e){}};
let t=T[S.lang];
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
const pick=a=>a[Math.random()*a.length|0];
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// A film comes up only if every age and every country ticked knows it. Nothing ticked: no limit.
const pool=()=>all.filter(f=>S.ages.every(a=>f.ages.includes(a))&&S.lands.every(l=>f.where==='W'||f.where.includes(l)));
// Films known in only one country keep the title they have there.
const tongue=f=>f.where==='S'?'es':f.where==='U'?'en':S.lang;
const name=f=>f[tongue(f)];
// The title in the other language, if anyone playing might need it.
const otherText=f=>{const o=tongue(f)==='en'?'es':'en',need=o==='es'?['S']:['U','X'];
 if(f.en===f.es||S.lands.length&&o!==S.lang&&!need.some(l=>S.lands.includes(l)))return'';
 return t.also[o]+f[o]};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let busy=false,rows=[],syms=[0,1],film=null,phase='set',seen=false,deadline=0,began=0,tick=0,won=false,took='',late=false,lock=null;
for(const[i,c]of[['b1',INK.PINK],['b2',INK.BLUE]])$('stage').insertAdjacentHTML('afterbegin',`<svg id="${i}" viewBox="-90 -80 180 160" aria-hidden="true"><g filter="url(#rough)">${INK.blot(c)}</g></svg>`);
// The reel symbols: clapperboard, camera, popcorn, star, ticket, 3D glasses. Shape first, then details.
const ICON=[['M6 28H58V58H6ZM5 16 54 5 57 15 8 27Z','M17 14 25 23M31 10 39 19M44 8 51 16'],['M6 26H42V56H6ZM42 36 58 28V54L42 46ZM15 6A9 9 0 1 1 15 24 9 9 0 1 1 15 6ZM35 8A8 8 0 1 1 35 24 8 8 0 1 1 35 8Z','M14 35H26'],['M12 26H52L46 60H18ZM12 26Q4 18 14 14 16 4 26 8 34 2 40 8 52 6 51 15 60 20 52 26Z','M25 26 27 60M39 26 37 60'],['M32 5 40 23 60 25 45 39 49 59 32 49 15 59 19 39 4 25 24 23Z',''],['M4 16H60V27Q52 32 60 37V48H4V37Q12 32 4 27Z','M42 16V48M16 27H32M16 37H28'],['M4 18H60V46H39L34 36H30L25 46H4Z','M11 25H24V37H11ZM40 25H53V37H40Z']].map(([a,b])=>`<div><svg viewBox="-4 -4 74 74"><path d="${a}" fill="#ff4f7b" transform="translate(3 3)"/><path d="${a}${b}" fill="none" stroke="#1f49d8" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`);
// A row is a film, or null for the secret one.
const cell=f=>f?`<div><b${name(f).length>32?' class="long"':''}>${esc(name(f))}</b></div>`:`<div class="secret"><b>${t.secret}</b></div>`;
function rest(){for(const[i,k]of[[0,0],[2,1]])$('r'+i).innerHTML=[5,0,1].map(d=>ICON[(syms[k]+d)%6]).join('');$('r1').innerHTML=rows.map(cell).join('');for(const i of[0,1,2])$('r'+i).style.transform='translateY(calc(var(--h)*-1))'}
function load(){rows=mix(pool()).slice(0,3);rest()}
const clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return(s/60|0)+':'+String(s%60).padStart(2,'0')};

function cover(){for(const i of['peek1','peek2']){$(i).classList.remove('on');$(i).innerHTML=t.hold}}
function uncover(b){if(!film)return;const o=otherText(film),n=name(film).split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;b.classList.add('on');b.innerHTML=`<b>${esc(name(film))}</b>${o?`<i>${esc(o)}</i>`:''}<small>${film.year}, ${t.words(n)}</small>`;if(!seen){seen=true;$('start').disabled=false}}

function show(p){phase=p;for(const i of['set','look','act','end'])$(i).hidden=i!==p;document.body.classList.toggle('play',p!=='set');if(p==='look')setTimeout(ready,50);cover();$('peek2').hidden=true;
 if(p!=='set'){scrollTo(0,0);$(p).querySelector('h2').focus({preventScroll:true})}}

function words(){
 t=T[S.lang];document.documentElement.lang=S.lang;document.querySelector('meta[name=description]').content=t.desc;$('brand').href='https://iramala.com/'+(S.lang==='es'?'?lang=es':'');
 $('lang').ariaLabel=t.lang;for(const b of $('lang').children)b.ariaPressed=String(b.lang===S.lang);$('lever').ariaLabel=t.lever;
 for(const e of document.querySelectorAll('[data-t1]'))e.textContent=t[e.dataset.t1];
 const box=(id,type,keys,on,txt)=>$(id).innerHTML=keys.map(k=>`<label><input type="${type}" name="${id}" value="${k}"${on(k)?' checked':''}><span>${txt[k]}</span></label>`).join('');
 box('age','checkbox',AGES,k=>S.ages.includes(k),t.age);box('land','checkbox',LANDS,k=>S.lands.includes(k),t.land);for(const id of['mins','mins2'])box(id,'radio',MINS,k=>S.mins===k,t.mins);
 $('spin').textContent=t.spin;$('signs').innerHTML=t.list.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');cover();tally();rest()}
function tally(){$('count').innerHTML=t.count(pool().length,S.ages.length||S.lands.length)}

function choose(){const p=pool();let ok=p.filter(f=>!S.used.includes(f.en));
 if(!ok.length){const ids=p.map(f=>f.en);S.used=S.used.filter(i=>!ids.includes(i));ok=p.filter(f=>f!==film)}
 film=pick(ok);S.used.push(film.en);seen=false;$('start').disabled=true;save()}

function spin(){
 if(busy)return;busy=true;show('set');choose();
 const p=pool().filter(f=>f!==film),sym=Math.random()*6|0,hold=on=>{for(const e of document.querySelectorAll('#set input,#spin,#lever,#lang button'))e.disabled=on;$('spin').textContent=on?t.spinning:t.spin};
 hold(true);scrollTo(0,0);$('box').classList.add('down');setTimeout(()=>$('box').classList.remove('down'),420);
 const roll=[];while(roll.length<42)roll.push(...mix([...p]));
 const strip=[...rows,...roll.slice(0,41),null,roll[41]];rows=strip.slice(-3);
 const h=$('r1').firstElementChild.getBoundingClientRect().height;
 const run=(id,html,n,ms)=>{const e=$(id);e.innerHTML=html;return e.animate([{transform:`translateY(${-h}px)`},{transform:`translateY(${-(n-2)*h-h*.12}px)`,offset:.94},{transform:`translateY(${-(n-2)*h}px)`}],{duration:calm.matches?1:ms,easing:'cubic-bezier(.25,.45,.3,1)',fill:'forwards'})};
 const icons=(from,n)=>{const a=[5,0,1].map(d=>(from+d)%6);for(let i=0;i<n;i++)a.push(Math.random()*6|0);a.push((sym+5)%6,sym,(sym+1)%6);return a};
 const a=icons(syms[0],20),b=icons(syms[1],28);syms=[sym,sym];
 const an=[run('r0',a.map(i=>ICON[i]).join(''),a.length,2000),run('r2',b.map(i=>ICON[i]).join(''),b.length,2700),run('r1',strip.map(cell).join(''),strip.length,3700)];
 let stop=0;
 const done=()=>{if(!stop)return;clearTimeout(stop);stop=0;rest();an.forEach(x=>x.cancel());setTimeout(()=>{busy=false;hold(false);show('look')},calm.matches?0:900)};
 stop=setTimeout(done,4400);an[2].onfinish=done}

// The whole round is one <audio> track: clock music, a faster and faster countdown for the last 10 seconds, then the bell.
// Not Web Audio, which the ring switch of an iPhone silences. The tap on Start plays it, as an iPhone requires.
// The music is our own: a tick-tock and plucked notes over four chords, two seconds each, that fill out as time goes by.
const RATE=16000,BELL=2.75,CHORDS=[[50,57,62,65],[46,58,62,65],[43,58,62,67],[45,57,61,64]];
const TICKS=[];for(let t=0;t<9.95;t+=Math.max(.125,1-.095*t))TICKS.push(t);
function track(secs){const n=(secs+BELL)*RATE|0,mix=new Float32Array(n),hz=m=>440*2**((m-69)/12);
 // One struck or plucked note: its overtones as [multiple, strength], dying away.
 const note=(at,f,vol,decay,over,len=6/decay)=>{const a=at*RATE|0,e=Math.min(n,a+len*RATE|0);for(const[m,g]of over){const w=2*Math.PI*f*m/RATE;for(let i=a;i<e;i++){const x=(i-a)/RATE;mix[i]+=Math.sin(w*(i-a))*Math.exp(-x*decay)*Math.min(1,x*400)*g*vol}}};
 const PLUCK=[[1,1],[2,.5],[3,.25]],METAL=[[1,1],[2.76,.6],[5.4,.4]],WOOD=[[1,1],[2.4,.5]],last=secs-10;
 for(let t=0,bar=0;t<secs;t+=2,bar++){const c=CHORDS[bar%4],p=t/secs,end=t>=last,up=end?(t-last)/2:0;
  if(!end)for(let b=0;b<4;b++)note(t+b*.5,b%2?780:1040,.3,60,WOOD);
  note(t,hz(c[0]+12+up),.3,3,PLUCK);note(t+1.25,hz(c[0]+12+up),.22,4,PLUCK);
  // The plucked pattern: every other note at first, all of them later, climbing at the end.
  for(let q=0;q<8;q++)if(p>=.25||end||q%2===0)note(t+q*.25,hz(c[[1,2,3,2,1,3,2,3][q]]+12+up),.13+.1*p,9,PLUCK);
  if(p>=.5&&!end)for(const[q,k]of bar%2?[[0,3],[3,2],[4,1]]:[[2,1],[3,2],[6,3]])note(t+q*.25,hz(c[k]+24),.16,5,METAL)}
 TICKS.forEach((t,i)=>note(last+t,620+t*62,.5,30,METAL,Math.min(.2,10-t)));
 // An old telephone: two bells struck in turn, in three bursts.
 for(let b=0;b<3;b++)for(let k=0;k<12;k++)note(secs+b+k/16,k%2?1245:988,.5,14,METAL,1/16);
 const v=new DataView(new ArrayBuffer(44+n*2)),w=(o,x)=>[...x].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.tanh(mix[i]*1.15)*32000,true);
 return URL.createObjectURL(new Blob([v],{type:'audio/wav'}))}
const alarm=new Audio(),TRACKS={};alarm.preload='auto';let tried=0;
// Made before the tap, so that the music starts with the clock.
function ready(){const u=TRACKS[S.mins]=TRACKS[S.mins]||track(S.mins*60);if(alarm.src!==u)alarm.src=u}
function hush(){alarm.pause()}
function play(at){tried=Date.now();try{alarm.currentTime=at;alarm.play().catch(()=>{})}catch(e){}}
function music(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}ready();play(0)}
// Called on every tick of the clock: puts the music back in step if the phone stopped it or let it fall behind.
function sounds(){const at=(Date.now()-began)/1000;if(at<S.mins*60+2&&Date.now()-tried>2000&&(alarm.paused||Math.abs(alarm.currentTime-at)>.4))play(at)}
async function awake(){try{const l=await navigator.wakeLock?.request('screen');if(phase==='act')lock=l;else l?.release()}catch(e){}}
function face(){$('actH').textContent=late?t.up:t.act;$('clock').textContent=clock(deadline-Date.now());$('clock').classList.toggle('hot',deadline-Date.now()<=10000)}
function begin(){window.IRAMALA?.count?.('start');
 began=Date.now();late=false;deadline=began+S.mins*60000;face();show('act');music();awake();
 clearInterval(tick);tick=setInterval(()=>{if(!late&&Date.now()>=deadline){late=true;try{navigator.vibrate?.([300,100,300,100,300])}catch(e){}}sounds();face()},200)}
function finish(ok){window.IRAMALA?.count?.('finish');clearInterval(tick);hush();lock?.release().catch(()=>{});lock=null;won=ok;took=late?'':clock(Date.now()-began);
 $('verdict').textContent=ok?t.won(took):t.lost;$('film').textContent=name(film);$('other').textContent=otherText(film);$('other').hidden=!otherText(film);show('end')}

// The title shows only while the button is held down. A keyboard or screen reader press switches it.
for(const i of['peek1','peek2']){const b=$(i);
 b.addEventListener('pointerdown',e=>{if(e.button)return;try{b.setPointerCapture(e.pointerId)}catch(x){}uncover(b)});
 for(const k of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(k,cover);
 b.addEventListener('contextmenu',e=>e.preventDefault());
 b.addEventListener('click',e=>{if(e.detail===0)b.classList.contains('on')?cover():uncover(b)});
 b.addEventListener('blur',cover)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cover();else if(phase==='act')awake()});
$('set').addEventListener('change',e=>{const n=e.target.name,on=[...document.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value);if(n==='age')S.ages=on;else if(n==='land')S.lands=on;else return;save();tally();load()});
// The time is offered twice: when setting up, and again just before the clock starts.
document.addEventListener('change',e=>{if(!e.target.name.startsWith('mins'))return;S.mins=e.target.value;save();if(phase==='look')setTimeout(ready,50);for(const x of document.querySelectorAll('[name^=mins]'))x.checked=x.value===S.mins});
$('set').addEventListener('submit',e=>{e.preventDefault();spin()});
$('lever').addEventListener('click',spin);$('next').addEventListener('click',()=>{load();spin()});
$('swap').addEventListener('click',()=>{cover();choose();$('peek1').animate([{transform:'rotate(-2deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:calm.matches?1:260})});
$('start').addEventListener('click',begin);$('got').addEventListener('click',()=>finish(true));$('give').addEventListener('click',()=>finish(false));
$('again').addEventListener('click',()=>{$('peek2').hidden=!$('peek2').hidden});
$('change').addEventListener('click',()=>{load();show('set')});
// Back to the home page. A round that is not saved asks first.
$('brand').addEventListener('click',e=>{if((phase==='look'||phase==='act')&&!confirm(S.lang==='es'?'¿Salir de esta ronda? No se guardará.':'Leave this round? It won’t be saved.'))e.preventDefault()});
for(const b of $('lang').children)b.addEventListener('click',()=>{S.lang=b.lang;save();words()});
rows=mix(pool()).slice(0,3);words();
}
