/* shop menu: left top = shopkeeper picture (shopkeeper.webp, blank until the file exists), left bottom = selected item + buy,
   right = scrollable item list. Prices are SHOPL in map.js + server.js. Gold (G) is counted by the server, which also checks each purchase. */
let gold=0,shopSel=0,shopOpen=false,buying=0;
/* the server counts gold; it arrives with every snapshot */
function setGold(g){if(g===gold)return;gold=g;if(shopOpen)shopDraw()}
/* tabs: 0 weapons, 1 potions and heals, 2 throwables, 3 gear / key / coin */
let shopTab=0;const shopCat=e=>e[0]==='w'?0:e[0]==='p'||e[0]==='h'?1:e[0]==='g'?2:3;
const shopItem=n=>{const e=SHOPL[n];return{k:e[0],s:e[1],i:e[2],n:1}};
const SHX={en:{t0:'Weapons',t1:'Drinks',t2:'Throw',t3:'Gear',dmg:'Damage',shop:'Shop',only:'SHOP ONLY',safe:'Safe zone',full:'Hold the item you want to replace',drops:'Drops your {a}',have:'You have this or better',bought:'Bought',wait:'...',buy:'Buy',poor:'Not enough G',close:'Close'},
 tr:{t0:'Silah',t1:'İçecek',t2:'Atılan',t3:'Eşya',dmg:'Hasar',shop:'Mağaza',only:'SADECE MAĞAZADA',safe:'Güvenli bölge',full:'Değiştireceğin eşyayı eline al',drops:'{a} yere düşecek',have:'Bu veya daha iyisi sende var',bought:'Satın alındı',wait:'...',buy:'Satın al',poor:'Yetersiz G',close:'Kapat'}};
for(const k in SHX){L[k].shop=SHX[k].shop}
const SX=k=>(SHX[opts.lang]||SHX.en)[k];
/* wooden-shop sounds (snd = tone helper from menu.js), music = shop.mp3 (silent if the file is missing), shopkeeper lines */
const SAY={hi:'ne lazimdi qaqa',buy:['Götür qaqa yaxşı gününə işlət','Buyur qaqa','O zombileri həll elə'],poor:'Qaqa nisyə mal yoxdu üz vurma',tap:['Ə qaqa nə dəyirsən','Dəymə də qaqa','Yaxşı da qaqa, bəsdi'],rich:'Na götür qaqa, 1000 G, bir də dəymə'};
function say(k){const e=$('sh_say');if(!e)return;{const v=SAY[k];e.textContent=Array.isArray(v)?v[Math.random()*v.length|0]:v}e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
const SFX={tick:()=>snd('square',190,130,.045,.07),
 open:()=>{snd('sawtooth',95,55,.4,.05);setTimeout(()=>{snd('triangle',1568,1568,.35,.07);snd('sine',2350,2350,.3,.03)},180)},
 coins:()=>{[0,70,140].forEach((d,i)=>setTimeout(()=>snd('triangle',1300+i*260,1700+i*260,.09,.12),d))},
 poor:()=>{snd('square',160,90,.2,.09)},
 close:()=>snd('sine',130,60,.14,.14),
 creak:()=>snd('sawtooth',60+Math.random()*30,42,.45,.025)};
const shopMus=new Audio('shop.mp3');shopMus.loop=true;shopMus.preload='auto';shopMus.volume=.45;
let musFade=0,shopTimer=0;
function musicOn(){clearInterval(musFade);shopMus.volume=.45;shopMus.muted=muted;const r=shopMus.play();if(r&&r.catch)r.catch(()=>{})}
function musicOff(){clearInterval(musFade);musFade=setInterval(()=>{shopMus.volume=Math.max(0,shopMus.volume-.06);if(shopMus.volume<=0){clearInterval(musFade);shopMus.pause()}},60)}
/* cabin scene behind the shopkeeper (canvas in the top-left box): log walls, window to a snowy night, lantern, shelf, floor.
   The still parts are drawn once per size; only the snow, window glass view and lantern glow are redrawn (about 20 fps, only while the shop is open). */
let cabBg=null,cabRun=0,cabLast=0;
const cabH=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
function cabBox(g,x,y,w,h,f,lw){g.fillStyle=f;g.fillRect(x,y,w,h);if(lw){g.strokeStyle='#1e1209';g.lineWidth=lw;g.strokeRect(x,y,w,h)}}
const cabWin=(W,H)=>{const w=Math.min(W*.3,H*.82),h=Math.min(H*.46,w*.8);return{x:W*.69-w/2,y:H*.4,w,h}};
function cabStatic(W,H,s){const c=document.createElement('canvas');c.width=W*s;c.height=H*s;const g=c.getContext('2d');g.scale(s,s);
 /* log wall */
 const L=Math.max(22,H/6.4);for(let i=0,y=0;y<H;i++,y+=L){const gr=g.createLinearGradient(0,y,0,y+L);gr.addColorStop(0,'#4a2c15');gr.addColorStop(.3,'#8d5c31');gr.addColorStop(.55,'#7a4d27');gr.addColorStop(1,'#33200f');g.fillStyle=gr;g.fillRect(0,y,W,L);
  g.fillStyle='#1c1108';g.fillRect(0,y+L-2,W,2);g.strokeStyle='rgba(30,16,6,.45)';g.lineWidth=1.3;g.beginPath();for(let k=0;k<7;k++){const x=cabH(i,k)*W,yy=y+L*(.22+.56*cabH(k,i));g.moveTo(x,yy);g.quadraticCurveTo(x+22,yy-3,x+30+40*cabH(i+3,k),yy)}g.stroke();
  const kx=W*(.1+.8*cabH(i,9));g.fillStyle='rgba(35,18,6,.7)';g.beginPath();g.ellipse(kx,y+L*.5,6,3.4,0,0,7);g.fill();
  for(const x of[L*.18,W-L*.18]){g.fillStyle='#b98a52';g.beginPath();g.arc(x,y+L/2,L*.44,0,7);g.fill();g.strokeStyle='#2a180a';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(90,52,22,.7)';g.lineWidth=1.2;for(const r of[.28,.14]){g.beginPath();g.arc(x,y+L/2,L*r,0,7);g.stroke()}}}
 /* shelf with jars, top left */
 const sx=W*.07,sy=H*.27,sw=W*.34;cabBox(g,sx,sy,sw,6,'#a9763f',2);for(const x of[sx+10,sx+sw-16])cabBox(g,x,sy+6,6,12,'#6a4220',1.5);
 [['#5fa06a',.06,20],['#c8603a',.22,15],['#4f86c0',.37,24],['#d9a93a',.55,14],['#8a5aa8',.7,19],['#c8c0a8',.85,12]].forEach(([col,u,h])=>{h=h*H/220;const x=sx+sw*u,w=Math.min(14,sw*.1);cabBox(g,x,sy-h,w,h,col,1.6);cabBox(g,x+2,sy-h-4,w-4,4,'#7a5430',1.2);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+2,sy-h+3,2.5,h-6)});
 /* floor boards */
 const fy=H*.87;cabBox(g,0,fy,W,H-fy,'#4a2d15');g.fillStyle='#1e1209';g.fillRect(0,fy,W,3);g.strokeStyle='rgba(20,10,3,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,fy+(H-fy)*.55);g.lineTo(W,fy+(H-fy)*.55);for(let k=-6;k<=6;k++){g.moveTo(W/2+k*W*.09,fy);g.lineTo(W/2+k*W*.14,H)}g.stroke();
 return c}
function cabView(g,W,H,t){const q=cabWin(W,H),{x,y,w,h}=q;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const sky=g.createLinearGradient(0,y,0,y+h);sky.addColorStop(0,'#101d3d');sky.addColorStop(1,'#4a6a93');g.fillStyle=sky;g.fillRect(x,y,w,h);
 for(let i=0;i<22;i++){g.fillStyle='rgba(255,255,255,'+(.35+.45*Math.abs(Math.sin(t*1.3+i)))+')';g.fillRect(x+cabH(i,1)*w,y+cabH(i,2)*h*.55,1.6,1.6)}
 g.fillStyle='rgba(240,245,220,.18)';g.beginPath();g.arc(x+w*.76,y+h*.24,h*.17,0,7);g.fill();g.fillStyle='#f4f1d8';g.beginPath();g.arc(x+w*.76,y+h*.24,h*.1,0,7);g.fill();
 const poly=(P,f)=>{g.fillStyle=f;g.beginPath();P.forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](x+u*w,y+v*h));g.closePath();g.fill()};
 poly([[0,.68],[.2,.42],[.37,.62],[.55,.36],[.8,.66],[.92,.54],[1,.64],[1,1],[0,1]],'#2c4568');poly([[.47,.46],[.55,.36],[.63,.47],[.58,.45],[.54,.49],[.51,.44]],'#dbe8f4');poly([[.14,.5],[.2,.42],[.26,.51],[.2,.49]],'#dbe8f4');
 poly([[0,.8],[.35,.7],[.62,.8],[1,.72],[1,1],[0,1]],'#c3d6e8');
 /* pines: dark forest on the left, snowy on the right */
 for(const[u,v,s,sn]of[[.07,.86,.34,0],[.19,.8,.27,0],[.3,.9,.4,0],[.43,.8,.2,0],[.72,.83,.25,1],[.86,.9,.42,1],[.97,.82,.28,1]])for(let k=0;k<3;k++){const wd=s*(.34-.07*k),by=v-s*.3*k;poly([[u-wd*.75,by],[u,by-s*.46],[u+wd*.75,by]],sn?'#2f5560':'#123027');if(sn)poly([[u-wd*.3,by-s*.27],[u,by-s*.46],[u+wd*.3,by-s*.27],[u,by-s*.31]],'#eef6fb')}
 poly([[0,.94],[.3,.89],[.65,.96],[1,.9],[1,1],[0,1]],'#eef5fb');
 g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<42;i++){const v=(cabH(i,3)+t*(.07+.09*cabH(i,4)))%1,u=(cabH(i,5)+Math.sin(t*.7+i)*.025+1)%1;g.beginPath();g.arc(x+u*w,y+v*h,.8+1.5*cabH(i,6),0,7);g.fill()}
 g.fillStyle='rgba(255,255,255,.07)';poly([[.08,0],[.3,0],[.02,.6],[0,.6],[0,.14]],'rgba(255,255,255,.07)');g.restore();
 /* frame, cross bars, snow and frost, sill, curtains */
 const F=Math.max(6,h*.07);g.strokeStyle='#1e1209';g.lineWidth=F+4;g.strokeRect(x,y,w,h);g.strokeStyle='#a9763f';g.lineWidth=F;g.strokeRect(x,y,w,h);
 cabBox(g,x+w/2-F*.3,y,F*.6,h,'#a9763f',1.5);cabBox(g,x,y+h*.48,w,F*.6,'#a9763f',1.5);
 g.fillStyle='#f4fafd';for(const[a,b]of[[x+F/2,x+w/2-F*.3],[x+w/2+F*.3,x+w-F/2]]){g.beginPath();g.moveTo(a,y+h-F/2);g.lineTo(a,y+h-F*1.7);g.quadraticCurveTo(a+(b-a)*.25,y+h-F*.5,a+(b-a)*.6,y+h-F*.9);g.quadraticCurveTo(a+(b-a)*.85,y+h-F*.6,b,y+h-F*1.2);g.lineTo(b,y+h-F/2);g.fill()}
 cabBox(g,x-F*1.3,y+h+F*.4,w+F*2.6,F,'#c08c50',2);
 for(const s of[-1,1]){const e=s<0?x-F*.7:x+w+F*.7;g.fillStyle='#a8322a';g.strokeStyle='#1e1209';g.lineWidth=2;g.beginPath();g.moveTo(e-s*w*.17,y-F);g.quadraticCurveTo(e-s*w*.12,y+h*.34,e,y+h*.52);g.quadraticCurveTo(e-s*w*.05,y+h*.75,e-s*w*.09,y+h+F*.4);g.lineTo(e+s*F,y+h+F*.4);g.lineTo(e+s*F,y-F);g.closePath();g.fill();g.stroke();cabBox(g,e-s*F*.4-F*.6,y+h*.5,F*1.2,F*.7,'#e0b04a',1.5)}
 cabBox(g,x-F*2.2,y-F*1.6,w+F*4.4,F*.55,'#5a3a1d',1.5)}
function cabDraw(){const c=$('sh_cab');if(!c)return;const W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;const s=Math.min(devicePixelRatio||1,2);
 if(!cabBg||cabBg.W!==W||cabBg.H!==H){c.width=W*s;c.height=H*s;cabBg={W,H,c:cabStatic(W,H,s)}}
 const g=c.getContext('2d'),t=performance.now()/1000;g.setTransform(1,0,0,1,0,0);g.drawImage(cabBg.c,0,0);g.setTransform(s,0,0,s,0,0);cabView(g,W,H,t);
 /* hanging lantern with a flickering warm light */
 const lx=W*.48,ly=H*.2,f=.92+.05*Math.sin(t*9)+.03*Math.sin(t*23);const gl=g.createRadialGradient(lx,ly,3,lx,ly,H*.85*f);gl.addColorStop(0,'rgba(255,190,80,.5)');gl.addColorStop(.4,'rgba(255,150,50,.16)');gl.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
 g.strokeStyle='#17100a';g.lineWidth=2;g.beginPath();g.moveTo(lx,0);g.lineTo(lx,ly-13);g.stroke();cabBox(g,lx-9,ly-13,18,5,'#3a3d44',1.5);cabBox(g,lx-7,ly-8,14,17,'#ffcf5a',1.8);g.fillStyle='#fff6c8';g.beginPath();g.ellipse(lx,ly+2,2.6,5*f,0,0,7);g.fill();cabBox(g,lx-1,ly-8,2,17,'#3a3d44');cabBox(g,lx-9,ly+9,18,4,'#3a3d44',1.5);
 const vg=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.68);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,W,H)}
function cabLoop(n){if(!shopOpen){cabRun=0;return}if(n-cabLast>50){cabLast=n;cabDraw()}cabRun=requestAnimationFrame(cabLoop)}
function cabStart(){if(!cabRun)cabRun=requestAnimationFrame(cabLoop)}
const shopEl=document.createElement('div');shopEl.id='shop';
shopEl.innerHTML='<div class="shw"><div class="shh"><b id="sh_t"></b><span id="sh_g"></span><button id="sh_x"></button></div><div class="shg"><div class="shb" id="sh_view"><canvas id="sh_cab"></canvas><img id="sh_keep" alt="" hidden><div id="sh_say" hidden>ne lazimdi qaqa</div></div><div class="shb" id="sh_info"><img id="sh_ic" alt=""><div><b id="sh_n"></b><p id="sh_d"></p></div><button id="sh_buy"></button></div><div id="sh_right"><div id="sh_tabs"></div><div class="shb" id="sh_list"></div></div></div></div>';
document.body.appendChild(shopEl);
const nearShop=()=>!!p&&!paused&&inside(p,SHOP);
/* where a bought item goes. how: 'gear' vest/shoes slot, 'add' stack or free slot, 'swap' replaces the held slot. old = item that drops. */
function buyPlan(it){if(it.k==='o')return p.coins.includes(it.i)?{no:'have'}:{how:'coin'};if(it.k==='a'||it.k==='f'){const old=p[it.k==='a'?'armor':'shoes'];return old&&old.s>=it.s?{no:'have'}:{how:'gear',old}}
 if(roomFor(it)>=1)return{how:'add'};
 return p.sel>=0&&p.inv[p.sel]?{how:'swap',at:p.sel,old:p.inv[p.sel]}:{no:'full'}}
const dropped=q=>sendWS({t:'drop',k:q.k,s:q.s,i:q.i|0,n:q.n||1});
function gotBought(m){const it=m.it;buying=0;setGold(m.g);if(!p||paused){return}
 const pl=buyPlan(it);
 if(pl.no)dropped(it);/* inventory changed while waiting: the paid item goes on the ground */
 else if(pl.how==='gear'){p[it.k==='a'?'armor':'shoes']={k:it.k,s:it.s,i:0,n:1};if(pl.old)dropped(pl.old);renderInv()}
 else if(pl.how==='coin'){p.coins.push(it.i);stashSync();renderInv()}
 else if(pl.how==='add')addItem(it);
 else{dropped(pl.old);p.inv[pl.at]={k:it.k,s:it.s,i:it.i,n:1};renderInv()}
 SFX.coins();say('buy');toast(SX('bought')+': '+inm(it));if(shopOpen)shopDraw()}
function buyDone(){buying=0;if(shopOpen)shopDraw()}
function buy(){const it=shopItem(shopSel);if(!nearShop()||performance.now()-buying<2000)return;if(gold<SHOPL[shopSel][3]){SFX.poor();say('poor');return}if(buyPlan(it).no){SFX.poor();return}
 buying=performance.now();sendWS({t:'buy',n:shopSel});shopDraw();setTimeout(()=>{if(shopOpen)shopDraw()},2100)}
const shopStars=it=>it.k==='a'||it.k==='f'||it.k==='o'?'':stars(it.s)+' ';
/* shop-only items: what they do (shown under the price) */
const SHOD={en:{p3:'Heals 80 HP over 20s',p4:'Half damage for 15s',g6:'Freezes zombies for 4s (not bosses)',g7:'7 shells after 2s. Stand clear!',p5:'Fast legs for 60s',p6:'+20% damage for 60s',p7:'Full health at once',p8:'90s: no slows, blizzard cannot hurt',p9:'90s: double gold from kills',p10:'60s: reload 40% faster',p11:'60s: each kill heals 6',w27:'75 dmg, stuns zombies',w28:'95 dmg, pierces a line',w29:'24 dmg, jumps to 3 more',w30:'140 dmg explosion'},
 tr:{p3:'20 sn boyunca 80 can verir',p4:'15 sn yarı hasar',g6:'Zombileri 4 sn dondurur (boss hariç)',g7:'2 sn sonra 7 top mermisi. Uzak dur!',p5:'60 sn hızlı koşu',p6:'60 sn +%20 hasar',p7:'Anında tam can',p8:'90 sn: yavaşlama yok, tipi vurmaz',p9:'90 sn: öldürmeden 2x altın',p10:'60 sn: %40 hızlı şarjör',p11:'60 sn: her öldürme 6 can',w27:'75 hasar, sersemletir',w28:'95 hasar, sırayı deler',w29:'24 hasar, 3 hedefe daha sıçrar',w30:'140 hasarlı patlama'}};
const shopOnly=it=>it.k==='o'?TX('om'+it.i+'d'):(SHOD.en[it.k+it.i]&&(it.k==='p'||it.k==='g'||it.k==='w'))?(SHOD[opts.lang]||SHOD.en)[it.k+it.i]:'';
const shopInfo=it=>shopOnly(it)||(it.k==='w'?SX('dmg')+' '+WP[it.i].d+(WP[it.i].pel>1?' x'+WP[it.i].pel:''):'')||(it.k==='a'?'-'+(it.s-1)*12.5+'%':it.k==='f'?'+'+(it.s-1)*12.5+'% '+TX('spdw'):'');
function shopPick(i){shopSel=i;SFX.tick();say(gold<SHOPL[i][3]?'poor':'hi');shopDraw()}
function shopDraw(){if(!p)return;const it=shopItem(shopSel),pr=SHOPL[shopSel][3],pl=buyPlan(it),wait=performance.now()-buying<2000;
 $('sh_t').textContent=SX('shop');$('sh_g').textContent=gold+' G';$('sh_x').textContent=SX('close');
 $('sh_ic').src=iconUrl(it);$('sh_ic').style.background=it.k==='w'?'#cdb78e':'';/* dark guns need a light box */$('sh_n').textContent=shopStars(it)+inm(it);
 $('sh_d').textContent=[pr+' G',shopInfo(it),pl.old&&!pl.no?SX('drops').replace('{a}',inm(pl.old)):''].filter(Boolean).join(' · ');
 $('sh_d').style.cssText=it.k==='o'?'font-size:11px;line-height:1.2':'';/* long coin text */
 const b=$('sh_buy');b.textContent=wait?SX('wait'):pl.no?SX(pl.no):gold<pr?SX('poor'):SX('buy');b.disabled=wait||!!pl.no;b.classList.toggle('poor',gold<pr);
 [...$('sh_tabs').children].forEach((e,i)=>{e.textContent=SX('t'+i);e.classList.toggle('sel',i===shopTab)});
 [...$('sh_list').children].forEach((e,i)=>{const q=shopItem(i);e.style.display=shopCat(SHOPL[i])===shopTab?'':'none';e.classList.toggle('wpn',q.k==='w');e.classList.toggle('sel',i===shopSel);e.style.borderLeftColor=IC[q.s];
  setH(e,'<i><img src="'+iconUrl(q)+'" alt=""></i><span>'+esc(inm(q))+(q.k==='a'||q.k==='f'||q.k==='o'?'':'<small style="color:'+IC[q.s]+'">'+stars(q.s)+'</small>')+(shopOnly(q)?'<em>'+SX('only')+'</em>':'')+'</span><b>'+SHOPL[i][3]+' G</b>')})}
/* 'click' (not pointerdown) so that swiping the list scrolls it without selecting */
SHOPL.forEach((e,i)=>{const el=document.createElement('button');el.className='shi';el.onclick=()=>shopPick(i);$('sh_list').appendChild(el)});
for(let t=0;t<4;t++){const el=document.createElement('button');el.onclick=()=>{shopTab=t;$('sh_list').scrollTop=0;shopPick(SHOPL.findIndex(e=>shopCat(e)===t))};$('sh_tabs').appendChild(el)}
/* Buy only counts if the press STARTED on it: the tap that opens the shop (on the Shop button) otherwise 'clicks' Buy underneath */
let buyArmed=false;$('sh_buy').onpointerdown=()=>{buyArmed=true};
$('sh_buy').onclick=()=>{if(buyArmed)buy();buyArmed=false};
/* shopkeeper picture: shown only if shopkeeper.webp loads */
{const k=$('sh_keep');k.onload=()=>{k.hidden=false;$('sh_say').hidden=false};k.src='shopkeeper.webp'}
$('sh_view').onclick=()=>{if(!shopOpen)return;sendWS({t:'keep'});SFX.tick()};
function openShop(){if(!nearShop())return;if(shopCat(SHOPL[shopSel])!==shopTab)shopSel=SHOPL.findIndex(e=>shopCat(e)===shopTab);shopOpen=true;buyArmed=false;
 /* let go of both sticks so the player stops moving and firing */
 CH=null;for(const k of['l','r'])st[k].id=null;for(const k in K)K[k]=0;
 shopEl.classList.add('open');shopDraw();cabStart();SFX.open();say('hi');musicOn();
 clearInterval(shopTimer);shopTimer=setInterval(()=>{shopMus.muted=muted;if(Math.random()<.25)SFX.creak()},3000)}
function closeShop(){if(shopOpen)SFX.close();shopOpen=false;shopEl.classList.remove('open');clearInterval(shopTimer);musicOff()}
$('sh_x').onclick=closeShop;
function shopUI(){if(shopOpen&&!nearShop())closeShop()}
function drawShopSign(){const S=SHOP,cx=S.x+S.w/2,cy=S.y+S.h/2,o=p&&inside(p,S);
 ctx.save();
 if(o)drawShopNpc();ctx.textAlign='center';ctx.textBaseline='middle';
 if(o){ctx.fillStyle='#7a5a2a';ctx.fillRect(cx-70,S.y+28,140,26);ctx.strokeStyle='#14160f';ctx.lineWidth=3;ctx.strokeRect(cx-70,S.y+28,140,26);
  ctx.fillStyle='#ffe08a';ctx.font='700 13px "Chakra Petch",sans-serif';ctx.fillText(SX('safe'),cx,S.y+41)}
 else{ctx.fillStyle='#14160f';ctx.fillRect(cx-74,cy-24,148,48);ctx.strokeStyle='#ffcc33';ctx.lineWidth=4;ctx.strokeRect(cx-74,cy-24,148,48);
  ctx.fillStyle='#ffcc33';ctx.font='700 24px "Chakra Petch",sans-serif';ctx.fillText(SX('shop').toUpperCase(),cx,cy+1)}
 ctx.restore()}

/* shopkeeper NPC (timu.webp, circular) behind a counter nobody can walk through */
const NPCI=new Image();NPCI.src='timu.webp';
const shopBox=()=>({x:SHOP.x+SHOP.w/2-70,y:SHOP.y+SHOP.h-92,w:140,h:28});
function shopBlock(o,r){const b=shopBox();if(!o||o.x<b.x-r-2||o.x>b.x+b.w+r+2||o.y<b.y-r-2||o.y>b.y+b.h+r+2)return;
 const cx=Math.max(b.x,Math.min(o.x,b.x+b.w)),cy=Math.max(b.y,Math.min(o.y,b.y+b.h));let dx=o.x-cx,dy=o.y-cy,d=Math.hypot(dx,dy);
 if(d>=r)return;
 if(d<.001){const l=o.x-b.x,rr=b.x+b.w-o.x,t=o.y-b.y,bo=b.y+b.h-o.y,m=Math.min(l,rr,t,bo);
  if(m===t)o.y=b.y-r;else if(m===bo)o.y=b.y+b.h+r;else if(m===l)o.x=b.x-r;else o.x=b.x+b.w+r;return}
 o.x=cx+dx/d*r;o.y=cy+dy/d*r}
function drawShopNpc(){const b=shopBox(),nx=b.x+b.w/2,t=performance.now()/1000,bob=Math.sin(t*2)*1.5,ny=b.y+b.h+16+bob;
 ctx.save();
 ctx.fillStyle='#8a6a1e';ctx.strokeStyle='#14160f';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(nx,ny+6,26,15,0,0,TAU);ctx.fill();ctx.stroke();
 ctx.save();ctx.beginPath();ctx.arc(nx,ny-2,19,0,TAU);ctx.clip();ctx.fillStyle='#d9b38c';ctx.fillRect(nx-20,ny-22,40,40);
 if(NPCI.complete&&NPCI.naturalWidth)ctx.drawImage(NPCI,nx-19,ny-21,38,38);ctx.restore();
 ctx.strokeStyle='#14160f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(nx,ny-2,19,0,TAU);ctx.stroke();
 ctx.fillStyle='#d9b38c';for(const s of[-1,1]){ctx.beginPath();ctx.arc(nx+s*(22+Math.sin(t*2+s)*2),b.y+b.h-3,6,0,TAU);ctx.fill();ctx.stroke()}
 ctx.fillStyle='#7a5a2a';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeRect(b.x,b.y,b.w,b.h);
 ctx.fillStyle='#9a7436';ctx.fillRect(b.x+4,b.y+4,b.w-8,8);
 ctx.restore()}
