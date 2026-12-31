// Moteur de Labygemmes : règles, chemins, tours, ennemis. Aucun affichage ici, pour pouvoir simuler des parties.
const LX=15,LY=19;
// Départ, étapes à visiter dans l'ordre, puis sortie.
const ETAPES=[[2,0],[2,9],[12,9],[12,3],[7,3],[7,15],[12,18]];
const QUAL=['Ébréchée','Fendue','Normale','Pure','Parfaite'],FQ=[1,2.2,4.8,10.5,23];
// d dégâts, v tirs par seconde, r portée en cases
const GEMME={
 rubis:{n:'Rubis',d:8,v:1,r:3.2,zone:1.2,t:'Explose et blesse les ennemis voisins.'},
 saphir:{n:'Saphir',d:6,v:1,r:3.3,lent:.3,t:'Ralentit sa cible.'},
 emeraude:{n:'Émeraude',d:4,v:1,r:3.6,poison:3.5,t:'Empoisonne. Le poison ignore les armures.'},
 topaze:{n:'Topaze',d:5,v:1.1,r:3.4,cibles:3,t:'Tire sur trois ennemis à la fois.'},
 amethyste:{n:'Améthyste',d:8,v:1.1,r:4.2,vol:2.4,t:'Longue portée, redoutable contre les volants.'},
 diamant:{n:'Diamant',d:11,v:1,r:3,crit:.25,mult:3,sol:1,t:'Coups critiques. Ne touche pas les volants.'},
 aigue:{n:'Aigue-marine',d:7,v:2.2,r:2.5,t:'Très rapide, mais courte portée.'},
 opale:{n:'Opale',d:4,v:1,r:3,aura:.12,t:'Accélère les tours proches.'}};
const TYPES=Object.keys(GEMME);
// Tours spéciales : trois ingrédients [gemme, qualité minimale de 1 à 5]
const RECETTE={
 braise:{n:'Braise',i:[['rubis',1],['topaze',1],['emeraude',1]],niv:1,d:30,v:1.2,r:3.6,zone:1.4,poison:12,t:'Explose et brûle toute une zone.'},
 givre:{n:'Givre',i:[['saphir',1],['opale',1],['aigue',1]],niv:1,d:24,v:1.4,r:3.8,zone:1.4,lent:.45,t:'Ralentit tout un groupe.'},
 orage:{n:'Orage',i:[['amethyste',1],['aigue',1],['diamant',1]],niv:1,d:26,v:1.4,r:4.4,cibles:5,vol:1.6,t:'Frappe cinq ennemis, surtout les volants.'},
 volcan:{n:'Volcan',i:[['rubis',3],['diamant',2],['emeraude',2]],niv:2,d:130,v:1,r:4,zone:1.9,poison:45,t:'Énorme explosion qui laisse brûler.'},
 banquise:{n:'Banquise',i:[['saphir',3],['aigue',2],['amethyste',2]],niv:2,d:100,v:1.2,r:4.2,zone:1.9,lent:.55,t:'Gèle presque sur place.'},
 tempete:{n:'Tempête',i:[['topaze',3],['amethyste',2],['opale',2]],niv:2,d:95,v:1.5,r:5,cibles:6,vol:1.7,t:'Six éclairs à la fois.'},
 etoile:{n:'Étoile',i:[['diamant',3],['opale',2],['topaze',2]],niv:2,d:210,v:1.1,r:4.3,crit:.3,mult:4,t:'Coups critiques dévastateurs, volants compris.'},
 dragon:{n:'Cœur de dragon',i:[['rubis',4],['emeraude',3],['topaze',3]],niv:3,d:480,v:1.1,r:4.6,zone:2.3,poison:150,t:'Le feu du dragon ravage tout.'},
 aurore:{n:'Aurore',i:[['saphir',4],['opale',3],['aigue',3]],niv:3,d:380,v:1.6,r:5,cibles:6,lent:.6,t:'Fige six ennemis en même temps.'},
 oeil:{n:'Œil céleste',i:[['diamant',4],['amethyste',3],['aigue',3]],niv:3,d:900,v:1.2,r:5.6,crit:.35,mult:4,vol:1.4,t:'Voit loin et frappe très fort.'},
 couronne:{n:'Couronne',i:[['opale',4],['diamant',3],['rubis',3]],niv:3,d:260,v:1.2,r:4.5,aura:.6,ray:4.5,t:'Rend toutes les tours autour bien plus rapides.'}};
// Chances d'obtenir chaque qualité, selon le niveau d'atelier.
const CHANCE=[[100],[70,30],[60,30,10],[50,30,20],[40,30,20,10],[30,30,30,10],[20,30,30,20],[10,30,30,30],[0,30,30,30,10]],PRIX=[20,45,75,110,155,210,280,360];
const PRIXSPE={1:[60,130],2:[150,300],3:[320,650]};
const MONSTRE={
 normal:{n:'Gluants',nb:10,pv:1,vit:1.7},rapide:{n:'Souris',nb:10,pv:.65,vit:2.9},blinde:{n:'Scarabées',nb:8,pv:1.15,vit:1.4,arm:.45},
 volant:{n:'Chauves-souris',nb:8,pv:.6,vit:1.7,vol:1},essaim:{n:'Fourmis',nb:22,pv:.42,vit:2},boss:{n:'Roi gluant',nb:1,pv:5.5,vit:1.7,arm:.2,vies:10}};
const SUITE=['normal','normal','rapide','normal','volant','essaim','blinde','normal','volant','boss','rapide','blinde','essaim','volant','normal','rapide','blinde','volant','essaim','boss','rapide','blinde','volant','essaim','normal','blinde','rapide','volant','essaim','boss'];
const FIN=30,DIFF={facile:.62,normal:1,difficile:1.35};
const EQ={base:15,exp:1.295};
const typeVague=n=>n<=FIN?SUITE[n-1]:SUITE[(n-FIN-1)%FIN];
const pvVague=(n,d)=>Math.round(EQ.base*Math.pow(EQ.exp,n-1)*(1+n*.05)*(n>FIN?Math.pow(1.06,n-FIN):1)*DIFF[d]);

function hasard(g){g.graine=(g.graine+0x6D2B79F5)|0;let t=Math.imul(g.graine^g.graine>>>15,1|g.graine);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const K1=(x,y)=>y*LX+x,FIXE=new Set(ETAPES.map(([x,y])=>K1(x,y)));

/* ---------- chemins ---------- */
const VOIS=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]];
// Distance de chaque case jusqu'à une étape. On ne se faufile pas entre deux obstacles en diagonale.
function champ(mur,[tx,ty]){const D=new Int32Array(LX*LY).fill(1e9),B=[[K1(tx,ty)]];D[K1(tx,ty)]=0;
 for(let d=0;d<B.length;d++){const L=B[d];if(!L)continue;for(const c of L){if(D[c]!=d)continue;const x=c%LX,y=c/LX|0;
  for(const[a,b,w]of VOIS){const X=x+a,Y=y+b;if(X<0||Y<0||X>=LX||Y>=LY)continue;const k=K1(X,Y);if(mur[k]||a&&b&&(mur[K1(X,y)]||mur[K1(x,Y)]))continue;const e=d+w;if(e<D[k]){D[k]=e;(B[e]=B[e]||[]).push(k)}}}}return D}
function murs(g){const m=new Uint8Array(LX*LY);for(const t of g.tours)m[K1(t.x,t.y)]=1;return m}
const champs=mur=>ETAPES.slice(1).map(e=>champ(mur,e));
function longueur(C){let s=0;for(let i=0;i<C.length;i++){const d=C[i][K1(...ETAPES[i])];if(d>=1e9)return 0;s+=d}return s/10}
function suivant(D,mur,x,y){let m=D[K1(x,y)],r=null;for(const[a,b,w]of VOIS){const X=x+a,Y=y+b;if(X<0||Y<0||X>=LX||Y>=LY)continue;const k=K1(X,Y);if(mur[k]||a&&b&&(mur[K1(X,y)]||mur[K1(x,Y)]))continue;if(D[k]+w<=m&&D[k]<D[K1(x,y)]){m=D[k]+w;r=[X,Y]}}return r}
function trace(C,mur){const L=[ETAPES[0]];for(let i=0;i<C.length;i++){let[x,y]=ETAPES[i];for(let n=0;n<400&&(x!=ETAPES[i+1][0]||y!=ETAPES[i+1][1]);n++){const s=suivant(C[i],mur,x,y);if(!s)break;[x,y]=s;L.push(s)}}return L}

/* ---------- partie ---------- */
function nouvelle(diff='normal',graine=(Math.random()*2**31)|0){return{v:1,diff,graine,vague:1,phase:'pose',vies:30,or:30,atelier:0,tours:[],reste:5,id:1,tues:0,degats:0,fin:null,sansfin:false}}
const tour=(g,x,y)=>g.tours.find(t=>t.x==x&&t.y==y);
function peutPoser(g,x,y){if(g.phase!='pose'||x<0||y<0||x>=LX||y>=LY||FIXE.has(K1(x,y))||tour(g,x,y))return false;const m=murs(g);m[K1(x,y)]=1;const C=champs(m);return longueur(C)>0?C:false}
function tirer(g){const T=TYPES[hasard(g)*TYPES.length|0],P=CHANCE[g.atelier];let r=hasard(g)*100,q=0;while(q<P.length-1&&(r-=P[q])>=0)q++;return[T,q+1]}
function poser(g,x,y){if(!peutPoser(g,x,y))return null;const[k,q]=tirer(g),t={id:g.id++,x,y,k,q,neuf:1,deg:0};g.tours.push(t);if(--g.reste<=0)g.phase='choix';return t}
const enRoche=t=>{t.k='roche';t.q=0;delete t.neuf;delete t.spe;t.deg=0};
function commencer(g){for(const t of g.tours)if(t.neuf)enRoche(t);g.phase='vague';preparer(g)}
function garder(g,id){const t=g.tours.find(t=>t.id==id);if(g.phase!='choix'||!t?.neuf)return false;delete t.neuf;commencer(g);return t}
const jumelles=(g,t)=>t.neuf?g.tours.filter(u=>u.neuf&&u.k==t.k&&u.q==t.q).length:0;
// Deux gemmes identiques posées ce tour : +1 qualité. Quatre : +2.
function fusionner(g,id,n=2){const t=g.tours.find(t=>t.id==id);if(g.phase!='choix'||!t?.neuf||jumelles(g,t)<n||t.q>=5)return false;t.q=Math.min(5,t.q+(n>=4?2:1));delete t.neuf;commencer(g);return t}
// Recettes possibles avec cette tour : ingrédients pris parmi toutes les gemmes du plateau.
function recettes(g,t){if(!t||t.k=='roche'||t.spe||!['choix','pose'].includes(g.phase)||g.phase=='pose'&&t.neuf)return[];const R=[];
 for(const r in RECETTE){const I=RECETTE[r].i,j=I.findIndex(([k,q])=>k==t.k&&t.q>=q);if(j<0)continue;const pris=[t];let ok=true;
  I.forEach(([k,q],i)=>{if(i==j||!ok)return;const c=g.tours.filter(u=>u.k==k&&u.q>=q&&!pris.includes(u)&&!(g.phase=='pose'&&u.neuf)).sort((a,b)=>a.q-b.q||(b.neuf||0)-(a.neuf||0))[0];c?pris.push(c):ok=false});if(ok)R.push([r,pris])}return R}
function creer(g,id,r){const t=g.tours.find(t=>t.id==id),x=recettes(g,t).find(a=>a[0]==r);if(!x)return false;const neuf=x[1].some(u=>u.neuf);for(const u of x[1])if(u!=t)enRoche(u);t.k=r;t.spe=1;t.q=1;delete t.neuf;if(neuf)commencer(g);return t}
function retirer(g,id){const t=g.tours.find(t=>t.id==id);if(g.phase!='pose'||t?.k!='roche')return false;g.tours=g.tours.filter(u=>u!=t);return true}
const prixAtelier=g=>PRIX[g.atelier];
function ameliorer(g){const p=prixAtelier(g);if(p==null||g.or<p||g.fin)return false;g.or-=p;g.atelier++;return true}
const prixTour=t=>t.spe?PRIXSPE[RECETTE[t.k].niv][t.q-1]:undefined;
function renforcer(g,id){const t=g.tours.find(t=>t.id==id),p=t&&prixTour(t);if(p==null||g.or<p)return false;g.or-=p;t.q++;return true}
function stats(t){if(t.k=='roche')return null;const b=t.spe?RECETTE[t.k]:GEMME[t.k],f=t.spe?Math.pow(1.75,t.q-1):FQ[t.q-1],q=t.spe?0:t.q-1;
 return{...b,d:b.d*f,r:b.r+q*.12,poison:b.poison?b.poison*f:0,lent:b.lent?Math.min(.7,b.lent+q*.05):0,cibles:b.cibles?b.cibles+(q>=3?1:0)+(q>=4?1:0):1,aura:b.aura?b.aura*(t.spe?1:t.q):0,ray:b.ray||2.7}}

/* ---------- vague ---------- */
function preparer(g){const n=g.vague,k=typeVague(n),M=MONSTRE[k],mur=murs(g),C=champs(mur),R=[];let s=0;for(let i=C.length-1;i>=0;i--){R[i]=s;s+=C[i][K1(...ETAPES[i])]/10}
 const V=[];let w=0;for(let i=ETAPES.length-2;i>=0;i--){V[i]=w;w+=Math.hypot(ETAPES[i+1][0]-ETAPES[i][0],ETAPES[i+1][1]-ETAPES[i][1])}
 g.sim={mur,C,R,V,k,M,pv:pvVague(n,g.diff)*M.pv,reste:M.nb,att:.5,t:0,E:[],ev:[],perdus:0,S:g.tours.filter(t=>t.k!='roche').map(t=>({t,s:stats(t),att:hasard(g)*.4,vit:1}))};
 for(const a of g.sim.S)for(const b of g.sim.S)if(b!=a&&b.s.aura&&Math.hypot(a.t.x-b.t.x,a.t.y-b.t.y)<=b.s.ray)a.bonus=(a.bonus||0)+b.s.aura;for(const a of g.sim.S)a.vit=1+Math.min(1.5,a.bonus||0)}
function blesser(g,e,d,o,poison){const S=g.sim;if(e.mort)return;if(!poison)d*=1-(S.M.arm||0);const r=Math.min(d,e.pv);e.pv-=d;if(o)o.deg+=r;g.degats+=r;if(e.pv<=0){e.mort=1;g.tues++;const p=g.sim.k=='boss'?25+g.vague*2:1+(g.vague>=12)+(g.vague>=22);const or=S.k=='essaim'?(g.tues%2?p:0):p;g.or+=or;S.ev.push(['mort',e.x,e.y,S.k,or])}}
function pas(g,dt){const S=g.sim;if(!S||g.phase!='vague')return;S.t+=dt;
 if(S.reste&&(S.att-=dt)<=0){S.reste--;S.att=S.k=='essaim'?.38:S.k=='rapide'?.6:.85;const[x,y]=ETAPES[0];S.E.push({id:g.id++,x,y,cx:x,cy:y,leg:0,pv:S.pv,max:S.pv,lent:0,tl:0,poi:0,tp:0,po:null,ph:hasard(g)*6})}
 for(const e of S.E){if(e.tp>0){e.tp-=dt;blesser(g,e,e.poi*dt,e.po,1);if(e.mort)continue}if(e.tl>0&&(e.tl-=dt)<=0)e.lent=0;let m=S.M.vit*(1-e.lent)*dt;
  while(m>0&&!e.sorti){let tx,ty;if(S.M.vol)[tx,ty]=ETAPES[e.leg+1];else{if(!e.but){const s=suivant(S.C[e.leg],S.mur,e.cx,e.cy);e.but=s||ETAPES[e.leg+1]}[tx,ty]=e.but}
   const dx=tx-e.x,dy=ty-e.y,l=Math.hypot(dx,dy);if(l>1e-6)e.dir=dx<-.01?-1:dx>.01?1:e.dir||1;if(l>m){e.x+=dx/l*m;e.y+=dy/l*m;m=0}else{e.x=tx;e.y=ty;m-=l;e.cx=tx;e.cy=ty;e.but=null;const E=ETAPES[e.leg+1];if(tx==E[0]&&ty==E[1]&&++e.leg>=ETAPES.length-1)e.sorti=1}}
  if(e.sorti){const p=S.M.vies||1;g.vies=Math.max(0,g.vies-p);S.perdus+=p;S.ev.push(['perte',e.x,e.y,p]);continue}
  e.rest=S.M.vol?Math.hypot(ETAPES[e.leg+1][0]-e.x,ETAPES[e.leg+1][1]-e.y)+S.V[e.leg]:S.C[e.leg][K1(e.cx,e.cy)]/10-Math.hypot(e.x-e.cx,e.y-e.cy)+S.R[e.leg]}
 S.E=S.E.filter(e=>!e.mort&&!e.sorti);
 if(S.E.length)for(const a of S.S){if((a.att-=dt*a.vit)>0)continue;const{t,s}=a,L=[];if(s.sol&&S.M.vol)continue;for(const e of S.E)if(!e.mort&&Math.hypot(e.x-t.x,e.y-t.y)<=s.r+.3)L.push(e);if(!L.length){a.att=0;continue}
  a.att+=1/s.v;if(a.att<0)a.att=0;L.sort((p,q)=>(s.lent?(p.lent>0)-(q.lent>0):0)||p.rest-q.rest);
  for(const e of L.slice(0,s.cibles)){let d=s.d*(S.M.vol?s.vol||1:1),c=0;if(s.crit&&hasard(g)<s.crit){d*=s.mult;c=1}S.ev.push(['tir',t.x,t.y,e.x,e.y,t.k,c]);
   const Z=s.zone?S.E.filter(u=>!u.mort&&(u==e||Math.hypot(u.x-e.x,u.y-e.y)<=s.zone)):[e];if(s.zone)S.ev.push(['zone',e.x,e.y,s.zone,t.k]);
   for(const u of Z){if(s.lent){u.lent=Math.max(u.lent,s.lent*(S.k=='boss'?.5:1));u.tl=2}if(s.poison&&(u.tp<=0||s.poison>=u.poi)){u.poi=s.poison;u.tp=4;u.po=t}blesser(g,u,u==e?d:d*.6,t)}}}
 S.E=S.E.filter(e=>!e.mort);
 if(g.vies<=0){g.fin='perdu';g.phase='fin';g.sim=null}else if(!S.reste&&!S.E.length){g.dernier={perdus:S.perdus,or:6+g.vague*2};g.or+=g.dernier.or;g.sim=null;if(g.vague==FIN&&!g.sansfin){g.fin='gagne';g.phase='fin'}else{g.vague++;g.reste=5;g.phase='pose'}}}
function continuer(g){g.fin=null;g.sansfin=true;g.vague++;g.reste=5;g.phase='pose'}
if(typeof module!='undefined')module.exports={EQ,DIFF,LX,LY,ETAPES,TYPES,GEMME,RECETTE,FQ,FIN,nouvelle,peutPoser,poser,garder,fusionner,recettes,creer,retirer,ameliorer,renforcer,pas,murs,champs,longueur,trace,stats,jumelles,prixAtelier,prixTour,continuer,typeVague};
