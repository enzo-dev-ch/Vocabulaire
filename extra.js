S.pet??='cat';S.hat??='';S.glass??='';S.items??=[];S.claimed??=[];S.games??={};S.showPet??=true;S.input??='QCM';
Object.assign(SHOP,{purple:['Violet (étoiles)','#8e44c9',200],red:['Rubis (éclats)','#d63b3b',250],mint:['Menthe (feuilles)','#1fae8b',250],sunset:['Coucher de soleil','#e8792b',300],brown:['Chocolat','#8b5a2b',300]});
document.head.insertAdjacentHTML('beforeend',`<style>
.tile{width:44px;height:44px;border-radius:12px;background:var(--a);color:#fff;display:grid;place-items:center;font-size:22px;flex:none}
.row{display:flex;gap:14px;align-items:center;width:100%;text-align:left}.row>span:nth-child(2){flex:1}
.ring{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;flex:none}.ring b{width:54px;height:54px;border-radius:50%;background:var(--c);display:grid;place-items:center;font-size:1.5rem}
.stats{display:flex;text-align:center;margin-top:12px}.stats div{flex:1}
#pet{position:fixed;bottom:66px;left:0;width:90px;z-index:4;animation:walk 16s linear infinite}
@keyframes walk{0%{left:0;transform:scaleX(1)}49%{left:calc(100% - 90px);transform:scaleX(1)}50%{left:calc(100% - 90px);transform:scaleX(-1)}99%{left:0;transform:scaleX(-1)}}
#game{position:fixed;inset:0;background:#0d0f24;color:#fff;z-index:20;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 10px) 10px 20px;gap:10px}
#game canvas{flex:1;min-height:0;width:100%;border-radius:24px;touch-action:none}.bar{display:flex;gap:10px}.bar button{flex:1;background:var(--a);color:#fff;border:0;min-height:60px}
#quiz{position:absolute;inset:auto 0 0;background:var(--c);color:var(--t);padding:20px;border-radius:24px 24px 0 0}
</style>`);
const tile=(i,c)=>`<span class="tile" style="${c?'background:'+c:''}">${i}</span>`;
const ICON={Parcours:'🗺',Cartes:'🃏',QCM:'☑️','Vrai ou faux':'❓','Lettres mêlées':'🔀',Indices:'💡','Écriture':'✏️','Dictée':'👂','Chrono 60 s':'⏱','Mort subite':'🔥',Tour:'🏗',Vaisseau:'🚀',Boss:'🐉',Course:'🏎'};
const GAMES=['Tour','Vaisseau','Boss','Course'];MODES.push('Vaisseau','Boss','Course');
const learned=()=>cards().filter(c=>S.ok[key(c)]).length;
V.home=()=>{const l=Math.floor(S.xp/100)+1,d=S.hist[day()]||0;return `<h1>Aujourd’hui</h1>
<div class="card"><div class="row"><div class="ring" style="background:conic-gradient(var(--a) ${S.xp%100}%,#8883 0)"><b>${l}</b></div><span><b>Niveau ${l}</b><div class="m">${100-S.xp%100} XP avant le suivant</div></span></div>
<div class="stats"><div>🔥 ${S.streak}<div class="m">jours</div></div><div>🪙 ${coins()}<div class="m">pièces</div></div><div>⭐️ ${S.xp}<div class="m">XP</div></div></div></div>
<button class="card row" onclick="go('plan')">${tile('🎯','#f08c00')}<span><b>${d>=S.goal?'Objectif atteint':'Objectif du jour'}</b><progress max="${S.goal}" value="${d}"></progress><div class="m">${d} sur ${S.goal}</div></span></button>
<button class="card row" onclick="S.dir^=1;save();draw()">${tile('⇄')}<span><b>${S.dir?'Français → Anglais':'Anglais → Français'}</b></span></button>
<button class="card row" onclick="go('modes')">${tile(ICON[S.mode])}<span><b>${S.mode}</b><div class="m">${learned()} appris · ${cards().length-learned()} restants</div></span>›</button>
<div class="g">${GAMES.includes(S.mode)?['QCM','Saisie'].map(i=>`<button class="${S.input==i?'p':''}" onclick="S.input='${i}';save();draw()">${i}</button>`).join(''):''}</div>
<select class="w" onchange="S.lvl=+this.value;save()">${['Facile ×1','Normal ×1,5','Difficile ×2'].map((t,i)=>`<option value="${i}" ${i==S.lvl?'selected':''}>${t}</option>`).join('')}</select>
<button class="p w" onclick="start()">▶ Jouer</button>`};
V.modes=()=>'<h1>Modes</h1>'+[['Apprendre',MODES.slice(0,4)],['S’entraîner',MODES.slice(4,10)],['Jouer',GAMES]].map(([t,a])=>`<h3>${t}</h3>`+a.map(m=>`<button class="card row" onclick="S.mode='${m}';save();go('home')">${tile(ICON[m])}<span><b>${m}</b></span>${m==S.mode?'✓':''}</button>`).join('')).join('');

/* Trophées */
const T=[['Mots appris',learned,[5,25,100]],['XP',()=>S.xp,[100,1000,5000]],['Jours de suite',()=>S.streak,[3,7,30]],...GAMES.map(g=>['Record '+g,()=>S.games[g]||0,[5,15,40]])];
V.trophy=()=>'<h1>Trophées</h1>'+T.map(([n,f,a],i)=>a.map((goal,j)=>{const id=i+'-'+j,v=Math.min(f(),goal),r=(j+1)*30;return `<div class="card row">${tile('🏆',v<goal?'#999':'#f0a500')}<span>${n} · ${goal}<progress max="${goal}" value="${v}"></progress></span>${S.claimed.includes(id)?'✓':`<button ${v<goal?'disabled':''} onclick="S.claimed.push('${id}');S.spent-=${r};save();draw()">+${r}</button>`}</div>`}).join('')).join('');

/* Mascotte */
const PETS={cat:['Chat','#f39c34',0],dog:['Chien','#a9714b',100],penguin:['Pingouin','#24304f',200],dragon:['Dragon','#3fae5a',400],unicorn:['Licorne','#f4f0ff',500]};
const HATS={cap:['Casquette','🧢',60],top:['Haut-de-forme','🎩',120],crown:['Couronne','👑',500]},GL={round:['Lunettes rondes','#222',60],pink:['Lunettes roses','#e5488f',100]};
function petSVG(){const p=S.pet,c=PETS[p][1],E=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="#0004"/>`,P=(d,f)=>`<path d="${d}" fill="${f}" stroke="#0004"/>`;
 let s=p=='cat'?P('M27 35L28 6L47 24Z M73 35L72 6L53 24Z',c):p=='dog'?E(25,42,9,22,'#6b4226')+E(75,42,9,22,'#6b4226'):p=='dragon'?P('M32 62L2 38L8 66L18 62L24 74Z M68 62L98 38L92 66L82 62L76 74Z','#f08c3a')+P('M34 24L30 6L45 19Z M66 24L70 6L55 19Z','#f4d03f'):p=='unicorn'?P('M45 20L50 -6L56 20Z','#f4c430')+P('M30 30L30 10L42 22Z M70 30L70 10L58 22Z',c)+['#f6a','#fa3','#4cd','#a5e'].map((m,i)=>E(27-i,30+i*10,8,8,m)).join(''):'';
 s+=E(40,94,9,5,p=='penguin'?'#f39c12':c)+E(60,94,9,5,p=='penguin'?'#f39c12':c)+E(50,74,p=='penguin'?27:22,22,c);
 if(p=='penguin')s+=P('M26 62Q8 78 18 88Q26 78 30 72Z M74 62Q92 78 82 88Q74 78 70 72Z',c);
 s+=E(50,42,28,26,c);if(p=='penguin')s+=E(50,76,17,19,'#fff')+E(41,42,12,14,'#fff')+E(59,42,12,14,'#fff');
 s+=E(40,39,4,5,'#111')+E(60,39,4,5,'#111');
 s+=p=='penguin'?P('M42 49L58 49L50 60Z','#f39c12'):p=='unicorn'?E(50,55,13,9,'#f7b6d2'):p=='dragon'?E(50,55,16,9,c)+E(44,53,2,2,'#111')+E(56,53,2,2,'#111'):E(50,54,11,8,'#fff')+E(50,50,4,3,'#111');
 if(S.glass){const g=GL[S.glass][1];s+=`<g fill="none" stroke="${g}" stroke-width="3"><circle cx="40" cy="39" r="9"/><circle cx="60" cy="39" r="9"/><path d="M49 39h2"/></g>`}
 if(S.hat)s+=`<text x="50" y="22" font-size="34" text-anchor="middle">${HATS[S.hat][1]}</text>`;
 return `<svg viewBox="0 -8 100 108" width="100%">${s}</svg>`}
function buyPet(kind,id,price){const k=kind+id;if(price&&!S.items.includes(k)){if(coins()<price)return alert('Pas assez de pièces');S.spent+=price;S.items.push(k)}S[kind]=kind!='pet'&&S[kind]==id?'':id;save();draw()}
const shop0=V.shop;V.shop=()=>shop0()+`<h2>Mascotte</h2><div class="card" style="width:160px;margin:auto">${petSVG()}</div>`+[['pet',PETS],['hat',HATS],['glass',GL]].map(([k,o])=>Object.entries(o).map(([id,[n,,p]])=>`<button class="card row" onclick="buyPet('${k}','${id}',${p})"><span></span><span>${n}</span>${S[k]==id?'✓ Porté':!p||S.items.includes(k+id)?'Choisir':p+' 🪙'}</button>`).join('')).join('')+`<button class="w" onclick="S.showPet=!S.showPet;save();draw()">${S.showPet?'Masquer':'Afficher'} la mascotte</button>`;
const pet=document.createElement('div');pet.id='pet';document.body.append(pet);pet.onclick=()=>pet.animate([{translate:'0 0'},{translate:'0 -40px'},{translate:'0 0'}],500);
const draw0=draw;draw=function(){draw0();pet.hidden=!(view=='play'&&S.showPet);if(!pet.hidden)pet.innerHTML=petSVG()};

/* Jeux */
const start0=start;start=function(){if(!GAMES.includes(S.mode))return start0();if(cards().length<2)return alert('Ajoute au moins 2 mots.');game(S.mode)};
function game(m){const el=document.createElement('div');el.id='game';document.body.append(el);
 const btn=m=='Course'?[['◀︎',-1],['▶︎',1]]:[[{Tour:'Poser',Vaisseau:'Tirer',Boss:'Attaquer'}[m],0]];
 el.innerHTML=`<div class="bar"><button id="x">✕ Quitter</button><button id="re">Rejouer</button></div><canvas></canvas><div class="bar">${btn.map(([t,d])=>`<button data-d="${d}">${t}</button>`).join('')}<button id="w">📖 Mots</button></div>`;
 const cv=el.querySelector('canvas'),g=cv.getContext('2d');let G,raf,last;
 const reset=()=>G={ammo:3,score:0,life:[5,3,2][S.lvl],t:0,x:.5,lane:1,foes:[],shots:[],blocks:[[.5,.45]],boss:100,hero:100,fuel:25,over:0,spawn:0,hit:-9,quiz:0};reset();
 const end=()=>{G.over=1;S.games[m]=Math.max(S.games[m]||0,G.score);save()};
 el.querySelector('#x').onclick=()=>{end();cancelAnimationFrame(raf);el.remove();draw()};el.querySelector('#re').onclick=()=>{end();reset()};
 const moving=()=>.5+.35*Math.sin(G.t*(1.8+G.score*.08));
 el.querySelectorAll('[data-d]').forEach(b=>b.onpointerdown=()=>{const d=+b.dataset.d;if(G.over)return;if(m=='Course')return G.lane=Math.max(0,Math.min(2,G.lane+d));if(G.ammo<1)return;
  if(m=='Vaisseau'){G.ammo--;G.shots.push([G.x,.85])}
  if(m=='Tour'){G.ammo--;const [tx,tw]=G.blocks.at(-1),a=Math.max(tx-tw/2,moving()-tw/2),z=Math.min(tx+tw/2,moving()+tw/2);if(z<=a)return end();G.blocks.push([(a+z)/2,z-a]);G.score++}
  if(m=='Boss'&&G.t-G.hit>.8){G.ammo--;G.hit=G.t;G.boss-=16;if(G.boss<=0){G.score++;G.boss=100}else{G.hero-=8+Math.random()*8|0;if(G.hero<=0)end()}}});
 cv.onpointerdown=cv.onpointermove=e=>G.x=e.offsetX/cv.clientWidth;
 el.querySelector('#w').onclick=()=>quiz();
 function quiz(msg=''){G.quiz=1;el.querySelector('#quiz')?.remove();const list=cards(),c=list[Math.random()*list.length|0],opt=mix([sol(c),...mix([...new Set(list.map(sol))].filter(x=>x!=sol(c))).slice(0,3)]);
  const d=document.createElement('div');d.id='quiz';d.innerHTML=`<div class="m">${esc(msg)}</div><div class="big">${esc(q(c))}</div>`+(S.input=='QCM'?opt.map((o,i)=>`<button class="w" data-o="${i}">${esc(o)}</button>`).join(''):`<input class="w" autocomplete="off" autocapitalize="off" autocorrect="off"><button class="p w" data-v>Valider</button>`)+`<button class="w" data-back>Retour au jeu</button>`;el.append(d);
  const answer=(v,force)=>{const ok=force||[sol(c),...sol(c).split('/')].map(norm).includes(norm(v));if(ok){m=='Course'?G.fuel=Math.min(100,G.fuel+12):G.ammo+=m=='Vaisseau'?2:1;S.xp+=[10,15,20][S.lvl];S.hist[day()]=(S.hist[day()]||0)+1;S.ok[key(c)]=1;save()}const back=d.querySelector('[data-back]');if(ok){d.innerHTML='<div class="big">✅ Gagné !</div>';setTimeout(()=>{if(d.isConnected)quiz()},700)}else{d.innerHTML=`<div class="big">❌ ${esc(sol(c))}</div><button class="w" data-r>J’avais raison</button><button class="p w" data-n>Continuer</button>`;d.append(back);d.querySelector('[data-r]').onclick=()=>answer(v,true);d.querySelector('[data-n]').onclick=()=>quiz();}};
  d.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>answer(opt[b.dataset.o]));const i=d.querySelector('input');if(i){d.querySelector('[data-v]').onclick=()=>answer(i.value);i.onkeydown=e=>e.key=='Enter'&&answer(i.value)}
  d.querySelector('[data-back]').onclick=()=>{d.remove();G.quiz=0}}
 (function loop(now=0){raf=requestAnimationFrame(loop);const dt=Math.min((now-(last||now))/1000,.05);last=now;
  const W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight;
  if(!G.over&&!G.quiz){G.t+=dt;G.spawn-=dt;
   if(m=='Vaisseau'){if(G.spawn<0){G.spawn=1.6;G.foes.push([.1+Math.random()*.8,0])}G.foes.forEach(f=>f[1]+=(.1+G.score*.004)*dt);G.shots.forEach(s=>s[1]-=.9*dt);
    G.shots=G.shots.filter(s=>{const i=G.foes.findIndex(f=>Math.abs(f[0]-s[0])<.08&&Math.abs(f[1]-s[1])<.05);if(i<0)return s[1]>0;G.foes.splice(i,1);G.score++;return false});
    G.foes=G.foes.filter(f=>f[1]<.9||(--G.life,false))}
   if(m=='Course'&&G.fuel>0){G.fuel-=4*dt;G.score=G.t/2|0;if(G.spawn<0){G.spawn=1.1;G.foes.push([Math.random()*3|0,-.1])}G.foes.forEach(f=>f[1]+=.45*dt);G.foes=G.foes.filter(f=>f[0]==G.lane&&f[1]>.76&&f[1]<.9?(--G.life,false):f[1]<1.1)}
   if(G.life<=0)end()}
  const R=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,Math.min(12,w/3,h/3));g.fill()},text=(t,x,y,s=18)=>{g.fillStyle='#fff';g.font=`bold ${s}px -apple-system`;g.textAlign='center';g.fillText(t,x,y)};
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b1030');bg.addColorStop(1,{Tour:'#c0603a',Vaisseau:'#2a1650',Boss:'#4a1a3a',Course:'#14532d'}[m]);g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(m=='Vaisseau'){for(let i=0;i<50;i++)R(i*97%100/100*W,(i*53%100/100+G.t*.05)%1*H,3,3,'#fff8');G.foes.forEach(([x,y])=>text('☄️',x*W,y*H,38));G.shots.forEach(([x,y])=>R(x*W,y*H,6,20,'#ff0'));text('🚀',G.x*W,H*.92,48)}
  if(m=='Course'){R(W/2,H/2,W*.86,H,'#3a3c45');for(let i=0;i<10;i++){const y=(i/10+G.t*.6)%1*H;R(W*.36,y,5,26,'#fff');R(W*.64,y,5,26,'#fff')}const car=(l,y,c)=>{const x=W*(.22+.28*l);R(x,y,48,78,c);R(x,y-14,34,20,'#8ef')};G.foes.forEach(([l,y])=>car(l,y*H,'#f39c12'));car(G.lane,H*.83,'#e33')}
  if(m=='Tour'){const b=G.blocks.slice(-12),o=G.blocks.length-b.length;b.forEach(([x,w],i)=>R(x*W,H-20-i*30,w*W,28,`hsl(${(i+o)*35},70%,55%)`));R(moving()*W,H-20-b.length*30,G.blocks.at(-1)[1]*W,28,'#ffd60a')}
  if(m=='Boss'){const k=G.t-G.hit,dx=k<.35?Math.sin(k/.35*Math.PI)*W*.3:0,shake=k>.18&&k<.55?Math.sin(k*60)*9:0;text('🧙',W*.2+dx,H*.65,70);text('🐉',W*.74+shake,H*.62,130);if(k<.6)text('-16',W*.74,H*.4-k*60,34);R(W*.22,H*.78,G.hero*W*.003,12,'#3d6');R(W*.74,H*.78,G.boss*W*.003,12,'#e44')}
  text(`Score ${G.score} · ${m=='Course'?'⛽️ '+Math.ceil(Math.max(0,G.fuel)):'Ressources '+G.ammo}${m=='Vaisseau'||m=='Course'?' · ❤️ '+G.life:''}`,W/2,28);
  if(G.over)text('Partie terminée · Rejouer',W/2,H/2,24);else if(m=='Course'?G.fuel<=0:G.ammo<1)text('Gagne des ressources avec 📖 Mots',W/2,H/2)})()}
draw();
