// Ashfall game server: shared zombies, loot and multiplayer. No accounts: players just pick a name.
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const WS=6400,TAU=Math.PI*2,PORT=process.env.PORT||3000;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* four regions: 1 grasslands (top left, spawn), 2 desert (top right), 3 dense forest (bottom left), 4 snow land (bottom right) */
const zoneAt=(x,y)=>x<WS/2?(y<WS/2?1:3):(y<WS/2?2:4);
const ZN=['','Outskirts','Midlands','The Core'],RF=['#7a5c4a','#5f6b73','#6b5d78','#8a7a55','#4f6a5a'];
/* fire against snow: ice zombies (16), yetis (17), snowball zombies (18) and anything standing in the snow take double; the Yeti King (21) x1.5 */
const snowMul=z=>z.kd===21?1.5:(z.kd>=16&&z.kd<=18)||z.kd===22||zoneAt(z.x,z.y)===4?2:1;
const WP=[{nm:'Fists',st:0,me:1,d:10,rate:.5,rg:44,arc:.9},{nm:'Pistol',st:1,d:22,rate:.4,pel:1,spr:.04,rg:480},{nm:'SMG',st:2,d:13,rate:.11,pel:1,spr:.14,rg:420},{nm:'Shotgun',st:3,d:16,rate:.75,pel:8,spr:.09,gs:1,fo:1,pi:50,rg:300},{nm:'Rifle',st:4,d:42,rate:.36,pel:1,spr:.02,rg:640,sp:1250},{nm:'Plasma gun',st:5,d:28,rate:.07,pel:1,spr:.06,rg:560},{nm:'Crowbar',st:1,me:1,d:22,rate:.55,rg:58,arc:1},{nm:'Sword',st:2,me:1,d:34,rate:.45,rg:80,arc:1.4},{nm:'SCAR',st:3,d:21,rate:.14,pel:1,spr:.05,rg:520,sp:900},{nm:'Handcannon',st:4,d:90,rate:.75,pel:1,spr:.015,fo:1,pn:1,rg:600,sp:1500},{nm:'Minigun',st:5,d:20,rate:.24,ramp:[.24,.04,2.5],pel:1,spr:.13,rg:520,sp:800},{nm:'Fire Axe',st:3,me:1,d:55,rate:.7,rg:76,arc:1.3},{nm:'Katana',st:4,me:1,d:40,rate:.3,rg:94,arc:1.1},{nm:'Chainsaw',st:5,me:1,lo:1,d:14,rate:.07,rg:68,arc:1},{nm:'Revolver',st:1,d:34,rate:.5,pel:1,spr:.03,rg:500,sp:800},{nm:'Carbine',st:2,d:18,rate:.2,pel:1,spr:.04,rg:520,sp:850},{nm:'Crossbow',st:3,d:75,rate:.9,pel:1,spr:.01,pn:2,pf:.7,rg:650,sp:1100},{nm:'Sniper',st:4,d:115,rate:1.05,pel:1,spr:.004,pn:3,rg:1000,sp:3400},{nm:'Laser Cannon',st:5,beam:1,d:55,rate:.55,pel:1,rg:1000},{nm:'MP40',st:4,d:15,rate:.085,pel:1,spr:.06,rg:460,sp:950},{nm:'Wyrmfang',st:6,d:48,rate:.16,pel:3,spr:.07,pn:3,pf:.85,rg:720,sp:1300},{nm:'Flamethrower',st:5,d:10,rate:.05,pel:1,spr:.32,pn:9,pf:.92,rg:200,sp:520,fire:1},{nm:'Baseball Bat',st:1,me:1,d:20,rate:.5,rg:62,arc:1.1},{nm:'Hunting Bow',st:2,d:32,rate:.55,pel:1,spr:.01,pn:1,pf:.8,rg:560,sp:1000},{nm:'Nurlan dur Tullan',st:6,d:34,rate:.9,pel:1,spr:.03,fo:1,rg:260,sp:850,nd:1,bm:1,bn:16,br:190,bp:1,fu:.2},{nm:'Bone Club',st:6,me:1,chg:2.2,d:45,d2:420,rg:125,rg2:170,arc:1.1,arc2:1.6,rate:1},{nm:'Ice Shotgun',st:6,d:32,rate:.4,pel:9,spr:.09,gs:1,fo:1,pi:50,rg:320,ice:1},{nm:'War Hammer',st:4,me:1,d:75,rate:.95,rg:78,arc:1.2,stn:.9},{nm:'Harpoon Gun',st:4,d:95,rate:.85,pel:1,spr:.008,pn:8,pf:.9,rg:700,sp:850},{nm:'Tesla Gun',st:5,d:24,rate:.22,pel:1,spr:.03,rg:430,sp:1400,tz:1},{nm:'Rocket Launcher',st:5,d:140,rate:1.1,pel:1,spr:.01,rg:560,sp:620,rk:115}];
const WBS=[null,[1,6,14,22],[2,7,15,23],[3,8,11,16],[4,9,12,17,19],[5,10,13,18,21],[20]];
const sprd=w=>{if(w.gs){let u=0;while(!u)u=Math.random();return Math.max(-.3,Math.min(.3,Math.sqrt(-2*Math.log(u))*Math.cos(TAU*Math.random())*w.spr))}return(Math.random()-.5)*w.spr*2};
const HL=['','Bandage','Painkillers','Medkit','Trauma kit','Surgery kit'],WT=[0,[60,30,9,1,0],[22,38,26,12,2],[4,16,32,32,16],[0,6,24,38,32]];
const bl=[],walls=[],trees=[],R0=rng(7);
function mkWalls(x,y,w,h,doors,inner){const t=10,G=48,ws=[];
 const line=(o,fx,from,to,gaps)=>{const gs=gaps.slice().sort((a,b)=>a-b);let cur=from;const add=(s,e)=>{if(e-s>1)ws.push(o==='h'?{x:s,y:fx,w:e-s,h:t}:{x:fx,y:s,w:t,h:e-s})};for(const g of gs){add(cur,g-G/2);cur=g+G/2}add(cur,to)};
 const dd=s=>doors.filter(d=>d.s===s).map(d=>s==='t'||s==='b'?x+w*d.f:y+h*d.f);
 line('h',y,x,x+w,dd('t'));line('h',y+h-t,x,x+w,dd('b'));line('v',x,y,y+h,dd('l'));line('v',x+w-t,y,y+h,dd('r'));
 for(const n of inner){if(n.o==='h')line('h',y+h*n.f-t/2,x+w*n.a,x+w*n.z,n.g.map(g=>x+w*g));else line('v',x+w*n.f-t/2,y+h*n.a,y+h*n.z,n.g.map(g=>y+h*g))}
 return ws}
const absDoors=(x,y,w,h,doors)=>doors.map(d=>d.s==='b'?{x:x+w*d.f,y:y+h,r:0}:d.s==='t'?{x:x+w*d.f,y,r:Math.PI}:d.s==='l'?{x,y:y+h*d.f,r:Math.PI/2}:{x:x+w,y:y+h*d.f,r:-Math.PI/2});
/* shaped buildings: every X is a square room, rooms are joined by doorways */
function mkCells(x0,y0,S,rows){const t=10,G=48,ws=[],dr=[],cells=[],cs=new Set(),bd=[];
 rows.forEach((s,r)=>[...s].forEach((ch,c)=>{if(ch==='X'){cells.push([r,c]);cs.add(r*20+c)}}));
 const has=(r,c)=>cs.has(r*20+c);
 const vseg=(X,Y,gap)=>{if(gap){ws.push({x:X,y:Y,w:t,h:(S-G)/2});ws.push({x:X,y:Y+(S+G)/2,w:t,h:(S-G)/2})}else ws.push({x:X,y:Y,w:t,h:S})};
 const hseg=(X,Y,gap)=>{if(gap){ws.push({x:X,y:Y,w:(S-G)/2,h:t});ws.push({x:X+(S+G)/2,y:Y,w:(S-G)/2,h:t})}else ws.push({x:X,y:Y,w:S,h:t})};
 for(const[r,c]of cells){
  if(has(r,c+1))vseg(x0+(c+1)*S-t/2,y0+r*S,true);
  if(has(r+1,c))hseg(x0+c*S,y0+(r+1)*S-t/2,true);
  if(!has(r,c-1))bd.push(['l',r,c]);if(!has(r,c+1))bd.push(['r',r,c]);if(!has(r-1,c))bd.push(['t',r,c]);if(!has(r+1,c))bd.push(['b',r,c])}
 const n=Math.max(3,Math.round(bd.length/5)),dset=new Set();for(let k=0;k<n;k++)dset.add(Math.floor((k+.5)*bd.length/n));
 bd.forEach(([s,r,c],i)=>{const g=dset.has(i),X=x0+c*S,Y=y0+r*S;
  if(s==='l'){vseg(X,Y,g);if(g)dr.push({x:X,y:Y+S/2,r:Math.PI/2})}
  else if(s==='r'){vseg(X+S-t,Y,g);if(g)dr.push({x:X+S,y:Y+S/2,r:-Math.PI/2})}
  else if(s==='t'){hseg(X,Y,g);if(g)dr.push({x:X+S/2,y:Y,r:Math.PI})}
  else{hseg(X,Y+S-t,g);if(g)dr.push({x:X+S/2,y:Y+S,r:0})}});
 return{ws,dr,cells,cs}}
const SHAPES=[{t:6,rows:['...XX','XXXX.','...XX']},{t:7,rows:['.XX..','XXXXX','...XX']},{t:8,rows:['X...','X...','X...','XXXX']},{t:9,rows:['X...X','X...X','XXXXX']}];
const BIG=[
 {t:4,w:[400,440],h:[330,370],lb:.3,doors:[{s:'b',f:.25},{s:'b',f:.75},{s:'t',f:.25},{s:'r',f:.5}],inner:[{o:'v',f:.5,a:0,z:1,g:[.3,.75]},{o:'h',f:.5,a:0,z:.5,g:[.25]}],cr:[[.25,.25],[.25,.75],[.75,.25],[.75,.75],[.88,.2],[.1,.88]]},
 {t:5,w:[440,480],h:[330,360],lb:.2,doors:[{s:'l',f:.5},{s:'r',f:.5},{s:'b',f:.5},{s:'t',f:.5}],inner:[{o:'h',f:.33,a:0,z:1,g:[.25,.75]},{o:'h',f:.67,a:0,z:1,g:[.25,.75]},{o:'v',f:.5,a:.33,z:.67,g:[.5]}],cr:[[.15,.16],[.38,.16],[.85,.16],[.25,.5],[.75,.5],[.2,.84],[.8,.84]]}];
const used=new Set();
for(let i=0;i<24;i++)for(let j=0;j<24;j++){
 if(used.has(i*24+j))continue;
 if(i<23&&j<23&&R0()<.07&&!used.has((i+1)*24+j)&&!used.has(i*24+j+1)&&!used.has((i+1)*24+j+1)){
  const k=Math.floor(R0()*6),cx=(i+1)*266+(R0()-.5)*24,cy=(j+1)*266+(R0()-.5)*24;
  used.add(i*24+j);used.add((i+1)*24+j);used.add(i*24+j+1);used.add((i+1)*24+j+1);
  if(k<2){const B=BIG[k],w=B.w[0]+R0()*(B.w[1]-B.w[0])|0,h=B.h[0]+R0()*(B.h[1]-B.h[0])|0,x=cx-w/2,y=cy-h/2;
   const ws=mkWalls(x,y,w,h,B.doors,B.inner);ws.forEach(q=>walls.push(q));
   bl.push({x,y,w,h,z:zoneAt(cx,cy),c:RF[Math.floor(R0()*5)],t:B.t,lb:B.lb,dr:absDoors(x,y,w,h,B.doors),ws,cr:B.cr.map(f=>({x:x+w*f[0],y:y+h*f[1],t:0}))})}
  else{const SH=SHAPES[k-2],S=92,rows=SH.rows,W=rows[0].length*S,H=rows.length*S,x=cx-W/2,y=cy-H/2,m=mkCells(x,y,S,rows),cr=[];
   m.ws.forEach(q=>walls.push(q));m.cells.forEach(([r,c],n)=>{if(n%3!==2)cr.push({x:x+c*S+S*.3,y:y+r*S+S*.3,t:0})});
   bl.push({x,y,w:W,h:H,z:zoneAt(cx,cy),c:RF[Math.floor(R0()*5)],t:SH.t,lb:.25,dr:m.dr,ws:m.ws,cells:m.cells,cs:m.cs,S,cr})}
  continue}
 if(R0()>.34)continue;
 const ty=R0(),tp=ty<.4?0:ty<.65?1:ty<.85?2:3,w=[125+R0()*30,190+R0()*10,160+R0()*25,105+R0()*15][tp]|0,h=[100+R0()*20,140+R0()*10,110+R0()*15,100+R0()*10][tp]|0,x=i*266+133-w/2+(R0()-.5)*40,y=j*266+133-h/2+(R0()-.5)*40,dd=[{s:'b',f:.5}],ws=mkWalls(x,y,w,h,dd,[]);
 ws.forEach(q=>walls.push(q));
 bl.push({x,y,w,h,z:zoneAt(x+w/2,y+h/2),c:RF[Math.floor(R0()*5)],t:tp,lb:tp===3?.5:0,dr:absDoors(x,y,w,h,dd),ws,cr:(tp===1?[.22,.5,.78]:[.3,.7]).map(f=>({x:x+w*f,y:y+h*.42,t:0}))})}
/* altar in the far top-right corner of the desert; buildings within 520 px are removed (shared code, keep identical in both files) */
const ALT={x:WS-210,y:210};
{const rb=new Set();for(let i=bl.length-1;i>=0;i--){const b=bl[i],nx=Math.max(b.x,Math.min(ALT.x,b.x+b.w)),ny=Math.max(b.y,Math.min(ALT.y,b.y+b.h));if(Math.hypot(nx-ALT.x,ny-ALT.y)<520){b.ws.forEach(q=>rb.add(q));bl.splice(i,1)}}for(let i=walls.length-1;i>=0;i--)if(rb.has(walls[i]))walls.splice(i,1)}
/* desert buildings: every building in region 2 is rebuilt as an Arabian design (shared code, keep identical in both files). It has its own rng(21), so nothing else shifts.
   Cell letters: X room, D domed hall (4 pillars), T tower room, O open courtyard, F courtyard with a decorative fountain, P courtyard with a solid fountain, . empty */
function mkDes(x0,y0,S,rows,gt){const t=10,G=48,ws=[],dr=[],cells=[],cs=new Set(),os=new Set(),kd=new Map(),bd=[];
 rows.forEach((s,r)=>[...s].forEach((ch,c)=>{if(ch!=='.'){cells.push([r,c]);kd.set(r*20+c,ch);(ch==='O'||ch==='P'||ch==='F'?os:cs).add(r*20+c)}}));
 const has=(r,c)=>kd.has(r*20+c),op=(r,c)=>os.has(r*20+c);
 const vseg=(X,Y,gap)=>{if(gap){ws.push({x:X,y:Y,w:t,h:(S-G)/2});ws.push({x:X,y:Y+(S+G)/2,w:t,h:(S-G)/2})}else ws.push({x:X,y:Y,w:t,h:S})};
 const hseg=(X,Y,gap)=>{if(gap){ws.push({x:X,y:Y,w:(S-G)/2,h:t});ws.push({x:X+(S+G)/2,y:Y,w:(S-G)/2,h:t})}else ws.push({x:X,y:Y,w:S,h:t})};
 for(const[r,c]of cells){const ch=kd.get(r*20+c),X=x0+c*S,Y=y0+r*S;
  if(has(r,c+1)&&!(op(r,c)&&op(r,c+1)))vseg(x0+(c+1)*S-t/2,Y,true);
  if(has(r+1,c)&&!(op(r,c)&&op(r+1,c)))hseg(X,y0+(r+1)*S-t/2,true);
  if(!has(r,c-1))bd.push(['l',r,c]);if(!has(r,c+1))bd.push(['r',r,c]);if(!has(r-1,c))bd.push(['t',r,c]);if(!has(r+1,c))bd.push(['b',r,c]);
  if(ch==='D')for(const[u,v]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]])ws.push({x:X+S*u-5,y:Y+S*v-5,w:10,h:10,pl:1});
  if(ch==='P')ws.push({x:X+S/2-12,y:Y+S/2-12,w:24,h:24,fx:1})}
 const n=Math.max(3,Math.round(bd.length/5)),dset=new Set();if(!gt)for(let k=0;k<n;k++)dset.add(Math.floor((k+.5)*bd.length/n));
 bd.forEach(([s,r,c],i)=>{const g=gt?gt.some(q=>q[0]===s&&q[1]===r&&q[2]===c):dset.has(i),X=x0+c*S,Y=y0+r*S;
  if(s==='l'){vseg(X,Y,g);if(g)dr.push({x:X,y:Y+S/2,r:Math.PI/2})}
  else if(s==='r'){vseg(X+S-t,Y,g);if(g)dr.push({x:X+S,y:Y+S/2,r:-Math.PI/2})}
  else if(s==='t'){hseg(X,Y,g);if(g)dr.push({x:X+S/2,y:Y,r:Math.PI})}
  else{hseg(X,Y+S-t,g);if(g)dr.push({x:X+S/2,y:Y+S,r:0})}});
 return{ws,dr,cells,cs,os,kd}}
const DST={
 bazaar:{t:10,S:92,lb:.2,m:2,rows:['XXXXX','XOOOX','XOPOX','XXOXX'],gt:[['b',3,2],['l',1,0],['r',1,4]]},
 palace:{t:11,S:92,lb:.4,m:2,rows:['TXDXT','XXDXX','XOPOX','TXOXT'],gt:[['b',3,2],['l',2,0],['r',2,4]]},
 riadA:{t:12,S:72,lb:.1,m:2,rows:['XXX','XFX','XXX'],gt:[['b',2,1],['l',1,0]]},
 riadB:{t:13,S:72,lb:.1,m:2,rows:['XXX','XFX','X.X'],gt:[['b',1,1]]},
 tower:{t:14,S:72,lb:.3,m:2,rows:['TX','XT'],gt:[['b',1,0],['t',0,1]]},
 serai:{t:15,S:92,lb:.25,m:2,rows:['XXXXX','OOFOO','XXXXX'],gt:[['l',1,0],['r',1,4]]},
 mosque:{t:16,S:88,lb:.35,m:2,rows:['TDDT','XDDX','XPOX'],gt:[['b',2,2],['l',1,0],['r',1,3]]}};
{const RD=rng(21),rb=new Set(),nw=[],sw={l:'r',r:'l',t:'t',b:'b'};const bigs=bl.filter(q=>q.z===2&&q.t>=4).sort((a,q)=>Math.hypot(a.x+a.w/2-4800,a.y+a.h/2-1600)-Math.hypot(q.x+q.w/2-4800,q.y+q.h/2-1600));
 for(let i=0;i<bl.length;i++){const b=bl[i];if(b.z!==2)continue;
  const big=b.t>=4,r=RD(),fl=RD()<.5,pl=Math.floor(RD()*4),T=DST[big?(b===bigs[0]?'palace':b===bigs[1]?'bazaar':r<.25?'palace':r<.55?'bazaar':r<.8?'serai':'mosque'):(r<.35?'riadA':r<.7?'riadB':'tower')];
  let rows=T.rows,gt=T.gt;if(fl){const nc=rows[0].length;rows=rows.map(s=>[...s].reverse().join(''));gt=gt.map(q=>[sw[q[0]],q[1],nc-1-q[2]])}
  const S=T.S,BW=rows[0].length*S,BH=rows.length*S,x=Math.round(b.x+b.w/2-BW/2),y=Math.round(b.y+b.h/2-BH/2),m=mkDes(x,y,S,rows,gt),cr=[];let n=0;
  m.cells.forEach(([rr,c])=>{const ch=m.kd.get(rr*20+c),X=x+c*S,Y=y+rr*S;
   if(ch==='D'){cr.push({x:X+S*.34,y:Y+S*.5,t:0},{x:X+S*.66,y:Y+S*.5,t:0})}
   else if(ch==='T')cr.push({x:X+S*.5,y:Y+S*.5,t:0});
   else if(ch==='X'&&n++%T.m===0)cr.push({x:X+S*.3,y:Y+S*.3,t:0})});
  b.ws.forEach(q=>rb.add(q));m.ws.forEach(q=>nw.push(q));
  bl[i]={x,y,w:BW,h:BH,z:2,c:'#d6b57a',t:T.t,lb:T.lb,pl,dr:m.dr,ws:m.ws,cells:m.cells,cs:m.cs,os:m.os,kd:m.kd,S,cr}}
 for(let i=walls.length-1;i>=0;i--)if(rb.has(walls[i]))walls.splice(i,1);nw.forEach(q=>walls.push(q))}
/* forest designs (shared code, keep identical in both files): every building in region 3 is rebuilt as a log cabin design with mkDes. Own rng(31), nothing else shifts.
   t 20 cabin, 21 hunter hut, 22 lodge, 23 sawmill, 24 trapper camp, 25 watch fort. Cell letters as for the desert (O yard, F yard with campfire, P yard with log stack). */
const FST={
 cabin:{t:20,S:70,lb:.1,m:2,rows:['XXO','XX.'],gt:[['b',1,0],['r',0,2]]},
 hut:{t:21,S:80,lb:.3,m:1,rows:['XT'],gt:[['t',0,0]]},
 lodge:{t:22,S:92,lb:.35,m:2,rows:['XDDX','XXXX'],gt:[['b',1,1],['l',0,0],['t',0,3]]},
 mill:{t:23,S:92,lb:.2,m:2,rows:['XXOO','XXPO'],gt:[['b',1,0],['r',0,3],['t',0,3]]},
 camp:{t:24,S:84,lb:.25,m:1,rows:['XOX','OFO','XOX'],gt:[['b',2,1],['t',0,1],['l',1,0],['r',1,2]]},
 fort:{t:25,S:88,lb:.4,m:1,rows:['TOT','XFX','TOT'],gt:[['b',2,1],['t',0,1]]}};
{const RD=rng(31),rb=new Set(),nw=[],sw={l:'r',r:'l',t:'t',b:'b'};
 for(let i=0;i<bl.length;i++){const b=bl[i];if(b.z!==3)continue;
  const big=b.t>=4,r=RD(),fl=RD()<.5,pl=Math.floor(RD()*4),T=FST[big?(r<.3?'lodge':r<.55?'mill':r<.8?'camp':'fort'):(r<.6?'cabin':'hut')];
  let rows=T.rows,gt=T.gt;if(fl){const nc=rows[0].length;rows=rows.map(s=>[...s].reverse().join(''));gt=gt.map(q=>[sw[q[0]],q[1],nc-1-q[2]])}
  const S=T.S,BW=rows[0].length*S,BH=rows.length*S,x=Math.round(b.x+b.w/2-BW/2),y=Math.round(b.y+b.h/2-BH/2),m=mkDes(x,y,S,rows,gt),cr=[];let n=0;
  m.cells.forEach(([rr,c])=>{const ch=m.kd.get(rr*20+c),X=x+c*S,Y=y+rr*S;
   if(ch==='D'){cr.push({x:X+S*.34,y:Y+S*.5,t:0},{x:X+S*.66,y:Y+S*.5,t:0})}
   else if(ch==='T')cr.push({x:X+S*.5,y:Y+S*.5,t:0});
   else if(ch==='X'&&n++%T.m===0)cr.push({x:X+S*.3,y:Y+S*.3,t:0})});
  b.ws.forEach(q=>rb.add(q));m.ws.forEach(q=>nw.push(q));
  bl[i]={x,y,w:BW,h:BH,z:3,c:'#6b4a2b',t:T.t,lb:T.lb,pl,dr:m.dr,ws:m.ws,cells:m.cells,cs:m.cs,os:m.os,kd:m.kd,S,cr}}
 for(let i=walls.length-1;i>=0;i--)if(rb.has(walls[i]))walls.splice(i,1);nw.forEach(q=>walls.push(q))}
/* snow designs (shared code, keep identical in both files): every building in region 4 is rebuilt. Own rng(41), nothing else shifts.
   t 30 igloo, 31 great igloo, 32 ski lodge, 33 ice fort, 34 research station, 35 snow cabin. 30/31 are round (b.rd): the wall is a ring of small blocks with tunnel doorways. */
const SST={
 lodge:{t:32,S:92,lb:.35,m:2,rows:['XXXX','XDDX','OXXO'],gt:[['b',2,1],['l',0,0],['r',0,3]]},
 fort:{t:33,S:88,lb:.4,m:1,rows:['TOOOT','XOFOX','TOOOT'],gt:[['b',2,2],['t',0,2]]},
 base:{t:34,S:84,lb:.3,m:2,rows:['XX.XX','XXDXX','.OPO.'],gt:[['b',2,2],['l',0,0],['r',0,4]]},
 chalet:{t:35,S:72,lb:.1,m:2,rows:['XX','XO'],gt:[['b',1,0],['r',0,1]]}};
function mkIgloo(cx,cy,R,sides){const ws=[],dr=[],rc=R-8,N=Math.ceil(TAU*rc/12),E=40,D={b:[0,1,0],t:[0,-1,Math.PI],l:[-1,0,Math.PI/2],r:[1,0,-Math.PI/2]},dv=sides.map(s=>D[s]);
 for(let i=0;i<N;i++){const a=i/N*TAU,dx=Math.cos(a)*rc,dy=Math.sin(a)*rc;if(dv.some(([u,v])=>dx*u+dy*v>0&&Math.abs(dx*v-dy*u)<36))continue;ws.push({x:Math.round(cx+dx)-8,y:Math.round(cy+dy)-8,w:16,h:16,ig:1})}
 const a0=Math.floor(Math.sqrt(rc*rc-34*34))-4,a1=R+E;
 for(const[u,v,rot]of dv){for(const s of[-34,34]){if(u)ws.push({x:u>0?cx+a0:cx-a1,y:cy+s-6,w:a1-a0,h:12,tn:1});else ws.push({x:cx+s-6,y:v>0?cy+a0:cy-a1,w:12,h:a1-a0,tn:1})}dr.push({x:cx+u*a1,y:cy+v*a1,r:rot})}
 return{ws,dr}}
{const RD=rng(41),rb=new Set(),nw=[],sw={l:'r',r:'l',t:'t',b:'b'},BG=['great','fort','lodge','base'];let nb=0,ns=0;
 for(let i=0;i<bl.length;i++){const b=bl[i];if(b.z!==4)continue;
  const big=b.t>=4,r=RD(),fl=RD()<.5,pl=Math.floor(RD()*4),kind=big?BG[nb++%4]:(ns++%3===2?'chalet':'igloo');
  b.ws.forEach(q=>rb.add(q));
  if(kind==='igloo'||kind==='great'){const gr=kind==='great',R=gr?150:Math.round(72+r*10),cx=Math.round(b.x+b.w/2),cy=Math.round(b.y+b.h/2),sides=gr?['b','l','r']:[['b','b','l','r'][pl]],m=mkIgloo(cx,cy,R,sides),E=R+40;
   if(gr)for(const[u,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.ws.push({x:cx+u*46-7,y:cy+v*46-7,w:14,h:14,pl:1});
   const cr=(gr?[[-.62,-.28],[.62,-.28],[-.25,-.65],[.25,-.65],[-.4,.55],[.4,.55]]:[[-.38,-.3],[.38,-.3]]).map(f=>({x:cx+f[0]*R,y:cy+f[1]*R,t:0}));
   m.ws.forEach(q=>nw.push(q));
   bl[i]={x:cx-E,y:cy-E,w:E*2,h:E*2,z:4,c:'#bcd6e6',t:gr?31:30,lb:gr?.4:.15,pl,rd:{cx,cy,R,sides},dr:m.dr,ws:m.ws,cr};continue}
  const T=SST[kind];let rows=T.rows,gt=T.gt;if(fl){const nc=rows[0].length;rows=rows.map(s=>[...s].reverse().join(''));gt=gt.map(q=>[sw[q[0]],q[1],nc-1-q[2]])}
  const S=T.S,BW=rows[0].length*S,BH=rows.length*S,x=Math.round(b.x+b.w/2-BW/2),y=Math.round(b.y+b.h/2-BH/2),m=mkDes(x,y,S,rows,gt),cr=[];let n=0;
  m.cells.forEach(([rr,c])=>{const ch=m.kd.get(rr*20+c),X=x+c*S,Y=y+rr*S;
   if(ch==='D'){cr.push({x:X+S*.34,y:Y+S*.5,t:0},{x:X+S*.66,y:Y+S*.5,t:0})}
   else if(ch==='T')cr.push({x:X+S*.5,y:Y+S*.5,t:0});
   else if(ch==='X'&&n++%T.m===0)cr.push({x:X+S*.3,y:Y+S*.3,t:0})});
  m.ws.forEach(q=>nw.push(q));
  bl[i]={x,y,w:BW,h:BH,z:4,c:kind==='base'?'#c8603a':kind==='fort'?'#9cc4dc':'#7a4a34',t:T.t,lb:T.lb,pl,dr:m.dr,ws:m.ws,cells:m.cells,cs:m.cs,os:m.os,kd:m.kd,S,cr}}
 for(let i=walls.length-1;i>=0;i--)if(rb.has(walls[i]))walls.splice(i,1);nw.forEach(q=>walls.push(q))}
/* shop (shared code, keep identical in both files): bottom middle of the map, flush with the bottom border, between forest and snow.
   Buildings in the way are removed. No crates. Safe zone. */
const SHOP=(()=>{const w=300,h=220,x=(WS-w)/2,y=WS-h,dd=[{s:'t',f:.5},{s:'l',f:.5},{s:'r',f:.5}],ws=mkWalls(x,y,w,h,dd,[]);
 for(let i=bl.length-1;i>=0;i--){const o=bl[i];if(o.x<x+w+70&&o.x+o.w>x-70&&o.y+o.h>y-70){for(const q of o.ws){const k=walls.indexOf(q);if(k>=0)walls.splice(k,1)}bl.splice(i,1)}}
 ws.forEach(q=>walls.push(q));const b={x,y,w,h,z:3,c:'#2f6b5a',t:0,lb:0,shop:1,dr:absDoors(x,y,w,h,dd),ws,cr:[]};bl.push(b);return b})();
/* shop price list [kind, stars, index, price in G] (shared code, keep identical in both files). Order = order in the shop. */
const SHOPL=(()=>{const L=[],add=(k,s,i,pr)=>L.push([k,s,i,pr]);
 /* shop-only items (never in crates): cabin tea, stone brew, freeze grenade, airstrike flare */
 add('p',4,3,40);add('p',5,4,55);add('g',4,6,35);add('g',5,7,90);add('p',4,5,45);add('p',5,6,80);add('p',5,7,60);
 add('h',2,0,5);add('h',3,0,12);add('h',5,0,30);
 add('g',3,2,8);add('g',3,3,8);add('g',3,0,10);add('g',4,4,20);add('g',5,1,25);add('g',5,5,50);
 for(const i of[0,1,2])add('p',4,i,25);
 for(const k of['a','f'])for(const[s,pr]of[[2,25],[3,60],[4,120],[5,220]])add(k,s,0,pr);
 add('y',3,0,100);add('o',5,2,999)/* Omega Coin: Bildircin */;
 /* new drinks: 8 pepper soup, 9 gold soda, 10 coffee, 11 bat juice */
 for(const[i,pr]of[[8,45],[9,50],[10,40],[11,55]])add('p',4,i,pr);
 /* shop-only weapons (not in WBS, so never in crates; normal and boss weapons are never sold) */
 add('w',4,27,150);add('w',4,28,200);add('w',5,29,300);add('w',5,30,450);return L})();
const inShop=(x,y,m=0)=>x>SHOP.x-m&&x<SHOP.x+SHOP.w+m&&y>SHOP.y-m&&y<SHOP.y+SHOP.h+m;
let _n=0;const CR=[];bl.forEach(b=>b.cr.forEach(q=>{q.id=_n++;q.b=b;CR.push(q)}));
for(let i=0;i<700;i++){const x=R0()*WS,y=R0()*WS,r=22+R0()*10;if(bl.some(b=>x>b.x-r-12&&x<b.x+b.w+r+12&&y>b.y-r-12&&y<b.y+b.h+r+12))continue;trees.push([x,y,r])}
for(let i=0;i<550;i++){const x=R0()*WS/2,y=WS/2+R0()*WS/2,r=22+R0()*10;if(bl.some(b=>x>b.x-r-12&&x<b.x+b.w+r+12&&y>b.y-r-12&&y<b.y+b.h+r+12))continue;trees.push([x,y,r])}
function push(o,r){for(const q of near(o.x,o.y)){if(o.x<q.x-r||o.x>q.x+q.w+r||o.y<q.y-r||o.y>q.y+q.h+r)continue;const nx=Math.max(q.x,Math.min(o.x,q.x+q.w)),ny=Math.max(q.y,Math.min(o.y,q.y+q.h)),dx=o.x-nx,dy=o.y-ny,d2=dx*dx+dy*dy;
 if(d2<r*r){if(d2>1e-4){const d=Math.sqrt(d2),f=(r-d)/d;o.x+=dx*f;o.y+=dy*f}else o.y-=r}}
 o.x=Math.max(r,Math.min(WS-r,o.x));o.y=Math.max(r,Math.min(WS-r,o.y))}
const inWall=(x,y,m=0)=>near(x,y).some(q=>x>q.x-m&&x<q.x+q.w+m&&y>q.y-m&&y<q.y+q.h+m);
const inside=(o,b)=>b.rd?Math.hypot(o.x-b.rd.cx,o.y-b.rd.cy)<b.rd.R-6:b.cells?b.cs.has(Math.floor((o.y-b.y)/b.S)*20+Math.floor((o.x-b.x)/b.S)):(o.x>b.x+10&&o.x<b.x+b.w-10&&o.y>b.y+10&&o.y<b.y+b.h-10);

/* wall lookup grid: only check the walls in the cell, much cheaper than all of them */
const GRID=new Map(),NONE=[],GK=(cx,cy)=>(cx+10)*4096+(cy+10);
for(let i=trees.length-1;i>=0;i--)if(Math.hypot(trees[i][0]-ALT.x,trees[i][1]-ALT.y)<115)trees.splice(i,1);
/* mystery key shrine: a gold pole with a disc in the bottom-left corner of region 1 (shared code, keep identical in both files) */
const KS=(()=>{for(let y=3000;y>=2500;y-=50)for(let x=240;x<=900;x+=50)if(!bl.some(b=>x>b.x-170&&x<b.x+b.w+170&&y>b.y-170&&y<b.y+b.h+170))return{x,y};return{x:240,y:3000}})();
for(let i=trees.length-1;i>=0;i--)if(Math.hypot(trees[i][0]-KS.x,trees[i][1]-KS.y)<110)trees.splice(i,1);
const MK=(()=>{for(let y=5900;y>=5300;y-=50)for(let x=300;x<=1100;x+=50)if(!bl.some(b=>x>b.x-200&&x<b.x+b.w+200&&y>b.y-200&&y<b.y+b.h+200))return{x,y};return{x:500,y:5800}})();
for(let i=trees.length-1;i>=0;i--)if(Math.hypot(trees[i][0]-MK.x,trees[i][1]-MK.y)<150)trees.splice(i,1);
/* Yeti King lair: open snowfield in region 4, every point of the fight area is within ~670 px walk of a roof (shared code, keep identical in both files) */
const YK={x:5100,y:5200};
for(let i=trees.length-1;i>=0;i--)if(Math.hypot(trees[i][0]-YK.x,trees[i][1]-YK.y)<170)trees.splice(i,1);
const BG=new Map();for(const t of trees){const k=(t[0]>>7)*100+(t[1]>>7);let a=BG.get(k);if(!a){a=[];BG.set(k,a)}a.push(t)}
const bushBlock=(x1,y1,x2,y2)=>{const d=Math.hypot(x2-x1,y2-y1),n=Math.ceil(d/12);for(let i=1;i<n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n,gx=x>>7,gy=y>>7;for(let a=gx-1;a<=gx+1;a++)for(let b=gy-1;b<=gy+1;b++){const l=BG.get(a*100+b);if(!l)continue;for(const t of l){const dx=x-t[0],dy=y-t[1],r=t[2]*.85;if(dx*dx+dy*dy<r*r&&Math.hypot(x1-t[0],y1-t[1])>t[2]&&Math.hypot(x2-t[0],y2-t[1])>t[2])return true}}}return false};
const TK=[];{const RT=rng(13);for(let i=0;i<1400&&TK.length<260;i++){const x=70+RT()*(WS/2-140),y=WS/2+70+RT()*(WS/2-140);if(bl.some(b=>x>b.x-45&&x<b.x+b.w+45&&y>b.y-45&&y<b.y+b.h+45))continue;if(TK.some(t=>Math.hypot(t.cx-x,t.cy-y)<60))continue;TK.push({x:x-12,y:y-12,w:24,h:24,tk:1,cx:x,cy:y})}}
for(const q of walls.concat(TK))for(let cx=Math.floor((q.x-24)/128);cx<=Math.floor((q.x+q.w+24)/128);cx++)for(let cy=Math.floor((q.y-24)/128);cy<=Math.floor((q.y+q.h+24)/128);cy++){const k=GK(cx,cy);if(!GRID.has(k))GRID.set(k,[]);GRID.get(k).push(q)}
function near(x,y){return GRID.get(GK(Math.floor(x/128),Math.floor(y/128)))||NONE}
/* breakable walls: every wall has an id (same order on client and server) and can be switched off by explosions */
walls.forEach((q,i)=>{q.id=i});const DW=new Map();
function wallSet(q,on){for(let cx=Math.floor((q.x-24)/128);cx<=Math.floor((q.x+q.w+24)/128);cx++)for(let cy=Math.floor((q.y-24)/128);cy<=Math.floor((q.y+q.h+24)/128);cy++){const k=GK(cx,cy);let a=GRID.get(k);
 if(on){if(!a)GRID.set(k,a=[]);if(!a.includes(q))a.push(q)}else if(a){const i=a.indexOf(q);if(i>=0)a.splice(i,1)}}q.d=on?0:1}
/* loot: crates and ground items live on the server so everyone sees the same ones */
const GI=[],OPEN=new Set(),RARE=new Set();let gid=1;
function rollRare(c){c.open=false;OPEN.delete(c);const z=c.b.z;c.rare=Math.random()<(z===4?.15:z===3?.10:z===2?.05:.01);if(c.rare)RARE.add(c);else RARE.delete(c)}
for(const c of CR)rollRare(c);
function rollStar(z,lb){let r=Math.random()*100,s=5;const wt=WT[z];for(let i=0;i<5;i++){if(r<wt[i]){s=i+1;break}r-=wt[i]}if(s<5&&Math.random()<lb)s++;return s}
/* every crate gives exactly 1 gun (rollGun) + 1 item (rollItem: vest, heal, grenade, mine, potion); rare crates give a 4-5 star gun */
function rollGun(z,lb){const s=rollStar(z,lb);return{k:'w',s,i:WBS[s][Math.random()*WBS[s].length|0]}}
function rollItem(z,lb){const g=Math.random();if(g<.4)return{k:g<.2?'a':'f',s:z+1,i:0};/* 20% vest, 20% shoes */let s=Math.max(2,rollStar(z,lb));
 if(s===3&&Math.random()<.3)return{k:'g',s:3,i:[0,0,2,3][Math.random()*4|0]};
 if(s===4){const r=Math.random();if(r<.4)return{k:'g',s:4,i:4};return{k:'p',s:4,i:Math.random()*3|0}}
 if(s===5&&Math.random()<.3)return{k:'g',s:5,i:Math.random()<.5?1:5};
 return{k:'h',s,i:0}}
function rareItem(){const s=Math.random()<.65?4:5;return{k:'w',s,i:WBS[s][Math.random()*WBS[s].length|0]}}
const OMN=5;/* number of Omega Coins, same as OMEGA in map.js */
const kc=k=>k==='o'?7:k==='w'?0:k==='g'?2:k==='p'?3:k==='a'?4:k==='y'?5:k==='f'?6:1;
const scap=m=>m.k==='g'?(m.i===7?1:m.i===1?1:m.i===5?2:3):m.k==='p'?2:m.k==='h'?(m.s===2?4:m.s===3?3:2):1;
const snn=m=>Math.max(1,Math.min(scap(m),(m.n|0)||1));
const validItem=m=>m&&((m.k==='p'&&m.s===4&&m.i>=8&&m.i<=11&&Number.isInteger(m.i))||(m.k==='o'&&m.s===5&&Number.isInteger(m.i)&&m.i>=0&&m.i<OMN)||(m.k==='y'&&m.s===3&&m.i===0)||((m.k==='a'||m.k==='f')&&m.i===0&&(m.s===2||m.s===3||m.s===4||m.s===5))||(m.k==='g'&&((m.i===0&&m.s===3)||(m.i===1&&m.s===5)||(m.i===5&&m.s===5)||((m.i===2||m.i===3)&&m.s===3)||(m.i===4&&m.s===4)))||(m.k==='p'&&m.s===4&&(m.i===0||m.i===1||m.i===2))||(m.k==='w'&&m.s===6&&(m.i===24||m.i===25||m.i===26))||(m.k==='w'&&((m.s===4&&(m.i===27||m.i===28))||(m.s===5&&(m.i===29||m.i===30))))||(m.k==='p'&&((m.i===3&&m.s===4)||(m.i===4&&m.s===5)||(m.i===5&&m.s===4)||(m.i===6&&m.s===5)||(m.i===7&&m.s===5)))||(m.k==='g'&&((m.i===6&&m.s===4)||(m.i===7&&m.s===5)))||(m.k==='w'&&m.s>=1&&m.s<=6&&WBS[m.s].includes(m.i))||(m.k==='h'&&(m.s===2||m.s===3||m.s===5)));
/* zombie pathfinding: a blocked-cell grid plus a breadth-first distance field toward the target */
const CS=16,NC=400,FR=38,FW=77,DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1],BLK=new Uint8Array(NC*NC),FC=new Map();let fbud=0;
for(const q of walls.concat(TK)){const x0=Math.max(0,Math.floor((q.x-9)/CS)),x1=Math.min(NC-1,Math.floor((q.x+q.w+9)/CS)),y0=Math.max(0,Math.floor((q.y-9)/CS)),y1=Math.min(NC-1,Math.floor((q.y+q.h+9)/CS));for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++)BLK[cy*NC+cx]=1}
function reblk(q){const x0=Math.max(0,Math.floor((q.x-9)/CS)),x1=Math.min(NC-1,Math.floor((q.x+q.w+9)/CS)),y0=Math.max(0,Math.floor((q.y-9)/CS)),y1=Math.min(NC-1,Math.floor((q.y+q.h+9)/CS));
 for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++)BLK[cy*NC+cx]=0;const seen=new Set();
 for(let gx=Math.floor((q.x-33)/128);gx<=Math.floor((q.x+q.w+33)/128);gx++)for(let gy=Math.floor((q.y-33)/128);gy<=Math.floor((q.y+q.h+33)/128);gy++)for(const w of GRID.get(GK(gx,gy))||NONE){if(seen.has(w))continue;seen.add(w);
  const a0=Math.max(x0,Math.floor((w.x-9)/CS)),a1=Math.min(x1,Math.floor((w.x+w.w+9)/CS)),b0=Math.max(y0,Math.floor((w.y-9)/CS)),b1=Math.min(y1,Math.floor((w.y+w.h+9)/CS));
  for(let cy=b0;cy<=b1;cy++)for(let cx=a0;cx<=a1;cx++)BLK[cy*NC+cx]=1}}
function getField(tx,ty){const qx=Math.floor(tx/CS/3)*3,qy=Math.floor(ty/CS/3)*3,key=qx*1000+qy,now=Date.now();let f=FC.get(key);
 if(f&&now-f.t<400)return f;if(fbud<=0)return f||null;fbud--;
 const d=new Int16Array(FW*FW).fill(-1),ox=qx-FR,oy=qy-FR,q=new Int32Array(FW*FW);let h=0,tl=0;d[FR*FW+FR]=0;q[tl++]=FR*FW+FR;
 while(h<tl){const cur=q[h++],cx=cur%FW,cy=(cur/FW)|0,cd=d[cur];
  for(let k=0;k<8;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=FW||ny>=FW)continue;const gx=ox+nx,gy=oy+ny;if(gx<0||gy<0||gx>=NC||gy>=NC||BLK[gy*NC+gx])continue;const ni=ny*FW+nx;if(d[ni]>=0)continue;
   if(DX[k]&&DY[k]&&(BLK[(oy+cy)*NC+gx]||BLK[gy*NC+ox+cx]))continue;d[ni]=cd+1;q[tl++]=ni}}
 f={t:now,ox,oy,d};FC.set(key,f);return f}
/* yeti dash (kd 17): ds 0 walking, 1 wind-up (0.7 s, client shows the path), 2 dashing (0.5 s at 560 px/s, one hit per player). Returns true while it controls the yeti. */
function yetiDash(z,dt,al){z.dc=(z.dc===undefined?1.5:z.dc)-dt;
 if(!z.ds){const o=z.los;if(!o||z.dc>0)return false;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<80||d>280)return false;for(let r=8;r<d-14;r+=8)if(inWall(z.x+(o.x-z.x)*r/d,z.y+(o.y-z.y)*r/d,14))return false;/* the whole body must fit */z.ds=1;z.dtm=.7;z.a=Math.atan2(o.y-z.y,o.x-z.x)}
 z.dtm-=dt;z.ag=1;z.fz=z.ds;
 if(z.ds===1){const o=z.los;if(o&&z.dtm>.25){const df=Math.atan2(o.y-z.y,o.x-z.x)-z.a;z.a+=Math.max(-3*dt,Math.min(3*dt,Math.atan2(Math.sin(df),Math.cos(df))))}
  if(z.dtm<=0){z.ds=2;z.dtm=.5;z.dh=new Set()}return true}
 const n=Math.ceil(560*dt/7),v=560*dt/n;
 for(let i=0;i<n;i++){const x=z.x+Math.cos(z.a)*v,y=z.y+Math.sin(z.a)*v;if(inWall(x,y,14)){z.dtm=0;break}z.x=x;z.y=y;
  for(const o of al)if(o.alive&&!z.dh.has(o.id)&&Math.hypot(o.x-x,o.y-y)<14*z.rs+14){z.dh.add(o.id);z.cd=.8;nbHit(o,35,z,380)}}
 if(z.dtm<=0){z.ds=0;z.fz=0;z.dc=4+Math.random()*1.5}return true}
/* arctic wolf (kd 22): three short dashes in a zigzag. z.fz: 0 walking, 1 / 4 wind-up (first dash goes to the +/- side, client shows the whole path), 2 dashing, 3 short stop (client shows the next dash).
   One bite per zigzag: a player can only be hit once by the three dashes together. */
const WZA=.6,WZL=110,WZV=620,WZWU=.65,WZGAP=.16,WZDM=28;
function wolfFits(x,y,a,s){for(let k=0;k<3;k++){const b=a+(k%2?-s:s)*WZA;for(let m=0;m<WZL;m+=7){x+=Math.cos(b)*7;y+=Math.sin(b)*7;if(inWall(x,y,14))return false}}return true}
function wolfDash(z,dt,al){z.dc=(z.dc===undefined?1.5:z.dc)-dt;
 if(!z.ds){const o=z.los;if(!o||z.dc>0)return false;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<90||d>290)return false;const a=Math.atan2(o.y-z.y,o.x-z.x);let s=Math.random()<.5?1:-1;if(!wolfFits(z.x,z.y,a,s)){s=-s;if(!wolfFits(z.x,z.y,a,s))return false}z.ds=1;z.dtm=WZWU;z.a=a;z.zs=s;z.zk=0}
 z.dtm-=dt;z.ag=1;
 if(z.ds===1){z.fz=z.zs>0?1:4;/* aim is fixed from the start, so the shown path is the real one */
  if(z.dtm<=0){z.ds=2;z.dtm=WZL/WZV;z.base=z.a;z.a=z.base+z.zs*WZA;z.dh=new Set();z.fz=2}return true}
 if(z.ds===3){z.fz=3;if(z.dtm<=0){z.ds=2;z.dtm=WZL/WZV;z.fz=2}return true}
 z.fz=2;const step=WZV*Math.min(dt,z.dtm+dt),n=Math.ceil(step/7),v=step/n;let wall=false;
 for(let i=0;i<n;i++){const x=z.x+Math.cos(z.a)*v,y=z.y+Math.sin(z.a)*v;if(inWall(x,y,14)){wall=true;break}z.x=x;z.y=y;
  for(const o of al)if(o.alive&&!z.dh.has(o.id)&&Math.hypot(o.x-x,o.y-y)<14*z.rs+12){z.dh.add(o.id);z.cd=.8;nbHit(o,WZDM,z,260)}}
 if(wall||z.dtm<=1e-6){z.zk++;if(wall||z.zk>=3){z.ds=0;z.fz=0;z.dc=4+Math.random()*1.5}else{z.ds=3;z.dtm=WZGAP;z.a=z.base+(z.zk%2?-z.zs:z.zs)*WZA;z.fz=3}}return true}
function stepDir(z,tx,ty){const f=getField(tx,ty);if(!f)return null;const cx=Math.floor(z.x/CS)-f.ox,cy=Math.floor(z.y/CS)-f.oy;if(cx<0||cy<0||cx>=FW||cy>=FW)return null;
 let best=1e9,bx=0,by=0;for(let k=0;k<8;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=FW||ny>=FW)continue;const d=f.d[ny*FW+nx];if(d<0)continue;
  if(DX[k]&&DY[k]&&(f.d[cy*FW+nx]<0||f.d[ny*FW+cx]<0))continue;if(d<best){best=d;bx=nx;by=ny}}
 if(best===1e9)return null;return[(f.ox+bx+.5)*CS-z.x,(f.oy+by+.5)*CS-z.y]}
function mkZ(z){const r=Math.random(),bg=.06+z*.06,ex=.03+z*.025,sc=.03+z*.02,k=r<bg?2:r<bg+ex?4:r<bg+ex+sc?3:r<bg+ex+sc+.22?1:0,hv=.8+Math.random()*.45,b=28+z*24,s=(46+z*12+Math.random()*14)*1.15,d=6+z*3;
 if(z===3&&Math.random()<.25)return{kd:7,rs:.9,hp:b*hv,sp:s,dm:d};
 if(z===4){const sh=140+Math.random()*40;/* snow zombie: 140-180 hp, 20% faster than a normal zombie */
  if(k===1)return{kd:16,rs:1,hp:b*.875*hv,sp:s*1.2,dm:d};/* ice: always slower than a player (150) */
  if(k===2)return Math.random()<.5?{kd:22,rs:1.2,hp:280+Math.random()*60,sp:Math.min(145,s*1.2),dm:d*1.3}:{kd:17,rs:1.6,hp:450+Math.random()*100,sp:s,dm:d*1.6};/* brute slot: half wolf, half yeti */
  if(k===3)return{kd:18,rs:1,hp:b*.65*hv,sp:s*.85,dm:d*.6,sd:7+z*4};/* snowball zombie replaces the acid spitter */
  return{kd:6,rs:1,hp:sh,sp:s*1.2,dm:d}}
 if(k===1&&z===2)return{kd:23,rs:1,hp:b*.8*hv,sp:s*1.4,dm:d};/* desert: mummy runner, a bit tougher and slower */
 if(k===1&&z===3)return{kd:24,rs:1,hp:b*.6*hv,sp:Math.min(147,s*1.5),dm:d};/* forest: stalker, a bit frailer, never faster than a player */
 if(k===1)return{kd:1,rs:1,hp:b*.7*hv,sp:s*1.5,dm:d};
 if(k===2&&z===2)return Math.random()<.67?{kd:11,rs:1,hp:135*hv,sp:s,dm:d}:{kd:5,rs:1,hp:b*hv,sp:s,dm:d};
 if(k===2)return{kd:2,rs:1.3,hp:b*2*hv,sp:s,dm:d*1.3};
 if(k===3)return{kd:3,rs:1,hp:b*.65*hv,sp:s*.85,dm:d*.6,sd:7+z*4};
 if(k===4)return{kd:4,rs:1.1,hp:b*.8*hv,sp:s*1.15,dm:0};
 if(z===2)return{kd:5,rs:1,hp:b*hv,sp:s,dm:d};
 return{kd:0,rs:1,hp:b*hv,sp:s,dm:d}}
const los=(x1,y1,x2,y2)=>{const d=Math.hypot(x2-x1,y2-y1),n=Math.ceil(d/8);for(let i=1;i<n;i++){const t=i/n;if(inWall(x1+(x2-x1)*t,y1+(y2-y1)*t))return false}return true};

const cl=v=>Math.max(12,Math.min(WS-12,+v||0));
let SM=[],LUS=[];const P=new Map();let nid=1,zid=1,zs=[],bullets=[],spT=0,spits=[],sid=1,evs=[],rst=1,nades=[],nid2=1;
const send=(o,m)=>{if(o.ws.readyState===1)o.ws.send(JSON.stringify(m))};
function crateRoll(c,cid){const lb=c.b.lb||0,items=[c.rare?rareItem():rollGun(c.b.z,lb),rollItem(c.b.z,lb)];
 const gl=[],ng=[];for(const it of items){const g={id:gid++,x:c.x+(Math.random()-.5)*36,y:c.y+10+Math.random()*20,ttl:30,hold:0,k:it.k,s:it.s,i:it.i};gl.push(g);ng.push([g.id,Math.round(g.x),Math.round(g.y),kc(g.k),g.s,g.i||0,0,30])}
 return{cid,t:Date.now(),gl,ng}}
/* the 6-seat bike (b.six) also uses b.ex = 4 more riders. Seats (forward, side): 0 driver, 1 pa, 2-5 ex. Same table as SEAT in game.js. */
const SEAT=[[32,-14],[32,14],[0,-14],[0,14],[-32,-14],[-32,14]];
const seatPos=(b,k)=>{const c=Math.cos(b.a),s=Math.sin(b.a),[f,w]=SEAT[k];return[cl(b.x+c*f-s*w),cl(b.y+s*f+c*w)]};
const bikeFull=b=>!!(b.drv&&b.pas&&!(b.six&&b.ex.includes(0)));
/* bikes: 2 seats. The driver's client simulates the bike (its position comes with 'pos'); the passenger is carried along. */
const BK=[];let bkid=1;
function bikeOf(o){return BK.find(b=>b.drv===o.id||b.pas===o.id||(b.six&&b.ex.includes(o.id)))}
function bikeLeave(o){const b=bikeOf(o);if(!b)return;const was=b.drv===o.id;if(was)b.drv=0;else if(b.pas===o.id)b.pas=0;else b.ex[b.ex.indexOf(o.id)]=0;o.riding=0;
 const sd=was?1:-1,off=b.six?52:34,px=b.x+Math.cos(b.a+sd*1.57)*off,py=b.y+Math.sin(b.a+sd*1.57)*off,ok=!inWall(px,py,14);o.x=ok?cl(px):b.x;o.y=ok?cl(py):b.y;
 if(was){let n=b.pas;if(n)b.pas=0;else if(b.six){const k=b.ex.findIndex(v=>v);if(k>=0){n=b.ex[k];b.ex[k]=0}}if(n){b.drv=n;const q=P.get(n);if(q)q.riding='d'}}
 b.sp=0;send(o,{t:'dm',x:Math.round(o.x),y:Math.round(o.y)})}
function bikeGo(o){if(!o.alive)return;if(o.riding){bikeLeave(o);return}let b=null,bd=1e9;for(const g of BK){if(bikeFull(g))continue;const d=Math.hypot(g.x-o.x,g.y-o.y);if(d<(g.six?75:55)&&d<bd){bd=d;b=g}}if(!b)return;
 if(!b.drv){b.drv=o.id;o.riding='d';b.sp=0;b.lt=Date.now()}else{let k=1;if(!b.pas)b.pas=o.id;else{const j=b.ex.indexOf(0);b.ex[j]=o.id;k=2+j}o.riding='p';if(b.six)[o.x,o.y]=seatPos(b,k);else{o.x=cl(b.x-Math.cos(b.a)*12);o.y=cl(b.y-Math.sin(b.a)*12)}}o.hid=false}
function bikeTick(){const now=Date.now();for(const b of BK){if(b.six){[b.pas,...b.ex].forEach((id,j)=>{const q=P.get(id);if(q&&q.riding==='p')[q.x,q.y]=seatPos(b,j+1)});
  /* left empty for 2 minutes away from home: it goes back */if(b.drv||b.pas||b.ex.some(v=>v))b.used=now;else if(now-b.used>120000&&Math.hypot(b.x-b.hx,b.y-b.hy)>60){b.x=b.hx;b.y=b.hy;b.a=0}}
  const q=b.six?null:P.get(b.pas);if(q&&q.riding==='p'){q.x=cl(b.x-Math.cos(b.a)*12);q.y=cl(b.y-Math.sin(b.a)*12)}
 if(now-b.lt>400)b.sp=0;const d=P.get(b.drv);
 if(d&&b.sp>150)for(const z of zs){if(z.dead||z.bs||z.mw||z.bk>now)continue;if(Math.hypot(z.x-b.x,z.y-b.y)<(b.six?34:20)+12*z.rs){z.bk=now+700;hurt(z,Math.round(b.sp/5),d)}}}}
function bikeSummon(x,y,a){for(const k of[0,1.57,-1.57,3.14]){const px=x+Math.cos(a+k)*42,py=y+Math.sin(a+k)*42;if(!inWall(px,py,26)){BK.push({id:bkid++,x:px,y:py,a:a+k,drv:0,pas:0,sp:0,lt:0});return true}}return false}
function spawnBikes(){const cand=bl.slice().sort(()=>Math.random()-.5);for(const q of cand){if(BK.length>=12)break;if(Math.random()>.1)continue;
 for(const sd of[0,1,2,3].sort(()=>Math.random()-.5)){const f=.2+.6*Math.random(),x=sd<2?q.x+q.w*f:sd===2?q.x-26:q.x+q.w+26,y=sd===0?q.y-26:sd===1?q.y+q.h+26:q.y+q.h*f;
  if(x<60||y<60||x>WS-60||y>WS-60||inWall(x,y,26)||TK.some(t=>Math.hypot(t.cx-x,t.cy-y)<50)||BK.some(b=>Math.hypot(b.x-x,b.y-y)<120))continue;
  BK.push({id:bkid++,x,y,a:sd<2?(Math.random()<.5?0:Math.PI):(Math.random()<.5?1.57:-1.57),drv:0,pas:0,sp:0,lt:0});break}}}
spawnBikes();
/* one 6-seat bike in the grasslands: the open spot nearest to (800,800) */
{const free=(x,y)=>{for(let i=-90;i<=90;i+=10)for(let j=-60;j<=60;j+=10)if(inWall(x+i,y+j,6))return false;return!trees.some(t=>Math.hypot(t[0]-x,t[1]-y)<t[2]+70)&&!BK.some(b=>Math.hypot(b.x-x,b.y-y)<140)};
 let best=null,bd=1e9;for(let x=250;x<=2200;x+=25)for(let y=250;y<=2200;y+=25){const d=Math.hypot(x-800,y-800);if(d<bd&&free(x,y)){bd=d;best=[x,y]}}
 if(best)BK.push({id:bkid++,x:best[0],y:best[1],a:0,drv:0,pas:0,ex:[0,0,0,0],six:1,hx:best[0],hy:best[1],used:0,sp:0,lt:0});}
const BKS=o=>BK.filter(b=>Math.abs(b.x-o.x)<1300&&Math.abs(b.y-o.y)<1300).map(b=>[b.id,Math.round(b.x),Math.round(b.y),Math.round(b.a*100),b.drv,b.pas,...(b.six?[b.ex]:[])]);
function endLife(o){bikeLeave(o);o.life=false}
/* armor: every vest level takes 12.5% off all damage */
/* zombies are pushed back out of the shop */
function shopOut(z,r){if(!inShop(z.x,z.y,r))return;const S=SHOP,e=[[z.x-(S.x-r),S.x-r,z.y],[S.x+S.w+r-z.x,S.x+S.w+r,z.y],[z.y-(S.y-r),z.x,S.y-r],[S.y+S.h+r-z.y,z.x,S.y+S.h+r]].filter(v=>v[1]>=r&&v[1]<=WS-r&&v[2]>=r&&v[2]<=WS-r).sort((a,b)=>a[0]-b[0])[0];z.x=e[1];z.y=e[2]}
const harm=(o,d)=>{if(inShop(o.x,o.y))return;o.hp-=d*(1-.125*(o.ar||0))*(o.stone>Date.now()?.5:1)*((o.om|0)&8?.85:1)/* Omega Coin: King */}
/* Omega Coin: Stag (om bit 16, was Forest): works everywhere: +10% damage and +1 health per second (see sandMul and tick) */
const forestOn=()=>false;/* the old forest stealth is gone */
/* PVP (whole map): players hurt each other with bullets, melee, beams and grenades. No PvP if either one stands in the shop, the victim has the
   invincibility potion, or either one is within 5 s of spawning. The killer takes all of the victim's gold (so the tomb has none). Returns true if it hit. */
function pvp(a,v,d){const n=Date.now();if(!a||!a.ws||!v.ws||a===v||a.pc||v.pc||!a.alive||!v.alive||inShop(a.x,a.y)||inShop(v.x,v.y)||v.inv>n||v.sp>n||a.sp>n)return false;harm(v,d*sandMul(a));a.pvl=v.pvl=n+10000;/* in a fight: PvP cannot be turned off for 10 s */
 if(v.hp<=0){const g=v.ki?0:v.g||0;if(g){v.g=0;pay(a,g);send(a,{t:'tg',g,n:v.name||'Survivor'})}a.k=(a.k||0)+1;die(v)}return true}
/* tombstones: left where a player died, 50 hp, holds the loot the client reports; player weapons and explosions break it and the loot spills.
   No damage in the first second (so the blast that killed you cannot break it). After 5 min it crumbles on its own and drops the loot. */
let TOMBS=[],tbid=1;
function die(o){if(!o.alive)return;W.tags.delete(o.id);o.alive=false;o.hp=0;endLife(o);
 if(o.ki){/* keep inventory: no grave, gold stays; the client keeps its items */send(o,{t:'dead',ki:1});return}
 if(TOMBS.length>=20)tombBreak(TOMBS[0]);
 const t={id:tbid++,x:o.x,y:o.y,hp:50,name:o.name||'Survivor',owner:o.id,items:[],filled:false,born:Date.now(),ttl:300,g:o.g||0};o.g=0;TOMBS.push(t);send(o,{t:'dead',tb:t.id})}
function tombFill(o,m){const t=TOMBS.find(t=>t.id===m.id&&t.owner===o.id&&!t.filled);if(!t||!Array.isArray(m.items))return;t.filled=true;t.items=m.items.slice(0,32).filter(validItem).map(q=>({k:q.k,s:q.s,i:q.i,n:snn(q)}))}
function tombBreak(t,by){const i=TOMBS.indexOf(t);if(i<0)return;TOMBS.splice(i,1);if(t.g&&by&&by.ws){pay(by,t.g);send(by,{t:'tg',g:t.g,n:t.name})}const n=t.items.length;
 t.items.forEach((q,j)=>{const a=j/n*TAU+.5;let x=t.x+Math.cos(a)*30,y=t.y+Math.sin(a)*30;if(inWall(x,y,6)||!los(t.x,t.y,x,y)){x=t.x;y=t.y}GI.push({id:gid++,x,y,k:q.k,s:q.s,i:q.i,n:q.n,ttl:120,hold:0})})}
function tombHurt(t,d,by){if(Date.now()-t.born<1000||t.hp<=0)return;t.hp-=d;if(t.hp<=0)tombBreak(t,by)}
function tombBoom(x,y,R,by){for(const t of TOMBS.slice()){const d=Math.hypot(t.x-x,t.y-y);if(d<R&&(d<45||los(x,y,t.x,t.y)))tombHurt(t,60,by)}}
/* gold (G). By zombie kind kd: brute 2, sandworm 3 (11/12), bush 3 (7/8), hunter 4 (13), yeti 4 (17), all others 1.
   Bosses: every player who damaged one gets the full reward. Only real players earn (o.ws). */
const GKD={22:3,2:2,7:3,8:3,11:3,12:3,13:4,17:4},GNUR=75,GWORM=100,GMSK=60,GYK=150;
const pay=(o,n)=>{if(o&&o.ws)o.g=(o.g||0)+n};
/* gold soda doubles gold from kills only (never from PvP or graves) */
const earn=(o,n)=>pay(o,o&&o.gx>Date.now()?n*2:n);
/* bat juice: +6 health per kill */
const vamp=o=>{if(o&&o.vamp>Date.now()&&o.alive)o.hp=Math.min(100,o.hp+6)};
const tagG=(t,o)=>{if(o&&o.ws)(t.who||(t.who=new Set())).add(o)};
const payAll=(t,n)=>{if(t.who)for(const o of t.who)earn(o,n);t.who=null};
/* Omega Coin: Sand (om bit 1): +20% damage while the attacker stands in the desert */
const sandMul=o=>o?(((o.om|0)&1)&&zoneAt(o.x,o.y)===2?1.2:1)*((o.om|0)&16?1.1:1):1;/* also the Stag coin */
function hurt(z,d,o){d*=sandMul(o);if(z.nb){if(z.yk)kyHurt(z,d,o);else if(z.mk)mkHurt(z,d,o);else nbHurt(z,d,o);return}if(z.bs){wormHurt(z,d,o);return}if(z.mw){mwHurt(z,d,o);return}z.hp-=d;z.hit=.1;z.ag=1;if(z.kd===7)z.wk=1;z.lost=0;z.lx=o.x;z.ly=o.y;if(z.hp<=0&&!z.dead){z.dead=1;o.k++;earn(o,GKD[z.kd]||1);vamp(o)}}
const bcast=m=>{for(const o of P.values())if(o.u)send(o,m)};
const EXR=125,EXW=100;
function explode(z){const x=z.x,y=z.y;tombBoom(x,y,EXR);
 for(const o of P.values()){if(!o.alive)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<EXR&&(d<45||los(x,y,o.x,o.y))){harm(o,Math.round(65*(1-.75*d/EXR)));if(o.hp<=0)die(o)}}
 WD=++wdc;for(const q of zs){if(q===z||q.dead)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<EXR){if(q.mw){mwHurt(q,Math.round(70*(1-.6*d/EXR)),null);continue}if(q.mk||q.yk)continue;q.hp-=Math.round(70*(1-.6*d/EXR));q.hit=.1;if(q.hp<=0)q.dead=1;else if(q.kd===4&&q.fz<=0)q.fz=.4}}WD=0;
 const seen=new Set(),gone=[];
 for(let gx=Math.floor((x-EXW-24)/128);gx<=Math.floor((x+EXW+24)/128);gx++)for(let gy=Math.floor((y-EXW-24)/128);gy<=Math.floor((y+EXW+24)/128);gy++)for(const q of GRID.get(GK(gx,gy))||NONE){if(seen.has(q))continue;seen.add(q);if(q.tk)continue;
  const nx=Math.max(q.x,Math.min(x,q.x+q.w)),ny=Math.max(q.y,Math.min(y,q.y+q.h));if(Math.hypot(nx-x,ny-y)<EXW)gone.push(q)}
 const now=Date.now();for(const q of gone){wallSet(q,false);DW.set(q.id,now)}for(const q of gone)reblk(q);
 if(gone.length){FC.clear();bcast({t:'wl',d:gone.map(q=>q.id)})}
 evs.push([Math.round(x),Math.round(y)]);noise(x,y)}
const NR=125;
/* shop weapons. War Hammer stuns normal zombies; Tesla bolts jump to up to 3 more zombies (60% damage); rockets explode (never hurt their owner, players only through PvP) */
function hamStun(z,t){if(z.dead||z.nb||z.bs||z.mw||z.hn)return;z.stun=t;z.fz=0;if(z.ds){z.ds=0;z.dc=3}}
function zap(first,d,o){const done=new Set([first]);let from=first;for(let k=0;k<3;k++){let b=null,bd=140;for(const q of zs){if(q.dead||done.has(q)||q.kd===19)continue;const dd=Math.hypot(q.x-from.x,q.y-from.y)-14*(q.rs||1)+14;if(dd<bd&&los(from.x,from.y,q.x,q.y)){bd=dd;b=q}}if(!b)break;done.add(b);evs.push([Math.round(from.x),Math.round(from.y),0,9,Math.round(b.x),Math.round(b.y)]);hurt(b,d*.6,o);from=b}}
function rocket(x,y,R,d,o){WD=++wdc;tombBoom(x,y,R,o);
 for(const q of zs){if(q.dead)continue;const k=Math.max(0,Math.hypot(q.x-x,q.y-y)-14*(q.rs||1));if(k<R&&(k<45||los(x,y,q.x,q.y)))hurt(q,d*(1-.5*k/R),o)}
 for(const v of P.values()){if(v===o||!v.alive)continue;const k=Math.hypot(v.x-x,v.y-y);if(k<R&&(k<30||los(x,y,v.x,v.y)))pvp(o,v,d*.5*(1-.5*k/R))}
 WD=0;evs.push([Math.round(x),Math.round(y),R]);noise(x,y)}
function blast(x,y,own){WD=++wdc;tombBoom(x,y,NR,own);
 for(const o of P.values()){if(!o.alive)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<NR&&(d<45||los(x,y,o.x,o.y))){{const dm=Math.round(90*(1-.7*d/NR));if(own&&own.ws&&own!==o)pvp(own,o,dm);else if(own===o||!o.pc){harm(o,dm);if(o.hp<=0)die(o)}}}}
 for(const q of zs){if(q.dead)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<NR&&(d<45||los(x,y,q.x,q.y))){hurt(q,Math.round(170*(1-.5*d/NR)),own);if(q.hp>0&&q.kd===4&&q.fz<=0)q.fz=.4}}WD=0;
 evs.push([Math.round(x),Math.round(y)]);noise(x,y)}
/* auto turret (5 star throwable): lands, shoots the nearest visible zombie within 380 px for 30 s */
function turretTick(g,dt){g.bt-=dt;if(g.bt>0)return;let b=null,bd=380;for(const q of zs){if(q.dead||q.kd===7)continue;if(q.bs&&!(W.vis&&W.hp>0&&q.x>-9000))continue;if(q.mw&&!(q.mw.st==='out'||q.mw.st==='dive'))continue;const d=Math.hypot(q.x-g.x,q.y-g.y);if(d<bd&&los(g.x,g.y,q.x,q.y)){bd=d;b=q}}if(!b)return;g.bt=.13;const ow=P.get(g.oid)||{x:g.x,y:g.y,k:0},a=Math.atan2(b.y-g.y,b.x-g.x)+(Math.random()-.5)*.06;g.ta=a;g.sc++;bullets.push({x:g.x,y:g.y,x0:g.x,y0:g.y,vx:Math.cos(a)*800,vy:Math.sin(a)*800,l:420/800,rg:420,fo:0,pi:0,pn:0,pf:0,hz:null,d:10*dmx(ow),o:ow});noise(g.x,g.y)}
/* freeze grenade (shop only): 20 damage and 4 s frozen within 150 px. Bosses, sandworms and hunters only take the damage. */
function freeze(x,y,own){WD=++wdc;for(const q of zs){if(q.dead)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<150&&(d<45||los(x,y,q.x,q.y))){hurt(q,20,own);if(!q.nb&&!q.bs&&!q.mw&&!q.hn){q.frz=4;q.fz=0;if(q.ds){q.ds=0;q.dc=3}}}}WD=0;evs.push([Math.round(x),Math.round(y),150,1]);noise(x,y)}
/* airstrike flare (shop only): burns 1.8 s, then 7 shells land within 170 px, one every 0.25 s. Shells hurt players like a grenade. */
function strikeTick(g,dt){if(!g.on){g.on=1;g.el=0;g.n=0}g.el+=dt;g.fz=Math.max(0,3.6-g.el);
 if(g.n<7&&g.el>=1.8+g.n*.25){const a=Math.random()*TAU,r=g.n?40+Math.random()*130:0;blast(g.x+Math.cos(a)*r,g.y+Math.sin(a)*r,P.get(g.oid)||{x:g.x,y:g.y,k:0});g.n++}return g.n>=7}
const MR=150;
function mineBlast(x,y,own){tombBoom(x,y,MR,own);WD=++wdc;for(const q of zs){if(q.dead)continue;const d=Math.hypot(q.x-x,q.y-y);if(d<MR&&(d<45||los(x,y,q.x,q.y))){hurt(q,Math.round(200*(1-.5*d/MR)),own);if(q.hp>0&&q.kd===4&&q.fz<=0)q.fz=.4}}WD=0;
 evs.push([Math.round(x),Math.round(y),MR]);noise(x,y)}
function noise(x,y,r=340){for(const z of zs)if(Math.hypot(z.x-x,z.y-y)<r&&!z.los&&!(z.kd===7&&!z.wk)){z.ag=1;z.lost=-2;z.lx=x;z.ly=y}}

async function handle(o,m){
 if(m.t==='join'){o.name=String(m.name||'').replace(/[<>&"]/g,'').trim().slice(0,14)||'Survivor';o.skin=Math.max(0,Math.min(60,m.skin|0));o.u=true;if(DW.size)send(o,{t:'wl',d:[...DW.keys()]});return}
 if(!o.u)return;
 if(m.t==='spawn'){endLife(o);W.tags.delete(o.id);o.alive=true;o.life=true;o.hp=100;o.ar=0;o.k=0;o.x=cl(m.x);o.y=cl(m.y);o.rev=0;o.rage=0;o.weak=0;o.inv=0;o.sp=Date.now()+5000;o.tea=0;o.stone=0;o.cs=0;o.cg=0;o.om=0;o.ql=100;o.qcd=0;o.stun=0;o.pvl=0;o.soup=o.gx=o.vamp=0;o.t0=Date.now();return}
 if(m.t==='tomb'){tombFill(o,m);return}/* sent right after dying, so it must come before the alive check */
 if(!o.alive)return;
 if(m.t==='pos'){o.ki=!!m.ki;const off=!!m.pc;if(off!==!!o.pc){const w=(o.pvl||0)-Date.now();if(off&&w>0)send(o,{t:'pvpwait',s:Math.ceil(w/1000)});else o.pc=off}const rd=o.riding;if(rd!=='p'){o.x=cl(m.x);o.y=cl(m.y)}o.a=+m.a||0;if(rd==='d'){const b=bikeOf(o);if(b){b.x=o.x;b.y=o.y;b.a=+m.ba||0;b.sp=Math.max(0,Math.min(500,+m.bv||0));b.lt=Date.now()}}o.w=Math.max(0,Math.min(WP.length-1,m.w|0));o.cg=WP[o.w].chg?Math.max(0,Math.min(100,m.cg|0)):0;o.c=o.skin|0;o.ar=Math.max(0,Math.min(4,m.ar|0));o.om=(m.om|0)&((1<<OMN)-1)}
 else if(m.t==='buff'){if(m.k==='rage')o.rage=Date.now()+30000;else if(m.k==='inv')o.inv=Date.now()+15000;else if(m.k==='rage2')o.rage=Date.now()+60000;else if(m.k==='tea')o.tea=Date.now()+20000;else if(m.k==='stone')o.stone=Date.now()+15000;else if(m.k==='soup')o.soup=Date.now()+90000;else if(m.k==='gold')o.gx=Date.now()+90000;else if(m.k==='vamp')o.vamp=Date.now()+60000}
 else if(m.t==='chg')o.cs=Date.now();/* bone club: the charge starts */
 else if(m.t==='bike')bikeGo(o);
 else if(m.t==='nade'){if(o.stun>Date.now()||!o.alive||typeof m.a!=='number'||Date.now()-(o.ln||0)<300)return;o.ln=Date.now();let x=o.x,y=o.y;if(typeof m.x==='number'&&typeof m.y==='number'&&Math.hypot(m.x-o.x,m.y-o.y)<120){x=cl(m.x);y=cl(m.y);o.x=x;o.y=y}
  const ty=Math.max(0,Math.min(7,m.ty|0));if(ty===1||ty===5){const lim=ty===1?4:2,mn=nades.filter(g=>g.ty===ty&&g.oid===o.id);if(mn.length>=lim)nades.splice(nades.indexOf(mn[0]),1)}
  nades.push({id:nid2++,cid:m.cid|0,oid:o.id,ty,x,y,vx:Math.cos(m.a)*((ty===1||ty===5)?260:300),vy:Math.sin(m.a)*((ty===1||ty===5)?260:300),tl:(ty===1||ty===5)?.34:.49,fz:1,ttl:180,ta:m.a,sc:0})}
 else if(m.t==='heal'){o.hp=Math.min(100,o.hp+Math.max(0,Math.min(100,+m.a||0)))}
 else if(m.t==='srch'){const c=CR[m.id|0];if(!c||c.open||Math.hypot(o.x-c.x,o.y-c.y)>90)return;o.pre=crateRoll(c,m.id|0);send(o,{t:'sr',cid:m.id|0,g:o.pre.ng})}
 else if(m.t==='search'){const c=CR[m.id|0];if(!c||c.open||Math.hypot(o.x-c.x,o.y-c.y)>90)return;c.open=true;c.rt=180;OPEN.add(c);RARE.delete(c);
  const pr=o.pre&&o.pre.cid===(m.id|0)&&Date.now()-o.pre.t<30000?o.pre:crateRoll(c,m.id|0);o.pre=null;
  for(const g of pr.gl){g.ttl=30;GI.push(g)}
  send(o,{t:'gi',g:pr.ng})}
 else if(m.t==='pick'){const i=GI.findIndex(g=>g.id===m.id);if(i<0)return;const g=GI[i];if(g.hold===o.id||Math.hypot(o.x-g.x,o.y-g.y)>45)return;GI.splice(i,1);send(o,{t:'got',it:{k:g.k,s:g.s,i:g.i||0,n:g.n||1}})}
 else if(m.t==='keep'){const n=Date.now();if(!o.alive||!inShop(o.x,o.y)||n-(o.kl||0)<150)return;o.kl=n;o.kc=(o.kc||0)+1;if(o.kc===20&&!o.kz){o.kz=1;pay(o,1000);send(o,{t:'tg',g:1000,n:'Shopkeeper'})}send(o,{t:'kp',n:o.kc===20?20:Math.min(o.kc,19)})}
 else if(m.t==='mask'){const n=Date.now();if(!o.alive||n-(o.kt||0)<3000||Math.hypot(o.x-MK.x,o.y-MK.y)>150)return;o.kt=n;if(MB.z&&MB.st==='idle'){MB.st='glow';MB.t=2.4;MB.z.fz=21}}
 else if(m.t==='key'){const n=Date.now();if(!o.alive||n-(o.kt||0)<3000||Math.hypot(o.x-KS.x,o.y-KS.y)>130)return;o.kt=n;
  if(NB.st!=='idle'||n<NB.cdUntil){send(o,{t:'got',it:{k:'y',s:3,i:0,n:1}});send(o,{t:'bm',k:'nwait'});return}
  NB.st='sum';NB.t=4;bcast({t:'ks'})}
 else if(m.t==='altar'){if(o.alive&&W.st==='idle'&&Date.now()>=W.cdUntil&&Math.hypot(o.x-ALT.x,o.y-ALT.y)<130)wormStart()}
 else if(m.t==='swap'){const i=GI.findIndex(g=>g.id===m.id);if(i<0||!validItem(m.give))return;const g=GI[i];if(g.hold===o.id||Math.hypot(o.x-g.x,o.y-g.y)>45)return;GI.splice(i,1);GI.push({id:gid++,x:g.x,y:g.y,k:m.give.k,s:m.give.s,i:m.give.i,n:snn(m.give),ttl:30,hold:o.id});send(o,{t:'got',it:{k:g.k,s:g.s,i:g.i||0,n:g.n||1},sw:1})}
 else if(m.t==='buy'){const e=SHOPL[m.n|0];if(!e||!inShop(o.x,o.y)||(o.g||0)<e[3]){send(o,{t:'nobuy'});return}o.g-=e[3];send(o,{t:'bought',it:{k:e[0],s:e[1],i:e[2],n:1},g:o.g})}
 else if(m.t==='drop'){if(!validItem(m)||GI.length>400)return;GI.push({id:gid++,x:o.x+Math.cos(o.a)*26,y:o.y+Math.sin(o.a)*26,k:m.k,s:m.s,i:m.i,n:snn(m),ttl:m.k==='o'?120:30,hold:o.id})}
 else if(m.t==='fire'){const w=WP[m.w|0];if(!w||typeof m.a!=='number'||o.stun>Date.now())return;const now=Date.now();if(now-o.lf<(w.ramp?w.ramp[1]:w.rate)*700)return;
  o.lf=now;let wd=w.d,wr=w.rg,wa=w.arc,full=0,kc2=0;if(w.chg){/* charge is limited by the time the server saw it start */const c=Math.max(0,Math.min(+m.ch||0,o.cs?((now-o.cs)/1000+.15)/w.chg:0,1));o.cs=0;o.cg=0;wd=w.d+(w.d2-w.d)*c;wr=w.rg+(w.rg2-w.rg)*c;wa=w.arc+(w.arc2-w.arc)*c;full=c>=.98;kc2=c}if(typeof m.x==='number'&&typeof m.y==='number'&&Math.hypot(m.x-o.x,m.y-o.y)<120){o.x=cl(m.x);o.y=cl(m.y)}o.f++;o.fa=m.a;o.w=m.w|0;o.rev=1.5;
  if(w.me){WD=++wdc;for(const z of zs){const a=Math.atan2(z.y-o.y,z.x-o.x),d=Math.hypot(z.x-o.x,z.y-o.y);if(d<wr+12*z.rs&&Math.abs(Math.atan2(Math.sin(a-m.a),Math.cos(a-m.a)))<wa&&(!w.chg||z.bs||z.mw||los(o.x,o.y,z.x,z.y))){hurt(z,wd*dmx(o),o);if(w.chg)clubKnock(z,o,30+50*kc2);if(w.stn)hamStun(z,w.stn)}}WD=0;for(const v of P.values()){if(v===o||!v.alive)continue;const a=Math.atan2(v.y-o.y,v.x-o.x),d=Math.hypot(v.x-o.x,v.y-o.y);if(d<wr+14&&Math.abs(Math.atan2(Math.sin(a-m.a),Math.cos(a-m.a)))<wa&&los(o.x,o.y,v.x,v.y)&&pvp(o,v,wd*dmx(o))&&w.chg&&v.alive)send(v,{t:'kb',x:Math.round(Math.cos(a)*(40+60*kc2)),y:Math.round(Math.sin(a)*(40+60*kc2))})}if(full){evs.push([Math.round(o.x+Math.cos(m.a)*70),Math.round(o.y+Math.sin(m.a)*70),70,2]);noise(o.x,o.y)}for(const t of TOMBS.slice()){const a=Math.atan2(t.y-o.y,t.x-o.x),d=Math.hypot(t.x-o.x,t.y-o.y);if(d<wr+12&&Math.abs(Math.atan2(Math.sin(a-m.a),Math.cos(a-m.a)))<wa&&los(o.x,o.y,t.x,t.y))tombHurt(t,wd*dmx(o),o)}if(w.lo)noise(o.x,o.y,forestOn(o)?130:340)}
  else if(w.beam){noise(o.x,o.y,forestOn(o)?130:340);const ca=Math.cos(m.a),sa=Math.sin(m.a);let L=0;while(L<w.rg&&!inWall(o.x+ca*L,o.y+sa*L))L+=8;
   WD=++wdc;for(const z of zs){const dx=z.x-o.x,dy=z.y-o.y,t=dx*ca+dy*sa;if(t<0||t>L+12)continue;if(Math.abs(-dx*sa+dy*ca)<14*z.rs+8)hurt(z,w.d*dmx(o),o)}WD=0;for(const v of P.values()){if(v===o||!v.alive)continue;const dx=v.x-o.x,dy=v.y-o.y,t=dx*ca+dy*sa;if(t<0||t>L+12)continue;if(Math.abs(-dx*sa+dy*ca)<18)pvp(o,v,w.d*dmx(o))}for(const q of TOMBS.slice()){const dx=q.x-o.x,dy=q.y-o.y,t=dx*ca+dy*sa;if(t>=0&&t<=L+12&&Math.abs(-dx*sa+dy*ca)<22)tombHurt(q,w.d*dmx(o),o)}}
  else{noise(o.x,o.y,forestOn(o)?130:340);for(let i=0;i<w.pel;i++){const a=m.a+sprd(w),sp=w.sp||700;bullets.push({x:o.x,y:o.y,x0:o.x,y0:o.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:w.rg/sp,rg:w.rg,fo:w.fo,pi:w.pi,pn:w.pn||0,pf:w.pf,hz:(w.pi||w.pn)?[]:null,d:w.d*dmx(o),o,bm:w.bm?w:null,a0:a,ice:w.ice,fire:w.fire,tz:w.tz,rk:w.rk})}}}
}

/* HUNTER (kd 13): lives in a forest hunter hut (t 21), 1 in 10 huts has one. Sleeps until a player steps inside (or shoots him), then chases and fires a shotgun
   (7 pellets, they travel as 'spits' with pl:1). Gives up after 8 s without sight and walks home. Dies: drops the Mystery key (k:'y', blue) + a blue shotgun. Re-rolls 10 % after 10 min. */
const HT=[];for(const b of bl){if(b.t!==21)continue;let cx=b.x+b.w/2,cy=b.y+b.h/2;for(const[r,c]of b.cells)if(b.kd.get(r*20+c)==='X'){cx=b.x+c*b.S+b.S/2;cy=b.y+r*b.S+b.S/2;break}HT.push({b,cx,cy,on:Math.random()<.1,z:null,rt:0})}
function hunterSpawn(h){const z={id:zid++,x:h.cx,y:h.cy,hp:700,mh:700,sp:105,dm:0,sd:0,kd:13,rs:1,fz:0,sc:0,cd:1,a:Math.PI/2,ag:0,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,hn:h,st:'idle',ht:0};h.z=z;zs.push(z)}
for(const h of HT)if(h.on)hunterSpawn(h);
function hunterTick(dt,al){for(const h of HT){const z=h.z;
  if(!z){if(!h.on&&h.rt>0&&(h.rt-=dt)<=0){h.on=Math.random()<.1;if(h.on)hunterSpawn(h)}continue}
  if(z.dead){DIED.push(z.id);const i=zs.indexOf(z);if(i>=0)zs.splice(i,1);
   GI.push({id:gid++,x:z.x-16,y:z.y,k:'y',s:3,i:0,n:1,ttl:900,hold:0},{id:gid++,x:z.x+16,y:z.y,k:'w',s:3,i:3,n:1,ttl:900,hold:0});
   h.z=null;h.on=false;h.rt=600;continue}
  if(z.stun>0){z.stun-=dt;z.hit-=dt;continue}
  const wasHit=z.hit>0;z.hit-=dt;z.cd-=dt;z.fz-=dt;if(z.slw>0)z.slw-=dt;const hsp=z.sp*(z.slw>0?.5:1);
  if(z.st==='idle'){z.ag=0;if(wasHit||al.some(o=>inside(o,h.b))){z.st='hunt';z.lost=0}else continue}
  z.lt-=dt;
  if(z.lt<=0){z.lt=.2;z.los=null;for(const o of al){if(o.inv>Date.now())continue;const dz=Math.hypot(o.x-z.x,o.y-z.y);if(dz<(o.hid?55:forestOn(o)?170:420)&&los(z.x,z.y,o.x,o.y)&&!bushBlock(z.x,z.y,o.x,o.y)){z.los=o;break}}}
  if(z.los&&!z.los.alive)z.los=null;
  if(z.los){z.st='hunt';z.lost=0;z.lx=z.los.x;z.ly=z.los.y;z.ht=0}else if(z.st==='hunt'&&(z.lost+=dt)>8){z.st='home';z.ht=0}
  if(z.st==='home'){z.ag=0;z.ht+=dt;const d=Math.hypot(h.cx-z.x,h.cy-z.y);
   if(d<14||z.ht>25){z.st='idle';z.hp=z.mh;z.x=h.cx;z.y=h.cy;continue}
   let ax=h.cx-z.x,ay=h.cy-z.y;const s=d<700?stepDir(z,h.cx,h.cy):null;if(s){ax=s[0];ay=s[1]}
   z.a=Math.atan2(ay,ax);z.x+=Math.cos(z.a)*hsp*.8*dt;z.y+=Math.sin(z.a)*hsp*.8*dt;push(z,12);continue}
  z.ag=1;const tx=z.lx,ty=z.ly,dd=Math.hypot(tx-z.x,ty-z.y);
  z.pt-=dt;if(z.pt<=0){z.pt=.25;z.dir=dd<70||los(z.x,z.y,tx,ty)}
  let ax=tx-z.x,ay=ty-z.y;if(!z.dir&&dd<700){const s=stepDir(z,tx,ty);if(s){ax=s[0];ay=s[1]}}
  const ma=Math.atan2(ay,ax);let mv=1;if(z.los){if(dd<120)mv=-.7;else if(dd<200)mv=0}
  z.a=z.los?Math.atan2(ty-z.y,tx-z.x):ma;
  if(mv){z.x+=Math.cos(ma)*hsp*dt*mv;z.y+=Math.sin(ma)*hsp*dt*mv}
  push(z,12);
  if(z.los&&dd<340&&z.cd<=0){z.cd=1.5+Math.random()*.4;z.fz=.2;const a=z.a;noise(z.x,z.y);
   for(let i=0;i<7;i++){const q=a+(Math.random()-.5)*.3,v=520+Math.random()*80;spits.push({id:sid++,x:z.x+Math.cos(a)*24,y:z.y+Math.sin(a)*24,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:.55,d:6,pl:1})}}}}
/* NURLAN (kd 14): shrine boss. Key on the shrine -> 4 s shrine shine (NB.st 'sum') -> he spawns beside it. One entry in zs (nb:1).
   z.fz carries his pose to the client: 0 walk, 1 dash wind-up, 2 dashing, 3 spin wind-up, 4 spinning, 5 spitting.
   States: walk, dwind, dash, swind, spin, spit. DZ = spit danger circles. Leash 900 px around the shrine. 120 s cooldown after death (key is refunded if used early). */
const NB={st:'idle',t:0,z:null,cdUntil:0,lt:0,away:0,cc:0,tg:null,dir:0,hit:null,sk:0},DZ=[];
function nbKillLn(){for(let i=zs.length-1;i>=0;i--)if(zs[i].ln&&!zs[i].bm){DIED.push(zs[i].id);zs.splice(i,1)}}
function nbCall(z){for(const sd of[-1,1]){let x=z.x,y=z.y;for(const r of[90,60,120,30]){const cx=z.x+Math.cos(z.a+sd*Math.PI/2)*r,cy=z.y+Math.sin(z.a+sd*Math.PI/2)*r;if(!inWall(cx,cy,16)){x=cx;y=cy;break}}
 zs.push({id:zid++,x,y,hp:260,mh:260,sp:140,dm:14,sd:0,kd:15,rs:1,fz:0,sc:0,cd:0,a:z.a,ag:1,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,ln:1});evs.push([Math.round(x),Math.round(y),60])}}
function nbSpit(z,al){const add=(x,y,dl)=>{if(DZ.length<44)DZ.push({x,y,r:58,t:1.4+dl,m:1.4+dl})};
 for(const o of al){if(!o.alive)continue;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d>900)continue;const q=o.nq||{vx:0,vy:0},px=o.x+Math.max(-320,Math.min(320,q.vx*1.3)),py=o.y+Math.max(-320,Math.min(320,q.vy*1.3));
  add(o.x,o.y,0);add(px,py,.1);const a=Math.atan2(o.y-z.y,o.x-z.x);
  for(let l=-1;l<=1;l++)for(let k=0;k<4;k++){const r=d*[.4,.65,.9,1.2][k],aa=a+l*.22;add(z.x+Math.cos(aa)*r,z.y+Math.sin(aa)*r,k*.1)}}}
function nbReset(){nbKillLn();if(NB.z){const i=zs.indexOf(NB.z);if(i>=0)zs.splice(i,1)}NB.z=null;NB.st='idle';NB.tg=null;DZ.length=0}
function nbSpawn(){let x=KS.x,y=KS.y+130,ok=false;for(let r=130;r<420&&!ok;r+=40)for(let i=0;i<12&&!ok;i++){const a=Math.PI/2+i/12*TAU;x=KS.x+Math.cos(a)*r;y=KS.y+Math.sin(a)*r;ok=x>80&&y>80&&x<WS-80&&y<WS-80&&!inWall(x,y,60)}
 const n=Math.max(1,[...P.values()].filter(o=>o.alive&&Math.hypot(o.x-KS.x,o.y-KS.y)<1100).length),hp=3750+450*(n-1);
 NB.z={id:zid++,x,y,hp,mh:hp,sp:115,dm:0,sd:0,kd:14,rs:3.8,fz:0,sc:1,cd:1.5,a:Math.PI/2,ag:1,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,nb:1};
 zs.push(NB.z);NB.st='walk';NB.t=0;NB.cc=0;NB.away=0;NB.tg=null;bcast({t:'bm',k:'nspawn'})}
function nbHurt(z,d,o){if(z.dead)return;tagG(z,o);z.hp-=d;z.hit=.1;if(z.hp<=0){z.dead=1;payAll(z,GNUR);if(o&&o.k!==undefined)o.k++}}
function nbHit(o,d,from,force){harm(o,d);const dx=o.x-from.x,dy=o.y-from.y,L=Math.hypot(dx,dy)||1;if(force)send(o,{t:'kb',x:Math.round(dx/L*force),y:Math.round(dy/L*force)});if(o.hp<=0)die(o)}
function nbMove(z,a,v){const x=z.x+Math.cos(a)*v,y=z.y+Math.sin(a)*v;if(inWall(x,y,40)||x<60||y<60||x>WS-60||y>WS-60||Math.hypot(x-KS.x,y-KS.y)>900)return false;z.x=x;z.y=y;return true}
function nbShove(q,from,dist,dmg){if(q.nb||q.bs||q.mw||q.hn||q.dead)return;const dx=q.x-from.x,dy=q.y-from.y,L=Math.hypot(dx,dy)||1;for(let k=4;k>=1;k--){const x=q.x+dx/L*dist*k/4,y=q.y+dy/L*dist*k/4;if(!inWall(x,y,10)){q.x=x;q.y=y;break}}q.hp-=dmg;q.hit=.1;if(q.hp<=0)q.dead=1}
/* bone club knockback (normal zombies only: not bosses, sandworms or hunters) */
function clubKnock(q,from,dist){if(q.nb||q.bs||q.mw||q.hn||q.dead)return;const dx=q.x-from.x,dy=q.y-from.y,L=Math.hypot(dx,dy)||1;for(let m=0;m<dist;m+=5){const x=q.x+dx/L*5,y=q.y+dy/L*5;if(inWall(x,y,10))break;q.x=x;q.y=y}}
function nbDZ(o){return DZ.filter(q=>Math.abs(q.x-o.x)<900&&Math.abs(q.y-o.y)<900).map(q=>[Math.round(q.x),Math.round(q.y),q.r,Math.round(q.t/q.m*100)])}
function nbTick(dt,al){
 if(NB.st==='idle')return;
 if(NB.st==='sum'){if((NB.t-=dt)<=0)nbSpawn();return}
 const z=NB.z;if(!z){NB.st='idle';return}
 for(let i=DZ.length-1;i>=0;i--){const q=DZ[i];q.t-=dt;if(q.t<=0){for(const o of al)if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<q.r+8)nbHit(o,26,q,0);evs.push([Math.round(q.x),Math.round(q.y),50]);DZ.splice(i,1)}}
 if(z.dead){if(NB.st!=='dying'){NB.st='dying';NB.t=2.6;DZ.length=0;nbKillLn()}NB.t-=dt;z.fz=6+Math.min(.99,Math.max(0,1-NB.t/2.6));z.ag=0;if(NB.t>0)return;DIED.push(z.id);evs.push([Math.round(z.x),Math.round(z.y),150,4]);const r=WBS[5];
  GI.push({id:gid++,x:KS.x,y:KS.y+70,k:'w',s:6,i:24,n:1,ttl:600,hold:0},{id:gid++,x:KS.x-30,y:KS.y+34,k:'w',s:5,i:r[Math.random()*r.length|0],n:1,ttl:600,hold:0},{id:gid++,x:KS.x+30,y:KS.y+34,k:'h',s:5,i:0,n:1,ttl:600,hold:0},{id:gid++,x:KS.x,y:KS.y+104,k:'o',s:5,i:1,n:1,ttl:600,hold:0});/* Omega Coin: Nurlan */
  nbReset();NB.cdUntil=Date.now()+120000;bcast({t:'bm',k:'ndead'});return}
 z.hit-=dt;z.cd-=dt;NB.t-=dt;NB.cc-=dt;
 for(const o of al){const q=o.nq||(o.nq={x:o.x,y:o.y,vx:0,vy:0});q.vx=q.vx*.7+(o.x-q.x)/dt*.3;q.vy=q.vy*.7+(o.y-q.y)/dt*.3;q.x=o.x;q.y=o.y}
 NB.lt-=dt;if(NB.lt<=0){NB.lt=.3;let b=null,bd=1e9;for(const o of al){if(!o.alive||o.inv>Date.now())continue;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<bd){bd=d;b=o}}NB.tg=b&&bd<1500?b:null}
 const tg=NB.tg&&NB.tg.alive?NB.tg:null;
 if(!tg){NB.away+=dt;if(NB.away>20){nbReset();bcast({t:'bm',k:'nleave'});return}}else NB.away=0;
 const d=tg?Math.hypot(tg.x-z.x,tg.y-z.y):0,toT=tg?Math.atan2(tg.y-z.y,tg.x-z.x):z.a,st=NB.st;z.ag=tg?1:0;
 const turn=(a,r)=>{let df=Math.atan2(Math.sin(a-z.a),Math.cos(a-z.a));z.a+=Math.max(-r*dt,Math.min(r*dt,df))};
 if(st!=='dash'&&st!=='spin'&&NB.cc<=0)for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+16){NB.cc=.9;nbHit(o,28,z,300);break}
 if(st==='walk'){z.fz=0;
  if(tg){turn(toT,6);if(d>90){let ma=toT;if(!los(z.x,z.y,tg.x,tg.y)){const s=stepDir(z,tg.x,tg.y);if(s)ma=Math.atan2(s[1],s[0])}nbMove(z,ma,z.sp*dt)}
   if(z.cd<=0){const op=[],lo=d<800&&los(z.x,z.y,tg.x,tg.y);if(d<240)op.push('swind','swind');if(d>160&&d<700&&lo)op.push('dwind','dwind');if(d<800)op.push('spit','spit');if(d<900&&zs.reduce((a,q)=>a+(q.ln&&!q.bm?1:0),0)<2)op.push('call','call');
    if(op.length){const c=op[Math.random()*op.length|0];NB.st=c;
     if(c==='dwind')NB.t=.9;else if(c==='swind')NB.t=.8;
     else if(c==='call'){NB.t=1}else{NB.t=.9;nbSpit(z,al)}}}}}
 else if(st==='dwind'){z.fz=1;if(tg)turn(toT,2.5);if(NB.t<=0){NB.dir=z.a;NB.t=.55;NB.hit=new Set();NB.st='dash'}}
 else if(st==='dash'){z.fz=2;const ok=nbMove(z,NB.dir,760*dt);
  for(const o of al)if(o.alive&&!NB.hit.has(o.id)&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+14){NB.hit.add(o.id);nbHit(o,45,z,420)}
  for(const q of zs)if(Math.hypot(q.x-z.x,q.y-z.y)<14*z.rs+10)nbShove(q,z,120,20);
  if(!ok||NB.t<=0){NB.st='walk';z.cd=2}}
 else if(st==='swind'){z.fz=3;if(tg)turn(toT,3);if(NB.t<=0){NB.st='spin';NB.t=1.7;NB.sk=0}}
 else if(st==='spin'){z.fz=4;if(tg)nbMove(z,toT,70*dt);NB.sk-=dt;
  if(NB.sk<=0){NB.sk=.35;for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<200)nbHit(o,18,z,380);for(const q of zs)if(Math.hypot(q.x-z.x,q.y-z.y)<200)nbShove(q,z,170,25)}
  if(NB.t<=0){NB.st='walk';z.cd=1.8}}
 else if(st==='call'){z.fz=8;if(tg)turn(toT,3);if(NB.t<=0){nbCall(z);NB.st='walk';z.cd=1.6}}
 else if(st==='spit'){z.fz=5;if(tg)turn(toT,4);if(NB.t<=0){NB.st='walk';z.cd=1.6}}
}
/* HOLLOW STAG (kd 19, nb:2, mk:1): forest boss. A deer-skull mask lies at MK (one entry in zs, always). z.fz tells the client the pose:
   20 mask on ground, 21 eyes glow (2.4 s), 22 mask rises (2.6 s), 23 body forms (0.9 s, immune), 24 walk, 25 charge wind-up, 26 charging, 27 dying, 29 slam wind-up, 30 calling bone minions (kd 20, flags ln+bm, skin = id%25 on the client), 31 club sweep wind-up, 32 sweep, 33 smash wind-up, 34 smash, 35 bone rain. He smashes walls/buildings as he walks (mkBreak), trees never stop him.
   Touch the mask ('mask' message) -> glow -> rise -> boss wears the mask. Leash 900 px around MK, leaves after 20 s with nobody near (mask is back at once).
   Death: drops the Bone Club ({k:'w',s:6,i:25}) + large heal, then the mask is gone for 120 s. */
const MB={st:'idle',t:0,z:null,cdUntil:0,lt:0,away:0,cc:0,cc2:0,tg:null,dir:0,hit:null,bz:[],rd:0,last:''};
function mkMake(){MB.z={id:zid++,x:MK.x,y:MK.y,hp:1e6,mh:1e6,sp:0,dm:0,sd:0,kd:19,rs:.1,fz:20,sc:1,cd:0,a:0,ag:0,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,nb:2,mk:1};zs.push(MB.z);MB.st='idle';MB.tg=null}
function mkReset(){mkKillMin();if(MB.z){const i=zs.indexOf(MB.z);if(i>=0)zs.splice(i,1)}mkMake()}
function mkHurt(z,d,o){if(z.dead||z.fz<24||z.fz===27)return;tagG(z,o);z.hp-=d;z.hit=.1;if(z.hp<=0){z.dead=1;payAll(z,GMSK);if(o&&o.k!==undefined)o.k++}}
function mkMin(){let n=0;for(const q of zs)if(q.bm)n++;return n}
function mkKillMin(){MB.bz.length=0;for(let i=zs.length-1;i>=0;i--)if(zs[i].bm){DIED.push(zs[i].id);zs.splice(i,1)}}
function mkCall(z){for(const sd of[-1,0,1]){let x=z.x,y=z.y;for(const r of[110,80,140,50]){const cx=z.x+Math.cos(z.a+sd*Math.PI*.6+(sd?0:Math.PI))*r,cy=z.y+Math.sin(z.a+sd*Math.PI*.6+(sd?0:Math.PI))*r;if(!inWall(cx,cy,16)){x=cx;y=cy;break}}
 zs.push({id:zid++,x,y,hp:170,mh:170,sp:135,dm:16,sd:0,kd:20,rs:.9,fz:0,sc:0,cd:0,a:z.a,ag:1,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,ln:1,bm:1});evs.push([Math.round(x),Math.round(y),60])}}
/* the Stag smashes through buildings and walls (same break + respawn rules as explosions); trees (tk) never stop him */
function mkBreak(x,y,R){const seen=new Set(),gone=[];
 for(let gx=Math.floor((x-R-24)/128);gx<=Math.floor((x+R+24)/128);gx++)for(let gy=Math.floor((y-R-24)/128);gy<=Math.floor((y+R+24)/128);gy++)for(const q of GRID.get(GK(gx,gy))||NONE){if(seen.has(q))continue;seen.add(q);if(q.tk||q.id===undefined)continue;
  const nx=Math.max(q.x,Math.min(x,q.x+q.w)),ny=Math.max(q.y,Math.min(y,q.y+q.h));if(Math.hypot(nx-x,ny-y)<R)gone.push(q)}
 if(!gone.length)return;const now=Date.now();for(const q of gone){wallSet(q,false);DW.set(q.id,now)}for(const q of gone)reblk(q);FC.clear();bcast({t:'wl',d:gone.map(q=>q.id)})}
function mkMove(z,a,v){const x=z.x+Math.cos(a)*v,y=z.y+Math.sin(a)*v;if(x<60||y<60||x>WS-60||y>WS-60||Math.hypot(x-MK.x,y-MK.y)>900)return false;mkBreak(x,y,72);z.x=x;z.y=y;return true}
const mkCone=(z,o,R,ar)=>{const dx=o.x-z.x,dy=o.y-z.y;if(Math.hypot(dx,dy)>R)return false;const a=Math.atan2(dy,dx);return Math.abs(Math.atan2(Math.sin(a-z.a),Math.cos(a-z.a)))<ar};
/* club sweep: wide arc in front, reach 310 px, 55 dmg + knockback, shoves zombies, breaks walls in the arc */
function mkSweep(z,al){const R=310,ar=1.4;for(const o of al)if(o.alive&&mkCone(z,o,R+14,ar))nbHit(o,55,z,420);
 for(const q of zs)if(!q.bm&&!q.nb&&mkCone(z,q,R,ar))nbShove(q,z,140,30);
 for(const r of[90,170,250,320])for(const s of[-1,-.5,0,.5,1]){const a=z.a+s*ar;mkBreak(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,70)}}
/* overhead smash: lands 260 px ahead, radius 170, 70 dmg + big knockback, breaks walls there */
function mkSmash(z,al){const x=z.x+Math.cos(z.a)*260,y=z.y+Math.sin(z.a)*260,f={x,y};
 for(const o of al)if(o.alive&&Math.hypot(o.x-x,o.y-y)<170)nbHit(o,70,f,520);
 for(const q of zs)if(!q.bm&&!q.nb&&Math.hypot(q.x-x,q.y-y)<170)nbShove(q,f,150,40);
 mkBreak(x,y,170);evs.push([Math.round(x),Math.round(y),170,2])}
/* bone rain: 6 danger circles (r 75, 1.5 s fuse, 32 dmg), one on the target and five around it */
function mkRain(z,tg){const add=(x,y)=>{if(MB.bz.length<30)MB.bz.push({x,y,r:75,t:1.7,m:1.7})};add(tg.x,tg.y);
 for(let i=0;i<5;i++){const a=Math.random()*TAU,r=90+Math.random()*210;add(Math.max(80,Math.min(WS-80,tg.x+Math.cos(a)*r)),Math.max(80,Math.min(WS-80,tg.y+Math.sin(a)*r)))}}
function mkTick(dt,al){const z=MB.z;
 for(let i=MB.bz.length-1;i>=0;i--){const q=MB.bz[i];q.t-=dt;if(q.t<=0){for(const o of al)if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<q.r+8)nbHit(o,32,q,0);evs.push([Math.round(q.x),Math.round(q.y),60]);MB.bz.splice(i,1)}}
 if(MB.st==='cool'){if(Date.now()>=MB.cdUntil)mkMake();return}
 if(!z||MB.st==='idle')return;
 if(MB.st==='glow'){if((MB.t-=dt)<=0){MB.st='rise';MB.t=2.6;z.fz=22}return}
 if(MB.st==='rise'){if((MB.t-=dt)<=0){const n=Math.max(1,al.filter(o=>Math.hypot(o.x-MK.x,o.y-MK.y)<1100).length),hp=5500+650*(n-1);z.hp=z.mh=hp;z.rs=5.2;z.sp=150;z.fz=23;z.a=Math.PI/2;z.cd=1.2;MB.st='form';MB.t=.9;MB.cc=0;MB.away=0;MB.tg=null;MB.lt=0}return}
 if(MB.st==='form'){if((MB.t-=dt)<=0){MB.st='walk';z.fz=24}return}
 if(z.dead){if(MB.st!=='dying'){MB.st='dying';MB.t=2.6;z.fz=27;z.ag=0;mkKillMin()}if((MB.t-=dt)>0)return;DIED.push(z.id);const i=zs.indexOf(z);if(i>=0)zs.splice(i,1);
  evs.push([Math.round(z.x),Math.round(z.y),150,6]);
  GI.push({id:gid++,x:Math.round(z.x),y:Math.round(z.y),k:'w',s:6,i:25,n:1,ttl:600,hold:0},{id:gid++,x:Math.round(z.x+34),y:Math.round(z.y+30),k:'h',s:5,i:0,n:1,ttl:600,hold:0},{id:gid++,x:Math.round(z.x-34),y:Math.round(z.y+30),k:'o',s:5,i:4,n:1,ttl:600,hold:0});/* Omega Coin: Stag */
  MB.z=null;MB.st='cool';MB.cdUntil=Date.now()+120000;return}
 z.hit-=dt;z.cd-=dt;MB.t-=dt;MB.cc-=dt;MB.cc2-=dt;
 MB.lt-=dt;if(MB.lt<=0){MB.lt=.3;let b=null,bd=1e9;for(const o of al){if(!o.alive||o.inv>Date.now())continue;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<bd){bd=d;b=o}}MB.tg=b&&bd<1500?b:null}
 const tg=MB.tg&&MB.tg.alive?MB.tg:null;
 if(!tg){MB.away+=dt;if(MB.away>20){mkReset();return}}else MB.away=0;
 const d=tg?Math.hypot(tg.x-z.x,tg.y-z.y):0,toT=tg?Math.atan2(tg.y-z.y,tg.x-z.x):z.a,st=MB.st;z.ag=tg?1:0;
 const turn=(a,r)=>{let df=Math.atan2(Math.sin(a-z.a),Math.cos(a-z.a));z.a+=Math.max(-r*dt,Math.min(r*dt,df))};
 if(st!=='cdash'&&MB.cc<=0)for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+16){MB.cc=.9;nbHit(o,34,z,300);break}
 if(st==='walk'){z.fz=24;
  if(tg){turn(toT,6);if(d>105)mkMove(z,toT,z.sp*dt);
   if(z.cd<=0){const op=[],lo=d<800&&los(z.x,z.y,tg.x,tg.y);if(d<260)op.push('swind');if(d<330)op.push('sweep','sweep');if(d<430)op.push('smash');if(d>180&&d<720&&lo)op.push('cwind','cwind');if(d<900)op.push('rain');if(d<900&&MB.cc2<=0&&mkMin()===0)op.push('call');
    const o2=op.filter(c=>c!==MB.last),pk=o2.length?o2:op;
    if(pk.length){const c=pk[Math.random()*pk.length|0];MB.last=c;MB.st=c;MB.rd=0;MB.t={cwind:1,call:1,sweep:.95,smash:1.15,swind:1.05,rain:.9}[c]||.9}}}}
 else if(st==='cwind'){z.fz=25;if(tg)turn(toT,2.6);if(MB.t<=0){MB.dir=z.a;MB.t=.6;MB.hit=new Set();MB.st='cdash'}}
 else if(st==='cdash'){z.fz=26;const ok=mkMove(z,MB.dir,720*dt);for(const o of al)if(o.alive&&!MB.hit.has(o.id)&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+14){MB.hit.add(o.id);nbHit(o,60,z,420)}
  if(!ok||MB.t<=0){MB.st='walk';z.cd=2}}
 else if(st==='call'){z.fz=30;if(tg)turn(toT,3);if(MB.t<=0){mkCall(z);MB.cc2=16;MB.st='walk';z.cd=1.8}}
 else if(st==='sweep'){z.fz=31;if(tg)turn(toT,3);if(MB.t<=0){mkSweep(z,al);MB.st='sweeping';MB.t=.5}}
 else if(st==='sweeping'){z.fz=32;if(MB.t<=0){MB.st='walk';z.cd=1.4}}
 else if(st==='smash'){z.fz=33;if(tg&&MB.t>.35)turn(toT,3);if(MB.t<=0){mkSmash(z,al);MB.st='smashing';MB.t=.55}}
 else if(st==='smashing'){z.fz=34;if(MB.t<=0){MB.st='walk';z.cd=1.6}}
 else if(st==='rain'){z.fz=35;if(tg)turn(toT,3);if(!MB.rd){MB.rd=1;mkRain(z,tg||z)}if(MB.t<=0){MB.rd=0;MB.st='walk';z.cd=1.8}}
 else if(st==='swind'){z.fz=29;if(tg)turn(toT,3);if(MB.t<=0){for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<210)nbHit(o,50,z,460);for(const q of zs)if(Math.hypot(q.x-z.x,q.y-z.y)<210)nbShove(q,z,140,30);evs.push([Math.round(z.x),Math.round(z.y),210,2]);MB.st='walk';z.cd=1.8}}}
mkMake();
/* YETI KING (kd 21, nb:3, yk:1): snow boss, the late-game one. He sleeps at YK. Come within 270 px or damage him to wake him.
   HP 9000 + 1000 per extra player within 1200 px. Leash 900 px; 20 s with nobody left = back to sleep at full HP. z.fz pose:
   40 asleep, 41 waking (immune), 42 walk, 43 smash wind-up, 44 smash, 45 snowball held up, 46 snowball thrown, 47 roll wind-up, 48 rolling, 49 blizzard warning, 50 blizzard, 51 dying,
   52 punch wind-up, 53 punch stretching out, 54 punch pulling back, 55 ice spike wind-up. 'dz' type 5 = beard icicle [x,y,r,0,5,vx,vy], type 6 = stretch punch [x,y,reach,fist distance,6,angle*1000].
   Extra 'dz' entries: type 3 = blizzard [x,y,secondsLeft*10,phase 0 warning/1 storm], type 4 = giant snowball [x,y,r,0,4,vx,vy]. */
const KB={st:'sleep',t:0,z:null,cdUntil:0,lt:0,away:0,cc:0,tg:null,dir:0,hit:null,balls:[],ice:[],cr:[],ec:0,ic:0,pn:null,n:0,bt:0,tick:0,last:'',rc:0};
const KZONE=1150,KWARN=4,KSTORM=3,KSMASH=275,KSMW=1.1,KBALL=580,KPW=.65,KPSPD=1800,KARMW=55,KARMR=900,KCRD=1.15;
const kyMad=z=>z.hp<z.mh/2;/* under half health: more icicles, double punch, more crystals */
function kyMake(){KB.z={id:zid++,x:YK.x,y:YK.y,hp:9000,mh:9000,sp:165,dm:0,sd:0,kd:21,rs:5.5,fz:40,sc:1,cd:0,a:Math.PI/2,ag:0,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,nb:3,yk:1};zs.push(KB.z);KB.st='sleep';KB.tg=null;KB.balls.length=0;KB.ice.length=0;KB.cr.length=0;KB.pn=null}
function kyReset(){if(KB.z){const i=zs.indexOf(KB.z);if(i>=0)zs.splice(i,1)}kyMake()}
function kyWake(){const z=KB.z;if(!z||KB.st!=='sleep')return;const n=Math.max(1,[...P.values()].filter(o=>o.alive&&Math.hypot(o.x-YK.x,o.y-YK.y)<1200).length);z.hp=z.mh=9000+1000*(n-1);KB.st='wake';KB.t=2;z.fz=41;z.ag=1;KB.away=0;KB.lt=0;KB.cc=0;KB.rc=0;KB.ec=3;KB.bt=14;KB.ic=1;KB.pn=null;KB.last=''}
function kyHurt(z,d,o){if(z.dead||KB.st==='dying')return;if(KB.st==='sleep'){kyWake();return}if(KB.st==='wake')return;tagG(z,o);z.hp-=d;z.hit=.1;if(z.hp<=0){z.dead=1;payAll(z,GYK);if(o&&o.k!==undefined)o.k++}}
function kyMove(z,a,v){const x=z.x+Math.cos(a)*v,y=z.y+Math.sin(a)*v;if(x<90||y<90||x>WS-90||y>WS-90||Math.hypot(x-YK.x,y-YK.y)>900)return false;mkBreak(x,y,82);z.x=x;z.y=y;return true}
const kyRoofed=o=>inShop(o.x,o.y)||bl.some(b=>o.x>=b.x&&o.x<=b.x+b.w&&o.y>=b.y&&o.y<=b.y+b.h&&inside(o,b));
/* ground smash all around him */
function kySmash(z,al){for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<KSMASH+10)nbHit(o,65,z,540);
 for(const q of zs)if(!q.nb&&Math.hypot(q.x-z.x,q.y-z.y)<KSMASH)nbShove(q,z,160,60);
 mkBreak(z.x,z.y,KSMASH-40);evs.push([Math.round(z.x),Math.round(z.y),KSMASH,2]);for(let i=0;i<6;i++){const a=i/6*TAU;evs.push([Math.round(z.x+Math.cos(a)*150),Math.round(z.y+Math.sin(a)*150),70,1])}}
/* one giant snowball: straight line (no homing), shatters on walls, so it can be side-stepped or blocked by cover */
function kyThrow(z,o){const a=o?Math.atan2(o.y-z.y,o.x-z.x):z.a;z.a=a;KB.balls.push({x:z.x+Math.cos(a)*70,y:z.y+Math.sin(a)*70,vx:Math.cos(a)*KBALL,vy:Math.sin(a)*KBALL,r:36,l:1.6})}
/* icicles from the beard: now and then in the middle of an attack, a fan of 3 at a random player. Walls block them. */
function kyIcicles(z,al){const c=al.filter(o=>o.alive&&!(o.inv>Date.now())&&!inShop(o.x,o.y)&&Math.hypot(o.x-z.x,o.y-z.y)<750);if(!c.length)return;const o=c[Math.random()*c.length|0],bx=z.x+Math.cos(z.a)*95,by=z.y+Math.sin(z.a)*95,a0=Math.atan2(o.y-by,o.x-bx);
 const n=kyMad(z)?3:2;for(let k=-n;k<=n;k++){const a=a0+k*.2;KB.ice.push({x:bx,y:by,vx:Math.cos(a)*560,vy:Math.sin(a)*560,l:1.4})}}
/* the fist hits the end of its reach: crystals fly out in every direction */
function kyBurst(x,y,n){const a0=Math.random()*TAU;for(let k=0;k<n;k++){const a=a0+k/n*TAU;KB.ice.push({x,y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,l:.8})}}
/* crystal eruption: warning circles under every nearby player and around him; after a moment crystals burst out of the ground (dz type 7, ev type 8) */
function kyErupt(z,al){const add=(x,y,t)=>KB.cr.push({x,y,r:78,t});
 for(const o of al)if(o.alive&&!inShop(o.x,o.y)&&Math.hypot(o.x-z.x,o.y-z.y)<900){add(o.x,o.y,KCRD);for(let k=0;k<(kyMad(z)?4:2);k++){const a=Math.random()*TAU,d=110+Math.random()*130;add(o.x+Math.cos(a)*d,o.y+Math.sin(a)*d,KCRD+.2+k*.18)}}
 const n=kyMad(z)?14:9,a0=Math.random()*TAU;for(let k=0;k<n;k++){const a=a0+k/n*TAU,d=k%2?210:360;add(z.x+Math.cos(a)*d,z.y+Math.sin(a)*d,KCRD+(k%2?0:.35))}}
function kyCrystals(dt,al){for(let i=KB.cr.length-1;i>=0;i--){const q=KB.cr[i];if((q.t-=dt)>0)continue;for(const o of al)if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<q.r+8)nbHit(o,35,q,300);evs.push([Math.round(q.x),Math.round(q.y),q.r,8]);KB.cr.splice(i,1)}}
function kyIce(dt,al){for(let i=KB.ice.length-1;i>=0;i--){const q=KB.ice[i];let dead=false;for(let k=0;k<4&&!dead;k++){q.x+=q.vx*dt/4;q.y+=q.vy*dt/4;if(inWall(q.x,q.y,4)){dead=true;break}for(const o of al)if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<15){nbHit(o,18,{x:q.x-q.vx*.1,y:q.y-q.vy*.1},180);dead=true;break}}q.l-=dt;if(dead||q.l<=0)KB.ice.splice(i,1)}}
/* stretch punch: aims at you, locks the spot just before swinging, then the arm shoots 120 px PAST it. Walls stop it. */
function kyReach(z,a,L){let r=60;while(r<L&&!inWall(z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,12))r+=10;return Math.min(r,L)}
function kyAim(z,o){if(!KB.pn)return;const a=o?Math.atan2(o.y-z.y,o.x-z.x):z.a,d=o?Math.hypot(o.x-z.x,o.y-z.y):300;z.a=a;KB.pn.a=a;KB.pn.L=kyReach(z,a,Math.max(340,Math.min(KARMR,d+220)))}
function kyFist(z,al,from,to){const q=KB.pn,c=Math.cos(q.a),s=Math.sin(q.a);for(const o of al){if(!o.alive||q.hit.has(o.id))continue;const dx=o.x-z.x,dy=o.y-z.y,t=dx*c+dy*s;if(t<0||t>to+80||t<from-80||Math.abs(-dx*s+dy*c)>KARMW||!los(z.x,z.y,o.x,o.y))continue;q.hit.add(o.id);nbHit(o,75,{x:o.x-c,y:o.y-s},760)}
 for(const v of zs)if(!v.nb){const dx=v.x-z.x,dy=v.y-z.y,t=dx*c+dy*s;if(t>from&&t<to+70&&Math.abs(-dx*s+dy*c)<KARMW)nbShove(v,z,110,50)}}
function kyBalls(dt,al){for(let i=KB.balls.length-1;i>=0;i--){const q=KB.balls[i];let dead=false;for(let k=0;k<4&&!dead;k++){q.x+=q.vx*dt/4;q.y+=q.vy*dt/4;if(inWall(q.x,q.y,10)){dead=true;break}for(const o of al)if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<q.r+10){nbHit(o,40,{x:q.x-q.vx*.1,y:q.y-q.vy*.1},420);dead=true;break}}
  q.l-=dt;if(dead||q.l<=0){evs.push([Math.round(q.x),Math.round(q.y),55,1]);KB.balls.splice(i,1)}}}
function kyDZ(o){const r=KB.balls.filter(q=>Math.abs(q.x-o.x)<900&&Math.abs(q.y-o.y)<900).map(q=>[Math.round(q.x),Math.round(q.y),q.r,0,4,Math.round(q.vx),Math.round(q.vy)]);
 for(const q of KB.ice)if(Math.abs(q.x-o.x)<900&&Math.abs(q.y-o.y)<900)r.push([Math.round(q.x),Math.round(q.y),10,0,5,Math.round(q.vx),Math.round(q.vy)]);
 for(const q of KB.cr)if(Math.abs(q.x-o.x)<900&&Math.abs(q.y-o.y)<900)r.push([Math.round(q.x),Math.round(q.y),q.r,Math.max(0,Math.round(q.t*10)),7]);
 if(KB.pn&&KB.z&&Math.abs(KB.z.x-o.x)<1200&&Math.abs(KB.z.y-o.y)<1200)r.push([Math.round(KB.z.x),Math.round(KB.z.y),Math.round(KB.pn.L),Math.round(KB.pn.r),6,Math.round(KB.pn.a*1000)]);
 if((KB.st==='bwarn'||KB.st==='bstorm')&&Math.hypot(o.x-YK.x,o.y-YK.y)<KZONE)r.push([Math.round(o.x),Math.round(o.y),Math.max(0,Math.round(KB.t*10)),KB.st==='bstorm'?1:0,3]);return r}
function kyTick(dt,al){const z=KB.z;kyBalls(dt,al);kyIce(dt,al);kyCrystals(dt,al);
 if(KB.st==='cool'){if(Date.now()>=KB.cdUntil)kyMake();return}
 if(!z)return;
 if(KB.st==='sleep'){z.hit-=dt;if(al.some(o=>!(o.inv>Date.now())&&Math.hypot(o.x-z.x,o.y-z.y)<270))kyWake();return}
 if(z.dead){if(KB.st!=='dying'){KB.st='dying';KB.t=2.8;z.fz=51;z.ag=0;KB.balls.length=0;KB.ice.length=0;KB.cr.length=0;KB.pn=null}if((KB.t-=dt)>0)return;DIED.push(z.id);const i=zs.indexOf(z);if(i>=0)zs.splice(i,1);
  evs.push([Math.round(z.x),Math.round(z.y),200,7]);
  const gun=()=>({k:'w',s:5,i:WBS[5][Math.random()*WBS[5].length|0]});
  [gun(),gun(),{k:'a',s:5,i:0},{k:'f',s:5,i:0},{k:'h',s:5,i:0},{k:'p',s:5,i:7},{k:'w',s:6,i:26},{k:'o',s:5,i:3}/* Ice Shotgun, Omega Coin: King */].forEach((it,k)=>{const a=k/8*TAU;let x=z.x+Math.cos(a)*55,y=z.y+Math.sin(a)*55;if(inWall(x,y,12)){x=z.x;y=z.y}GI.push({id:gid++,x:Math.round(x),y:Math.round(y),k:it.k,s:it.s,i:it.i,n:1,ttl:600,hold:0})});
  KB.z=null;KB.st='cool';KB.cdUntil=Date.now()+180000;return}
 z.hit-=dt;z.cd-=dt;KB.t-=dt;KB.cc-=dt;KB.rc-=dt;KB.ec-=dt;
 if(KB.st==='wake'){if(KB.t<=0){KB.st='walk';z.fz=42;z.cd=1}return}
 KB.lt-=dt;if(KB.lt<=0){KB.lt=.3;let b=null,bd=1e9;for(const o of al){if(!o.alive||o.inv>Date.now()||inShop(o.x,o.y)||Math.hypot(o.x-YK.x,o.y-YK.y)>KZONE)continue;const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<bd){bd=d;b=o}}KB.tg=b}
 const tg=KB.tg&&KB.tg.alive?KB.tg:null;
 if(!tg){KB.away+=dt;if(KB.away>20){kyReset();return}}else{KB.away=0;KB.bt-=dt}
 const d=tg?Math.hypot(tg.x-z.x,tg.y-z.y):0,toT=tg?Math.atan2(tg.y-z.y,tg.x-z.x):z.a,st=KB.st;z.ag=tg?1:0;
 const turn=(a,r)=>{const df=Math.atan2(Math.sin(a-z.a),Math.cos(a-z.a));z.a+=Math.max(-r*dt,Math.min(r*dt,df))};
 const walk=cd=>{KB.st='walk';z.fz=42;z.cd=cd};
 if(['smash','smashing','erupt','throw','thrown','rollw','punchw','punch','punchb'].includes(st)&&(KB.ic-=dt)<=0){KB.ic=1.4+Math.random()*1.4;kyIcicles(z,al)}
 if((st==='walk'||st==='throw'||st==='thrown')&&KB.cc<=0)for(const o of al)if(o.alive&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+14){KB.cc=1;nbHit(o,30,z,340);break}
 if(st==='walk'){z.fz=42;
  if(!tg){const hd=Math.hypot(YK.x-z.x,YK.y-z.y);if(hd>40){z.a=Math.atan2(YK.y-z.y,YK.x-z.x);kyMove(z,z.a,z.sp*dt)}return}
  turn(toT,4);if(d>110)kyMove(z,toT,z.sp*dt);
  if(KB.bt<=0){KB.st='bwarn';KB.t=KWARN;z.fz=49;return}
  if(z.cd<=0){let c=null;
   if(d>520&&KB.rc<=0)c='rollw';
   else{const op=[];if(d<KSMASH+20)op.push('smash','smash','smash');if(d>130&&d<760)op.push('throw','throw');if(d>100&&d<780)op.push('punchw','punchw','punchw');if(d<820&&KB.ec<=0)op.push('erupt','erupt');if(d>330&&KB.rc<=0)op.push('rollw','rollw');const o2=op.filter(q=>q!==KB.last),pk=o2.length?o2:op;if(pk.length)c=pk[Math.random()*pk.length|0]}
   if(c){KB.last=c;KB.st=c;KB.n=0;KB.t=c==='smash'?KSMW:c==='throw'?.5:c==='punchw'?KPW:c==='erupt'?.6:.8;if(c==='punchw'){KB.pn={a:toT,L:0,r:0,hit:new Set(),o:tg};kyAim(z,tg)}}}}
 else if(st==='smash'){z.fz=43;if(KB.t<=0){kySmash(z,al);KB.st='smashing';KB.t=.5}}
 else if(st==='erupt'){z.fz=55;if(KB.t<=0){kyErupt(z,al);KB.ec=kyMad(z)?5:7;KB.st='smashing';KB.t=.5}}
 else if(st==='smashing'){z.fz=44;if(KB.t<=0)walk(1.2)}
 else if(st==='punchw'){z.fz=52;if(KB.t>.35){if(!KB.pn.o||!KB.pn.o.alive)KB.pn.o=tg;kyAim(z,KB.pn.o)}if(KB.t<=0){KB.st='punch';KB.pn.r=60;z.fz=53}}
 else if(st==='punch'){z.fz=53;const q=KB.pn;if(q.r<q.L){const from=q.r;q.r=Math.min(q.L,q.r+KPSPD*dt);kyFist(z,al,from,q.r);if(q.r>=q.L){KB.t=.14;kyBurst(z.x+Math.cos(q.a)*q.L,z.y+Math.sin(q.a)*q.L,kyMad(z)?12:8);evs.push([Math.round(z.x+Math.cos(q.a)*q.L),Math.round(z.y+Math.sin(q.a)*q.L),120,2])}}else if(KB.t<=0){KB.st='punchb';z.fz=54}}
 else if(st==='punchb'){z.fz=54;KB.pn.r-=1100*dt;if(KB.pn.r<=60){KB.pn=null;if(kyMad(z)&&!KB.n&&tg){KB.n=1;KB.st='punchw';z.fz=52;KB.t=.45;KB.pn={a:toT,L:0,r:0,hit:new Set(),o:tg};kyAim(z,tg)}else walk(1.1)}}
 else if(st==='throw'){z.fz=45;if(tg&&KB.t>.12){if(!KB.aim||!KB.aim.alive)KB.aim=tg;turn(Math.atan2(KB.aim.y-z.y,KB.aim.x-z.x),5)}
  if(KB.t<=0){const c=al.filter(o=>o.alive&&!(o.inv>Date.now())&&!inShop(o.x,o.y)&&Math.hypot(o.x-z.x,o.y-z.y)<800);const o=c.length?c[(Math.random()*c.length)|0]:tg;kyThrow(z,o);KB.aim=null;KB.n++;KB.st='thrown';KB.t=.18}}
 else if(st==='thrown'){z.fz=46;if(KB.t<=0){if(KB.n<3){KB.st='throw';KB.t=.35}else walk(1.3)}}
 else if(st==='rollw'){z.fz=47;if(tg&&KB.t>.25)turn(toT,4);if(KB.t<=0){KB.dir=z.a;KB.t=Math.max(.5,Math.min(1.35,(d+170)/680));KB.hit=new Set();KB.st='roll'}}
 else if(st==='roll'){z.fz=48;let ok=true;for(let i=0;i<4&&ok;i++){ok=kyMove(z,KB.dir,680*dt/4);for(const o of al)if(o.alive&&!KB.hit.has(o.id)&&Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+12){KB.hit.add(o.id);nbHit(o,50,z,520)}}
  for(const q of zs)if(!q.nb&&Math.hypot(q.x-z.x,q.y-z.y)<14*z.rs+10)nbShove(q,z,120,50);
  if(!ok||KB.t<=0){KB.rc=5;evs.push([Math.round(z.x),Math.round(z.y),90,1]);walk(.9)}}
 else if(st==='bwarn'){z.fz=49;if(KB.t<=0){KB.st='bstorm';KB.t=KSTORM;KB.tick=.5;z.fz=50}}
 else if(st==='bstorm'){z.fz=50;if((KB.tick-=dt)<=0){KB.tick+=.5;for(const o of al)if(o.alive&&Math.hypot(o.x-YK.x,o.y-YK.y)<KZONE&&!kyRoofed(o)&&!(o.soup>Date.now()))nbHit(o,10,o,0)}
  if(KB.t<=0){KB.bt=24;walk(1.2)}}}
kyMake();
/* Omega Coin: Bildircin (om bit 4): when damage leaves you under 35% health, enemies within 200 px are pushed away and stunned 1 s, you get +15 health
   and +35% speed for 3 s (speed is client side). 90 s cooldown. Bosses and sandworms cannot be moved or stunned. Players are hit only if PvP is allowed. */
const QR=200,QCD=90000;
function quailBurst(o){const n=Date.now();o.qcd=n+QCD;o.hp=Math.min(100,o.hp+15);
 const near=(q,r)=>{const d=Math.hypot(q.x-o.x,q.y-o.y);return d<r&&(d<45||los(o.x,o.y,q.x,q.y))};
 for(const q of zs){if(q.dead||q.nb||q.bs||q.mw||!near(q,QR+12*(q.rs||1)))continue;clubKnock(q,o,130);if(q.hn){const d=Math.hypot(q.x-o.x,q.y-o.y)||1;for(let m=0;m<130;m+=5){const x=q.x+(q.x-o.x)/d*5,y=q.y+(q.y-o.y)/d*5;if(inWall(x,y,10))break;q.x=x;q.y=y}}q.stun=1;q.fz=0;if(q.ds){q.ds=0;q.dc=3}}
 if(!inShop(o.x,o.y)&&!(o.sp>n)&&!o.pc)for(const v of P.values()){if(v===o||!v.alive||v.pc||inShop(v.x,v.y)||v.inv>n||v.sp>n||!near(v,QR))continue;const d=Math.hypot(v.x-o.x,v.y-o.y)||1;v.stun=n+1000;send(v,{t:'kb',x:Math.round((v.x-o.x)/d*650),y:Math.round((v.y-o.y)/d*650)});send(v,{t:'stun'})}
 evs.push([Math.round(o.x),Math.round(o.y),QR,3]);send(o,{t:'quail'})}
function quailTick(al){for(const o of al){if(!o.alive)continue;if(((o.om|0)&4)&&o.hp<35&&o.hp<(o.ql===undefined?100:o.ql)&&Date.now()>=(o.qcd||0))quailBurst(o);o.ql=o.hp}}
function tick(){const dt=.05,al=[...P.values()].filter(o=>o.alive);bikeTick();
 fbud=2;if(FC.size>50){const n=Date.now();for(const[k,f]of FC)if(n-f.t>1500)FC.delete(k)}
 if(DW.size&&(rst-=dt)<=0){rst=1;const now=Date.now(),r=[];for(const[id,t]of DW)if(now-t>240000){r.push(id);DW.delete(id);const q=walls[id];wallSet(q,true);reblk(q)}if(r.length){FC.clear();bcast({t:'wl',r})}}
 for(const c of OPEN){c.rt-=dt;if(c.rt<=0)rollRare(c)}
 for(let i=GI.length-1;i>=0;i--){const g=GI[i];g.ttl-=dt;if(g.hold){const h=P.get(g.hold);if(!h||Math.hypot(h.x-g.x,h.y-g.y)>40)g.hold=0}if(g.ttl<=0)GI.splice(i,1)}
 for(const o of al){if(((o.om|0)&16)&&o.hp>0&&o.hp<100)o.hp=Math.min(100,o.hp+dt);if(o.tea>Date.now())o.hp=Math.min(100,o.hp+4*dt);o.rev-=dt;o.hid=o.rev<=0&&trees.some(t=>Math.hypot(o.x-t[0],o.y-t[1])<t[2]-6)}
function bmBurst(b,sx,sy){const w=b.bm,x=b.x-sx,y=b.y-sy;for(let k=0;k<w.bn;k++){const a=b.a0+k/w.bn*Math.PI*2,sp=w.sp||700;bullets.push({x,y,x0:x,y0:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:w.br/sp,rg:w.br,fo:w.fo,pn:w.bp||0,hz:[],d:b.d,o:b.o})}}
 for(let s=0;s<8;s++)for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];if(b.bm){if(!b.T){const sp0=Math.hypot(b.vx,b.vy);b.T=b.bm.rg*2/sp0;b.v0x=b.vx;b.v0y=b.vy;b.l=b.T+b.bm.fu;b.L0=b.l}const f0=Math.max(0,1-(b.L0-b.l)/b.T);b.vx=b.v0x*f0;b.vy=b.v0y*f0}b.x+=b.vx*dt/8;b.y+=b.vy*dt/8;b.l-=dt/8;let dead=b.l<=0||inWall(b.x,b.y);
  if(!dead&&!b.bm)for(const z of zs)if(Math.hypot(z.x-b.x,z.y-b.y)<14*z.rs&&!(b.hz&&b.hz.includes(z))&&!(z.bs&&b.wh)&&!(z.mw&&(z.mw.hp<=0||(b.mh&&b.mh.includes(z.mw))))){if(b.bm||b.rk){dead=true;break}const dd=Math.hypot(b.x-b.x0,b.y-b.y0);WBK=b;hurt(z,(b.fo?b.d*(1.7-1.15*Math.min(1,dd/b.rg)):b.d)*(b.fire?snowMul(z):1),b.o);WBK=null;if(b.ice&&!z.nb&&!z.bs&&!z.mw)z.slw=2.5;if(b.tz)zap(z,b.d,b.o);if(b.hz)b.hz.push(z);if(!(b.pi&&dd<b.pi)&&!(b.pn>0&&b.pn--))dead=true;else if(b.pf)b.d*=b.pf;break}
  if(!dead&&!b.bm&&b.o&&b.o.ws)for(const v of al)if(v!==b.o&&v.alive&&Math.hypot(v.x-b.x,v.y-b.y)<16&&!(b.hz&&b.hz.includes(v))){const dd=Math.hypot(b.x-b.x0,b.y-b.y0);if(b.rk){dead=true;break}if(pvp(b.o,v,b.fo?b.d*(1.7-1.15*Math.min(1,dd/b.rg)):b.d)){if(b.ice&&v.alive)send(v,{t:'deb',k:'ice'});if(b.hz)b.hz.push(v);if(!(b.pi&&dd<b.pi)&&!(b.pn>0&&b.pn--))dead=true;else if(b.pf)b.d*=b.pf;break}}
  if(!dead&&TOMBS.length)for(const t of TOMBS)if(Date.now()-t.born>=1000&&Math.hypot(t.x-b.x,t.y-b.y)<16){if(!b.bm&&!b.rk)tombHurt(t,b.d,b.o);dead=true;break}
  if(dead&&b.rk){const back=inWall(b.x,b.y)?1:0;rocket(b.x-back*b.vx*dt/8,b.y-back*b.vy*dt/8,b.rk,b.d,b.o)}
  if(dead&&b.bm)bmBurst(b,b.vx*dt/8,b.vy*dt/8);
  if(dead)bullets.splice(i,1)}
 for(let i=spits.length-1;i>=0;i--){const q=spits[i];let dead=false;for(let k=0;k<4&&!dead;k++){q.x+=q.vx*dt/4;q.y+=q.vy*dt/4;if(inWall(q.x,q.y)){dead=true;break}for(const o of al){if(o.alive&&Math.hypot(o.x-q.x,o.y-q.y)<16){harm(o,q.d);if(o.hp<=0)die(o);dead=true;break}}}q.l-=dt;if(dead||q.l<=0)spits.splice(i,1)}
 for(let i=nades.length-1;i>=0;i--){const g=nades[i];if(g.tl>0){g.tl-=dt;const nx=g.x+g.vx*dt,ny=g.y+g.vy*dt;if(inWall(nx,ny,4))g.tl=0;else{g.x=nx;g.y=ny}}else if(g.ty===7){if(strikeTick(g,dt))nades.splice(i,1)}else if(g.ty>=2&&g.ty!==6){if(!g.on){g.on=1;g.ttl=g.ty===2?8:g.ty===3?10:g.ty===5?30:5;g.bt=0}g.ttl-=dt;g.fz=g.ttl;if(g.ty===5)turretTick(g,dt);if(g.ty===4){g.bt-=dt;if(g.bt<=0){g.bt=.25;const ow=P.get(g.oid)||{x:g.x,y:g.y,k:0};for(const q of zs)if(!q.dead&&Math.hypot(q.x-g.x,q.y-g.y)<70)hurt(q,7,ow)}}if(g.ttl<=0)nades.splice(i,1)}else if(g.ty===1){g.ttl-=dt;let hit=false;for(const q of zs)if(!q.dead&&Math.hypot(q.x-g.x,q.y-g.y)<22){hit=true;break}if(hit){mineBlast(g.x,g.y,P.get(g.oid)||{x:g.x,y:g.y,k:0});nades.splice(i,1)}else if(g.ttl<=0)nades.splice(i,1)}else{g.fz-=dt;if(g.fz<=0){(g.ty===6?freeze:blast)(g.x,g.y,P.get(g.oid)||{x:g.x,y:g.y,k:0});nades.splice(i,1)}}}
 SM=nades.filter(g=>g.ty===2&&g.on);LUS=nades.filter(g=>g.ty===3&&g.on);
 for(const t of TOMBS.slice())if((t.ttl-=dt)<=0)tombBreak(t);
 wormTick(dt);mwTick(dt);hunterTick(dt,al);nbTick(dt,al);mkTick(dt,al);kyTick(dt,al);spT+=dt;
 if(spT>.5){spT=0;cleanup(al);
 if(W.st==='idle')for(const o of al){if(zs.length>=160)break;let n=0;for(const z of zs)if(!z.bs&&!z.mw&&!z.hn&&!z.nb&&Math.hypot(z.x-o.x,z.y-o.y)<850)n++;n+=mwNear(o.x,o.y,850);
  if(n<10+3*zoneAt(o.x,o.y)){const a=Math.random()*TAU,d=620+Math.random()*180,x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;
   if(x>20&&y>20&&x<WS-20&&y<WS-20&&!inWall(x,y,16)&&!inShop(x,y,120)&&!bossArea(x,y,al)){let k=mkZ(zoneAt(x,y));if(k.kd===11){if(mwNear(o.x,o.y,900)<2){mwSpawn(x,y,k.hp);continue}k={kd:5,rs:1,hp:k.hp*.67,sp:k.sp,dm:k.dm}}zs.push({id:zid++,x,y,hp:k.hp,mh:k.hp,sp:k.sp,dm:k.dm,sd:k.sd||0,kd:k.kd,rs:k.rs,fz:0,sc:1+Math.random()*1.5,cd:0,a:0,ag:0,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true})}}}}
 for(let i=zs.length-1;i>=0;i--){const z=zs[i];
  if(z.bs||z.mw||z.hn||z.nb)continue;
  if(z.dead){DIED.push(z.id);zs.splice(i,1);continue}
  let tp=null,td=1e9;for(const o of al){const d=Math.hypot(o.x-z.x,o.y-z.y);if(d<td){td=d;tp=o}}
  if(!tp||td>DESPAWN){zs.splice(i,1);continue}
  z.lt-=dt;z.hit-=dt;if(z.slw>0)z.slw-=dt;
  if(z.frz>0){z.frz-=dt;z.fz=0;continue}
  if(z.stun>0){z.stun-=dt;z.fz=0;continue}
  if(z.lt<=0){z.lt=.2;z.los=null;for(const o of al){if(o.inv>Date.now()||inShop(o.x,o.y))continue;const dz=Math.hypot(o.x-z.x,o.y-z.y);if(dz>50&&SM.some(s=>Math.hypot(s.x-o.x,s.y-o.y)<135))continue;if(dz<(o.hid?55:forestOn(o)?100:240)&&los(z.x,z.y,o.x,o.y)&&!bushBlock(z.x,z.y,o.x,o.y)){z.los=o;break}}}
  if(z.los&&!z.los.alive)z.los=null;
  if(z.ln&&!inShop(tp.x,tp.y))z.los=tp;if(z.los&&inShop(z.los.x,z.los.y))z.los=null;
  if(z.kd===17&&yetiDash(z,dt,al)){push(z,12*z.rs);continue}
  if(z.kd===22&&wolfDash(z,dt,al)){push(z,12*z.rs);continue}
  if(!z.los&&LUS.length&&!z.bs&&!z.mw){let b=null,bd=700;for(const l of LUS){const d=Math.hypot(l.x-z.x,l.y-z.y);if(d<bd){bd=d;b=l}}if(b&&bd>30){z.ag=1;z.lost=0;z.lx=b.x;z.ly=b.y}}
  if(z.kd===7&&!z.wk){if(td<(forestOn(tp)?50:100)){z.wk=1;z.ag=1}else{z.ag=0;continue}}
  if(z.kd===4){if(z.fz>0){z.fz-=dt;if(td>150)z.fz=0;else if(z.fz<=0){DIED.push(z.id);explode(z);zs.splice(i,1);continue}}else if(td<70&&z.los)z.fz=1.2}
  if(z.los){z.ag=1;z.lost=0;z.lx=z.los.x;z.ly=z.los.y}else if(z.ag){z.lost+=dt;if(z.lost>3||td>520)z.ag=0}
  if(z.ag){const tx=z.los?z.los.x:z.lx,ty=z.los?z.los.y:z.ly,dd=Math.hypot(tx-z.x,ty-z.y);z.pt-=dt;if(z.pt<=0){z.pt=.25;z.dir=dd<70||los(z.x,z.y,tx,ty)}
   let ax=tx-z.x,ay=ty-z.y;if(!z.dir&&dd<700){const s=stepDir(z,tx,ty);if(s){ax=s[0];ay=s[1]}}
   z.a=Math.atan2(ay,ax);let mv=1;if(z.kd===4&&z.fz>0)mv=0;else if((z.kd===3||z.kd===18)&&z.los&&dd<340)mv=dd<190?-.8:0;z.x+=Math.cos(z.a)*z.sp*dt*mv*(z.slw>0?.5:1);z.y+=Math.sin(z.a)*z.sp*dt*mv*(z.slw>0?.5:1)}
  else{z.wt-=dt;if(z.wt<=0){z.wt=2+Math.random()*3;z.wa=Math.random()*TAU}z.a=z.wa;z.x+=Math.cos(z.wa)*14*dt;z.y+=Math.sin(z.wa)*14*dt}
  push(z,12*z.rs);
  if(z.kd===3||z.kd===18){z.sc-=dt;if(z.los&&z.sc<=0&&td<420){z.sc=1.6+Math.random()*.6;const a=Math.atan2(z.los.y-z.y,z.los.x-z.x);spits.push({id:sid++,x:z.x+Math.cos(a)*16,y:z.y+Math.sin(a)*16,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:1.5,d:z.sd,sn:z.kd===18?1:0})}}
  z.cd-=dt;if(z.dm>0&&td<26*z.rs&&z.cd<=0){z.cd=.8;harm(tp,z.dm);if(z.kd===5){tp.weak=Date.now()+2000;send(tp,{t:'deb',k:'weak'})}else if(z.kd===6)send(tp,{t:'deb',k:'slow'});if(tp.hp<=0)die(tp)}}
 for(const z of zs)if(!z.bs&&!z.mw)shopOut(z,12*(z.rs||1));
 quailTick(al);
 const pl=al.map(o=>[o.id,o.name,Math.round(o.x),Math.round(o.y),+o.a.toFixed(2),o.w,o.c,o.f,+(o.fa||0).toFixed(2),Math.ceil(o.hp),o.cg||0,o.om|0,o.pc?1:0]);
 const bt=W.st==='idle'?[]:[...W.tags].filter(id=>{const q=P.get(id);return q&&q.alive});
 for(const o of P.values()){if(!o.u)continue;const z=[],gi=[],cs=[];
  if(o.alive){for(const g of GI)if(Math.abs(g.x-o.x)<750&&Math.abs(g.y-o.y)<750)gi.push([g.id,Math.round(g.x),Math.round(g.y),kc(g.k),g.s,g.i||0,g.hold===o.id?1:0,Math.ceil(g.ttl),g.n||1]);
   for(const c of OPEN)if(Math.abs(c.x-o.x)<850&&Math.abs(c.y-o.y)<850)cs.push([c.id,1]);for(const c of RARE)if(Math.abs(c.x-o.x)<850&&Math.abs(c.y-o.y)<850)cs.push([c.id,2])}
  if(o.alive)for(const q of zs)if(Math.abs(q.x-o.x)<(q.yk?1500:850)&&Math.abs(q.y-o.y)<(q.yk?1500:850))z.push([q.id,Math.round(q.x),Math.round(q.y),Math.round(q.a*100),Math.round(q.hp),Math.round(q.mh),(q.kd===7&&q.wk?8:q.kd),Math.round(q.rs*10),q.ag?1:0,q.hit>0?1:0,Math.round(Math.max(0,q.fz||0)*10),q.frz>0?1:0,q.stun>0?1:0,q.slw>0?1:0]);
  const sp=[];for(const q of spits)if(Math.abs(q.x-o.x)<850&&Math.abs(q.y-o.y)<850)sp.push([q.id,Math.round(q.x),Math.round(q.y),q.pl?1:q.sn?2:0]);
  const ex=evs.filter(e=>Math.abs(e[0]-o.x)<1300&&Math.abs(e[1]-o.y)<1300);
  const ng=[];for(const g of nades)if(Math.abs(g.x-o.x)<850&&Math.abs(g.y-o.y)<850)ng.push([g.id,Math.round(g.x),Math.round(g.y),g.tl>0?0:1,Math.max(0,Math.round(g.fz*10)),g.cid,g.oid===o.id?1:0,g.ty||0,Math.round((g.ta||0)*100),g.sc|0]);
  const wh=[];if(o.alive)for(const w of MW)if(w.hole.a>0&&Math.abs(w.hole.x-o.x)<850&&Math.abs(w.hole.y-o.y)<850)wh.push([w.id,Math.round(w.hole.x),Math.round(w.hole.y),w.hole.r,+w.hole.a.toFixed(2)]);
  send(o,{t:'s',mt:TOMBS.filter(t=>t.owner===o.id).map(t=>[Math.round(t.x),Math.round(t.y)]),tb:TOMBS.filter(t=>Math.abs(t.x-o.x)<900&&Math.abs(t.y-o.y)<900).map(t=>[t.id,Math.round(t.x),Math.round(t.y),Math.max(0,Math.ceil(t.hp)),t.name]),hm:HT.filter(h=>h.z&&!h.z.dead&&h.z.hp>0).map(h=>[Math.round(h.z.x),Math.round(h.z.y)]),dz:kyDZ(o).concat(nbDZ(o),MB.bz.filter(q=>Math.abs(q.x-o.x)<900&&Math.abs(q.y-o.y)<900).map(q=>[Math.round(q.x),Math.round(q.y),q.r,Math.round(q.t/q.m*100),1])),nb:NB.st==='idle'?0:1,dd:DIED,wh,i:o.id,me:{hp:Math.ceil(o.hp),k:o.k,g:o.g||0},p:pl,z,gi,c:cs,sp,ex,ng,bk:BKS(o),ad:Math.max(0,Math.ceil((W.cdUntil-Date.now())/1000)),bt:bt,bs:W.st==='idle'?0:[W.st==='sum'?1:2,Math.round(W.hp),W.mh,Math.round(W.hole.x),Math.round(W.hole.y),W.hole.r,+W.hole.a.toFixed(2)]})}evs.length=0;DIED.length=0}


let WD=0,wdc=0,WBK=null;
const W={st:'idle',hp:0,mh:3000,t:0,el:0,wt:0,hole:{x:0,y:0,r:80,a:0},path:[],hx:0,hy:0,a:0,seg:[],ld:0,vis:0,idle:0,cdUntil:0,dead:0,tags:new Set()};
const WNB=14,WSP=34,WBR=k=>1.25*(k===0?2:1.8-.7*(k-1)/(WNB-1));
function wormReset(){W.tags.clear();zs=zs.filter(z=>!z.bs);W.st='idle';W.vis=0;W.seg=[];W.hole.a=0}
function wormStart(){wormReset();for(const o of P.values())if(o.alive)W.tags.add(o.id);W.hp=W.mh=2600+400*[...P.values()].filter(o=>o.alive).length;W.st='sum';W.t=3;
 for(let k=WNB;k>=0;k--){const z={id:zid++,x:-9999,y:-9999,hp:500,mh:500,sp:0,dm:0,sd:0,kd:k?10:9,rs:WBR(k),fz:0,sc:1,cd:0,a:0,ag:0,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,bs:1};zs.push(z);W.seg[k]=z}
 bcast({t:'bm',k:'spawn'})}
function wormHole(first){const al=[...P.values()].filter(o=>o.alive);let x=ALT.x,y=ALT.y;
 for(let n=0;n<50;n++){let bx=ALT.x,by=ALT.y,d=230+Math.random()*80;if(!first){const t=al[Math.random()*al.length|0];if(t){bx=t.x;by=t.y}d=230+Math.random()*190}
  const a=Math.random()*TAU;x=Math.max(130,Math.min(WS-130,bx+Math.cos(a)*d));y=Math.max(130,Math.min(WS-130,by+Math.sin(a)*d));if(!inWall(x,y,100))break}
 W.hole.x=x;W.hole.y=y;W.hole.r=80;W.hole.a=0;W.st='tele';W.t=1.6}
function wormEmerge(){let t=null,td=1e9;for(const o of P.values())if(o.alive){const d=Math.hypot(o.x-W.hole.x,o.y-W.hole.y);if(d<td){td=d;t=o}}
 W.hx=W.hole.x;W.hy=W.hole.y;W.a=t?Math.atan2(t.y-W.hy,t.x-W.hx):0;W.path=[{x:W.hx,y:W.hy}];W.st='out';W.mode='aim';W.mt=.5;W.t=7+Math.random()*2;W.el=0;W.wt=0;W.vis=1;wormPlace(.3)}
function wormPlace(sc){for(let k=0;k<=WNB;k++){const want=k*WSP;let x=W.hx,y=W.hy;
  if(k>0){let d=0,px=W.hx,py=W.hy,found=false;for(const q of W.path){const sd=Math.hypot(q.x-px,q.y-py);if(d+sd>=want){const f=(want-d)/(sd||1);x=px+(q.x-px)*f;y=py+(q.y-py)*f;found=true;break}d+=sd;px=q.x;py=q.y}if(!found){x=px;y=py}}
  const z=W.seg[k],pv=k?W.seg[k-1]:null;z.a=k?(Math.hypot(pv.x-x,pv.y-y)>1?Math.atan2(pv.y-y,pv.x-x):z.a):W.a;z.x=x;z.y=y;z.rs=WBR(k)*sc;z.hp=W.hp;z.mh=W.mh;z.dead=0}}
function wormHurt(z,d,o){if(!W.vis||W.hp<=0)return;if(WBK){if(WBK.wh)return;WBK.wh=1}tagG(W.seg,o);z.hit=.1;if(WD){if(W.ld===WD){if(d<=W.ldm)return;W.hp-=d-W.ldm;W.ldm=d}else{W.ld=WD;W.ldm=d;W.hp-=d}}else W.hp-=d;if(W.hp<=0)wormDie(o)}
function wormDie(o){const x=W.hx,y=W.hy;payAll(W.seg,GWORM);if(o&&o.k!==undefined)o.k++;for(let k=0;k<=WNB;k+=2)evs.push([Math.round(W.seg[k].x),Math.round(W.seg[k].y),k/2,5]);
 GI.push({id:gid++,x:ALT.x,y:ALT.y,k:'w',s:6,i:20,n:1,ttl:600,hold:0},{id:gid++,x:ALT.x+34,y:ALT.y,k:'h',s:5,i:0,n:1,ttl:600,hold:0},{id:gid++,x:ALT.x-34,y:ALT.y,k:'o',s:5,i:0,n:1,ttl:600,hold:0});/* Omega Coin: Sand */
 for(const s of W.seg)if(s)DIED.push(s.id);
 wormReset();W.cdUntil=Date.now()+90000;bcast({t:'bm',k:'dead'})}
function wormTick(dt){
 for(const z of W.seg)if(z&&z.hit>0)z.hit-=dt;
 if(W.st==='idle')return;
 const al=[...P.values()].filter(o=>o.alive);
 let tg=0;for(const o of al)if(W.tags.has(o.id))tg++;
 if(!tg){wormReset();W.cdUntil=Date.now()+30000;bcast({t:'bm',k:'burrow'});return}
 for(const o of al)o.wcd=(o.wcd||0)-dt;
 if(W.st==='sum'){W.t-=dt;if(W.t<=0)wormHole(true);return}
 if(W.st==='tele'){W.t-=dt;W.hole.a=Math.min(1,1-W.t/1.6);if(W.t<=0)wormEmerge();return}
 if(W.st==='under'){W.t-=dt;W.hole.a=Math.max(0,W.hole.a-dt*1.2);if(W.t<=0)wormHole(false);return}
 if(W.st==='out'){
  W.t-=dt;W.el+=dt;W.wt+=dt;
  let t=al[0],td=1e9;for(const o of al){const d=Math.hypot(o.x-W.hx,o.y-W.hy);if(d<td){td=d;t=o}}
  const want=Math.atan2(t.y-W.hy,t.x-W.hx),da=Math.atan2(Math.sin(want-W.a),Math.cos(want-W.a));W.mt-=dt;if(W.mt<=0){W.mode=W.mode==='aim'?'chg':'aim';W.mt=W.mode==='aim'?.5:1+Math.random()*.35}const aim=W.mode==='aim';W.a+=aim?Math.max(-4.6*dt,Math.min(4.6*dt,da)):Math.sin(W.wt*7)*.2*dt;
  const sp=(aim?300:470)*Math.min(1,.4+W.el*1.2);let nx=W.hx+Math.cos(W.a)*sp*dt,ny=W.hy+Math.sin(W.a)*sp*dt;
  const bad=(x,y)=>inWall(x,y,28)||x<60||y<60||x>WS-60||y>WS-60;
  if(bad(nx,ny)){let ok=false;for(const k of[.6,-.6,1.2,-1.2,1.9,-1.9,2.6]){const a2=W.a+k,x2=W.hx+Math.cos(a2)*sp*dt,y2=W.hy+Math.sin(a2)*sp*dt;if(!bad(x2,y2)){W.a=a2;nx=x2;ny=y2;ok=true;break}}if(!ok){nx=W.hx;ny=W.hy;W.a+=3*dt}}
  W.hx=nx;W.hy=ny;const q0=W.path[0];if(!q0||Math.hypot(q0.x-nx,q0.y-ny)>=6){W.path.unshift({x:nx,y:ny});if(W.path.length>130)W.path.pop()}
  wormPlace(Math.min(1,.3+W.el*1.6));
  if(W.el>.4)W.hole.a=Math.max(0,W.hole.a-dt*.9);
  for(const o of al){if(o.wcd>0)continue;for(const z of W.seg){if(Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+10){o.wcd=.3;harm(o,25);const dx=o.x-z.x,dy=o.y-z.y,L=Math.hypot(dx,dy)||1;send(o,{t:'kb',x:Math.round(dx/L*520),y:Math.round(dy/L*520)});if(o.hp<=0)die(o);break}}}
  for(const z of zs){if(z.bs||z.mw||z.nb||z.dead)continue;if(z.wz>0){z.wz-=dt;continue}for(const s of W.seg){if(Math.hypot(z.x-s.x,z.y-s.y)<14*s.rs+8){z.wz=.35;z.hp-=70;z.hit=.1;if(z.hp<=0)z.dead=1;break}}}
  if(W.t<=0){W.st='dive';W.t=.9;W.hole.x=W.hx;W.hole.y=W.hy;W.hole.r=70;W.hole.a=1}
  return}
 if(W.st==='dive'){W.t-=dt;wormPlace(Math.max(0,W.t/.9));if(W.t<=0){for(const z of W.seg)z.x=z.y=-9999;W.vis=0;W.st='under';W.t=1+Math.random()*.8}}
}
/* small sandworms: they replace the desert brutes. A lighter version of the boss loop: wait under the sand, dark circle, burst out, aim and charge, dive. No tags. */
/* DESPAWN: a zombie or sandworm with no living player this close is removed (they spawn 620-800 px from a player).
   Boss clear zone: no normal zombies or sandworms near an active boss. NURLAN: 1400 px around the shrine. Wormy: 1400 px around the altar and 1100 px around every living player.
   Kept: the bosses themselves, NURLAN's own summoned helpers (ln) and the forest hunters (hn). */
const DESPAWN=950;
function bossArea(x,y,al){return(KB.st!=='sleep'&&KB.st!=='cool'&&Math.hypot(x-YK.x,y-YK.y)<1400)||(NB.st!=='idle'&&Math.hypot(x-KS.x,y-KS.y)<1400)||(MB.st!=='idle'&&MB.st!=='cool'&&Math.hypot(x-MK.x,y-MK.y)<1400)||(W.st!=='idle'&&(Math.hypot(x-ALT.x,y-ALT.y)<1400||al.some(o=>Math.hypot(o.x-x,o.y-y)<1100)))}
function cleanup(al){
 if((KB.st!=='sleep'&&KB.st!=='cool')||NB.st!=='idle'||(MB.st!=='idle'&&MB.st!=='cool')||W.st!=='idle')for(let i=zs.length-1;i>=0;i--){const z=zs[i];if(z.bs||z.mw||z.nb||z.hn||z.ln||z.dead)continue;if(bossArea(z.x,z.y,al)){DIED.push(z.id);zs.splice(i,1)}}
 const gone=new Set();for(const w of MW){const far=!al.some(o=>Math.hypot(o.x-w.x,o.y-w.y)<DESPAWN),boss=bossArea(w.x,w.y,al)||w.seg.some(z=>z.x>-9000&&bossArea(z.x,z.y,al));if(far||boss){gone.add(w);if(boss)for(const z of w.seg)if(z.x>-9000)DIED.push(z.id)}}
 if(gone.size){MW=MW.filter(w=>!gone.has(w));zs=zs.filter(z=>!z.mw||!gone.has(z.mw))}}
let MW=[],mwid=1,DIED=[]; /* DIED: ids killed since the last snapshot, for the client death fade */
const MWN=6,MWSP=17,MWR=k=>k===0?1.3:1.12-.4*(k-1)/(MWN-1);
function mwSpawn(x,y,hp){hp=Math.round(hp);const w={id:mwid++,st:'wait',t:0,x,y,a:0,path:[],seg:[],hp,mh:hp,hole:{x,y,r:44,a:0},mode:'aim',mt:0,el:0,wd:0,wdm:0};
 for(let k=MWN;k>=0;k--){const z={id:zid++,x:-9999,y:-9999,hp,mh:hp,sp:0,dm:0,sd:0,kd:k?12:11,rs:MWR(k),fz:0,sc:1,cd:0,a:0,ag:1,wt:0,wa:0,lost:0,lx:0,ly:0,lt:0,los:null,hit:0,pt:0,dir:true,mw:w};zs.push(z);w.seg[k]=z}MW.push(w);return w}
const mwNear=(x,y,r)=>MW.filter(w=>Math.hypot(w.x-x,w.y-y)<r).length;
const mwBad=(x,y,m)=>x<WS/2-120||x>WS-40||y<40||y>WS/2+120||inWall(x,y,m)||bl.some(b=>x>b.x-m&&x<b.x+b.w+m&&y>b.y-m&&y<b.y+b.h+m);
const mwPrey=(w,al,r)=>{let t=null,td=1e9;for(const o of al){const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<td&&d<(o.hid?55:r)&&!(o.inv>Date.now())&&zoneAt(o.x,o.y)===2){td=d;t=o}}return t};
function mwHole(w,t){for(let n=0;n<30;n++){const a=Math.random()*TAU,d=140+Math.random()*110,x=t.x+Math.cos(a)*d,y=t.y+Math.sin(a)*d;if(zoneAt(x,y)!==2||mwBad(x,y,40))continue;w.x=w.hole.x=x;w.y=w.hole.y=y;w.hole.a=0;w.st='tele';w.t=.9;return true}return false}
function mwPlace(w,sc){for(let k=0;k<=MWN;k++){const want=k*MWSP;let x=w.x,y=w.y;
 if(k){let d=0,px=w.x,py=w.y,found=false;for(const q of w.path){const sd=Math.hypot(q.x-px,q.y-py);if(d+sd>=want){const f=(want-d)/(sd||1);x=px+(q.x-px)*f;y=py+(q.y-py)*f;found=true;break}d+=sd;px=q.x;py=q.y}if(!found){x=px;y=py}}
 const z=w.seg[k],pv=k?w.seg[k-1]:null;z.a=k?(Math.hypot(pv.x-x,pv.y-y)>1?Math.atan2(pv.y-y,pv.x-x):z.a):w.a;z.x=x;z.y=y;z.rs=MWR(k)*sc}}
function mwHurt(z,d,o){const w=z.mw;if(w.hp<=0||(w.st!=='out'&&w.st!=='dive'))return;
 if(WBK){if(!WBK.mh)WBK.mh=[];if(WBK.mh.includes(w))return;WBK.mh.push(w)}
 let n=d;if(WD){if(w.wd===WD){n=Math.max(0,d-w.wdm);w.wdm=Math.max(w.wdm,d)}else{w.wd=WD;w.wdm=d}}
 w.hp-=n;for(const s of w.seg){s.hp=Math.max(0,w.hp);if(w.hp<=0)s.dead=1}z.hit=.1;if(w.hp<=0&&o&&o.k!==undefined){o.k++;earn(o,GKD[11]);vamp(o)}}
function mwTick(dt){if(!MW.length)return;const al=[...P.values()].filter(o=>o.alive),gone=new Set();
 for(const o of al)o.mcd=(o.mcd||0)-dt;
 for(const w of MW){for(const s of w.seg)if(s.hit>0)s.hit-=dt;
  if(w.hp<=0)for(const s of w.seg)DIED.push(s.id);
  if(w.hp<=0||!al.some(o=>Math.hypot(o.x-w.x,o.y-w.y)<1100)){gone.add(w);continue}
  if(w.st==='wait'){w.hole.a=Math.max(0,w.hole.a-dt*1.5);const t=mwPrey(w,al,340);if(t)mwHole(w,t)}
  else if(w.st==='tele'){w.t-=dt;w.hole.a=Math.min(1,1-w.t/.9);if(w.t<=0){let t=null,td=1e9;for(const o of al){const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<td){td=d;t=o}}w.a=Math.atan2(t.y-w.y,t.x-w.x);w.path=[{x:w.x,y:w.y}];w.st='out';w.mode='aim';w.mt=.45;w.t=3.5+Math.random()*1.5;w.el=0;mwPlace(w,.3)}}
  else if(w.st==='out'){w.t-=dt;w.el+=dt;w.mt-=dt;if(w.mt<=0){w.mode=w.mode==='aim'?'chg':'aim';w.mt=w.mode==='aim'?.6:.7+Math.random()*.3}
   let t=al[0],td=1e9;for(const o of al){const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<td){td=d;t=o}}
   const aim=w.mode==='aim',da=Math.atan2(Math.sin(Math.atan2(t.y-w.y,t.x-w.x)-w.a),Math.cos(Math.atan2(t.y-w.y,t.x-w.x)-w.a));w.a+=aim?Math.max(-3.8*dt,Math.min(3.8*dt,da)):Math.sin(w.el*7)*.2*dt;
   const sp=(aim?200:330)*Math.min(1,.4+w.el*1.2);let nx=w.x+Math.cos(w.a)*sp*dt,ny=w.y+Math.sin(w.a)*sp*dt;
   if(mwBad(nx,ny,16)){let ok=false;for(const k of[.6,-.6,1.2,-1.2,1.9,-1.9,2.6]){const a2=w.a+k,x2=w.x+Math.cos(a2)*sp*dt,y2=w.y+Math.sin(a2)*sp*dt;if(!mwBad(x2,y2,16)){w.a=a2;nx=x2;ny=y2;ok=true;break}}if(!ok){nx=w.x;ny=w.y;w.a+=3*dt}}
   w.x=nx;w.y=ny;const q0=w.path[0];if(!q0||Math.hypot(q0.x-nx,q0.y-ny)>=5){w.path.unshift({x:nx,y:ny});if(w.path.length>40)w.path.pop()}
   mwPlace(w,Math.min(1,.3+w.el*1.8));if(w.el>.35)w.hole.a=Math.max(0,w.hole.a-dt*1.1);
   for(const o of al){if(!o.alive||o.mcd>0)continue;for(const z of w.seg){if(Math.hypot(o.x-z.x,o.y-z.y)<14*z.rs+10){o.mcd=.7;harm(o,18);const dx=o.x-z.x,dy=o.y-z.y,L=Math.hypot(dx,dy)||1;send(o,{t:'kb',x:Math.round(dx/L*320),y:Math.round(dy/L*320)});if(o.hp<=0)die(o);break}}}
   if(w.t<=0){w.st='dive';w.t=.6;w.hole.x=w.x;w.hole.y=w.y;w.hole.a=1}}
  else if(w.st==='dive'){w.t-=dt;mwPlace(w,Math.max(0,w.t/.6));if(w.t<=0){for(const z of w.seg)z.x=z.y=-9999;w.st='under';w.t=1.2+Math.random()}}
  else{w.t-=dt;w.hole.a=Math.max(0,w.hole.a-dt*1.2);if(w.t<=0){const t=mwPrey(w,al,600);if(!t||!mwHole(w,t))w.st='wait'}}}
 if(gone.size){MW=MW.filter(w=>!gone.has(w));zs=zs.filter(z=>!z.mw||!gone.has(z.mw))}}
const dmx=o=>(o.rage>Date.now()?1.2:1)*(o.weak>Date.now()?.8:1);
const BOOT=Date.now().toString(36);
process.on('uncaughtException',e=>console.error('uncaught',e));process.on('unhandledRejection',e=>console.error('unhandled',e));
const server=http.createServer((req,res)=>{
 if(req.url==='/status'){let a=0;for(const o of P.values())if(o.alive)a++;res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({server:BOOT,uptimeSec:Math.round(process.uptime()),connected:P.size,alive:a,zombies:zs.length,memMB:Math.round(process.memoryUsage().rss/1048576)}));return}
 const cf=/^\/(map|menu|game|draw|art|world|shop|net|style)\.(js|css)(\?.*)?$/.exec(req.url);/* client parts; no-cache so a phone never mixes old and new files */
 if(cf){try{const b=fs.readFileSync(path.join(__dirname,cf[1]+'.'+cf[2]));res.writeHead(200,{'Content-Type':(cf[2]==='js'?'text/javascript':'text/css')+'; charset=utf-8','Cache-Control':'no-cache'});res.end(b)}catch(e){res.writeHead(404);res.end('Not found')}return}
 const im=/^\/(shopkeeper|face|boss_face|mecid|vusal|zehra|timu|peri|newskin)\.webp$/.exec(req.url);/* skin faces */
 if(im){try{const b=fs.readFileSync(path.join(__dirname,im[1]+'.webp'));res.writeHead(200,{'Content-Type':'image/webp','Cache-Control':'public, max-age=3600'});res.end(b)}catch(e){res.writeHead(404);res.end('Not found')}return}
 if(req.url==='/shop.mp3'){try{const b=fs.readFileSync(path.join(__dirname,'shop.mp3'));res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':b.length,'Cache-Control':'public, max-age=3600'});res.end(b)}catch(e){res.writeHead(404);res.end('Not found')}return}
 if(req.url==='/'||req.url.startsWith('/?')||req.url==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(fs.readFileSync(path.join(__dirname,'index.html')))}
 else if(req.url==='/test'||req.url.startsWith('/test?')){try{const b=fs.readFileSync(path.join(__dirname,'index_test.html'));res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(b)}catch(e){res.writeHead(404);res.end('Not found')}}/* optional test build: put index_test.html next to index.html and open /test */
 else{res.writeHead(404);res.end('Not found')}});
const wss=new WebSocketServer({server});
wss.on('connection',ws=>{const o={ws,id:nid++,u:null,alive:false,life:false,x:0,y:0,a:0,w:0,c:0,f:0,fa:0,hp:100,k:0,hid:false,rev:0,lf:0,t0:0};P.set(o.id,o);
 ws.on('message',async raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}try{await handle(o,m)}catch(e){console.error(e)}});
 ws.on('close',()=>{W.tags.delete(o.id);endLife(o);P.delete(o.id)});ws.on('error',()=>{})});
setInterval(()=>{try{tick()}catch(e){console.error('tick error',e)}},50);
server.listen(PORT,()=>console.log('Ashfall server on port '+PORT));
