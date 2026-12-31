// Dessins de Labygemmes. Chaque gemme a sa propre forme, pour la reconnaître sans se fier à la couleur.
const REG=(n,r=1,a=-90)=>Array.from({length:n},(_,i)=>{const t=(a+i*360/n)*Math.PI/180;return[Math.cos(t)*r,Math.sin(t)*r]});
const GEO={
 rubis:{c:'#d62839',l:'#ff8a94',p:REG(8,1,-67.5)},
 saphir:{c:'#1f5fe0',l:'#8fb6ff',p:[[0,-1.1],[.55,-.3],[.85,.3],[.6,.85],[0,1.05],[-.6,.85],[-.85,.3],[-.55,-.3]]},
 emeraude:{c:'#1a8f4c',l:'#8be3ae',p:[[-.5,-1],[.5,-1],[.8,-.7],[.8,.7],[.5,1],[-.5,1],[-.8,.7],[-.8,-.7]]},
 topaze:{c:'#ffb703',l:'#ffe38a',p:[[0,-1.05],[1.05,.8],[-1.05,.8]]},
 amethyste:{c:'#8240d0',l:'#cfa8ff',p:REG(5,1.08)},
 diamant:{c:'#dcecff',l:'#ffffff',p:[[-.6,-.75],[.6,-.75],[1.05,-.15],[0,1.05],[-1.05,-.15]]},
 aigue:{c:'#3cc4dc',l:'#bff3fb',p:[[0,-1.15],[.45,-.55],[.6,0],[.45,.55],[0,1.15],[-.45,.55],[-.6,0],[-.45,-.55]]},
 opale:{c:'#ff9ecb',l:'#fff0f8',p:REG(20,.95)},
 braise:{c:'#ff5a1f',l:'#ffd02e',n:4},givre:{c:'#8fdcff',l:'#ffffff',n:6},orage:{c:'#5b3fd6',l:'#ffe95e',n:5},
 volcan:{c:'#a81414',l:'#ff9a3d',n:7},banquise:{c:'#2f8fe0',l:'#dff6ff',n:8},tempete:{c:'#f2a900',l:'#fff6c4',n:9},etoile:{c:'#ffffff',l:'#ffd02e',n:5,f:1},
 dragon:{c:'#7a0f1e',l:'#ff5a1f',n:10},aurore:{c:'#18b89a',l:'#e9a8ff',n:12},oeil:{c:'#101a3c',l:'#7fe3ff',n:8,f:1},couronne:{c:'#e85fae',l:'#ffe38a',n:6,f:1}};
const etoileP=(n,a=1.12,b=.66)=>Array.from({length:2*n},(_,i)=>{const t=(-90+i*180/n)*Math.PI/180,r=i%2?b:a;return[Math.cos(t)*r,Math.sin(t)*r]});
const formeP=k=>GEO[k].p||etoileP(GEO[k].n,1.15,GEO[k].f?.5:.72);
const ENC='#17202a';
// Version SVG, pour les boutons et les listes.
function gemmeSVG(k,q=0,spe){const G=GEO[k],P=formeP(k),pts=(s,dx=0,dy=0)=>P.map(([x,y])=>`${(x*s*13+20+dx).toFixed(1)},${(y*s*13+18+dy).toFixed(1)}`).join(' ');
 return`<svg viewBox="0 0 40 42" aria-hidden="true"><polygon points="${pts(1)}" fill="${G.c}" stroke="${ENC}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="${pts(.5,-1,-2)}" fill="${G.l}" opacity="${G.p?.75:1}"/>${Array.from({length:q},(_,i)=>`<circle cx="${20+(i-(q-1)/2)*6}" cy="37" r="2.300" fill="${spe?'#ffd02e':'#fff'}" stroke="${ENC}" stroke-width="1.300"/>`).join('')}</svg>`}
function poly(c,P,x,y,s){c.beginPath();P.forEach(([a,b],i)=>i?c.lineTo(x+a*s,y+b*s):c.moveTo(x+a*s,y+b*s));c.closePath()}
function gemmeCV(c,k,q,x,y,T,spe){const G=GEO[k],P=formeP(k),s=T*(spe?.42:.36);c.lineJoin='round';c.fillStyle='#00000030';c.beginPath();c.ellipse(x,y+T*.34,T*.34,T*.12,0,0,7);c.fill();
 poly(c,P,x,y-T*.05,s);c.fillStyle=G.c;c.fill();c.lineWidth=T*.075;c.strokeStyle=ENC;c.stroke();poly(c,P,x-s*.08,y-T*.05-s*.14,s*.5);c.fillStyle=G.l;c.globalAlpha=G.p?.75:1;c.fill();c.globalAlpha=1;
 for(let i=0;i<q;i++){c.beginPath();c.arc(x+(i-(q-1)/2)*T*.16,y+T*.39,T*.065,0,7);c.fillStyle=spe?'#ffd02e':'#fff';c.fill();c.lineWidth=T*.04;c.stroke()}}
function rocheCV(c,id,x,y,T){const r=i=>{const v=Math.sin(id*12.9+i*78.2)*43758.5;return v-Math.floor(v)},P=Array.from({length:7},(_,i)=>{const a=i*Math.PI*2/7+r(i)*.4,d=.8+r(i+9)*.28;return[Math.cos(a)*d,Math.sin(a)*d]});
 c.lineJoin='round';poly(c,P,x,y,T*.43);c.fillStyle='#7f8a94';c.fill();c.lineWidth=T*.07;c.strokeStyle=ENC;c.stroke();poly(c,P,x-T*.05,y-T*.09,T*.24);c.fillStyle='#a5afb8';c.fill()}
// Monstres : silhouettes très différentes pour chaque type.
function monstreCV(c,k,x,y,T,t,dir,gel,pois){c.save();c.translate(x,y);if(dir<0)c.scale(-1,1);const b=Math.sin(t*9),e=(X,Y,a,B,f,o=1)=>{c.beginPath();c.ellipse(X*T,Y*T,a*T,B*T,0,0,7);c.fillStyle=f;c.fill();if(o){c.lineWidth=T*.06;c.strokeStyle=ENC;c.stroke()}},oeil=(X,Y,r=.075)=>{e(X,Y,r,r,'#fff',0);e(X+.02,Y,r*.55,r*.55,ENC,0)};
 const T0=(f)=>gel?'#9fdcff':pois?'#8fd36a':f;c.fillStyle='#0000002e';if(k!='volant'){c.beginPath();c.ellipse(0,T*.26,T*.3,T*.09,0,0,7);c.fill()}
 if(k=='normal'){e(0,.04-b*.02,.31+b*.02,.27-b*.02,T0('#5fbf4a'));oeil(.08,-.03);oeil(.22,-.03)}
 else if(k=='rapide'){c.beginPath();c.moveTo(-T*.28,T*.1);c.quadraticCurveTo(-T*.55,T*(.05+b*.1),-T*.6,-T*.12);c.lineWidth=T*.06;c.strokeStyle=ENC;c.stroke();e(0,.07,.33,.19,T0('#d9d3cc'));e(.12,-.11,.1,.11,T0('#ffb3c4'));e(.27,.05,.13,.12,T0('#d9d3cc'));oeil(.28,.02,.05)}
 else if(k=='blinde'){e(.25,.07,.13,.13,'#3b2a20');e(-.02,.02,.31,.27,T0('#9a5a2b'));c.beginPath();c.moveTo(-T*.02,-T*.24);c.lineTo(-T*.02,T*.28);c.moveTo(-T*.3,T*.02);c.quadraticCurveTo(0,-T*.12,T*.26,T*.02);c.lineWidth=T*.055;c.strokeStyle=ENC;c.stroke();oeil(.31,.03,.05)}
 else if(k=='volant'){c.fillStyle='#00000024';c.beginPath();c.ellipse(0,T*.5,T*.22,T*.07,0,0,7);c.fill();c.translate(0,b*T*.05-T*.12);for(const s of[-1,1]){c.beginPath();c.moveTo(s*T*.1,0);c.lineTo(s*T*.5,-T*(.22+b*.16));c.lineTo(s*T*.43,T*.08);c.lineTo(s*T*.28,T*.02);c.lineTo(s*T*.12,T*.16);c.closePath();c.fillStyle=T0('#5a4a78');c.fill();c.lineWidth=T*.05;c.strokeStyle=ENC;c.stroke()}e(0,0,.17,.18,T0('#7c68a6'));oeil(-.05,-.03,.05);oeil(.08,-.03,.05)}
 else if(k=='essaim'){e(-.16,.06,.12,.1,T0('#b8372b'));e(0,.05,.08,.08,T0('#b8372b'));e(.14,.03,.1,.1,T0('#b8372b'));oeil(.17,.01,.04)}
 else{const g=1.7;c.scale(g,g);e(0,.02-b*.015,.34+b*.015,.3-b*.015,T0('#7a3fae'));oeil(-.02,-.03,.09);oeil(.18,-.03,.09);c.beginPath();c.moveTo(-T*.04,T*.14);c.quadraticCurveTo(T*.08,T*.22,T*.2,T*.13);c.lineWidth=T*.05;c.strokeStyle=ENC;c.stroke();c.beginPath();[[-.2,-.2],[-.24,-.46],[-.1,-.34],[.02,-.5],[.14,-.34],[.28,-.46],[.24,-.2]].forEach(([X,Y],i)=>i?c.lineTo(X*T,Y*T):c.moveTo(X*T,Y*T));c.closePath();c.fillStyle='#ffd02e';c.fill();c.stroke()}
 c.restore()}
// Petite scène d'aperçu, pour l'accueil et le menu du jeu.
function demoLaby(c){const W=c.clientWidth||340,d=Math.min(3,devicePixelRatio||1);c.width=W*d;c.height=W*.5*d;const x=c.getContext('2d'),t=c.width/14;x.fillStyle='#cdbb95';x.fillRect(0,0,c.width,c.height);for(let i=0;i<14;i++)for(let j=0;j<7;j++)if((i+j)%2){x.fillStyle='#c4b088';x.fillRect(i*t,j*t,t,t)}
 const m=['RR.RRRsRRR.RRR','o..R......v..a','R.RR.RRRR.RR.R','R....t..R....R','RRRR.RR.RbRR.R','d......r.....e','RRmRRR.RRRgRRR'],S={s:['saphir',3],v:['volcan',1],o:['opale',2],a:['aigue',4],t:['topaze',3],b:['banquise',2],d:['diamant',5],r:['rubis',2],e:['emeraude',4],m:['amethyste',3],g:['givre',1]};
 m.forEach((l,j)=>[...l].forEach((k,i)=>{const X=(i+.5)*t,Y=(j+.5)*t;if(k=='R')rocheCV(x,i*7+j,X,Y,t);else if(S[k])gemmeCV(x,S[k][0],S[k][1],X,Y,t,!!RECETTE[S[k][0]])}));
 [['normal',2.5,1.5],['rapide',5.6,1.5],['blinde',4.5,3.4],['normal',2.8,3.5],['volant',8.6,3.3],['boss',10.6,3.4],['essaim',2.6,5.5],['essaim',3.4,5.5]].forEach(([k,a,b],i)=>monstreCV(x,k,a*t,b*t,t,i,1))}
