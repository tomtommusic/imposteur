// Moteur de « Pas touche au chalet ! » : règles, chemins, patentes, bêtes. Aucun affichage ici, pour pouvoir simuler des parties.
const NX=13,NY=18,SORTIE=[6,17],PORTES=[{x:6,y:0,des:1},{x:0,y:6,des:11},{x:12,y:10,des:21}];
// p prix, d dégâts, v coups par seconde, r portée en cases
const PATENTE={
 cloture:{n:'Clôture',p:3,t:'Bloque le passage. Tu peux bâtir une patente par-dessus.'},
 balles:{n:'Lance-balles',p:10,d:6.5,v:1,r:2.8,t:'Simple et fiable.'},
 bottes:{n:'Catapulte à bottes',p:30,d:13,v:.75,r:3.4,zone:1.2,sol:1,t:'Touche tout un groupe, mais pas les volants.'},
 ventilo:{n:'Gros ventilateur',p:30,d:10,v:1.6,r:3.4,vol:2.2,t:'Redoutable contre les volants.'},
 patates:{n:'Canon à patates',p:70,d:58,v:.8,r:4.2,t:'Frappe fort et loin.'},
 robot:{n:'Robot patenteux',p:150,d:40,v:2,r:3.2,cibles:2,t:'Vise deux bêtes à la fois, très vite.'},
 pistolet:{n:'Pistolet à eau',p:10,d:5.2,v:1,r:2.7,lent:.2,t:'Ralentit un peu.'},
 gicleur:{n:'Gicleur',p:30,d:8,v:1.2,r:1.9,nova:1,lent:.25,t:'Arrose et ralentit tout autour.'},
 ballounes:{n:'Lance-ballounes',p:40,d:16,v:.8,r:3.4,zone:1.2,lent:.25,t:'Éclabousse et ralentit un groupe.'},
 glacons:{n:'Canon à glaçons',p:70,d:44,v:.9,r:3.6,lent:.45,t:'Ralentit beaucoup sa cible.'},
 borne:{n:'Borne-fontaine',p:150,d:58,v:1,r:3.8,zone:1.5,lent:.4,t:'Une vague d\'eau qui freine tout le monde.'},
 poivre:{n:'Moulin à poivre',p:10,d:3.2,v:1,r:2.7,brule:3.4,t:'Pique longtemps, même à travers les armures.'},
 crepes:{n:'Lance-crêpes',p:30,d:12,v:1,r:3.1,cibles:2,t:'Deux crêpes, deux cibles.'},
 bbq:{n:'Barbecue',p:40,d:14,v:1.2,r:1.8,nova:1,sol:1,t:'Chauffe tout autour. Ne touche pas les volants.'},
 piquante:{n:'Sauce piquante',p:70,d:20,v:1,r:3.5,brule:32,t:'Brûle très fort et ignore les armures.'},
 marmite:{n:'Grosse marmite',p:150,d:48,v:1,r:3.5,zone:1.4,brule:26,t:'Une louche de soupe bouillante sur tout le groupe.'},
 triangle:{n:'Triangle',p:10,d:3.7,v:1.8,r:2.6,t:'Ding ding ding ! Rapide.'},
 tambour:{n:'Tambour',p:30,d:10,v:1,r:2,nova:1,t:'Fait vibrer tout ce qui passe autour.'},
 trompette:{n:'Trompette',p:40,d:25,v:1,r:4.4,vol:1.5,t:'S\'entend de loin, surtout dans les airs.'},
 chef:{n:'Chef d\'orchestre',p:60,d:12,v:1,r:2.6,aura:.2,ray:2.3,t:'Accélère les patentes autour de lui.'},
 amplis:{n:'Mur d\'amplis',p:150,d:42,v:1.1,r:3.6,cibles:4,t:'Quatre bêtes dans les oreilles.'},
 lampe:{n:'Lampe de poche',p:10,d:6,v:1,r:3.5,t:'Longue portée pour son prix.'},
 lanterne:{n:'Lanterne à bibittes',p:30,d:6,v:1.4,r:3,cibles:3,vol:2,t:'Trois cibles, et double dégâts aux volants.'},
 frisbee:{n:'Lance-frisbees',p:40,d:14,v:1,r:3.4,cibles:3,t:'Trois frisbees à la fois.'},
 pagaie:{n:'Piège à pagaie',p:70,d:70,v:1,r:2.1,crit:.3,mult:3,sol:1,t:'Courte portée, mais quelle claque !'},
 feu:{n:'Feu de joie',p:150,d:44,v:1.2,r:2.5,nova:1,brule:20,t:'Fait reculer tout ce qui approche.'}};
const EQUIPE={
 brico:{n:'Les Bricoleurs',t:'Équilibrés, bons pour commencer.',l:['balles','bottes','ventilo','patates','robot']},
 eau:{n:'Les Arroseurs',t:'Tout ralentir, puis tout tremper.',l:['pistolet','gicleur','ballounes','glacons','borne']},
 cuisine:{n:'Les Cuistots',t:'Ça brûle longtemps, même les gros durs.',l:['poivre','crepes','bbq','piquante','marmite']},
 musique:{n:'Les Musiciens',t:'Plus forts quand ils jouent ensemble.',l:['triangle','tambour','trompette','chef','amplis']},
 camp:{n:'Les Campeurs',t:'Plusieurs cibles à la fois.',l:['lampe','lanterne','frisbee','pagaie','feu']}};
const BETE={
 raton:{n:'Ratons laveurs',nb:12,pv:1,vit:1.7},ecureuil:{n:'Écureuils',nb:12,pv:.62,vit:2.9,t:'Très rapides.'},
 porc:{n:'Porcs-épics',nb:9,pv:1.2,vit:1.35,arm:.45,t:'Leurs piquants arrêtent la moitié des coups, mais pas les brûlures.'},
 moustique:{n:'Moustiques',nb:12,pv:.42,vit:1.5,vol:1,t:'Ils volent par-dessus ton labyrinthe !'},
 fourmi:{n:'Fourmis',nb:26,pv:.4,vit:2,t:'Très nombreuses.'},
 castor:{n:'Castors',nb:10,pv:1.15,vit:1.6,mouille:1,t:'L\'eau et la glace ne les ralentissent pas.'},
 mouffette:{n:'Mouffettes',nb:9,pv:1.1,vit:1.6,pue:1,t:'En partant, elles empestent : les patentes voisines s\'arrêtent un instant.'},
 orignal:{n:'Orignal',nb:1,pv:8,vit:1.3,arm:.15,vies:8,boss:1,t:'Un seul, mais énorme.'},
 ours:{n:'Ours',nb:2,pv:6,vit:1.25,arm:.2,vies:10,boss:1,t:'Deux ours affamés. C\'est le grand soir !'}};
const JOURS=['raton','raton','ecureuil','raton','moustique','fourmi','porc','ecureuil','moustique','orignal','castor','fourmi','mouffette','moustique','porc','ecureuil','raton','moustique','castor','orignal','fourmi','mouffette','moustique','porc','ecureuil','castor','moustique','fourmi','mouffette','ours'];
const DER=30,RENFORT=[11,21],NIV={facile:.58,normal:1,difficile:1.3},EQC={base:9,exp:1.15,lin:.25};
const FD=[1,2.1,4.4,9.6],FP=[1,1.9,3.6];// dégâts par niveau, prix des améliorations
const bete=n=>JOURS[(n-1)%DER];
const pvBete=(n,d)=>EQC.base*Math.pow(EQC.exp,n-1)*(1+n*EQC.lin)*(n>DER?Math.pow(1.05,n-DER):1)*NIV[d];
const portes=n=>PORTES.filter(p=>n>=p.des);
const alea=g=>{g.graine=(g.graine+0x6D2B79F5)|0;let t=Math.imul(g.graine^g.graine>>>15,1|g.graine);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const KC=(x,y)=>y*NX+x,LIBRE=new Set([...PORTES.map(p=>KC(p.x,p.y)),KC(...SORTIE)]);
const VO=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]];
const passe=(m,x,y,a,b)=>{const X=x+a,Y=y+b;return X>=0&&Y>=0&&X<NX&&Y<NY&&!m[KC(X,Y)]&&!(a&&b&&(m[KC(X,y)]||m[KC(x,Y)]))};
// Distance de chaque case jusqu'au chalet.
function distances(m){const D=new Int32Array(NX*NY).fill(1e9),B=[[KC(...SORTIE)]];D[B[0][0]]=0;for(let d=0;d<B.length;d++)for(const c of B[d]||[]){if(D[c]!=d)continue;const x=c%NX,y=c/NX|0;for(const[a,b,w]of VO)if(passe(m,x,y,a,b)){const k=KC(x+a,y+b),e=d+w;if(e<D[k]){D[k]=e;(B[e]=B[e]||[]).push(k)}}}return D}
const plan=g=>{const m=new Uint8Array(NX*NY);for(const t of g.tours)m[KC(t.x,t.y)]=1;return m};
function apresCase(D,m,x,y){let r=null,v=D[KC(x,y)];for(const[a,b,w]of VO)if(passe(m,x,y,a,b)){const d=D[KC(x+a,y+b)];if(d+w<=v){v=d+w;r=[x+a,y+b]}}return r}
function chemin(D,m,p){const L=[[p.x,p.y]];let c=L[0];while(c&&D[KC(...c)]>0&&L.length<400){c=apresCase(D,m,...c);if(c)L.push(c)}return L}

function partie(diff='normal',eq='brico',graine=(Math.random()*2**31)|0){return{v:1,diff,eqs:[eq],graine,vague:1,phase:'pause',vies:25,sous:100,tours:[],hist:[],id:1,chasses:0,fin:null,sansfin:false}}
const en=(g,x,y)=>g.tours.find(t=>t.x==x&&t.y==y);
const dispo=g=>['cloture',...g.eqs.flatMap(e=>EQUIPE[e].l)];
const renfort=g=>g.phase=='pause'&&g.eqs.length<1+RENFORT.filter(n=>g.vague>=n).length;
function choisirRenfort(g,e){if(!renfort(g)||g.eqs.includes(e)||!EQUIPE[e])return false;g.eqs.push(e);return true}
const cout=(g,k,x,y)=>PATENTE[k].p-(en(g,x,y)?.k=='cloture'?PATENTE.cloture.p:0);
// Rend {ok, D} ou {m: raison du refus}
function verifier(g,k,x,y){if(g.fin)return{m:'La partie est finie.'};if(x<0||y<0||x>=NX||y>=NY)return{m:''};if(LIBRE.has(KC(x,y)))return{m:'Les entrées doivent rester libres.'};const t=en(g,x,y);if(t&&(t.k!='cloture'||k=='cloture'))return{m:'Il y a déjà quelque chose ici.'};
 const m=plan(g);let D;if(!t){if(g.sim&&g.sim.E.some(e=>!e.M.vol&&(e.cx==x&&e.cy==y||e.but&&e.but[0]==x&&e.but[1]==y)))return{m:'Une bête est dans le chemin.'};m[KC(x,y)]=1;D=distances(m);if(PORTES.some(p=>D[KC(p.x,p.y)]>=1e9))return{m:'Ça bloquerait complètement le passage.'};if(g.sim&&g.sim.E.some(e=>!e.M.vol&&D[KC(e.cx,e.cy)]>=1e9))return{m:'Ça enfermerait une bête.'}}else D=distances(m);
 if(cout(g,k,x,y)>g.sous)return{m:'Pas assez de sous.',D,mur:m};return{ok:1,D,mur:m}}
function batir(g,k,x,y){if(!dispo(g).includes(k))return null;const v=verifier(g,k,x,y);if(!v.ok)return null;const c=cout(g,k,x,y);let t=en(g,x,y);const cl=!!t;g.sous-=c;if(t){t.k=k;t.mis+=c}else g.tours.push(t={id:g.id++,x,y,k,q:1,mis:c,deg:0});t.vg=g.phase=='pause'?g.vague:0;
 if(g.phase=='pause')g.hist.push([t.id,c,cl]);if(g.sim){if(!cl){g.sim.D=v.D;g.sim.mur=v.mur;for(const e of g.sim.E)if(e.but&&!e.M.vol&&!passe(v.mur,e.cx,e.cy,e.but[0]-e.cx,e.but[1]-e.cy))e.but=null}equiper(g)}return t}
function annuler(g){if(g.phase!='pause')return false;while(g.hist.length){const[id,c,cl]=g.hist.pop(),t=g.tours.find(t=>t.id==id);if(!t)continue;g.sous+=c;t.mis-=c;if(cl=='q')t.q--;else if(cl)t.k='cloture';else g.tours=g.tours.filter(u=>u!=t);return true}return false}
const prixNiv=t=>t.k=='cloture'||t.q>=4?null:Math.round(PATENTE[t.k].p*FP[t.q-1]);
function monter(g,id){const t=g.tours.find(t=>t.id==id),p=t&&prixNiv(t);if(p==null||p>g.sous||g.fin)return false;g.sous-=p;t.q++;t.mis+=p;if(g.phase=='pause')g.hist.push([t.id,p,'q']);if(g.sim)equiper(g);return true}
const revente=(g,t)=>g.phase=='pause'&&t.vg==g.vague?t.mis:Math.floor(t.mis*.75);
function vendre(g,id){const t=g.tours.find(t=>t.id==id);if(!t||g.fin)return false;g.sous+=revente(g,t);g.tours=g.tours.filter(u=>u!=t);g.hist=g.hist.filter(h=>h[0]!=id);if(g.sim){g.sim.mur=plan(g);g.sim.D=distances(g.sim.mur);equiper(g)}return true}
function force(t){const b=PATENTE[t.k];if(!b.d)return null;const f=FD[t.q-1],n=t.q-1;return{...b,d:b.d*f,brule:(b.brule||0)*f,r:b.r+n*.15,lent:b.lent?Math.min(.7,b.lent+n*.06):0,cibles:b.cibles||1,aura:(b.aura||0)*(1+n*.6),ray:b.ray||0}}
function equiper(g){const S=g.sim,av=new Map(S.S.map(a=>[a.t.id,a]));S.S=g.tours.filter(t=>t.k!='cloture').map(t=>({t,s:force(t),att:av.get(t.id)?.att??alea(g)*.4,vit:1}));
 for(const a of S.S){let b=0;for(const c of S.S)if(c!=a&&c.s.aura&&Math.hypot(a.t.x-c.t.x,a.t.y-c.t.y)<=c.s.ray)b+=c.s.aura;a.vit=1+Math.min(1.5,b)}}
function lancerVague(g){if(g.phase!='pause'||g.fin||renfort(g))return false;const M=BETE[bete(g.vague)],mur=plan(g);g.hist=[];g.phase='vague';g.sim={mur,D:distances(mur),P:portes(g.vague),k:bete(g.vague),M,pv:pvBete(g.vague,g.diff)*M.pv,reste:M.nb+(g.vague>DER?2:0),nb:0,att:.4,t:0,E:[],S:[],ev:[],perdus:0,or:0};equiper(g);return true}
const primeBete=(g,M)=>M.boss?(30+g.vague*3)/M.nb*1.4:(8+g.vague*2.5)*1.25/M.nb;
function frapper(g,e,d,o,br){if(e.mort)return;const S=g.sim;if(!br)d*=1-(e.M.arm||0);if(o)o.deg+=Math.min(d,e.pv);e.pv-=d;if(e.pv<=0){e.mort=1;g.chasses++;S.or+=primeBete(g,e.M);const p=Math.floor(S.or+1e-9);S.or-=p;g.sous+=p;S.ev.push(['mort',e.x,e.y,e.k,p]);if(e.M.pue)for(const a of S.S)if(Math.hypot(a.t.x-e.x,a.t.y-e.y)<=1.7)a.att=Math.max(a.att,1.2)}}
function avancer(g,dt){const S=g.sim;if(!S)return;S.t+=dt;
 if(S.reste&&(S.att-=dt)<=0){S.reste--;S.att=S.k=='fourmi'?.34:S.k=='ecureuil'?.55:S.M.boss?3:.8;const p=S.P[S.nb++%S.P.length];S.E.push({id:g.id++,k:S.k,M:S.M,x:p.x,y:p.y,cx:p.x,cy:p.y,pv:S.pv,max:S.pv,lent:0,tl:0,br:0,tb:0,ob:null,ph:alea(g)*6})}
 for(const e of S.E){if(e.tb>0){e.tb-=dt;frapper(g,e,e.br*dt,e.ob,1);if(e.mort)continue}if(e.tl>0&&(e.tl-=dt)<=0)e.lent=0;let m=e.M.vit*(1-e.lent)*dt;
  while(m>0&&!e.sorti){if(e.M.vol)e.but=SORTIE;else if(!e.but)e.but=apresCase(S.D,S.mur,e.cx,e.cy)||SORTIE;const[X,Y]=e.but,dx=X-e.x,dy=Y-e.y,l=Math.hypot(dx,dy);if(Math.abs(dx)>.01)e.dir=dx<0?-1:1;if(l>m){e.x+=dx/l*m;e.y+=dy/l*m;m=0}else{e.x=e.cx=X;e.y=e.cy=Y;m-=l;e.but=null;if(X==SORTIE[0]&&Y==SORTIE[1])e.sorti=1}}
  if(e.sorti){const p=e.M.vies||1;g.vies=Math.max(0,g.vies-p);S.perdus+=p;S.ev.push(['perte',e.x,e.y,p]);continue}
  e.rest=e.M.vol?Math.hypot(SORTIE[0]-e.x,SORTIE[1]-e.y):S.D[KC(e.cx,e.cy)]/10-Math.hypot(e.x-e.cx,e.y-e.cy)}
 S.E=S.E.filter(e=>!e.mort&&!e.sorti);
 if(S.E.length)for(const a of S.S){if((a.att-=dt*a.vit)>0)continue;const{t,s}=a,L=[];for(const e of S.E)if(!e.mort&&!(s.sol&&e.M.vol)&&Math.hypot(e.x-t.x,e.y-t.y)<=s.r+.3)L.push(e);if(!L.length){a.att=0;continue}a.att=1/s.v;
  const touche=(e,d)=>{if(s.lent&&!e.M.mouille){e.lent=Math.max(e.lent,s.lent*(e.M.boss?.5:1));e.tl=1.6}if(s.brule&&(e.tb<=0||s.brule>=e.br)){e.br=s.brule;e.tb=3;e.ob=t}frapper(g,e,d*(e.M.vol?s.vol||1:1),t)};
  if(s.nova){S.ev.push(['zone',t.x,t.y,s.r+.3,t.k]);for(const e of L)touche(e,s.d);continue}
  L.sort((p,q)=>(s.lent?(p.lent>0)-(q.lent>0):0)||p.rest-q.rest);
  for(const e of L.slice(0,s.cibles)){let d=s.d,c=0;if(s.crit&&alea(g)<s.crit){d*=s.mult;c=1}S.ev.push(['tir',t.x,t.y,e.x,e.y,t.k,c]);if(s.zone){S.ev.push(['zone',e.x,e.y,s.zone,t.k]);for(const u of S.E)if(!u.mort&&!(s.sol&&u.M.vol)){const l=Math.hypot(u.x-e.x,u.y-e.y);if(u==e||l<=s.zone)touche(u,u==e?d:d*.6)}}else touche(e,d)}}
 S.E=S.E.filter(e=>!e.mort);
 if(g.vies<=0){g.fin='perdu';g.phase='fin';g.sim=null}else if(!S.reste&&!S.E.length){g.dernier={perdus:S.perdus,or:12+g.vague*3};g.sous+=g.dernier.or;g.sim=null;if(g.vague==DER&&!g.sansfin){g.fin='gagne';g.phase='fin'}else{g.vague++;g.phase='pause'}}}
function encore(g){g.fin=null;g.sansfin=true;g.vague++;g.phase='pause'}
if(typeof module!='undefined')module.exports={EQC,NIV,NX,NY,SORTIE,PORTES,PATENTE,EQUIPE,BETE,DER,KC,partie,en,dispo,renfort,choisirRenfort,verifier,batir,annuler,prixNiv,monter,vendre,revente,force,lancerVague,avancer,plan,distances,chemin,portes,bete,encore};
