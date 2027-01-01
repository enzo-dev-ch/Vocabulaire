S.fx??='';S.shirt??='';S.sessions??=0;S.perfect??=0;S.combo??=0;
document.head.insertAdjacentHTML('beforeend',`<style>
input[type=date],input[type=time]{-webkit-appearance:none;appearance:none;display:block;width:100%;max-width:100%;min-width:0;min-height:48px;text-align:left}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.chips button{border-radius:22px}.on{background:var(--a)!important;color:#fff!important}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:12px}.days input{display:none}.days span{display:grid;place-items:center;min-height:44px;border-radius:12px;border:1px solid #8884}.days input:checked+span{background:var(--a);color:#fff}
.it{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left}h3{margin:18px 4px 8px}summary{font-weight:700;min-height:32px;cursor:pointer}
nav button{font-size:.68rem;padding:8px 0}.bit{position:fixed;z-index:40;pointer-events:none;font-size:22px}
</style>`);
const it=(name,state,on,off)=>`<button class="card it" ${off?'disabled':''} onclick="${on}"><span>${name}</span><b>${state}</b></button>`;
const price=p=>p+' 🪙', has=k=>S.items.includes(k);
function pay(k,p){if(!has(k)){if(coins()<p)return alert('Pas assez de pièces'),false;S.spent+=p;S.items.push(k)}return true}

/* Catalogue complet */
Object.entries({indigo:0,glacier:300,ocean:100,forest:150,rose:200,purple:200,red:250,mint:250,sunset:300,brown:300,gold:800}).forEach(([k,p])=>{if(SHOP[k])SHOP[k][2]=p});
const FX={confetti:['🎉 Confettis',100,['🟥','🟨','🟦','🟩']],fire:['🎆 Feux d’artifice',350,['✨','💥','🎇']],stars:['🌟 Pluie d’étoiles',250,['⭐️','🌟']]};
const LOCK={'Mort subite':250,Tour:150,Course:250,Boss:300,Vaisseau:350};
const open=m=>!LOCK[m]||has('mode'+m)||S.games[m]>0;
Object.assign(BAG,{time:['⏱️ +15 s (Chrono)',50],joker:['🃏 Joker',90]});
HATS.witch=['Chapeau de sorcier','',150];SHOES.skates=['Patins','#7fe0d0',150];
const SHIRT={shirt:['Chemise','#fff',80],tee:['T-shirt','#14a3a3',80]};
const svg3=petSVG;petSVG=function(){let s='';if(S.shirt)s+=`<path d="M30 68Q50 76 70 68L70 86Q50 94 30 86Z" fill="${SHIRT[S.shirt][1]}" stroke="#0005"/>`+(S.shirt=='shirt'?'<path d="M47 72h6l3 13-6 6-6-6z" fill="#d33"/>':'');
 if(S.hat=='witch')s+='<path d="M30 20L52 -8L70 20Z" fill="#6a2fb0"/><path d="M20 21H80" stroke="#6a2fb0" stroke-width="6" stroke-linecap="round"/>';
 if(S.shoes=='skates')s+='<path d="M30 103H50M50 103H70" stroke="#777" stroke-width="3"/>';return svg3().replace('</svg>',s+'</svg>')};

/* Boutique triée */
let tab='Couleurs';
const TABS=['Couleurs','Effets','Modes','Bonus','Consommables','Mascotte'];
const byPrice=(o,i)=>Object.entries(o).sort((a,b)=>a[1][i]-b[1][i]);
function buyFx(k){if(pay('fx'+k,FX[k][1])){S.fx=S.fx==k?'':k;save();draw();if(S.fx)burst()}}
function buyMode(m){if(pay('mode'+m,LOCK[m])){S.mode=m;save();draw()}}
function buyBonus(){if(pay('bonusheart',400)){save();draw()}}
const BODY={
 Couleurs:()=>byPrice(SHOP,2).map(([k,[n,c,p]])=>it(`<span style="color:${c}">●</span> ${n}`,S.theme==k?'✓ Actif':S.own.includes(k)?'Choisir':price(p),`buy('${k}')`,!S.own.includes(k)&&coins()<p)).join(''),
 Effets:()=>byPrice(FX,1).map(([k,[n,p]])=>it(n,S.fx==k?'✓ Actif':has('fx'+k)?'Choisir':price(p),`buyFx('${k}')`)).join(''),
 Modes:()=>Object.entries(LOCK).sort((a,b)=>a[1]-b[1]).map(([m,p])=>it(m,open(m)?'✓ Débloqué':price(p),`buyMode('${m}')`)).join(''),
 Bonus:()=>it('❤️ Une vie en plus, permanente',has('bonusheart')?'✓ Acquis':price(400),'buyBonus()'),
 Consommables:()=>Object.entries(BAG).sort((a,b)=>a[1][1]-b[1][1]).map(([k,[n,p]])=>it(`${n} · ${S.bag[k]||0} en stock`,price(p),`buyBag('${k}')`)).join(''),
 Mascotte:()=>`<div class="card" style="width:170px;margin:0 auto 12px">${petSVG()}</div>`+[['Personnage','pet',PETS],['Chapeaux','hat',HATS],['Lunettes','glass',GL],['Hauts','shirt',SHIRT],['Écharpes','scarf',SCARF],['Chaussures','shoes',SHOES],['Dos','back',BACK],['Accessoires','extra',EXTRA]].map(([t,k,o])=>`<h3>${t}</h3>`+byPrice(o,2).map(([id,[n,,p]])=>it(n,S[k]==id?'✓ Porté':!p||has(k+id)?'Choisir':price(p),`buyPet('${k}','${id}',${p})`)).join('')).join('')
};
V.shop=()=>`<h1>Boutique · ${coins()} 🪙</h1><div class="chips">${TABS.map(t=>`<button class="${t==tab?'on':''}" onclick="tab='${t}';draw()">${t}</button>`).join('')}</div>`+BODY[tab]();

/* Effets, bonus, consommables, suivi */
function burst(){const f=FX[S.fx];if(!f)return;for(let i=0;i<28;i++){const e=document.createElement('div');e.className='bit';e.textContent=f[2][i%f[2].length];document.body.append(e);
 const x=Math.random()*innerWidth,mid=S.fx=='fire';e.style.left=(mid?innerWidth/2:x)+'px';e.style.top=(mid?innerHeight/3:-20)+'px';
 const a=e.animate?.([{transform:'none',opacity:1},{transform:mid?`translate(${Math.cos(i)*180}px,${Math.sin(i)*180}px)`:`translateY(${innerHeight*(.4+Math.random()*.5)}px) rotate(360deg)`,opacity:0}],{duration:1200,easing:'ease-out'});if(a)a.onfinish=()=>e.remove();else e.remove?.()}}
const start4=start;start=function(){if(!open(S.mode)){tab='Modes';alert('Mode à débloquer dans la boutique.');return go('shop')}start4();if(G&&has('bonusheart')&&S.mode!='Mort subite'&&G.life)G.life++;if(G){G.combo=0;G.miss=0}};
const check4=check;check=function(v){if(G.res!=null)return;check4(v);if(G.res){G.combo++;S.combo=Math.max(S.combo,G.combo);burst()}else{G.combo=0;G.miss++}save()};
const right4=right;right=function(){G.miss--;right4();burst()};
const finish4=finish;finish=function(){if(!G.end){S.sessions++;if(!G.miss&&G.xp)S.perfect++}finish4()};
const use4=use;use=function(k){if(k!='time'&&k!='joker')return use4(k);S.bag[k]--;save();if(k=='time'){G.time+=15;draw()}else{const c=G.q[0];check(G.st=='Dictée'?c.a:sol(c))}};

/* Trophées */
const CATS=[['Parties','🎮',()=>S.sessions,[1,10,25,50,100,250]],['Combo','⚡️',()=>S.combo,[5,10,20,30,40,60]],['Jours de suite','🔥',()=>S.streak,[3,7,14,30,60,100,365]],['Sans faute','💎',()=>S.perfect,[1,5,10,25,50]],['Mots appris','👑',learned,[5,25,50,100,250,500]],['Niveau','⬆️',()=>Math.floor(S.xp/100)+1,[2,5,10,20,35,50]],['XP','⭐️',()=>S.xp,[100,500,1000,5000,10000,25000]],
 ['Record Tour','🏗️',()=>S.games.Tour||0,[5,10,15,20,30,40]],['Record Vaisseau','🚀',()=>S.games.Vaisseau||0,[5,15,25,40,60,100]],['Record Boss','🐉',()=>S.games.Boss||0,[1,3,5,10,15,40]],['Record Course','🏎️',()=>S.games.Course||0,[5,15,40,100,300,600]],['Collection','🛍️',()=>S.items.length,[1,5,10,20,35,50]]];
const OLD={'Mots appris':0,XP:1,'Jours de suite':2,'Record Tour':3,'Record Vaisseau':4,'Record Boss':5,'Record Course':6},OG=[[5,25,100],[100,1000,5000],[3,7,30],[5,15,40],[5,15,40],[5,15,40],[5,15,40]];
const done=(n,g)=>S.claimed.includes(n+'|'+g)||(n in OLD&&S.claimed.includes(OLD[n]+'-'+OG[OLD[n]].indexOf(g)));
const opened=new Set();
function claim(id,r){if(S.claimed.includes(id))return;S.claimed.push(id);S.spent-=r;save();draw()}
V.trophy=()=>{let total=0,got=0;const html=CATS.map(([n,ic,f,goals],i)=>{const val=f();let ready=0,mine=0;const rows=goals.map((g,j)=>{const d=done(n,g),r=25*(j+1);total++;if(d){got++;mine++}else if(val>=g)ready++;
  return `<div class="it" style="margin-top:10px"><span style="flex:1">${g}<progress max="${g}" value="${Math.min(val,g)}"></progress></span>&nbsp;${d?'<b>✓</b>':`<button ${val<g?'disabled':''} onclick="claim('${n}|${g}',${r})">+${r} 🪙</button>`}</div>`}).join('');
  return {ready,h:`<details class="card" ${opened.has(i)?'open':''} ontoggle="this.open?opened.add(${i}):opened.delete(${i})"><summary>${ic} ${n} · ${mine}/${goals.length}${ready?` · 🎁 ${ready}`:''}</summary>${rows}</details>`}}).sort((a,b)=>b.ready-a.ready).map(x=>x.h).join('');
 return `<h1>Trophées · ${got}/${total}</h1>`+html};

/* Planning et réglages */
V.plan=()=>`<h1>Planning</h1><div class="card"><b>Objectif par jour</b><select class="w" onchange="S.goalType=this.value;save()">${['réponses','XP','parties','minutes'].map(t=>`<option ${t==S.goalType?'selected':''}>${t}</option>`).join('')}</select><input class="w" type="number" min="1" value="${S.goal}" onchange="S.goal=+this.value||20;save()"></div>
<div class="card"><b>Rappels</b><div class="days">${['MO Lu','TU Ma','WE Me','TH Je','FR Ve','SA Sa','SU Di'].map(x=>{const[k,n]=x.split(' ');return `<label><input type="checkbox" value="${k}"><span>${n}</span></label>`}).join('')}</div><label class="m">Heure</label><input type="time" id="h" value="18:00"><label class="m">Jusqu’au</label><input type="date" id="end" min="${day()}" value="${day(new Date(Date.now()+2592e6))}"><button class="p w" onclick="ics()">Ajouter au calendrier</button></div>`;
function flip(k){S[k]=!S[k];save();draw()}
function reset(){if(confirm('Effacer toute la progression et les listes ?')){localStorage.removeItem('vocab');location.reload()}}
V.set=()=>`<h1>Réglages</h1><h3>Affichage</h3>${it('Décor animé',S.deco?'Activé':'Désactivé',"flip('deco')")}${it('Mascotte',S.showPet?'Affichée':'Masquée',"flip('showPet')")}${it('Inclinaison','Activer','askTilt()')}
<h3>Sauvegarde</h3>${it('Exporter','⬇️','backup()')}<label class="card it">Importer<input type="file" accept=".json" onchange="restore(this.files[0])" style="max-width:60%"></label>${it('Tout effacer','🗑️','reset()')}`;
const list4=V.list;V.list=()=>list4().replace(/<button[^>]*onclick="backup\(\)"[^>]*>[\s\S]*?<\/button>/,'').replace(/<label[^>]*>Importer[\s\S]*?<\/label>/,'');
const home4=V.home;V.home=()=>home4()+it('📊 Statistiques','›',"go('stats')");
const draw4=draw;draw=function(){draw4();$('#n').innerHTML=[['home','🎓','Apprendre'],['list','📖','Ma liste'],['shop','🛒','Boutique'],['trophy','🏆','Trophées'],['plan','📅','Planning'],['set','⚙️','Réglages']].map(([k,i,t])=>`<button onclick="go('${k}')" style="${view==k?'color:var(--a);font-weight:700':''}">${i}<br>${t}</button>`).join('')};
draw();
