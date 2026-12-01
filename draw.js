/* draw */
function oldP(){const w=cw(),wi=WP.indexOf(w),sw=Math.sin(p.wk||0)*Math.min(1,p.sp||0),fl=(p.fl||0)>0;
 ctx.save();ctx.translate(p.x,p.y);ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(1,3,13,9,0,0,TAU);ctx.fill();ctx.rotate(p.a);
 
 
 ctx.fillStyle='#d9692b';ctx.beginPath();ctx.arc(0,0,12.5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.stroke();
 const L=[0,12,16,26,28,20][wi],hc=['#000','#2f3238','#2f3238','#6b4a2f','#3f4636','#2b8f86'][wi];
 ctx.strokeStyle='#e8c39a';ctx.lineWidth=4.5;ctx.lineCap='round';
 if(wi){ctx.fillStyle=hc;ctx.fillRect(7,-2.2,L,4.4);if(wi===2)ctx.fillRect(14,2,4,6);if(wi===4){ctx.fillStyle='#222';ctx.fillRect(16,-4,7,2.5)}if(wi===5){ctx.fillStyle='#7ff5ea';ctx.fillRect(9,-1,L-4,2)}
  ctx.beginPath();ctx.moveTo(3,-9);ctx.lineTo(Math.min(L-4,16),-1);ctx.moveTo(3,9);ctx.lineTo(10,1.5);ctx.stroke();ctx.fillStyle='#e8c39a';[[Math.min(L-4,16),-1],[10,1.5]].forEach(h=>{ctx.beginPath();ctx.arc(h[0],h[1],4.2,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.2;ctx.stroke()})}
 else{ctx.beginPath();ctx.moveTo(3,-9);ctx.lineTo(fl?24:17,-5);ctx.moveTo(3,9);ctx.lineTo(17,5);ctx.stroke();ctx.fillStyle='#e8c39a';[[fl?24:17,-5],[17,5]].forEach(h=>{ctx.beginPath();ctx.arc(h[0],h[1],5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.2;ctx.stroke()})}
 ctx.fillStyle='#3b2a20';ctx.beginPath();ctx.arc(0,0,7,0,TAU);ctx.fill();ctx.fillStyle='#e8c39a';ctx.beginPath();ctx.arc(2.5,0,4.5,0,TAU);ctx.fill();
 if(fl&&wi){ctx.fillStyle=wi===5?'#7ff5ea':'#ffd36b';ctx.beginPath();ctx.arc(7+L+3,0,6,0,TAU);ctx.fill()}
 ctx.restore()}
function oldZ(q){const t=performance.now()/1000,sw=Math.sin(t*(q.ag?8:3)+q.ph),zn=q.zn||1,sk=['','#a3bd8a','#8fa57c','#7e8f6f'][zn],cl=['','#6b5f4c','#5e4b4b','#4b3a3d'][zn],h=q.hit>0;
 ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(1,3,12,8,0,0,TAU);ctx.fill();ctx.rotate(q.a);
 
 ctx.fillStyle=h?'#fff':cl;ctx.beginPath();ctx.arc(0,0,12.5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle='rgba(120,20,20,.65)';ctx.fillRect(-5,-4,4,3);
 ctx.strokeStyle=h?'#fff':sk;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(2,-9);ctx.lineTo(20+sw*2,-6);ctx.moveTo(2,9);ctx.lineTo(20-sw*2,6);ctx.stroke();
 ctx.fillStyle=h?'#fff':sk;[[20+sw*2,-6],[20-sw*2,6]].forEach(hd=>{ctx.beginPath();ctx.arc(hd[0],hd[1],4.5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.2;ctx.stroke()});
 ctx.fillStyle=h?'#fff':sk;ctx.beginPath();ctx.arc(2,sw*1.5,7,0,TAU);ctx.fill();
 ctx.fillStyle=q.ag?'#e23a2e':'#6a5a2a';ctx.fillRect(5,sw*1.5-4,2.5,2.2);ctx.fillRect(5,sw*1.5+1.8,2.5,2.2);
 ctx.restore();
 if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-12,q.y-22,24,3);ctx.fillStyle='#c8483a';ctx.fillRect(q.x-12,q.y-22,24*q.hp/q.mh,3)}}
const OL='#26211c';
function circ(x,y,r,f,lw){ctx.fillStyle=f;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.lineWidth=lw||2.5;ctx.strokeStyle=OL;ctx.stroke()}
function rct(x,y,w,h,f){ctx.fillStyle=f;ctx.fillRect(x,y,w,h);ctx.lineWidth=2;ctx.strokeStyle=OL;ctx.strokeRect(x,y,w,h)}
const WL=[0,12,19,28,31,22,0,0,26,24,30,0,0,0,16,24,34,40,36,28,38,30,0,30,34,0,34,34,36,30,36],ICX={27:26,28:28,30:26,25:35,22:26,6:25,7:26,11:27,12:29,13:27};
const PSC=document.createElement('canvas');PSC.width=PSC.height=480;const PSG=PSC.getContext('2d');
/* aim guide whenever you hold a gun (only drawn for yourself): stops at walls or at the weapon's range. Dark edge keeps it visible on snow. */
function drawAim(){const w=cw();if(paused||p.hp<=0||w.me)return;const cx=Math.cos(p.a),cy=Math.sin(p.a),R=w.rg||400;let d=8;while(d<R&&!inWall(p.x+cx*d,p.y+cy*d,1))d+=6;d=Math.min(d,R);if(d<=34)return;
 ctx.save();ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x+cx*32,p.y+cy*32);ctx.lineTo(p.x+cx*d,p.y+cy*d);ctx.strokeStyle='rgba(20,30,40,.2)';ctx.lineWidth=4.5;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.stroke();ctx.restore()}
function drawP(){if(!p||!inSmoke(p.x,p.y)){drawP0();return}const main=ctx;PSG.setTransform(1,0,0,1,0,0);PSG.globalCompositeOperation='source-over';PSG.globalAlpha=1;PSG.clearRect(0,0,480,480);PSG.setTransform(2,0,0,2,240-p.x*2,240-p.y*2);ctx=PSG;try{drawP0()}finally{ctx=main}PSG.setTransform(1,0,0,1,0,0);PSG.globalCompositeOperation='source-atop';PSG.fillStyle='#14161a';PSG.fillRect(0,0,480,480);const a=ctx.globalAlpha;ctx.globalAlpha=a*.9;ctx.drawImage(PSC,p.x-120,p.y-120,240,240);ctx.globalAlpha=a}
/* bone club pose, one continuous motion: rest at the side -> pull back while charging -> (short wind-up on weak hits) -> strike that speeds up and slows down
   -> small follow-through -> eases back to rest. sw = swing length in s (fl counts down from it). */
const CLUB={rest:.9,sw:.75};
const smo=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u;
const clubBack=c=>mix(mix(CLUB.rest,-1.6,smo(c/.18)),-2.5,smo((c-.18)/.82));
function clubPose(cg,fl,sc){if(cg>0)return{a:clubBack(cg),out:0,tr:null};
 if(!(fl>0))return{a:CLUB.rest,out:0,tr:null};
 const e=CLUB.sw-fl,s0=clubBack(sc||0),top=Math.min(s0,-1.6),A=.11*Math.max(0,Math.min(1,(s0-top)/2.5)),B=.2,end=1.75;
 const hit=t=>{const u=Math.max(0,Math.min(1,(t-A)/B));return mix(top,end,u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2)};
 let a,out=0;if(e<A)a=mix(s0,top,smo(e/A));else if(e<A+B){a=hit(e);out=Math.sin((e-A)/B*Math.PI)}
 else{const q=e-A-B;a=q<.13?end+.14*Math.sin(q/.13*Math.PI/2):mix(end+.14,CLUB.rest,smo((q-.13)/(CLUB.sw-A-B-.13)))}
 /* motion trail: where the club head was during the last 0.09 s of the strike */
 let tr=null;if(e>A&&e<A+B+.09){const from=hit(e-.09),to=hit(Math.min(e,A+B));if(to-from>.03)tr=[from,to,e<A+B?1:1-(e-A-B)/.09]}
 return{a,out,tr}}
function clubTrail(tr,sc){const R=104+14*(sc||0),[a0,a1,al]=tr;for(let i=0;i<5;i++){const u=a0+(a1-a0)*i/5;ctx.fillStyle='rgba(255,244,214,'+(al*(.06+.1*i))+')';ctx.beginPath();ctx.arc(0,0,R,u,a1);ctx.arc(0,0,R-8-3*i,a1,u,true);ctx.closePath();ctx.fill()}}
function drawP0(){const w=cw(),wi=WP.indexOf(w),fl=(p.fl||0)>0,L=WL[wi],me=!!(w.me&&wi>0);
 ctx.save();ctx.translate(p.x,p.y);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(2,4,14,0,TAU);ctx.fill();ctx.rotate(p.a);ctx.lineJoin='round';
 if(wi&&!me){art(ctx,wi);if(wi===10&&(p.spin||0)>.3){ctx.fillStyle='rgba(255,170,60,'+(p.spin*.6)+')';ctx.fillRect(38,-7,6,14)}}
 circ(0,0,14,(p.hf||0)>0?'#fff':(p.col||'#d9692b'));const IM=p.face?FIMG[p.face-1]:null;if(IM&&IM.complete&&IM.naturalWidth){if((p.hf||0)<=0){ctx.save();ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.clip();ctx.rotate(-Math.PI/2);ctx.drawImage(IM,-14,-14,28,28);ctx.restore()}ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.lineWidth=2;ctx.strokeStyle='#26211c';ctx.stroke()}else if(!p.face){circ(-1,0,8.5,p.hair||'#3b2a20',2);circ(3,0,3.8,'#e8c39a',1.5)}drawAcc(ctx,p.acc);
 if(me){const t=Math.max(0,(p.fl||0)/.18);let ang=fl?(1-t)*2-1:-.4;let out=0;if(w.chg){const q=clubPose(p.cg||0,p.fl,p.sc);ang=q.a+(p.cg>=.99?Math.sin(performance.now()/22)*.05:0);out=q.out*6;if(q.tr)clubTrail(q.tr,p.sc)}ctx.save();ctx.rotate(ang);ctx.translate(out,0);if(w.chg){ctx.save();ctx.scale(1.9,1.9);art(ctx,wi);ctx.restore()}else art(ctx,wi);circ(11,-3,4.6,'#e8c39a',2.2);circ(8,3,4.6,'#e8c39a',2.2);ctx.restore()}
 else if(wi){circ(13,-3,4.6,'#e8c39a',2.2);circ(Math.min(10+L-5,26),3,4.6,'#e8c39a',2.2)}
 else{circ(fl?27:17,-8,5,'#e8c39a',2.2);circ(17,8,5,'#e8c39a',2.2)}
 {const hc=p.sel>=0?p.inv[p.sel]:null;if(hc&&hc.k==='g')circ(21,-8,6.5,['#4a6b34','#4a4e57','#9aa0a6','#2f5a7a','#c8602a','#3a3f47','#8fdcff','#d6352a'][hc.i]||'#4a6b34',2)}
 if(fl&&wi&&wi!==18&&!me){const x=10+L;ctx.fillStyle=wi===26?'#bfeaff':wi===5||wi===18?'#7ff5ea':wi===9?'#ff7a30':wi===20||wi===24?'#ffe08a':'#ffb43a';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+7,-5);ctx.lineTo(x+(wi===9?22:16),0);ctx.lineTo(x+7,5);ctx.closePath();ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.stroke()}
 ctx.restore()}
/* death fade: a killed enemy turns red and fades out over 0.3 s */
let dying=[];const DT=.3,DC=document.createElement('canvas');DC.width=DC.height=240;const DG=DC.getContext('2d');
function drawDying(){for(const d of dying){if(d.q.kd===19||d.q.kd===21||d.q.kd===14||d.q.kd===9||d.q.kd===10)continue;/* big bosses have their own death animation */const main=ctx;DG.setTransform(1,0,0,1,0,0);DG.globalCompositeOperation='source-over';DG.clearRect(0,0,240,240);DG.setTransform(2,0,0,2,120-d.q.x*2,120-d.q.y*2);
 ctx=DG;try{drawZ(d.q)}finally{ctx=main}
 DG.setTransform(1,0,0,1,0,0);DG.globalCompositeOperation='source-atop';DG.fillStyle='rgba(235,20,10,.75)';DG.fillRect(0,0,240,240);
 const a=ctx.globalAlpha;ctx.globalAlpha=Math.max(0,1-d.t/DT);ctx.drawImage(DC,d.q.x-60,d.q.y-60,120,120);ctx.globalAlpha=a}}
function bmBurst(b,sx,sy){const w=b.bm,x=b.x-sx,y=b.y-sy;snd('square',300,70,.12,.12);for(let k=0;k<w.bn;k++){const a=b.a0+k/w.bn*Math.PI*2,sp=w.sp||700,q={x,y,x0:x,y0:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:w.br/sp,rg:w.br,fo:w.fo,pn:w.bp||0,hz:[],d:b.d,nd:1};if(b.mine)q.mine=1;else q.rm=1;bs.push(q)}}
function drawNP(b){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.big?b.a0:Math.atan2(b.vy,b.vx));const sc=b.big?2:.8;ctx.scale(sc,sc);ctx.fillStyle='#ffd21e';ctx.strokeStyle='#5a3d00';ctx.lineWidth=2/sc*(b.big?1.4:1.2);ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();if(BFACE.complete&&BFACE.naturalWidth){ctx.save();ctx.beginPath();ctx.arc(0,0,7,0,TAU);ctx.clip();ctx.rotate(-Math.PI/2);ctx.globalAlpha=.9;ctx.drawImage(BFACE,-8,-8,16,16);ctx.globalAlpha=.5;ctx.fillStyle='#ffd21e';ctx.fillRect(-8,-8,16,16);ctx.restore()}ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.stroke();ctx.restore()}
function drawNurlan(q){const t=performance.now()/1000,po=Math.round(q.fz||0),h=q.hit>0||q.hl>0,R=q.rs||3.8,pr=q.fz>=6&&q.fz<7?q.fz-6:-1,mx=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v+(255-v)*k);return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'},SK2=pr>=0?mx('#e8c39a',pr):'#e8c39a',DK=pr>=0?mx('#26211c',pr):'#26211c';
 const sh=pr>=0?(2+pr*9)*R/3.8:0;ctx.save();ctx.translate(q.x+(Math.random()-.5)*sh*2,q.y+(Math.random()-.5)*sh*2);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(8,14,15*R,12*R,0,0,TAU);ctx.fill();
 if(po===3||po===4){ctx.strokeStyle=po===4?'rgba(255,225,150,.55)':'rgba(255,225,150,'+(.2+.25*Math.abs(Math.sin(t*10)))+')';ctx.lineWidth=po===4?6:3;ctx.beginPath();ctx.arc(0,0,190,0,TAU);ctx.stroke()}
 const shr=pr>0?1-.7*pr*pr:1;ctx.scale(R*shr,R*shr);ctx.rotate(pr>0?q.a+pr*pr*30:po===4?t*15:q.a);ctx.lineJoin='round';ctx.lineCap='round';
 const sw=q.ag?Math.sin(t*6):0;let A1,A2;
 if(po===1){A1=[3,-17];A2=[3,17]}else if(po===2){A1=[27,-6];A2=[27,6]}else if(po===3||po===4){A1=[0,-30];A2=[0,30]}else if(po===5){A1=[19,-13];A2=[19,13]}else if(po===8){A1=[12,-22];A2=[12,22]}else{A1=[16+sw*4,-12];A2=[16-sw*4,12]}
 for(const[hx,hy]of[A1,A2]){const sy=hy<0?-9:9;ctx.strokeStyle=DK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(0,sy);ctx.lineTo(hx,hy);ctx.stroke();ctx.strokeStyle=h?'#fff':SK2;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,sy);ctx.lineTo(hx,hy);ctx.stroke();ctx.fillStyle=h?'#fff':SK2;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(hx,hy,5,0,TAU);ctx.fill();ctx.stroke()}
 if(po===1){ctx.fillStyle='rgba(255,60,40,'+(.25+.2*Math.sin(t*30))+')';ctx.beginPath();ctx.arc(0,0,19,0,TAU);ctx.fill()}
 ctx.fillStyle=SK2;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();
 if(BFACE.complete&&BFACE.naturalWidth){ctx.save();ctx.rotate(-Math.PI/2);ctx.drawImage(BFACE,-14,-14,28,28);ctx.restore()}
 ctx.lineWidth=2;ctx.strokeStyle=DK;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.stroke();
 if(h){ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill()}
 if(pr>0){ctx.fillStyle='rgba(255,255,255,'+Math.min(1,pr*1.05)+')';ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill()}
 if(po===5){ctx.fillStyle='rgba(140,220,60,.85)';ctx.beginPath();ctx.arc(15,0,4+Math.random()*3,0,TAU);ctx.fill()}
 ctx.restore()}
function drawHunter(q){const t=performance.now()/1000,h=q.hit>0||q.hl>0,sw=Math.sin(t*(q.ag?9:2)+(q.ph||0))*1.5;
 ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(2,4,14,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.lineJoin='round';ctx.lineCap='round';
 rr(ctx,8,-2.5,30,5,h?'#fff':'#2a2a2e');rr(ctx,4,-4,13,8,h?'#fff':'#7a4a24');
 ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(4,-9);ctx.lineTo(24+sw,-3);ctx.moveTo(4,9);ctx.lineTo(15-sw,3);ctx.stroke();
 ctx.strokeStyle=h?'#fff':'#a8561e';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(4,-9);ctx.lineTo(24+sw,-3);ctx.moveTo(4,9);ctx.lineTo(15-sw,3);ctx.stroke();
 circ(0,0,14,h?'#fff':'#6e4a26');
 if(!h){ctx.fillStyle='#e8661c';ctx.fillRect(-9,-12,4,24);ctx.fillRect(-1,-13,4,26)}
 circ(0,0,8,h?'#fff':'#3f5b2b',2);if(!h){ctx.fillStyle='#2e4420';ctx.fillRect(3,-6,6,12);ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.strokeRect(3,-6,6,12)}
 if(q.fz>0){ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(42,0,6+Math.random()*3,0,TAU);ctx.fill();ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.arc(41,0,3,0,TAU);ctx.fill()}
 ctx.restore();
 if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-20,q.y-26,40,6);ctx.fillStyle='#e8661c';ctx.fillRect(q.x-19,q.y-25,38*Math.max(0,q.hp/q.mh),4)}}
/* yeti (kd 17): big fluffy white ape. fz 1 = dash wind-up (shows the path), 2 = dashing.
   Each fur layer is ONE path of many tufts (one stroke + one fill), so it stays cheap with several on screen. */
function fluff(L,fill,lw){ctx.beginPath();for(const[x,y,r]of L){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU)}if(lw){ctx.strokeStyle=OL;ctx.lineWidth=lw;ctx.stroke()}ctx.fillStyle=fill;ctx.fill()}
function ringF(L,cx,cy,rx,ry,n,r){for(let i=0;i<n;i++){const a=i/n*TAU;L.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,r])}L.push([cx,cy,Math.min(rx,ry)+1]);return L}
const YB=ringF([],-3,0,10,15,18,4.2),YS=ringF([],-5,0,6,10,11,3.2),YH=ringF([],6,0,7,7.5,12,3);
function drawYeti(q){const t=performance.now()/1000,po=Math.round(q.fz||0),h=q.hit>0||q.hl>0,R=q.rs||1.6,sw=Math.sin(t*(q.ag?8:3)+q.ph),fur=h?'#fff':'#f7f4ea',sh=po===1?1.6:0;
 ctx.save();ctx.translate(q.x,q.y);ctx.lineJoin='round';ctx.lineCap='round';
 if(po===1){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(230,60,40,'+(.16+.1*Math.abs(Math.sin(t*14)))+')';ctx.fillRect(14,-20,280,40);ctx.strokeStyle='rgba(210,40,30,.8)';ctx.lineWidth=2;ctx.strokeRect(14,-20,280,40);ctx.restore()}
 if(sh)ctx.translate((Math.random()-.5)*sh*2,(Math.random()-.5)*sh*2);
 ctx.fillStyle='rgba(20,40,60,.28)';ctx.beginPath();ctx.ellipse(3,7,15*R,16*R,0,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.scale(R,R);
 if(po===2){ctx.strokeStyle='rgba(120,170,210,.7)';ctx.lineWidth=2;ctx.beginPath();for(const y of[-12,0,12]){ctx.moveTo(-21,y);ctx.lineTo(-37,y)}ctx.stroke()}
 const A=po===1?[[3,-21],[3,21]]:po===2?[[23,-10],[23,10]]:[[14+sw*3,-16],[14-sw*3,16]],AF=[];
 for(const[x,y]of A){const s=y<0?-13:13;for(let k=1;k<=4;k++){const u=k/4;AF.push([x*u*.85,s+(y-s)*u,5.8-k*.35],[x*u*.85-2.5,s+(y-s)*u+(y<0?-2.5:2.5),3])}}
 fluff(AF,fur,2.8);
 for(const[x,y]of A){const o=y<0?-1:1;fluff([[x,y,4.8],[x+3.5,y-3,2.2],[x+4.5,y,2.2],[x+3.5,y+3,2.2]],h?'#fff':'#b98e73',2.2);fluff([[x-4,y+o*2.5,3],[x-4,y-o*2.5,3]],fur,0)}
 fluff(YB,fur,2.8);fluff(YS,h?'#fff':'#e6e1d3',0);
 ctx.strokeStyle='rgba(150,138,115,.55)';ctx.lineWidth=1.1;ctx.beginPath();for(const[x,y]of[[-10,-9],[-12,0],[-10,9],[-5,-13],[-5,13],[-6,-4],[-6,5]]){ctx.moveTo(x+2,y-2);ctx.lineTo(x-1.5,y);ctx.lineTo(x+2,y+2)}ctx.stroke();
 fluff(YH,fur,2.4);
 ctx.save();ctx.translate(12,0);ctx.scale(1.35,1.3);ctx.translate(-10.5,0);
 ctx.fillStyle=h?'#fff':'#b9876a';ctx.beginPath();ctx.ellipse(10.5,0,6,7.6,0,0,TAU);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=1.4;ctx.stroke();
 fluff([[5.4,-5,2.2],[4.8,-1.7,2.1],[4.8,1.7,2.1],[5.4,5,2.2]],fur,0);
 ctx.strokeStyle='#4a2c1c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(8.2,-5.2);ctx.lineTo(10,-.9);ctx.moveTo(8.2,5.2);ctx.lineTo(10,.9);ctx.stroke();
 const ey=q.ag?'#d62f22':'#26180f';dCirc(ctx,10.8,-3,1.25,ey);dCirc(ctx,10.8,3,1.25,ey);
 ctx.fillStyle='#5a382a';ctx.beginPath();ctx.ellipse(12.8,0,1.4,2.2,0,0,TAU);ctx.fill();
 ctx.fillStyle='#3a160f';ctx.beginPath();ctx.ellipse(15,0,po?1.7:.8,po?3.4:2.8,0,0,TAU);ctx.fill();
 ctx.restore();
 ctx.restore();
 if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-18,q.y-37,36,5);ctx.fillStyle='#c8483a';ctx.fillRect(q.x-17,q.y-36,34*Math.max(0,q.hp/q.mh),3)}}
/* YETI KING (kd 21). Poses q.fz 40-51 (see server.js KB). Unit: like drawYeti, scaled by q.rs. Fur body and head are drawn ONCE into canvases, so the huge fluff stays cheap. */
let KGP=0,KGT=0;const KGC={},KGPX=7,KGH=30;
function kgFluff(g,L,fill,lw){g.beginPath();for(const[x,y,r]of L){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}if(lw){g.strokeStyle=OL;g.lineWidth=lw;g.stroke()}g.fillStyle=fill;g.fill()}
function kgSprite(name,paint){let c=KGC[name];if(c)return c;c=document.createElement('canvas');c.width=c.height=KGH*2*KGPX;const g=c.getContext('2d');g.scale(KGPX,KGPX);g.translate(KGH,KGH);g.lineJoin='round';g.lineCap='round';paint(g);return KGC[name]=c}
function kgFur(g,list,col){const R=rng(77);g.strokeStyle=col;g.lineWidth=.55;g.beginPath();for(const[cx,cy,rx,ry,n]of list)for(let i=0;i<n;i++){const a=R()*TAU,u=Math.sqrt(R()),x=cx+Math.cos(a)*rx*u,y=cy+Math.sin(a)*ry*u;g.moveTo(x+1.4,y-1.3);g.quadraticCurveTo(x-.4,y-.5,x-1.5,y+.2);g.quadraticCurveTo(x-.2,y+.5,x+1.2,y+1.5)}g.stroke()}
const kgBody=()=>kgSprite('body',g=>{
 kgFluff(g,ringF(ringF([],-3,0,17.4,22.4,46,2.7),-3,0,15,20,30,4.6),'#c9deec',1.3);kgFluff(g,ringF([],-3,0,16,21,38,3),'#dcebf4',0);kgFluff(g,ringF([],-3.5,0,13.5,18.5,26,4.2),'#e8f2f8',0);
 kgFluff(g,ringF([],-2,0,11.5,16,22,4),'#f8fbfd',.7);kgFluff(g,ringF([],-5,0,7.5,12,16,3.6),'#eaf3f9',0);kgFluff(g,ringF([],-6,0,4.5,8,12,3),'#fdfeff',0);
 kgFur(g,[[-4,0,15,21,120]],'rgba(125,168,198,.36)')});
const kgHead=()=>kgSprite('head',g=>{
 kgFluff(g,ringF([],6,0,9,10.5,20,3.2),'#f6fafd',1.3);kgFluff(g,ringF([],5,0,6.5,8,14,2.8),'#e6f0f7',0);kgFur(g,[[4,0,8,10,34]],'rgba(105,145,175,.5)')});
function kgCrown(g){const P=[];for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?5.4:9.2;P.push([Math.cos(a)*r,Math.sin(a)*r])}dPoly(g,P,'#f2c14e',OL,1);dCirc(g,0,0,5,'#c9971f',OL,.8);dCirc(g,0,0,3.4,'#7a3140',OL,.6);for(let i=0;i<8;i++){const a=i/8*TAU;dCirc(g,Math.cos(a)*7.4,Math.sin(a)*7.4,1,i%2?'#e23a4e':'#4ac2ff',OL,.4)}}
function kgFace(mouth,eyes){
 ctx.fillStyle='#b9876a';ctx.beginPath();ctx.ellipse(13,0,6.2,8,0,0,TAU);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.stroke();
 ctx.strokeStyle='#f6fafd';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(8.6,-7);ctx.quadraticCurveTo(12.6,-4.5,11.4,-1);ctx.moveTo(8.6,7);ctx.quadraticCurveTo(12.6,4.5,11.4,1);ctx.stroke();
 if(eyes){dCirc(ctx,13.6,-3.4,1.25,'#d62f22');dCirc(ctx,13.6,3.4,1.25,'#d62f22')}else{ctx.strokeStyle='#4a2c1c';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(13.4,-4.8);ctx.lineTo(14,-2);ctx.moveTo(13.4,4.8);ctx.lineTo(14,2);ctx.stroke()}
 ctx.fillStyle='#5a382a';ctx.beginPath();ctx.ellipse(15.8,0,1.5,2.3,0,0,TAU);ctx.fill();
 ctx.fillStyle='#3a160f';ctx.beginPath();ctx.ellipse(18,0,.7+mouth*1.7,2.8+mouth*1.4,0,0,TAU);ctx.fill();
 for(const s of[-1,1])dPoly(ctx,[[17.4,s*2],[20.6+mouth,s*3],[17.8,s*3.6]],'#fff',OL,.35);
 /* icy beard */
 for(const[y,l]of[[-7.4,4],[-5.6,6],[5.6,6],[7.4,4]])dPoly(ctx,[[16,y-1.1],[16+l,y*1.08],[16,y+1.1]],'#d6f3ff','#5c9cc0',.4)}
function kgBall(g,x,y,r,spin){dCirc(g,x,y,r,'#fff',OL,r*.09);g.save();g.translate(x,y);g.rotate(spin);for(const[u,v,s]of[[.4,.1,.22],[-.35,-.38,.17],[-.2,.45,.14]])dCirc(g,u*r,v*r,s*r,'#cfe4f3');g.restore()}
/* the stretched punching arm (drawn over the body, in world pixels): a chain of fur puffs from the right shoulder to a big fist */
let KPD=null,KPT=0;
function kgPunch(q,d,R,h){const now=performance.now();if(d!==KPD){KPD=d;KPT=now}const el=Math.min(.08,(now-KPT)/1000),back=Math.round(q.fz)===54,reach=Math.max(60,Math.min(d[2],d[3]+(back?-1100:1800)*el)),a=d[5]/1000,c=Math.cos(a),s=Math.sin(a);
 ctx.save();ctx.translate(q.x,q.y);const sx=-s*15*R,sy=c*15*R,fx=c*reach,fy=s*reach,len=Math.hypot(fx-sx,fy-sy),n=Math.max(4,Math.ceil(len/17)),F=[],I=[];
 for(let i=0;i<=n;i++){const u=i/n,x=sx+(fx-sx)*u,y=sy+(fy-sy)*u,w=56-18*Math.sin(u*Math.PI),wob=(i%2?1:-1)*w*.55;F.push([x,y,w],[x-(fy-sy)/len*wob,y+(fx-sx)/len*wob,w*.55]);I.push([x,y,w*.62])}
 kgFluff(ctx,F,h?'#fff':'#e8f2f8',9);kgFluff(ctx,I,h?'#fff':'#fbfdfe',0);
 ctx.save();ctx.translate(fx,fy);ctx.rotate(a);ctx.scale(1.75,1.75);
 for(const[x,y,an]of[[-8,-36,-1.9],[16,-40,-1.35],[-8,36,1.9],[16,40,1.35],[42,-24,-.55],[42,24,.55],[52,0,0]]){const cx=Math.cos(an),cy=Math.sin(an);dPoly(ctx,[[x-cy*7,y+cx*7],[x+cx*24,y+cy*24],[x+cy*7,y-cx*7]],'#bfeaff','#27607f',2)}/* ice crystals on the fist */
 kgFluff(ctx,[[0,0,42],[24,-25,18],[34,0,20],[24,25,18]],h?'#fff':'#b98e73',9);ctx.strokeStyle='#6a4436';ctx.lineWidth=4;ctx.beginPath();for(const y of[-14,13]){ctx.moveTo(14,y);ctx.lineTo(44,y*.9)}ctx.stroke();kgFluff(ctx,[[-30,18,22],[-30,-18,22],[-40,0,22]],h?'#fff':'#f8fbfd',0);ctx.restore();ctx.restore()}
/* dying Yeti King: ice creeps over him and cracks spread, then he shatters (deathDraw type 7) */
function kgFreeze(u){ctx.fillStyle='rgba(110,190,245,'+Math.min(.62,u*1.1)+')';ctx.beginPath();ctx.ellipse(-1,0,22,25,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(235,250,255,.9)';ctx.lineWidth=.8;ctx.stroke();
 const R=rng(5),k=Math.max(0,(u-.25)/.75);if(!k)return;ctx.strokeStyle='#14405e';ctx.lineWidth=.55+k*.5;ctx.beginPath();for(let i=0;i<9;i++){let a=i/9*TAU+R()*.5,x=0,y=0;ctx.moveTo(x,y);for(let j=1;j<=5&&j<=1+k*5;j++){const aa=a+(R()-.5)*1.3;x+=Math.cos(aa)*5;y+=Math.sin(aa)*5.4;ctx.lineTo(x,y)}}ctx.stroke()}
/* crystal eruption: spikes shoot out of the ground and sink back */
function crystalDraw(q){const t=q.t,g=Math.min(1,t/.08)*Math.max(0,Math.min(1,(.45-t)/.15));if(g<=0)return;ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='rgba(200,238,255,.45)';ctx.beginPath();ctx.ellipse(0,6,q.R,q.R*.7,0,0,TAU);ctx.fill();
 for(const[x,y,h,w]of[[-42,-14,52,13],[38,-18,60,14],[0,-30,48,12],[0,6,92,20],[-24,22,56,14],[28,26,48,13],[52,8,34,10],[-54,12,36,10]]){const H=h*g;dPoly(ctx,[[x-w,y],[x-w*.3,y-H*.75],[x,y-H],[x+w,y]],'#a8def7','#24597a',2.2);dPoly(ctx,[[x-w*.35,y],[x,y-H],[x+w*.15,y]],'#eafaff')}ctx.restore()}
function soulOrb(x,y,r,al){ctx.fillStyle='rgba(150,255,225,'+al*.3+')';ctx.beginPath();ctx.arc(x,y,r*2.4,0,TAU);ctx.fill();ctx.fillStyle='rgba(225,255,245,'+al+')';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
/* one death effect per boss: 4 NURLAN confetti + gold, 5 Wormy sand geysers, 6 Hollow Stag bones + spirits, 7 Yeti King ice shatter */
function deathStart(x,y,R,k){const d=p?Math.hypot(x-p.x,y-p.y):9999,v=Math.max(0,1-d/1100),delay=k===5?R*.13:0,parts=[];
 const n=k===4?80:k===5?26:k===6?34:55;for(let i=0;i<n;i++)parts.push({a:Math.random()*TAU,d:.2+Math.random()*.8,s:.6+Math.random()*.8,r:(Math.random()-.5)*14,c:i});
 rings.push({x,y,R:150,k,t:-delay,l:[0,0,0,0,2.4,1.5,2.8,3][k],parts});
 if(v<=0)return;const at=(ms,f)=>setTimeout(f,delay*1000+ms);
 if(k===4){snd('square',300,900,.12,.18*v);for(let i=0;i<5;i++)at(120+i*110,()=>{snd('triangle',700+i*190,1400+i*190,.14,.18*v);snd('n',3000,0,.07,.12*v)})}
 else if(k===5){at(0,()=>{snd('n',420,0,.5,.3*v);snd('sine',110-R*3,35,.35,.18*v)})}
 else if(k===6){snd('sine',700,120,1.6,.25*v);snd('triangle',1050,260,1.8,.12*v);for(let i=0;i<7;i++)at(i*70,()=>snd('square',500-i*40,200,.05,.12*v))}
 else{snd('n',5000,0,.5,.45*v);snd('sine',80,28,.9,.4*v);for(let i=0;i<9;i++)at(i*60,()=>snd('triangle',2600-i*170,900,.18,.14*v))}
 if(d<700)shake=Math.max(shake,(k===5?.4:1)*(1-d/700))}
function deathDraw(q){if(q.t<0)return;const t=q.t,u=t/q.l,fade=Math.min(1,(1-u)*3),ease=x=>1-Math.pow(1-Math.min(1,x),3),ring=(r,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()};
 ctx.save();ctx.translate(q.x,q.y);ctx.globalAlpha=Math.max(0,fade);
 if(q.k===4){if(t<.5)ring(30+t*520,'rgba(255,236,150,'+(1-t*2)+')',22*(1-t*2)+2);
  const col=['#ff4d6a','#ffd24a','#4ac2ff','#7ae06a','#c07aff','#ffffff'];
  for(const P of q.parts){const r=ease(t*1.3)*230*P.d,x=Math.cos(P.a)*r,y=Math.sin(P.a)*r+t*t*14*P.s;ctx.save();
   if(P.c<18){const h=Math.sin(Math.min(1,t/(.7*P.s))*Math.PI)*70;ctx.translate(x*.7,y*.7-h);ctx.scale(Math.max(.15,Math.abs(Math.cos(t*9+P.c))),1);dCirc(ctx,0,0,9,'#f2c14e','#6a4a08',2);ctx.fillStyle='#fff3b0';ctx.fillRect(-1.5,-4.5,3,9)}
   else{ctx.translate(x,y);ctx.rotate(P.r*Math.min(t,1.2));ctx.scale(1,Math.max(.2,Math.abs(Math.sin(t*7+P.c))));ctx.fillStyle=col[P.c%6];ctx.fillRect(-6*P.s,-3,12*P.s,6)}ctx.restore()}
  if(t<.9)for(let i=0;i<6;i++){const a=i/6*TAU+t*2,r=40+ease(t)*120;dStar(ctx,Math.cos(a)*r,Math.sin(a)*r,15*(1-t),6*(1-t),5,'#fff2a0','#26211c',1.5)}}
 else if(q.k===5){const g=ease(t*2.2);ctx.fillStyle='rgba(110,80,36,'+.75*(1-u)+')';ctx.beginPath();ctx.ellipse(0,0,44*(1-u*.5),30*(1-u*.5),0,0,TAU);ctx.fill();ring(20+g*75,'rgba(240,215,150,'+(1-u)+')',9*(1-u)+1);
  for(const P of q.parts){const r=g*80*P.d,h=Math.sin(Math.min(1,t/(.9*P.s))*Math.PI)*95*P.d;ctx.fillStyle=P.c%3?'#e0bd72':'#b8904a';ctx.beginPath();ctx.arc(Math.cos(P.a)*r,Math.sin(P.a)*r*.7-h,3+5*P.s*(1-u),0,TAU);ctx.fill()}
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(232,208,150,'+.4*(1-u)+')';ctx.beginPath();ctx.arc(Math.cos(i*1.26)*g*45,Math.sin(i*1.26)*g*30-t*22,16+g*20,0,TAU);ctx.fill()}}
 else if(q.k===6){if(t<1)ring(20+ease(t)*270,'rgba(160,255,225,'+(1-t)+')',16*(1-t)+1);
  for(const P of q.parts){if(P.c<24){const r=ease(t*1.6)*190*P.d,h=Math.sin(Math.min(1,t/(.6*P.s))*Math.PI)*45;ctx.save();ctx.translate(Math.cos(P.a)*r,Math.sin(P.a)*r-h);ctx.rotate(P.a+P.r*Math.min(t,.6*P.s));const L=P.c<4?34:13*P.s;ctx.lineCap='round';for(const[w,c]of[[8,'#26211c'],[4.5,'#e8dec6']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(L,0);if(P.c<4){ctx.moveTo(-6,0);ctx.lineTo(6,-17);ctx.moveTo(12,0);ctx.lineTo(24,-13)}ctx.stroke()}ctx.restore()}
   else{const a=P.a+t*3.2*P.s,r=18+t*55*P.d;soulOrb(Math.cos(a)*r,Math.sin(a)*r*.6-t*130*P.s,6*(1-u)+2,1-u)}}}
 else{if(t<.35){ctx.fillStyle='rgba(235,250,255,'+(1-t/.35)+')';ctx.beginPath();ctx.arc(0,0,130+t*420,0,TAU);ctx.fill()}ring(40+ease(t)*330,'rgba(200,238,255,'+Math.max(0,1-t)+')',20*Math.max(0,1-t)+1);
  for(let i=0;i<9;i++){const a=i*.7,r=ease(t*1.2)*(60+(i*37)%90);ctx.fillStyle='rgba(255,255,255,'+.55*Math.max(0,1-u*1.4)+')';ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,26+t*28,0,TAU);ctx.fill()}
  for(const P of q.parts){const r=ease(t*1.5)*290*P.d,h=Math.sin(Math.min(1,t/(.75*P.s))*Math.PI)*80,L=9+20*P.s*(P.c%5?1:1.8);ctx.save();ctx.translate(Math.cos(P.a)*r,Math.sin(P.a)*r-h);ctx.rotate(P.a+P.r*Math.min(t,.75*P.s));dPoly(ctx,[[L,0],[-L*.5,-L*.45],[-L*.3,L*.4]],P.c%3?'#a8def7':'#e6f8ff','#24597a',2);ctx.restore()}
  const ch=Math.sin(Math.min(1,t/1.1)*Math.PI)*170+(t>1.1&&t<1.55?Math.sin((t-1.1)/.45*Math.PI)*34:0);ctx.fillStyle='rgba(20,40,60,.25)';ctx.beginPath();ctx.ellipse(t<1.55?t*60:93,10,34,14,0,0,TAU);ctx.fill();ctx.translate(Math.min(t,1.55)*60,-ch);ctx.rotate(Math.min(t,1.55)*9);ctx.scale(5,5);kgCrown(ctx)}
 ctx.restore()}
function drawKing(q){const t=performance.now()/1000,now=performance.now(),fz=Math.round(q.fz||0),er=fz===55,po=er?43:fz,R=q.rs||5.5,h=q.hit>0||q.hl>0;if(po!==KGP){KGP=po;KGT=now;if((po===41||po===49)&&typeof bossRoar==='function')bossRoar()}const e=(now-KGT)/1000,cl1=v=>Math.max(0,Math.min(1,v));
 ctx.save();ctx.translate(q.x,q.y);ctx.lineJoin='round';ctx.lineCap='round';
 /* warnings on the ground */
 if(po===43&&!er){const u=cl1(e/1.1);ctx.fillStyle='rgba(230,60,40,.13)';ctx.beginPath();ctx.arc(0,0,275,0,TAU);ctx.fill();ctx.fillStyle='rgba(230,60,40,.22)';ctx.beginPath();ctx.arc(0,0,275*u,0,TAU);ctx.fill();ctx.strokeStyle='rgba(205,35,25,.9)';ctx.lineWidth=5;ctx.setLineDash([16,12]);ctx.beginPath();ctx.arc(0,0,275,0,TAU);ctx.stroke();ctx.setLineDash([])}
 if(po===44){const u=cl1(e/.55);ctx.strokeStyle='rgba(60,100,135,'+.8*(1-cl1((e-.4)/.3))+')';ctx.lineWidth=4;for(let i=0;i<11;i++){let a=i/11*TAU+.2,x=Math.cos(a)*80,y=Math.sin(a)*80;ctx.beginPath();ctx.moveTo(x,y);for(let j=1;j<=4;j++){const aa=a+(j%2?.2:-.16);x+=Math.cos(aa)*62;y+=Math.sin(aa)*62;ctx.lineTo(x,y)}ctx.stroke()}ctx.strokeStyle='rgba(255,255,255,'+(1-u)+')';ctx.lineWidth=30*(1-u)+4;ctx.beginPath();ctx.arc(0,0,80+250*u,0,TAU);ctx.stroke()}
 if(po===47){const u=cl1(e/.8);ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(230,60,40,'+(.12+.14*u)+')';ctx.fillRect(0,-89,760,178);ctx.strokeStyle='rgba(205,35,25,.85)';ctx.lineWidth=4;ctx.strokeRect(0,-89,760,178);for(let i=0;i<5;i++){const x=150+i*130+(t*150%130);ctx.beginPath();ctx.moveTo(x-26,-40);ctx.lineTo(x,0);ctx.lineTo(x-26,40);ctx.stroke()}ctx.restore()}
 const PN=po>=52?DZC.find(v=>v[4]===6):null;
 if(po===52&&PN){const u=cl1(e/.65);ctx.save();ctx.rotate(PN[5]/1000);const L=PN[2]+40;/* lane half-width = KARMW */ctx.fillStyle='rgba(230,60,40,.13)';ctx.fillRect(0,-55,L,110);ctx.fillStyle='rgba(230,60,40,.24)';ctx.fillRect(0,-55,L*u,110);ctx.strokeStyle='rgba(205,35,25,.9)';ctx.lineWidth=4;ctx.setLineDash([14,10]);ctx.strokeRect(0,-55,L,110);ctx.setLineDash([]);ctx.restore()}
 if(po===49||po===50){ctx.strokeStyle='rgba(255,255,255,.75)';for(let i=0;i<3;i++){const u=(t*(po===50?1.6:.8)+i/3)%1,r=110+u*190;ctx.lineWidth=7*(1-u)+1;ctx.beginPath();ctx.arc(0,0,r,t*3+i*2,t*3+i*2+4.4);ctx.stroke()}}
 const die=po===51?cl1(e/2.8):0,sh=po===41?3:po===47?3.5:po===49?1.8:die?5:0;if(sh)ctx.translate((Math.random()-.5)*sh*2,(Math.random()-.5)*sh*2);
 ctx.fillStyle='rgba(20,40,60,.28)';ctx.beginPath();ctx.ellipse(8,18,19*R,20*R,0,0,TAU);ctx.fill();
 ctx.rotate(q.a);
 if(po===48){/* rolled into a huge fur ball: snow trail behind, face and paws tumble past */
  for(let i=1;i<7;i++){const u=(t*5+i*.37)%1;ctx.fillStyle='rgba(255,255,255,'+.75*(1-u)+')';ctx.beginPath();ctx.arc(-55-u*190,Math.sin(i*2.4)*62,14+u*24,0,TAU);ctx.fill()}
  ctx.scale(R*1.1,R*1.1);kgFluff(ctx,ringF(ringF([],0,0,16.6,16.6,40,2.5),0,0,14.5,14.5,26,4.4),h?'#fff':'#dcebf4',1.1);kgFluff(ctx,ringF([],0,0,10,10,18,4),'#f9fcfe',0);
  ctx.save();ctx.beginPath();ctx.arc(0,0,17,0,TAU);ctx.clip();const sp=e*15;
  for(const[ph,yy,k]of[[0,0,'face'],[2.1,-10,'paw'],[2.1,10,'paw'],[4.2,-7,'crown'],[1.1,9,'fur'],[3.1,-3,'fur'],[5.2,6,'fur']]){const a=sp+ph,x=Math.sin(a)*15,sx=Math.cos(a);if(sx<=.05)continue;ctx.save();ctx.translate(x,yy);ctx.scale(sx,1);
   if(k==='face'){ctx.translate(-13,0);kgFace(1,1)}else if(k==='paw'){dCirc(ctx,0,0,4.6,'#b9876a',OL,.8);dCirc(ctx,1,0,2,'#8a5f4a')}else if(k==='crown'){ctx.scale(.8,.8);kgCrown(ctx)}else{ctx.strokeStyle='rgba(110,150,180,.75)';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-1,-6);ctx.quadraticCurveTo(3,0,-1,6);ctx.stroke()}ctx.restore()}
  ctx.restore();ctx.restore();return}
 const breathe=po===40?1+.035*Math.sin(t*1.7):po===43?1+.14*cl1(e/1.2):po===44?1.14-.14*cl1(e/.25):po===47?1-.1*cl1(e/.8):1;ctx.scale(R*breathe,R*breathe);
 const sw=po===42&&q.ag?Math.sin(t*8):0,mix2=(a,b,u)=>a+(b-a)*u;let A;
 if(po===40)A=[[19,-16],[19,16]];else if(po===41||po===49||po===50){const w=Math.sin(t*14)*1.5;A=[[9+w,-34],[9-w,34]]}
 else if(po===43){const u=smo(e/.5);A=[[mix2(24,11,u),mix2(-21,-31,u)],[mix2(24,11,u),mix2(21,31,u)]]}
 else if(po===44){const u=cl1(e/.1);A=[[mix2(11,34,u),mix2(-31,-14,u)],[mix2(11,34,u),mix2(31,14,u)]]}
 else if(po===52){const u=smo(e/.35);A=[[mix2(23,-4,u),mix2(24,29,u)],[mix2(23,27,u),mix2(-24,-18,u)]]}else if(po===53||po===54)A=[[24,-22]];else if(po===45)A=[[27,-14],[27,14]];else if(po===46)A=[[37,-10],[37,10]];else if(po===47)A=[[21,-15],[21,15]];else A=[[23+sw*5,-24],[23-sw*5,24]];
 const AF=[],AI=[];for(const[x,y]of A){const sy=y<0?-15:15;for(let k=1;k<=6;k++){const u=k/6,px=x*u*.93,py=sy+(y-sy)*u,rr2=7.6-k*.35,o=y<0?-1:1;AF.push([px,py,rr2],[px-3.6,py+o*3.4,3.7],[px+1.5,py+o*5.2,2.8],[px-4.6,py-o*1.5,3.1]);AI.push([px-.5,py,rr2*.62])}}
 kgFluff(ctx,AF,h?'#fff':'#e8f2f8',2.2);kgFluff(ctx,AI,h?'#fff':'#fbfdfe',0);
 for(const[x,y]of A){const o=y<0?-1:1;kgFluff(ctx,[[x,y,6.2],[x+4.6,y-3.9,2.7],[x+6,y,2.8],[x+4.6,y+3.9,2.7]],h?'#fff':'#b98e73',1.7);kgFluff(ctx,[[x-5.5,y+o*3,3.8],[x-5.5,y-o*3,3.8],[x-7,y,3.8]],h?'#fff':'#f8fbfd',0)}
 ctx.drawImage(kgBody(),-KGH,-KGH,KGH*2,KGH*2);ctx.drawImage(kgHead(),-KGH,-KGH,KGH*2,KGH*2);
 kgFace(po===41||po===49||po===50?1:po===43||po===44||po===46||po>=52?.7:po===40?0:.25,po!==40&&!die);
 ctx.save();ctx.translate(3.5,0);kgCrown(ctx);ctx.restore();
 if(die)kgFreeze(die);
 if(h){ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(1,0,18,21,0,0,TAU);ctx.fill()}
 if(po===45){const u=smo(e/.3);kgBall(ctx,31,0,2.5+5*u,t*2)}
 ctx.restore();
 if((po===53||po===54)&&PN)kgPunch(q,PN,R,h);
 if(po===40){ctx.save();ctx.font='900 30px sans-serif';ctx.textAlign='center';ctx.lineWidth=4;for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;ctx.globalAlpha=1-u;ctx.strokeStyle=OL;ctx.fillStyle='#d6f3ff';const x=q.x+55+u*55+Math.sin(u*7)*8,y=q.y-55-u*80;ctx.strokeText('Z',x,y);ctx.fillText('Z',x,y)}ctx.restore()}}
/* Hollow Stag: deer-skull mask art (skullArt) + boss/mask drawing. Unit: body radius 14. Forward = +x. */
function skullArt(gl){const U=14,bn='#e8dec6',sd='#b8aa8a',seg=[[.22,.2,-.1,.5,-.5,.82,.3],[-.05,.42,.1,.6,.4,.82,.17],[-.32,.62,-.15,.82,-.05,1.04,.17],[-.5,.82,-.75,.76,-.98,.92,.17],[-.52,.8,-.6,1,-.6,1.24,.15]];
 ctx.lineJoin='round';ctx.lineCap='round';
 for(let ps=0;ps<2;ps++)for(const s of[-1,1])for(const a of seg){ctx.strokeStyle=ps?bn:OL;ctx.lineWidth=a[6]*U+(ps?0:1.8);ctx.beginPath();ctx.moveTo(a[0]*U,a[1]*s*U);ctx.quadraticCurveTo(a[2]*U,a[3]*s*U,a[4]*U,a[5]*s*U);ctx.stroke()}
 ctx.fillStyle=bn;ctx.strokeStyle=OL;ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(.4*U,-.44*U);ctx.lineTo(1.22*U,-.2*U);ctx.quadraticCurveTo(1.4*U,0,1.22*U,.2*U);ctx.lineTo(.4*U,.44*U);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(.12*U,0,.62*U,.8*U,0,0,TAU);ctx.fill();ctx.stroke();
 ctx.strokeStyle=sd;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-.2*U,0);ctx.lineTo(1.15*U,0);ctx.stroke();ctx.beginPath();ctx.moveTo(-.1*U,-.5*U);ctx.lineTo(.12*U,-.28*U);ctx.moveTo(-.18*U,.4*U);ctx.lineTo(.05*U,.2*U);ctx.stroke();
 for(const s of[-1,1]){const ex=.5*U,ey=.4*U*s;
  ctx.fillStyle=OL;ctx.beginPath();ctx.ellipse(ex,ey,.15*U,.1*U,s*.35,0,TAU);ctx.fill();
  if(gl>0){const g=ctx.createRadialGradient(ex,ey,1,ex,ey,.9*U);g.addColorStop(0,'rgba(205,255,250,'+.85*gl+')');g.addColorStop(1,'rgba(150,230,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(ex,ey,.9*U,0,TAU);ctx.fill();ctx.fillStyle='rgba(240,255,255,'+(.4+.6*gl)+')';ctx.beginPath();ctx.ellipse(ex,ey,.15*U,.1*U,s*.35,0,TAU);ctx.fill()}
  ctx.fillStyle=OL;ctx.beginPath();ctx.ellipse(1.2*U,s*.08*U,.05*U,.035*U,0,0,TAU);ctx.fill()}}
let MKP=0,MKT=0,MKA=.9,MKL=0;
const ezo=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,MKFX=[];let MKFT=0,MKB=0;
/* one-off effects when the Stag starts an attack: sparks + dust for the club sweep (32), debris + dust + ground cracks for the smash (34) */
function mkEnter(q,f){const v=(typeof p!=='undefined'&&p)?Math.max(0,1-Math.hypot(p.x-q.x,p.y-q.y)/1000):1,R=Math.random;
 if(f===32){if(typeof shake!=='undefined')shake=Math.max(shake,.4*v);if(typeof snd==='function')snd('n',700,0,.3,.3*v);
  for(let i=0;i<26;i++){const a=q.a+(R()*2-1)*1.4,r=170+R()*150,sp=260+R()*260;MKFX.push({k:'s',x:q.x+Math.cos(a)*r,y:q.y+Math.sin(a)*r,vx:Math.cos(a+1.57)*sp,vy:Math.sin(a+1.57)*sp,t:0,l:.25+R()*.25})}
  for(let i=0;i<7;i++){const a=q.a+(R()*2-1)*1.3,r=200+R()*110;MKFX.push({k:'d',x:q.x+Math.cos(a)*r,y:q.y+Math.sin(a)*r,vx:Math.cos(a)*30,vy:Math.sin(a)*30,s:14+R()*10,t:0,l:.5+R()*.3})}}
 if(f===34){const x=q.x+Math.cos(q.a)*260,y=q.y+Math.sin(q.a)*260;if(typeof shake!=='undefined')shake=Math.max(shake,.8*v);
  for(let i=0;i<22;i++){const a=R()*TAU,sp=150+R()*330;MKFX.push({k:'r',x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,s:3+R()*5,c:R()<.5?'232,222,198':'92,74,52',t:0,l:.5+R()*.5})}
  for(let i=0;i<10;i++){const a=R()*TAU,sp=40+R()*110;MKFX.push({k:'d',x:x+Math.cos(a)*40,y:y+Math.sin(a)*40,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,s:18+R()*14,t:0,l:.7+R()*.5})}
  for(let i=0;i<9;i++){const pp=[];for(let j=0;j<4;j++)pp.push([(R()-.5)*.7,28+R()*40]);MKFX.push({k:'c',x,y,a:i*TAU/9+R()*.4,p:pp,t:0,l:1.5})}}}
function mkFx(now){const dt=Math.min(.06,(now-MKFT)/1000);MKFT=now;if(!MKFX.length)return;ctx.save();
 for(let i=MKFX.length-1;i>=0;i--){const o=MKFX[i];o.t+=dt;if(o.t>=o.l){MKFX.splice(i,1);continue}const k=o.t/o.l;
  if(o.k==='c'){ctx.strokeStyle='rgba(30,22,16,'+.8*(1-k*k)+')';ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(o.x,o.y);let x=o.x,y=o.y;for(const q of o.p){x+=Math.cos(o.a+q[0])*q[1];y+=Math.sin(o.a+q[0])*q[1];ctx.lineTo(x,y)}ctx.stroke();continue}
  o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=1-3*dt;o.vy*=1-3*dt;
  if(o.k==='d'){ctx.fillStyle='rgba(150,130,100,'+.35*(1-k)+')';ctx.beginPath();ctx.arc(o.x,o.y,o.s*(1+1.6*k),0,TAU);ctx.fill()}
  else if(o.k==='s'){ctx.strokeStyle='rgba(255,245,215,'+(1-k)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(o.x-o.vx*.05,o.y-o.vy*.05);ctx.stroke()}
  else{ctx.fillStyle='rgba('+o.c+','+(1-k*k)+')';ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.t*8);ctx.fillRect(-o.s/2,-o.s/2,o.s,o.s);ctx.restore()}}
 ctx.restore()}
function drawMaskBoss(q){const f=Math.round(q.fz||0),now=performance.now(),t=now/1000;if(f!==MKP){MKP=f;MKT=now;mkEnter(q,f)}const e=(now-MKT)/1000,h=q.hit>0||q.hl>0,sm=x=>x*x*(3-2*x);
 mkFx(now);
 if(f<23){const gl=f===20?0:f===21?Math.min(1,e/1.2):1,rz=f===22?Math.min(1,e/2.6):0,lf=sm(rz)*95,k=6+rz*1.2,ag=.35+(Math.PI/2-.35)*sm(rz);
  ctx.save();ctx.translate(q.x,q.y);
  if(f>20){const pu=.5+.5*Math.sin(t*5);ctx.strokeStyle='rgba(190,255,245,'+(.25+.25*pu)*gl+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,125+14*pu+rz*60,0,TAU);ctx.stroke();ctx.fillStyle='rgba(190,255,245,'+.1*gl+')';ctx.fill()}
  ctx.fillStyle='rgba(0,0,0,'+.28*(1-.5*rz)+')';ctx.beginPath();ctx.ellipse(10,12,92*(1-.25*rz),62*(1-.25*rz),0,0,TAU);ctx.fill();
  ctx.translate(0,-lf+Math.sin(t*3)*4*rz);ctx.rotate(ag);ctx.scale(k,k);skullArt(gl);ctx.restore();return}
 const po=f,dead=f===27,u=f===23?sm(Math.min(1,e/.9)):1,
  /* club angle (relative to his facing): rest .9, raised back about -2.4..-2.9, strike ends about 1.75 */
  cA0=(()=>{const ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
   if(po===31)return mix(.9,-1.6,sm(Math.min(1,e/.95)));
   if(po===32)return mix(-1.6,1.55,ez(Math.min(1,e/.38)));
   if(po===33)return mix(.9,-.35,sm(Math.min(1,e/1.15)));
   if(po===34)return mix(-.35,0,Math.min(1,e/.14));
   if(po===35)return mix(.9,-1.75,sm(Math.min(1,e/.5)))+Math.sin(t*22)*.05;
   if(po===25)return .1;if(po===26)return .4;return .9+Math.sin(t*3)*.04})(),LN0=po===31?-.5*sm(Math.min(1,e/.95)):po===32?mix(-.5,.55,ezo(Math.min(1,e/.38))):po===33?-.3*sm(Math.min(1,e/1.15)):po===34?mix(-.3,.2,Math.min(1,e/.14)):0,
  CK0=po===33?1+.5*sm(Math.min(1,e/1.15)):po===34?mix(1.5,1,Math.min(1,e/.12)):1,
  LG0=po===31?-3*sm(Math.min(1,e/.95)):po===32?7*Math.sin(Math.min(1,e/.5)*Math.PI):po===33?-5*sm(Math.min(1,e/1.15)):po===34?9*Math.max(0,1-e/.3):0,
  fade=dead?Math.max(0,1-e/2.6):1,R=q.rs||5.2,shk=po===25?2:dead?1.5:0,sc=R*(.4+.6*u)*(dead?1-.3*Math.min(1,e/2.6):1);
 const cdt=Math.min(.1,(now-MKL)/1000);MKL=now;MKA=po>=31&&po<=35?cA0:MKA+(cA0-MKA)*Math.min(1,cdt*9);const cA=MKA;MKB=po>=31&&po<=35?LN0:MKB+(LN0-MKB)*Math.min(1,cdt*8);const ln=MKB,ck=CK0,lg=LG0;
 ctx.save();ctx.translate(q.x+(Math.random()-.5)*shk*2,q.y+(Math.random()-.5)*shk*2);
 if(po===29){const p=Math.min(1,e/1.05);ctx.fillStyle='rgba(255,90,60,.12)';ctx.beginPath();ctx.arc(0,0,210*p,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,120,80,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,210,0,TAU);ctx.stroke()}
 if(po===30){const p=Math.min(1,e/1);ctx.strokeStyle='rgba(240,250,240,'+(.75-.45*p)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,40+130*p,0,TAU);ctx.stroke()}
 if(po===25){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(.1+.08*Math.abs(Math.sin(t*12)))+')';ctx.fillRect(0,-26,430,52);ctx.restore()}
 if(po===31){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(.08+.1*Math.min(1,e/.95))+')';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,310,-1.4,1.4);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,120,80,.5)';ctx.lineWidth=3;ctx.stroke();ctx.restore()}
 if(po===32){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,244,214,'+.3*Math.max(0,1-e/.5)+')';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,310,-1.4,1.4);ctx.closePath();ctx.fill();ctx.restore()}
 if(po===33||po===34){const p=po===33?Math.min(1,e/1.15):1;ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(po===33?.08+.1*p:.3*Math.max(0,1-e/.55))+')';ctx.beginPath();ctx.arc(260,0,170*(po===33?.4+.6*p:1),0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,120,80,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(260,0,170,0,TAU);ctx.stroke();ctx.restore()}
 if(po===32&&e<.5){const k=Math.max(0,1-e/.5),pa=-1.4+2.8*ezo(Math.min(1,e/.38));ctx.save();ctx.rotate(q.a);ctx.lineCap='round';for(let i=0;i<3;i++){ctx.strokeStyle='rgba(255,255,255,'+(.18+.28*i)*k+')';ctx.lineWidth=26-i*8;ctx.beginPath();ctx.arc(0,0,298-i*4,Math.max(-1.4,pa-.35-.5*(2-i)),pa);ctx.stroke()}ctx.restore()}
 if(po===33){const p0=Math.min(1,e/1.15);ctx.save();ctx.rotate(q.a);ctx.strokeStyle='rgba(255,255,255,'+(.2+.4*p0)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(260,0,170*(1.7-.7*p0),0,TAU);ctx.stroke();ctx.restore()}
 ctx.globalAlpha=fade*(f===23?Math.min(1,u*1.5):1);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(8,14,15*R*(.4+.6*u),12*R*(.4+.6*u),0,0,TAU);ctx.fill();
 ctx.save();ctx.scale(sc,sc);ctx.rotate(q.a);ctx.translate(lg,0);ctx.lineJoin='round';ctx.lineCap='round';
 if(po===26){ctx.fillStyle='rgba(75,61,44,.25)';for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(-i*9,0,14-i*1.5,0,TAU);ctx.fill()}}
 const sw=q.ag&&po<25?Math.sin(t*6):0;
 const CS=.82,CO=5,/* CO pushes the club out so the hands stay visible past the bigger body */hp0=[[17,-3.2],[10,3.2]],cc=Math.cos(cA),sn=Math.sin(cA);
 /* the giant Bone Club (same art as the weapon, 1.45x) sits under the hands and body */
 ctx.save();ctx.rotate(cA);ctx.translate(CO,0);ctx.translate(14*CS,0);ctx.scale(ck,ck);ctx.translate(-14*CS,0);ctx.scale(CS,CS);art(ctx,25);ctx.restore();
 if(po===32&&e<.55){const k=Math.max(0,1-e/.55),a1=cA,a0=Math.max(-1.6,cA-2);ctx.save();for(let i=0;i<6;i++){const u=a0+(a1-a0)*i/6;ctx.fillStyle='rgba(255,244,214,'+(.07+.09*i)*k+')';ctx.beginPath();ctx.arc(0,0,52,u,a1);ctx.arc(0,0,43-2*i,a1,u,true);ctx.closePath();ctx.fill()}ctx.strokeStyle='rgba(255,255,255,'+.9*k+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,51,a1-.2,a1);ctx.stroke();ctx.restore()}
 for(let i=0;i<2;i++){const s=i?1:-1,hx=CO+hp0[i][0]*CS,hy=hp0[i][1],ha=[hx*cc-hy*sn,hx*sn+hy*cc];ctx.strokeStyle=OL;ctx.lineWidth=6.4;ctx.beginPath();ctx.moveTo(3,s*10);ctx.lineTo(ha[0],ha[1]);ctx.stroke();ctx.strokeStyle='#4b3d2c';ctx.lineWidth=4.6;ctx.stroke();ctx.fillStyle=h?'#f2e9e0':'#6b5640';ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(ha[0],ha[1],3.6,0,TAU);ctx.fill();ctx.stroke()}
 ctx.save();ctx.rotate(ln);ctx.fillStyle=h?'#f2e9e0':'#4b3d2c';ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();ctx.stroke();
 if(!h){ctx.fillStyle='#587a3c';for(const m of[[-7,-6,4],[-9,5,3.4],[-2,9,2.8],[-12,0,2.6]]){ctx.beginPath();ctx.arc(m[0],m[1],m[2],0,TAU);ctx.fill()}ctx.strokeStyle='#3a2d20';ctx.lineWidth=.8;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(0,0,5+i*2.6,2.2+i,3.6+i*.5);ctx.stroke()}}
 if(f!==23){ctx.save();ctx.translate(3,0);ctx.scale(.9,.9);skullArt(dead?1:po>=25&&po!==27&&po!==26||po===26?1:.7);ctx.restore()}
 ctx.restore();ctx.restore();
 if(f===23){ctx.globalAlpha=1;ctx.save();ctx.translate(0,-(1-u)*95);ctx.rotate(q.a);const kk=R+(7.2-R)*(1-u);ctx.scale(kk,kk);skullArt(1);ctx.restore()}
 if(dead){ctx.globalAlpha=1;const k=Math.min(1,e/2.6);for(let i=0;i<18;i++){const v=(e*.9+i*.137)%1,a=i*2.4+v*3,r=20+(i*29)%60;soulOrb(Math.cos(a)*r*(1-v*.4),Math.sin(a)*r*.6-v*150,(3+(i%4)*2)*k*(1-v)+1,(1-v)*Math.min(1,e*2))}}
 ctx.restore()}
/* Bone minions (kd 20): the skin faces/bodies (SK, drawSkin in menu.js; skin = id%25) turned white like bone. Cached once per skin; needs the face image loaded first. */
const BMC={};
const BFS=[];/* skin indexes that have a webp face (SK[i].face): the minions are whitened copies of these */
function boneSkin(i){let c=BMC[i];if(c)return c;if(!BFS.length)for(let k=0;k<SK.length;k++)if(SK[k].face&&FIMG[SK[k].face-1].naturalWidth)BFS.push(k);const s=SK[BFS[i%BFS.length]];if(!s)return null;
 const IM=FIMG[s.face-1];if(!(IM&&IM.complete&&IM.naturalWidth))return null;
 c=document.createElement('canvas');c.width=c.height=64;drawSkin(c,s);const g=c.getContext('2d');
 try{const d=g.getImageData(0,0,64,64),a=d.data;for(let k=0;k<a.length;k+=4){const L=.3*a[k]+.59*a[k+1]+.11*a[k+2],v=Math.min(255,150+L*.46);a[k]=v;a[k+1]=v*.985;a[k+2]=v*.94}g.putImageData(d,0,0)}
 catch(e){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(246,241,226,.6)';g.fillRect(0,0,64,64)}
 BMC[i]=c;return c}
function drawBoneMinion(q){const h=q.hit>0||q.hl>0,c=boneSkin((q.id|0)%7),R=q.rs||.9,k=R/1.2;
 ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(3,5,14*R,12*R,0,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.scale(k,k);
 if(c)ctx.drawImage(c,-30,-32);else{ctx.fillStyle='#f4efe4';ctx.beginPath();ctx.arc(0,0,16.8,0,TAU);ctx.fill()}
 if(h){ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(0,0,16.8,0,TAU);ctx.fill()}
 ctx.strokeStyle=OL;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,0,16.8,0,TAU);ctx.stroke();
 ctx.strokeStyle='rgba(60,50,40,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,-10);ctx.lineTo(-3,-3);ctx.lineTo(-8,2);ctx.moveTo(6,9);ctx.lineTo(2,14);ctx.stroke();ctx.restore();
 if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-14,q.y-26,28,5);ctx.fillStyle='#e8e2c8';ctx.fillRect(q.x-13,q.y-25,26*Math.max(0,q.hp/q.mh),3)}}
/* arctic wolf (kd 22). q.fz: 1 / 4 wind-up (zigzag path, mirrored), 2 dashing, 3 stop before the next dash. Path numbers match WZA / WZL in server.js. */
function drawWolf(q){const t=performance.now()/1000,po=Math.round(q.fz||0),h=q.hit>0||q.hl>0,R=q.rs||1.2,sw=Math.sin(t*(q.ag?13:4)+q.ph),F=h?'#fff':'#dfe8ef',D=h?'#fff':'#93a9ba',W=h?'#fff':'#f8fbfd';
 ctx.save();ctx.translate(q.x,q.y);ctx.lineJoin='round';ctx.lineCap='round';
 if(po===1||po===4||po===3){const s=po===4?-1:1,P=[[0,0]];let x=0,y=0;for(let k=0;k<(po===3?1:3);k++){const b=q.a+(po===3?0:(k%2?-s:s)*.6);x+=Math.cos(b)*110;y+=Math.sin(b)*110;P.push([x,y])}
  const line=()=>{ctx.beginPath();P.forEach(([u,v],i)=>i?ctx.lineTo(u,v):ctx.moveTo(u,v))};
  line();ctx.strokeStyle='rgba(230,60,40,'+(.2+.1*Math.abs(Math.sin(t*14)))+')';ctx.lineWidth=34;ctx.stroke();line();ctx.strokeStyle='rgba(205,35,25,.9)';ctx.lineWidth=2.5;ctx.setLineDash([10,8]);ctx.stroke();ctx.setLineDash([])}
 if(po===1||po===4)ctx.translate((Math.random()-.5)*2.4,(Math.random()-.5)*2.4);
 ctx.fillStyle='rgba(20,40,60,.26)';ctx.beginPath();ctx.ellipse(2,5,21*R,11*R,q.a,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.scale(R,R);
 if(po===2){ctx.strokeStyle='rgba(120,170,210,.75)';ctx.lineWidth=2;ctx.beginPath();for(const y of[-8,0,8]){ctx.moveTo(-30,y);ctx.lineTo(-48,y)}ctx.stroke()}
 const st=po===2?6:sw*4;for(const[x,y]of[[8+st,-10],[8-st,10],[-12-st,-9],[-12+st,9]]){ctx.fillStyle=D;ctx.beginPath();ctx.ellipse(x,y,5,3.2,0,0,TAU);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=1.4;ctx.stroke()}
 const wag=po?0:sw*4;dPoly(ctx,[[-14,-4],[-24,-6+wag*.5],[-34,wag],[-25,3+wag*.5],[-14,4]],F,OL,1.5);dPoly(ctx,[[-28,wag-2],[-34,wag],[-28,wag+2]],D);
 ctx.fillStyle=F;ctx.beginPath();ctx.ellipse(-3,0,15,8.5,0,0,TAU);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=1.6;ctx.stroke();
 dPoly(ctx,[[-16,0],[-6,-3.5],[9,-3],[9,3],[-6,3.5]],D);
 dPoly(ctx,[[4,-9],[9,-7],[13,-10],[14,0],[13,10],[9,7],[4,9],[7,0]],W,OL,1.3);
 for(const s of[-1,1])dPoly(ctx,[[12,s*4],[10,s*12],[18,s*6.5]],D,OL,1.3);
 dPoly(ctx,[[11,-6.5],[18,-6],[28,-2.5],[29,0],[28,2.5],[18,6],[11,6.5]],F,OL,1.5);dPoly(ctx,[[18,-2.6],[28,-1.6],[28,1.6],[18,2.6]],W);
 dCirc(ctx,28.5,0,2,'#26303a');for(const s of[-1,1])dCirc(ctx,18,s*3.6,1.5,q.ag?'#d62f22':'#2f9fe0');
 if(po){ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();for(const s of[-1,1]){ctx.moveTo(24,s*3);ctx.lineTo(25.5,s*5.5)}ctx.stroke()}
 ctx.restore();
 if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-15,q.y-30,30,4);ctx.fillStyle='#c8483a';ctx.fillRect(q.x-14,q.y-29,28*Math.max(0,q.hp/q.mh),2)}}
function drawZ(q){if(q.kd===22){drawWolf(q);return}if(q.kd===21){drawKing(q);return}if(q.kd===20){drawBoneMinion(q);return}if(q.kd===19){drawMaskBoss(q);return}if(q.kd===14){drawNurlan(q);return}if(q.kd===15){drawNurlan(q);if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-14,q.y-26,28,5);ctx.fillStyle='#e8c84a';ctx.fillRect(q.x-13,q.y-25,26*Math.max(0,q.hp/q.mh),3)}return}if(q.kd===13){drawHunter(q);return}if(q.kd===17){drawYeti(q);return}if(q.kd>=9&&q.kd<16){drawWorm(q);return}if(q.kd===7){drawBushShape(q.x,q.y,20,1);return}const t=performance.now()/1000,sw=Math.sin(t*(q.ag?8:3)+q.ph),zn=q.zn||1,h=q.hit>0||q.hl>0,bc=q.kd===23?'#bfa878':q.kd===24?'#3f5a2c':q.kd===18?'#b8453a':q.kd===16?'#4fb8e8':q.kd===5?'#c9a24e':q.kd===6?'#d7ecf7':q.kd===8?'#4f8a2e':q.kd===1?'#4a8fc9':q.kd===2?'#2d5a33':q.kd===3?'#8f9e3a':q.kd===4?'#c0502a':['','#7fa56b','#6f8f5c','#5f7a52','#8fb0bc'][zn],sk=q.kd===23?'#8a7452':q.kd===24?'#8a9a5a':q.kd===18?'#b9d6e2':q.kd===16?'#a6e6fa':q.kd===5?'#e0c27a':q.kd===6?'#f2fbff':q.kd===8?'#7fb85a':q.kd===1?'#86bde6':q.kd===2?'#3d6e44':q.kd===3?'#c2d268':q.kd===4?'#e08a5a':['','#9fc48a','#8cb078','#7ba068','#b9d3dd'][zn],hx=20+sw*2,hy=20-sw*2;
 ctx.save();ctx.translate(q.x,q.y);{const k=(q.rs||1)*(q.kd===4&&q.fz>0?1+.12*Math.sin(t*30):1);ctx.scale(k,k)}ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(2,4,14,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.lineJoin='round';ctx.lineCap='round';
 ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(6,-9);ctx.lineTo(hx,-9);ctx.moveTo(6,9);ctx.lineTo(hy,9);ctx.stroke();
 ctx.strokeStyle=h?'#fff':sk;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(6,-9);ctx.lineTo(hx,-9);ctx.moveTo(6,9);ctx.lineTo(hy,9);ctx.stroke();
 circ(0,0,14,(h||(q.kd===4&&q.fz>0&&Math.sin(t*28)>0))?'#fff':bc);
 if(q.kd===23){/* mummy runner: bandage wraps and two loose ends flapping behind */ctx.lineCap='butt';ctx.strokeStyle=h?'#fff':'#efe3bf';ctx.lineWidth=3.2;ctx.beginPath();for(const[a,b,c,d]of[[-9,-9,5,-12],[-13,-2,10,-6],[-12,6,11,1],[-6,11,7,8]]){ctx.moveTo(a,b);ctx.lineTo(c,d)}ctx.stroke();ctx.lineCap='round';for(const s of[-1,1]){const w=Math.sin(t*(q.ag?14:4)+q.ph+s)*4;ctx.strokeStyle=OL;ctx.lineWidth=4.5;ctx.beginPath();ctx.moveTo(-11,s*6);ctx.quadraticCurveTo(-20,s*8+w,-29,s*7-w);ctx.stroke();ctx.strokeStyle=h?'#fff':'#efe3bf';ctx.lineWidth=2.4;ctx.stroke()}}
 if(q.kd===24){/* forest stalker: leaf cloak and two branch antlers */for(const[x,y,a]of[[-11,-9,-2.5],[-14,-3,3.3],[-14,4,2.9],[-10,10,2.3],[-4,-12,-1.9],[-4,12,1.9]]){const c=Math.cos(a),s=Math.sin(a);dPoly(ctx,[[x-c*4,y-s*4],[x-s*3.6+c*2,y+c*3.6+s*2],[x+c*10,y+s*10],[x+s*3.6+c*2,y-c*3.6+s*2]],h?'#fff':'#6f9a3a','#24361a',1.2)}for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(2,s*9);ctx.lineTo(-3,s*18);ctx.lineTo(-11,s*21);ctx.moveTo(-3,s*18);ctx.lineTo(3,s*22);ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle=h?'#fff':'#8a6a45';ctx.lineWidth=2;ctx.stroke()}}
 if(q.kd===18){dCirc(ctx,2,0,10.5,h?'#fff':'#f4efe4',OL,1.6);dCirc(ctx,3.5,0,7.5,h?'#fff':'#8fb4c4')}
 if(q.kd===16){for(const[x,y,a]of[[-9,-9,-2.4],[-13,0,Math.PI],[-9,9,2.4]])dPoly(ctx,[[x+Math.cos(a+1.57)*4.5,y+Math.sin(a+1.57)*4.5],[x+Math.cos(a)*12,y+Math.sin(a)*12],[x-Math.cos(a+1.57)*4.5,y-Math.sin(a+1.57)*4.5]],h?'#fff':'#e4fbff','#1f6f9a',1.6);dPoly(ctx,[[-2,-6],[3,0],[-2,6],[-6,0]],'#d6f6ff','#1f6f9a',1.2)}
 if(q.kd===3){circ(11,0,5.5+Math.sin(t*7+q.ph),'#b8ff3a',2);ctx.fillStyle='rgba(30,60,0,.6)';ctx.beginPath();ctx.arc(11,0,2.2,0,TAU);ctx.fill()}
 if(q.kd===4){const lit=q.fz>0&&Math.sin(t*30)>0;for(const yy of[-8,-2.5,3]){ctx.fillStyle=lit?'#fff':'#d8332a';ctx.fillRect(-7,yy,14,4.5);ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.strokeRect(-7,yy,14,4.5)}ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(-9,0,2.5+Math.sin(t*25),0,TAU);ctx.fill()}
 ctx.fillStyle=h?'#ddd':'rgba(40,20,20,.35)';ctx.beginPath();ctx.arc(-4,3,5,0,TAU);ctx.fill();
 ctx.fillStyle=q.ag?'#e23a2e':'#d8cf8a';ctx.beginPath();ctx.arc(8,-4.5,2.6,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(8,4.5,2.6,0,TAU);ctx.fill();
 circ(hx,-9,5,h?'#fff':sk,2.2);circ(hy,9,5,h?'#fff':sk,2.2);
 if(q.kd===18){dCirc(ctx,hy+5,9,5.5,'#fff',OL,1.6);dCirc(ctx,hy+6.5,10.5,2,'#c3dcee')}
 ctx.restore();
 if(q.hp<q.mh){const o=24*(q.rs||1);ctx.fillStyle='#000';ctx.fillRect(q.x-12,q.y-o,24,3);ctx.fillStyle='#c8483a';ctx.fillRect(q.x-12,q.y-o,24*q.hp/q.mh,3)}}
function mkZ(z){const r=Math.random(),bg=.06+z*.06,k=r<bg?2:r<bg+.22?1:0,hv=.8+Math.random()*.45,b=28+z*24,s=(46+z*12+Math.random()*14)*1.15,d=6+z*3;
 if(k===1)return{kd:1,rs:1,hp:b*.7*hv,sp:s*1.5,dm:d};
 if(k===2)return{kd:2,rs:1.3,hp:b*2*hv,sp:s,dm:d*1.3};
 return{kd:0,rs:1,hp:b*hv,sp:s,dm:d}}
function noise(x,y){for(const z of zs){if(Math.hypot(z.x-x,z.y-y)<280&&!z.los){z.ag=1;z.lost=-2;z.lx=x;z.ly=y}}}
const FCC=['#8f7048','#777b80','#cdbf9f','#a08358'],RCC=['#9b5a3c','#4f6a7a','#6a8a4f','#a86a4a'];
function roofCells(b){const S=b.S,cs=b.cs;
 for(const[r,c]of b.cells){const x=b.x+c*S,y=b.y+r*S;ctx.fillStyle=RCC[b.t-6];ctx.fillRect(x,y,S,S);ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.08)':'rgba(0,0,0,.1)';ctx.fillRect(x,y,S,S);ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=1.5;ctx.strokeRect(x,y,S,S)}
 const f=b.cells[0];ctx.fillStyle='#4a3a32';ctx.fillRect(b.x+f[1]*S+S*.6,b.y+f[0]*S+S*.2,16,16);
 ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();
 for(const[r,c]of b.cells){const x=b.x+c*S,y=b.y+r*S;
  if(!cs.has(r*20+c-1)){ctx.moveTo(x,y);ctx.lineTo(x,y+S)}if(!cs.has(r*20+c+1)){ctx.moveTo(x+S,y);ctx.lineTo(x+S,y+S)}
  if(!cs.has((r-1)*20+c)){ctx.moveTo(x,y);ctx.lineTo(x+S,y)}if(!cs.has((r+1)*20+c)){ctx.moveTo(x,y+S);ctx.lineTo(x+S,y+S)}}
 ctx.stroke()}
