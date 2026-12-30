S.lists??={};S.list??='Liste 1';S.bag??={};S.scarf??='';S.shoes??='';
document.head.insertAdjacentHTML('beforeend',`<style>
.play{display:flex;flex-direction:column;justify-content:center;min-height:calc(var(--vh,100vh) - 230px)}.play.typing{justify-content:flex-end}
#sheet{position:fixed;inset:0;background:#0008;z-index:30;display:flex;align-items:flex-end}#sheet>div{background:var(--c);width:100%;max-height:90%;overflow:auto;padding:20px;border-radius:24px 24px 0 0}
#sheet textarea{min-height:90px}
#pet svg{animation:bob .45s ease-in-out infinite alternate;transform-origin:50% 100%}
#pet ellipse[fill="#111"]{animation:blink 3.5s infinite;transform-box:fill-box;transform-origin:center}
#pet ellipse[cy="94"]{animation:step .3s infinite alternate}#pet ellipse[cy="94"]+ellipse[cy="94"]{animation-delay:-.3s}
#pet[data-a]:not([data-a="walk"]){animation-play-state:paused}
#pet[data-a="jump"] svg{animation:jump .7s infinite}#pet[data-a="dance"] svg{animation:dance .6s infinite}#pet[data-a="sleep"] svg{animation:sleep 2s infinite alternate}#pet[data-a="spin"] svg{animation:spin 1.2s infinite}
#pet::before{position:absolute;top:-22px;left:30px;font-size:24px;white-space:nowrap}
#pet[data-a="hello"]::before{content:'Salut ! 👋';font-size:15px}#pet[data-a="sleep"]::before{content:'💤'}#pet[data-a="eat"]::before{content:'🍪';top:40px;left:72px;animation:eat 4s forwards}#pet[data-a="dance"]::before{content:'🎵'}#pet[data-a="jump"]::before{content:'⭐️'}
@keyframes bob{to{transform:translateY(-4px)}}@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes step{to{transform:translateY(-5px)}}
@keyframes jump{50%{transform:translateY(-28px) scale(.95,1.08)}}@keyframes dance{25%{transform:rotate(-16deg)}75%{transform:rotate(16deg)}}@keyframes sleep{from{transform:rotate(-10deg) scale(1,.88)}to{transform:rotate(-10deg) scale(1,.94)}}@keyframes spin{to{transform:rotateY(360deg)}}@keyframes eat{to{opacity:0;transform:scale(.2) translateX(-60px)}}
.snow .card{position:relative}.snow .card:not(.clean)::before{content:'';position:absolute;left:12px;right:12px;top:-4px;height:14px;background:radial-gradient(circle at 10px 12px,#d8ebff 11px,#0000 12px) 0 0/22px 14px;transform-origin:bottom;animation:pile 90s linear both;animation-delay:var(--d);pointer-events:none}
@keyframes pile{from{transform:scaleY(.1)}to{transform:scaleY(1)}}
</style>`);
const vv=()=>document.documentElement.style.setProperty('--vh',(window.visualViewport?.height||innerHeight)+'px');window.visualViewport?.addEventListener('resize',vv);vv();

/* Prompt : copie directe au toucher */
copy=function(){const d=document.createElement('div');d.id='sheet';d.innerHTML=`<div><b>Prompt photo → liste</b><textarea class="w" id="pc" placeholder="Tes commentaires (facultatif)"></textarea><textarea class="w" id="pt" readonly></textarea><button class="p w" id="pb">Copier</button><button class="w" id="ps">Partager</button><button class="w" id="px">Fermer</button></div>`;document.body.append(d);
 const t=d.querySelector('#pt'),c=d.querySelector('#pc'),b=d.querySelector('#pb'),set=()=>t.value=PROMPT+(c.value||'aucun');c.oninput=set;set();
 b.onclick=async()=>{try{await navigator.clipboard.writeText(t.value);b.textContent='Copié ✓'}catch(e){t.focus();t.setSelectionRange(0,t.value.length);b.textContent=document.execCommand('copy')?'Copié ✓':'Texte sélectionné : touche « Copier »'}};
 d.querySelector('#ps').onclick=()=>navigator.share?.({text:t.value}).catch(()=>{});d.querySelector('#px').onclick=()=>d.remove()};

/* Bonne réponse : passage automatique */
const reward1=reward;reward=function(){reward1();const g=G;setTimeout(()=>{if(G===g&&view=='play'&&g.res)next()},800)};
const BAG={life:['❤️ Vie',40],clue:['💡 Indice',30],double:['✖️2 XP',80]};
const play1=V.play;V.play=()=>{let h=play1();if(G.end)return h;if(G.res)h=h.replace('<button class="p w" onclick="next()">Continuer</button>','');
 const typing=['Écriture','Indices','Dictée','Lettres mêlées'].includes(G.st);if(typing&&G.res)h+='<input id="keep" style="opacity:0;height:1px;min-height:0;padding:0;border:0">';
 const items=G.res==null?Object.entries(BAG).filter(([k])=>S.bag[k]).map(([k,[n]])=>`<button onclick="use('${k}')">${n} (${S.bag[k]})</button>`).join(''):'';
 return `<div class="play ${typing?'typing':''}">${h}<div class="bar">${items}</div></div>`};
function use(k){S.bag[k]--;if(k=='life')G.life++;if(k=='double')G.boost=1;save();if(k=='clue'){const a=G.st=='Dictée'?G.q[0].a:sol(G.q[0]);alert(a.slice(0,Math.ceil(a.length/2))+'…')}draw()}
const reward2=reward;reward=function(){const x=G.xp;reward2();if(G.boost){const b=G.xp-x;G.xp+=b;S.xp+=b;save()}};

/* Listes multiples et recherche */
const list1=V.list;V.list=()=>{S.lists[S.list]=S.text;return `<div class="card"><select class="w" onchange="pick(this.value)">${Object.keys(S.lists).map(n=>`<option ${n==S.list?'selected':''}>${esc(n)}</option>`).join('')}</select><div class="g" style="margin-top:8px"><button onclick="addList()">Nouvelle liste</button><button onclick="delList()">Supprimer</button></div></div>`+list1()+`<input class="w" placeholder="Chercher un mot" oninput="find(this.value)"><div id="found"></div>`};
function pick(n){S.lists[S.list]=S.text;S.list=n;S.text=S.lists[n]||'';save();draw()}
function addList(){const n=prompt('Nom de la liste')?.trim();if(!n)return;S.lists[S.list]=S.text;S.lists[n]??='';pick(n)}
function delList(){if(Object.keys(S.lists).length<2||!confirm('Supprimer '+S.list+' ?'))return;delete S.lists[S.list];S.list=Object.keys(S.lists)[0];S.text=S.lists[S.list];save();draw()}
function find(v){const w=norm(v);$('#found').innerHTML=w?cards().filter(c=>norm(c.a+' '+c.b).includes(w)).slice(0,20).map(c=>`<div class="card">${esc(c.a)} = ${esc(c.b)}</div>`).join(''):''}

/* Consommables et habits */
const SCARF={red:['Écharpe rouge','#e33',80],blue:['Écharpe bleue','#27f',80]},SHOES={sneak:['Baskets','#fff',90],boots:['Bottes','#7a4a21',120]};
Object.assign(HATS,{grad:['Diplômé','🎓',150],straw:['Chapeau d’été','👒',100],helmet:['Casque','⛑️',130]});
const svg1=petSVG;petSVG=function(){let s='';if(S.scarf)s+=`<path d="M28 62Q50 76 72 62M62 68L66 86" stroke="${SCARF[S.scarf][1]}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 if(S.shoes)s+=[40,60].map(x=>`<rect x="${x-11}" y="${S.shoes=='boots'?84:90}" width="22" height="${S.shoes=='boots'?15:9}" rx="5" fill="${SHOES[S.shoes][1]}" stroke="#0006"/>`).join('');return svg1().replace('</svg>',s+'</svg>')};
function buyBag(k){if(coins()<BAG[k][1])return alert('Pas assez de pièces');S.spent+=BAG[k][1];S.bag[k]=(S.bag[k]||0)+1;save();draw()}
const shop1=V.shop;V.shop=()=>shop1()+[['scarf',SCARF],['shoes',SHOES]].map(([k,o])=>Object.entries(o).map(([id,[n,,p]])=>`<button class="card row" onclick="buyPet('${k}','${id}',${p})"><span></span><span>${n}</span>${S[k]==id?'✓':S.items.includes(k+id)?'Choisir':p+' 🪙'}</button>`).join('')).join('')+`<h2>Consommables</h2>`+Object.entries(BAG).map(([k,[n,p]])=>`<button class="card row" onclick="buyBag('${k}')"><span></span><span>${n} · tu en as ${S.bag[k]||0}</span>${p} 🪙</button>`).join('');

/* Mascotte vivante et neige sur les cartes */
const ACTS=['walk','hello','walk','jump','walk','eat','walk','dance','walk','sleep','walk','spin'];let act=0;
const setAct=a=>{const p=$('#pet');if(p?.setAttribute)p.setAttribute('data-a',a)};
setInterval(()=>setAct(ACTS[++act%ACTS.length]),4000);
const t0=Date.now(),draw1=draw;draw=function(){draw1();document.documentElement.classList.toggle('snow',S.theme=='glacier'&&view=='home');document.documentElement.style.setProperty('--d',-(Date.now()-t0)/1000+'s');$('#keep')?.focus()};
addEventListener('pointerdown',e=>e.target.closest?.('.card')?.classList.add('clean'));
