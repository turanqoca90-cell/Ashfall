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
const WL=[0,12,19,28,31,22,0,0,26,24,30,0,0,0,16,24,34,40,36,28,38,30,0,30,34,0],ICX={25:35,22:26,6:25,7:26,11:27,12:29,13:27};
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
 circ(0,0,14,(p.hf||0)>0?'#fff':(p.col||'#d9692b'));const IM=p.face?FIMG[p.face-1]:null;if(IM&&IM.complete&&IM.naturalWidth){if((p.hf||0)<=0){ctx.save();ctx.rotate(-Math.PI/2);ctx.drawImage(IM,-14,-14,28,28);ctx.restore()}ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.lineWidth=2;ctx.strokeStyle='#26211c';ctx.stroke()}else if(!p.face){circ(-1,0,8.5,p.hair||'#3b2a20',2);circ(3,0,3.8,'#e8c39a',1.5)}drawAcc(ctx,p.acc);
 if(me){const t=Math.max(0,(p.fl||0)/.18);let ang=fl?(1-t)*2-1:-.4;let out=0;if(w.chg){const q=clubPose(p.cg||0,p.fl,p.sc);ang=q.a+(p.cg>=.99?Math.sin(performance.now()/22)*.05:0);out=q.out*6;if(q.tr)clubTrail(q.tr,p.sc)}ctx.save();ctx.rotate(ang);ctx.translate(out,0);if(w.chg){ctx.save();ctx.scale(1.9,1.9);art(ctx,wi);ctx.restore()}else art(ctx,wi);circ(11,-3,4.6,'#e8c39a',2.2);circ(8,3,4.6,'#e8c39a',2.2);ctx.restore()}
 else if(wi){circ(13,-3,4.6,'#e8c39a',2.2);circ(Math.min(10+L-5,26),3,4.6,'#e8c39a',2.2)}
 else{circ(fl?27:17,-8,5,'#e8c39a',2.2);circ(17,8,5,'#e8c39a',2.2)}
 {const hc=p.sel>=0?p.inv[p.sel]:null;if(hc&&hc.k==='g')circ(21,-8,6.5,['#4a6b34','#4a4e57','#9aa0a6','#2f5a7a','#c8602a','#3a3f47','#8fdcff','#d6352a'][hc.i]||'#4a6b34',2)}
 if(fl&&wi&&wi!==18&&!me){const x=10+L;ctx.fillStyle=wi===5||wi===18?'#7ff5ea':wi===9?'#ff7a30':wi===20||wi===24?'#ffe08a':'#ffb43a';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+7,-5);ctx.lineTo(x+(wi===9?22:16),0);ctx.lineTo(x+7,5);ctx.closePath();ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.stroke()}
 ctx.restore()}
/* death fade: a killed enemy turns red and fades out over 0.3 s */
let dying=[];const DT=.3,DC=document.createElement('canvas');DC.width=DC.height=240;const DG=DC.getContext('2d');
function drawDying(){for(const d of dying){const main=ctx;DG.setTransform(1,0,0,1,0,0);DG.globalCompositeOperation='source-over';DG.clearRect(0,0,240,240);DG.setTransform(2,0,0,2,120-d.q.x*2,120-d.q.y*2);
 ctx=DG;try{drawZ(d.q)}finally{ctx=main}
 DG.setTransform(1,0,0,1,0,0);DG.globalCompositeOperation='source-atop';DG.fillStyle='rgba(235,20,10,.75)';DG.fillRect(0,0,240,240);
 const a=ctx.globalAlpha;ctx.globalAlpha=Math.max(0,1-d.t/DT);ctx.drawImage(DC,d.q.x-60,d.q.y-60,120,120);ctx.globalAlpha=a}}
function bmBurst(b,sx,sy){const w=b.bm,x=b.x-sx,y=b.y-sy;snd('square',300,70,.12,.12);for(let k=0;k<w.bn;k++){const a=b.a0+k/w.bn*Math.PI*2,sp=w.sp||700,q={x,y,x0:x,y0:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:w.br/sp,rg:w.br,fo:w.fo,pn:w.bp||0,hz:[],d:b.d,nd:1};if(b.mine)q.mine=1;else q.rm=1;bs.push(q)}}
function drawNP(b){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.big?b.a0:Math.atan2(b.vy,b.vx));const sc=b.big?2:.8;ctx.scale(sc,sc);ctx.fillStyle='#ffd21e';ctx.strokeStyle='#5a3d00';ctx.lineWidth=2/sc*(b.big?1.4:1.2);ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();if(BFACE.complete&&BFACE.naturalWidth){ctx.save();ctx.beginPath();ctx.arc(0,0,7,0,TAU);ctx.clip();ctx.rotate(-Math.PI/2);ctx.globalAlpha=.9;ctx.drawImage(BFACE,-8,-8,16,16);ctx.globalAlpha=.5;ctx.fillStyle='#ffd21e';ctx.fillRect(-8,-8,16,16);ctx.restore()}ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.stroke();ctx.restore()}
function drawNurlan(q){const t=performance.now()/1000,po=Math.round(q.fz||0),h=q.hit>0||q.hl>0,R=q.rs||3.8,pr=q.fz>=6&&q.fz<7?q.fz-6:-1,mx=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v+(255-v)*k);return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'},SK2=pr>=0?mx('#e8c39a',pr):'#e8c39a',DK=pr>=0?mx('#26211c',pr):'#26211c';
 const sh=pr>=0?(2+pr*9)*R/3.8:0;ctx.save();ctx.translate(q.x+(Math.random()-.5)*sh*2,q.y+(Math.random()-.5)*sh*2);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(8,14,15*R,12*R,0,0,TAU);ctx.fill();
 if(po===3||po===4){ctx.strokeStyle=po===4?'rgba(255,225,150,.55)':'rgba(255,225,150,'+(.2+.25*Math.abs(Math.sin(t*10)))+')';ctx.lineWidth=po===4?6:3;ctx.beginPath();ctx.arc(0,0,190,0,TAU);ctx.stroke()}
 ctx.scale(R,R);ctx.rotate(po===4?t*15:q.a);ctx.lineJoin='round';ctx.lineCap='round';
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
   if(po===31)return mix(.9,-1.6,sm(Math.min(1,e/.8)));
   if(po===32)return mix(-1.6,1.55,ez(Math.min(1,e/.38)));
   if(po===33)return mix(.9,-.35,sm(Math.min(1,e/1)));
   if(po===34)return mix(-.35,0,Math.min(1,e/.14));
   if(po===35)return mix(.9,-1.75,sm(Math.min(1,e/.5)))+Math.sin(t*22)*.05;
   if(po===25)return .1;if(po===26)return .4;return .9+Math.sin(t*3)*.04})(),LN0=po===31?-.5*sm(Math.min(1,e/.8)):po===32?mix(-.5,.55,ezo(Math.min(1,e/.38))):po===33?-.3*sm(Math.min(1,e)):po===34?mix(-.3,.2,Math.min(1,e/.14)):0,
  CK0=po===33?1+.5*sm(Math.min(1,e)):po===34?mix(1.5,1,Math.min(1,e/.12)):1,
  LG0=po===31?-3*sm(Math.min(1,e/.8)):po===32?7*Math.sin(Math.min(1,e/.5)*Math.PI):po===33?-5*sm(Math.min(1,e)):po===34?9*Math.max(0,1-e/.3):0,
  fade=dead?Math.max(0,1-e/2.6):1,R=q.rs||3.4,shk=po===25?2:dead?1.5:0,sc=R*(.4+.6*u);
 const cdt=Math.min(.1,(now-MKL)/1000);MKL=now;MKA=po>=31&&po<=35?cA0:MKA+(cA0-MKA)*Math.min(1,cdt*9);const cA=MKA;MKB=po>=31&&po<=35?LN0:MKB+(LN0-MKB)*Math.min(1,cdt*8);const ln=MKB,ck=CK0,lg=LG0;
 ctx.save();ctx.translate(q.x+(Math.random()-.5)*shk*2,q.y+(Math.random()-.5)*shk*2);
 if(po===29){const p=Math.min(1,e/.9);ctx.fillStyle='rgba(255,90,60,.12)';ctx.beginPath();ctx.arc(0,0,210*p,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,120,80,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,210,0,TAU);ctx.stroke()}
 if(po===30){const p=Math.min(1,e/1);ctx.strokeStyle='rgba(240,250,240,'+(.75-.45*p)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,40+130*p,0,TAU);ctx.stroke()}
 if(po===25){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(.1+.08*Math.abs(Math.sin(t*12)))+')';ctx.fillRect(0,-26,430,52);ctx.restore()}
 if(po===31){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(.08+.1*Math.min(1,e/.8))+')';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,310,-1.4,1.4);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,120,80,.5)';ctx.lineWidth=3;ctx.stroke();ctx.restore()}
 if(po===32){ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,244,214,'+.3*Math.max(0,1-e/.5)+')';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,310,-1.4,1.4);ctx.closePath();ctx.fill();ctx.restore()}
 if(po===33||po===34){const p=po===33?Math.min(1,e/1):1;ctx.save();ctx.rotate(q.a);ctx.fillStyle='rgba(255,90,60,'+(po===33?.08+.1*p:.3*Math.max(0,1-e/.55))+')';ctx.beginPath();ctx.arc(260,0,170*(po===33?.4+.6*p:1),0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,120,80,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(260,0,170,0,TAU);ctx.stroke();ctx.restore()}
 if(po===32&&e<.5){const k=Math.max(0,1-e/.5),pa=-1.4+2.8*ezo(Math.min(1,e/.38));ctx.save();ctx.rotate(q.a);ctx.lineCap='round';for(let i=0;i<3;i++){ctx.strokeStyle='rgba(255,255,255,'+(.18+.28*i)*k+')';ctx.lineWidth=26-i*8;ctx.beginPath();ctx.arc(0,0,298-i*4,Math.max(-1.4,pa-.35-.5*(2-i)),pa);ctx.stroke()}ctx.restore()}
 if(po===33){const p0=Math.min(1,e/1);ctx.save();ctx.rotate(q.a);ctx.strokeStyle='rgba(255,255,255,'+(.2+.4*p0)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(260,0,170*(1.7-.7*p0),0,TAU);ctx.stroke();ctx.restore()}
 ctx.globalAlpha=fade*(f===23?Math.min(1,u*1.5):1);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(8,14,15*R*(.4+.6*u),12*R*(.4+.6*u),0,0,TAU);ctx.fill();
 ctx.save();ctx.scale(sc,sc);ctx.rotate(q.a);ctx.translate(lg,0);ctx.lineJoin='round';ctx.lineCap='round';
 if(po===26){ctx.fillStyle='rgba(75,61,44,.25)';for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(-i*9,0,14-i*1.5,0,TAU);ctx.fill()}}
 const sw=q.ag&&po<25?Math.sin(t*6):0;
 const CS=1.45,hp0=[[17,-3.2],[10,3.2]],cc=Math.cos(cA),sn=Math.sin(cA);
 /* the giant Bone Club (same art as the weapon, 1.45x) sits under the hands and body */
 ctx.save();ctx.rotate(cA);ctx.translate(14*CS,0);ctx.scale(ck,ck);ctx.translate(-14*CS,0);ctx.scale(CS,CS);art(ctx,25);ctx.restore();
 if(po===32&&e<.55){const k=Math.max(0,1-e/.55),a1=cA,a0=Math.max(-1.6,cA-2);ctx.save();for(let i=0;i<6;i++){const u=a0+(a1-a0)*i/6;ctx.fillStyle='rgba(255,244,214,'+(.07+.09*i)*k+')';ctx.beginPath();ctx.arc(0,0,92,u,a1);ctx.arc(0,0,78-3*i,a1,u,true);ctx.closePath();ctx.fill()}ctx.strokeStyle='rgba(255,255,255,'+.9*k+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,90,a1-.2,a1);ctx.stroke();ctx.restore()}
 for(let i=0;i<2;i++){const s=i?1:-1,hx=hp0[i][0]*CS*.8,hy=hp0[i][1],ha=[hx*cc-hy*sn,hx*sn+hy*cc];ctx.strokeStyle=OL;ctx.lineWidth=6.4;ctx.beginPath();ctx.moveTo(3,s*10);ctx.lineTo(ha[0],ha[1]);ctx.stroke();ctx.strokeStyle='#4b3d2c';ctx.lineWidth=4.6;ctx.stroke();ctx.fillStyle=h?'#f2e9e0':'#6b5640';ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(ha[0],ha[1],3.6,0,TAU);ctx.fill();ctx.stroke()}
 ctx.save();ctx.rotate(ln);ctx.fillStyle=h?'#f2e9e0':'#4b3d2c';ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,14,0,TAU);ctx.fill();ctx.stroke();
 if(!h){ctx.fillStyle='#587a3c';for(const m of[[-7,-6,4],[-9,5,3.4],[-2,9,2.8],[-12,0,2.6]]){ctx.beginPath();ctx.arc(m[0],m[1],m[2],0,TAU);ctx.fill()}ctx.strokeStyle='#3a2d20';ctx.lineWidth=.8;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(0,0,5+i*2.6,2.2+i,3.6+i*.5);ctx.stroke()}}
 if(f!==23){ctx.save();ctx.translate(3,0);ctx.scale(.9,.9);skullArt(dead?1:po>=25&&po!==27&&po!==26||po===26?1:.7);ctx.restore()}
 ctx.restore();ctx.restore();
 if(f===23){ctx.globalAlpha=1;ctx.save();ctx.translate(0,-(1-u)*95);ctx.rotate(q.a);const kk=R+(7.2-R)*(1-u);ctx.scale(kk,kk);skullArt(1);ctx.restore()}
 ctx.restore()}
/* Bone minions (kd 20): the skin faces/bodies (SK, drawSkin in menu.js; skin = id%25) turned white like bone. Cached once per skin; needs the face image loaded first. */
const BMC={};
const BFS=[];/* skin indexes that have a webp face (SK[i].face): the minions are whitened copies of these */
function boneSkin(i){let c=BMC[i];if(c)return c;if(!BFS.length)for(let k=0;k<SK.length;k++)if(SK[k].face)BFS.push(k);const s=SK[BFS[i%BFS.length]];if(!s)return null;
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
function drawZ(q){if(q.kd===20){drawBoneMinion(q);return}if(q.kd===19){drawMaskBoss(q);return}if(q.kd===14){drawNurlan(q);return}if(q.kd===15){drawNurlan(q);if(q.hp<q.mh){ctx.fillStyle='#000';ctx.fillRect(q.x-14,q.y-26,28,5);ctx.fillStyle='#e8c84a';ctx.fillRect(q.x-13,q.y-25,26*Math.max(0,q.hp/q.mh),3)}return}if(q.kd===13){drawHunter(q);return}if(q.kd===17){drawYeti(q);return}if(q.kd>=9&&q.kd<16){drawWorm(q);return}if(q.kd===7){drawBushShape(q.x,q.y,20,1);return}const t=performance.now()/1000,sw=Math.sin(t*(q.ag?8:3)+q.ph),zn=q.zn||1,h=q.hit>0||q.hl>0,bc=q.kd===18?'#b8453a':q.kd===16?'#4fb8e8':q.kd===5?'#c9a24e':q.kd===6?'#d7ecf7':q.kd===8?'#4f8a2e':q.kd===1?'#4a8fc9':q.kd===2?'#2d5a33':q.kd===3?'#8f9e3a':q.kd===4?'#c0502a':['','#7fa56b','#6f8f5c','#5f7a52','#8fb0bc'][zn],sk=q.kd===18?'#b9d6e2':q.kd===16?'#a6e6fa':q.kd===5?'#e0c27a':q.kd===6?'#f2fbff':q.kd===8?'#7fb85a':q.kd===1?'#86bde6':q.kd===2?'#3d6e44':q.kd===3?'#c2d268':q.kd===4?'#e08a5a':['','#9fc48a','#8cb078','#7ba068','#b9d3dd'][zn],hx=20+sw*2,hy=20-sw*2;
 ctx.save();ctx.translate(q.x,q.y);{const k=(q.rs||1)*(q.kd===4&&q.fz>0?1+.12*Math.sin(t*30):1);ctx.scale(k,k)}ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(2,4,14,0,TAU);ctx.fill();ctx.rotate(q.a);ctx.lineJoin='round';ctx.lineCap='round';
 ctx.strokeStyle=OL;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(6,-9);ctx.lineTo(hx,-9);ctx.moveTo(6,9);ctx.lineTo(hy,9);ctx.stroke();
 ctx.strokeStyle=h?'#fff':sk;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(6,-9);ctx.lineTo(hx,-9);ctx.moveTo(6,9);ctx.lineTo(hy,9);ctx.stroke();
 circ(0,0,14,(h||(q.kd===4&&q.fz>0&&Math.sin(t*28)>0))?'#fff':bc);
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
