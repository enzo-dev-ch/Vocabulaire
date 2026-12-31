S.goalType??='réponses';S.dayS??={};S.extra??='';S.back??='';S.deco??=true;
/* Personnages et habits manquants */
Object.assign(PETS,{buddy:['Personnage','#f0c29a',100],rabbit:['Lapin','#c9c9d1',150],fish:['Poisson','#35b8e0',150],fox:['Renard','#e8641e',200],pumpkin:['Citrouille','#f08a1c',200],snow:['Bonhomme de neige','#eef6ff',200],bloom:['Bourgeon','#f48fb1',200],sun:['Soleil','#ffd23f',200]});
Object.assign(HATS,{santa:['Noël','🎅',120],bow:['Nœud','🎀',80]});Object.assign(GL,{shades:['Lunettes de soleil','#000',100]});
const BACK={cape:['Cape','#6a3fd1',200],wings:['Ailes','#7fd8ff',300]},EXTRA={balloon:['Ballon','#e33',100],wand:['Baguette magique','#ffd23f',200]};
const E2=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="#0004"/>`,P2=(d,f)=>`<path d="${d}" fill="${f}" stroke="#0004"/>`;
const svg2=petSVG;petSVG=function(){let o=svg2();const p=S.pet,c=PETS[p][1],open=o.match(/<svg[^>]*>/)[0];
 if(['buddy','rabbit','fish','fox','pumpkin','snow','bloom','sun'].includes(p)){
  let s='',feet=E2(40,94,9,5,p=='snow'?c:'#8a5a2b')+E2(60,94,9,5,p=='snow'?c:'#8a5a2b');
  if(p=='rabbit')s=E2(38,8,8,24,c)+E2(62,8,8,24,c)+E2(38,8,3,16,'#f7a8c4')+E2(62,8,3,16,'#f7a8c4')+feet+E2(50,74,22,22,c)+E2(50,42,28,26,c);
  if(p=='fox')s=P2('M78 80Q100 76 92 48Q84 66 70 68Z',c)+E2(91,52,5,7,'#fff')+P2('M24 36L24 4L48 22Z M76 36L76 4L52 22Z',c)+feet+E2(50,74,22,22,c)+E2(50,42,28,26,c)+E2(50,55,20,11,'#fff')+E2(50,50,4,3,'#111');
  if(p=='buddy')s=feet+E2(50,74,22,22,'#4a6cf0')+E2(50,42,26,26,c)+P2('M22 40Q24 8 52 14Q80 12 78 42Q62 24 22 40Z','#5a3a22');
  if(p=='fish')s=P2('M30 55L2 34L10 56L2 80Z','#2a7fd0')+E2(54,56,38,30,c)+P2('M42 28L60 10L72 30Z','#2a7fd0')+P2('M30 50Q40 62 30 74','none')+feet;
  if(p=='pumpkin')s=feet+E2(34,55,22,32,c)+E2(66,55,22,32,c)+E2(50,55,22,34,c)+P2('M46 22L47 6L57 8L54 22Z','#6b4a22')+E2(66,14,11,5,'#3f9b46');
  if(p=='snow')s=E2(50,76,26,22,c)+E2(50,42,24,23,c)+E2(50,70,3,3,'#111')+E2(50,80,3,3,'#111');
  if(p=='bloom')s=feet+P2('M48 90L48 60L52 60L52 90Z','#3f9b46')+E2(32,76,16,7,'#3f9b46')+E2(68,76,16,7,'#3f9b46')+[0,1,2,3,4,5,6].map(k=>E2(50+26*Math.cos(k*.9),44+26*Math.sin(k*.9),13,13,c)).join('')+E2(50,44,24,23,'#ffe27a');
  if(p=='sun')s=[...Array(12).keys()].map(k=>`<path d="M${50+34*Math.cos(k*.52)} ${46+34*Math.sin(k*.52)}L${50+46*Math.cos(k*.52)} ${46+46*Math.sin(k*.52)}" stroke="#f59f00" stroke-width="6" stroke-linecap="round"/>`).join('')+feet+E2(50,46,30,30,c);
  s+=E2(40,39,4,5,'#111')+E2(60,39,4,5,'#111')+(p=='snow'?P2('M50 46L72 52L50 54Z','#f39c12'):p=='fox'?'':`<path d="M43 52Q50 59 57 52" stroke="#111" stroke-width="2" fill="none"/>`);
  if(S.glass)s+=`<g fill="${S.glass=='shades'?'#000':'none'}" stroke="${GL[S.glass][1]}" stroke-width="3"><circle cx="40" cy="39" r="9"/><circle cx="60" cy="39" r="9"/><path d="M49 39h2"/></g>`;
  if(S.hat)s+=`<text x="50" y="22" font-size="34" text-anchor="middle">${HATS[S.hat][1]}</text>`;
  if(S.scarf)s+=`<path d="M28 62Q50 76 72 62M62 68L66 86" stroke="${SCARF[S.scarf][1]}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if(S.shoes)s+=[40,60].map(x=>`<rect x="${x-11}" y="90" width="22" height="10" rx="5" fill="${SHOES[S.shoes][1]}" stroke="#0006"/>`).join('');
  o=o.replace(/(<svg[^>]*>)[\s\S]*<\/svg>/,(m,a)=>a+s+'</svg>')}
 let under='';if(S.back=='cape')under=P2('M30 60L70 60L92 96L8 96Z',BACK.cape[1]);if(S.back=='wings')under=P2('M32 62L0 34L6 62L-2 70L30 78Z M68 62L100 34L94 62L102 70L70 78Z',BACK.wings[1]);
 let over='';if(S.extra=='balloon')over=`<path d="M22 74L6 30" stroke="#888"/>`+E2(6,16,11,15,'#e33');if(S.extra=='wand')over=`<path d="M78 74L94 46" stroke="#8a5a2b" stroke-width="4"/><text x="95" y="46" font-size="20" text-anchor="middle">⭐</text>`;
 return o.replace(open,open+under).replace('</svg>',over+'</svg>')};
const shop2=V.shop;V.shop=()=>shop2()+[['back',BACK],['extra',EXTRA]].map(([k,o])=>Object.entries(o).map(([id,[n,,p]])=>`<button class="card row" onclick="buyPet('${k}','${id}',${p})"><span></span><span>${n}</span>${S[k]==id?'✓':S.items.includes(k+id)?'Choisir':p+' 🪙'}</button>`).join('')).join('');

/* Objectifs : réponses, XP, parties, minutes */
const today=()=>{if(S.dayS.d!=day())S.dayS={d:day(),xp:0,games:0,sec:0};return S.dayS};
const reward3=reward;reward=function(){const x=S.xp;reward3();today().xp+=S.xp-x;save()};
const finish1=finish;finish=function(){today().games++;finish1()};
setInterval(()=>{if(view=='play'&&G&&!G.end&&!document.hidden){today().sec++;if(S.dayS.sec%10==0)save()}},1000);
const value=()=>{const t=today();return S.goalType=='XP'?t.xp:S.goalType=='parties'?t.games:S.goalType=='minutes'?Math.floor(t.sec/60):S.hist[day()]||0};
const home2=V.home;V.home=()=>{const v=value();return home2().replace(/Objectif (atteint|du jour)(<\/b>)<progress max="\d+" value="\d+"><\/progress><div class="m">\d+ sur \d+<\/div>/,`Objectif ${v>=S.goal?'atteint':'du jour'}</b><progress max="${S.goal}" value="${v}"></progress><div class="m">${v} sur ${S.goal} ${S.goalType}</div>`)};
const plan2=V.plan;V.plan=()=>`<div class="card">Type d’objectif<select class="w" onchange="S.goalType=this.value;save()">${['réponses','XP','parties','minutes'].map(t=>`<option ${t==S.goalType?'selected':''}>${t}</option>`).join('')}</select></div>`+plan2().replace('(bonnes réponses)','')+`<div class="card"><button class="w" onclick="S.deco=!S.deco;save();draw()">Décor animé : ${S.deco?'activé':'désactivé'}</button><button class="w" onclick="askTilt()">Activer l’inclinaison</button></div>`;

/* Décors détaillés, tactiles et inclinables */
document.body.insertAdjacentHTML('beforeend','<canvas id="deco" style="position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none"></canvas>');
let tilt=0,taps=[];
function onTilt(e){const a=screen?.orientation?.angle||0;const g=a==90?e.beta:a==270?-e.beta:e.gamma;tilt+=((Math.max(-30,Math.min(30,g||0))/30)-tilt)*.15}
async function askTilt(){try{if(window.DeviceOrientationEvent?.requestPermission&&await DeviceOrientationEvent.requestPermission()!='granted')return alert('Inclinaison refusée');addEventListener('deviceorientation',onTilt);alert('Inclinaison activée')}catch(e){alert('Indisponible sur cet appareil')}}
addEventListener('pointerdown',e=>{taps.push({x:e.clientX,y:e.clientY,t:Date.now()});if(taps.length>25)taps.shift()});
const dc=$('#deco'),d=dc.getContext('2d');
const dot=(x,y,r,c)=>{d.fillStyle=c;d.beginPath();d.arc(x,y,Math.max(0,r),0,7);d.fill()};
const ln=(a,b,c,e,col,w)=>{d.strokeStyle=col;d.lineWidth=w;d.lineCap='round';d.beginPath();d.moveTo(a,b);d.lineTo(c,e);d.stroke()};
const poly=(p,c)=>{d.fillStyle=c;d.beginPath();d.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)d.lineTo(p[i],p[i+1]);d.fill()};
function liquid(t,W,B,col,sweet){const s=x=>B-110-tilt*(x-W/2)*.35+Math.sin(x/45+t*2)*5+taps.reduce((n,k)=>{const age=(Date.now()-k.t)/1000;return age<1.5?n+Math.sin(Math.abs(x-k.x)/18-age*12)*9*(1-age/1.5)*Math.exp(-Math.abs(x-k.x)/90):n},0);
 const p=[0,innerHeight];for(let x=0;x<=W;x+=8)p.push(x,s(x));p.push(W,s(W),W,innerHeight);poly(p,col);
 for(let i=0;i<7;i++){const x=((i*97+(sweet?Math.sin(t+i)*15:t*25)+tilt*80)%W+W)%W;if(sweet){d.fillStyle=i%2?'#fff':'#ffc0d9';d.fillRect(x-12,s(x)-12,24,18)}else{const y=s(x)+25+i*9;dot(x,y,8,'#f59f00');poly([x-6,y,x-17,y-8,x-17,y+8],'#f59f00')}}}
const DECO={
 glacier(t,W,B){const j=taps.at(-1),u=j?(Date.now()-j.t)/1000:9,h=u<.8&&Math.abs(j.x-W/2)<80?Math.abs(Math.sin(u*8))*(.8-u)*60:0,x=W/2,y=B-40-h;for(const s of[30,W-30])for(let k=0;k<3;k++)poly([s,B-110+k*25,s-25-k*6,B-60+k*25,s+25+k*6,B-60+k*25],'#3d8a78');dot(x,y,38,'#e3f0ff');dot(x,y-48,27,'#eaf4ff');dot(x,y-86,19,'#f2f8ff');dot(x-7,y-90,3,'#111');dot(x+7,y-90,3,'#111');poly([x,y-85,x+22,y-80,x,y-78],'#f08c00');ln(x-20,y-69,x+20,y-69,'#e03131',7)},
 ocean(t,W,B){liquid(t,W,B,'#14a3b866',0)},
 brown(t,W,B){liquid(t,W,B,'#6b3f1fdd',1);for(let i=0;i<5;i++)dot(W*(i+.5)/5+Math.sin(t+i)*10,B-150-(t*18+i*23)%70,7,'#9994')},
 forest(t,W,B){for(let i=0;i<30;i++)dot(i*W/29+Math.sin(t*1.5+i)*4+tilt*25,(i%3)*14,30,i%2?'#3f9b4a':'#57b35fbb');for(const x of[W*.2,W*.8]){ln(x,B,x,B-25,'#f5efe0',10);dot(x,B-28,16,'#e03131');dot(x-5,B-32,4,'#fff')}const x=(t*50)%(W+80)-40;dot(x,62-Math.abs(Math.sin(t*8))*10,10,'#8a5a2b');dot(x-12,54,9,'#e8862b')},
 rose(t,W,B){const fl=(x,g)=>{const y=B-20-100*g;ln(x,B,x+tilt*30,y,'#2f9e44',4);for(let k=0;k<6;k++)dot(x+tilt*30+Math.cos(k)*11*g,y+Math.sin(k*1.047)*11*g,8*g,'#f783ac');dot(x+tilt*30,y,6*g,'#ffd43b')};fl(W*.12,.6);fl(W*.88,.8);for(const k of taps)fl(k.x,Math.min(1,(Date.now()-k.t)/900));const x=W/2+Math.sin(t*.7)*W*.4,y=B-180+Math.cos(t*2)*30,f=Math.abs(Math.sin(t*10))*6+3;dot(x-6,y,f,'#f08c00');dot(x+6,y,f,'#f08c00')},
 sunset(t,W,B){const k=taps.at(-1),y=Math.min(B-90,Math.max(B-250,k?k.y:B-150));dot(W/2,y,48,'#ff922bcc');d.fillStyle='#3b3f99bb';d.fillRect(0,B-90,W,innerHeight);for(let i=0;i<5;i++)ln(W/2-45+i*7+Math.sin(t*2+i)*8,B-78+i*15,W/2+45-i*7,B-78+i*15,'#ff922b',3);for(let i=0;i<4;i++){const x=(t*25+i*90)%(W+40)-20,v=Math.sin(t*6+i)*6,h=B-260+(i%2)*25;ln(x-9,h-v,x,h,'#888',2);ln(x,h,x+9,h-v,'#888',2)}},
 purple(t,W,B){for(let i=0;i<60;i++)dot((i*137)%W+tilt*(i%3+1)*14,(i*89)%B,(i%3+1)*.8+Math.sin(t*2+i)*.5,'#9b59ffaa');dot(W-55,90,24,'#ffd43b');dot(W-44,82,21,getComputedStyle(document.body).backgroundColor);dot(60,B-80,22,'#f08c00');ln(25,B-70,95,B-90,'#f783ac',3);for(const k of taps){const u=(Date.now()-k.t)/900;if(u<1)for(let i=0;i<9;i++)dot(k.x+u*220-i*7,k.y+u*100-i*3,4-i*.4,`rgba(255,160,0,${(1-u)*(1-i/9)})`)}},
 red(t,W,B){for(let i=0;i<12;i++){const x=(i+.5)*W/12,h=40+(i*37)%60,g=.5+.4*Math.max(0,Math.sin(t*1.5+i+tilt*5));poly([x-15,B,x-11,B-h*.7,x,B-h,x,B],`rgba(224,49,49,${g})`);poly([x,B,x,B-h,x+13,B-h*.65,x+15,B],`rgba(247,131,172,${g})`)}for(const k of taps){const u=(Date.now()-k.t)/700;if(u<1)for(let i=0;i<8;i++)dot(k.x+Math.cos(i*.785)*u*60,k.y+Math.sin(i*.785)*u*60,5*(1-u),'#e03131')}},
 mint(t,W,B){const k=taps.at(-1),on=k&&Date.now()-k.t<900;for(let x=4,i=0;x<W;x+=9,i++){const h=40+(i*29)%50;let b=Math.sin(t*1.6+x/60)*8+tilt*35;if(on&&Math.abs(x-k.x)<60)b+=x<k.x?-30:30;ln(x,B,x+b,B-h,'#20c997',4)}const x=W/2+Math.sin(t*1.3)*W*.35,y=B-160+Math.sin(t*3)*25;ln(x-14,y,x+8,y,'#228be6',4);ln(x,y,x-6,y-10-Math.abs(Math.sin(t*12))*6,'#66d9e8',3)},
 gold(t,W,B){for(let i=0;i<12;i++){const x=((i*71+tilt*120)%W+W)%W,w=4+Math.abs(Math.cos(t+i+tilt*4))*12;d.fillStyle='#fcc419';d.beginPath();d.ellipse(x,B-18-(i%3)*12,w,16,0,0,7);d.fill();if((t*3|0)%12==i)dot(x+6,B-30,4,'#fff')}d.fillStyle='#8a5a2b';d.fillRect(W/2-36,B-90,72,36);const o=taps.length&&Date.now()-taps.at(-1).t<700?18:0;d.fillStyle='#e8862b';d.fillRect(W/2-36,B-104-o,72,14)},
 indigo(t,W,B){for(let i=1;i<7;i++)ln(0,B-i*32,W,B-i*32,'#5856d633',1);for(let i=1;i<taps.length;i++){const a=taps[i-1],b=taps[i],u=(Date.now()-b.t)/4000;if(u<1)ln(a.x,a.y,b.x,b.y,`rgba(88,86,214,${.6*(1-u)})`,4)}const x=(t*45)%(W+80)-40,y=120+Math.sin(t*1.4)*30;poly([x-24,y-12,x+24,y,x-24,y+4,x-14,y-2],'#5856d6bb')}
};
let lastT=S.theme;
(function deco(now=0){requestAnimationFrame(deco);if(dc.width!=innerWidth||dc.height!=innerHeight){dc.width=innerWidth;dc.height=innerHeight}d.clearRect(0,0,dc.width,dc.height);
 if(S.theme!=lastT){taps=[];lastT=S.theme}if(view=='home'&&S.deco&&!document.hidden)DECO[S.theme]?.(now/1000,dc.width,dc.height-75)})();
draw();
