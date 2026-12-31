// Moteur de « Pas touche au chalet ! » : règles, chemins, patentes, bêtes. Aucun affichage ici, pour pouvoir simuler des parties.
// Deux cartes. Dans la forêt : rectangles de clairières [x0,y0,x1,y1], sentiers (on y marche sans bâtir), ruisseau, et trajet des volants.
const CARTES={
 chalet:{n:'Autour du chalet',nx:13,ny:18,sortie:[6,17],portes:[{x:6,y:0,des:1},{x:0,y:6,des:11},{x:12,y:10,des:21}],nb:1,gain:1,pv:1,sous:100},
 foret:{n:'La grande forêt',nx:23,ny:31,sortie:[11,30],nb:1.6,gain:.5,pv:2.4,boss:.7,sous:90,
  portes:[{x:5,y:0,des:1,vol:[[5,5],[5,16],[11,26]],z:[1,3,5]},{x:17,y:0,des:1,vol:[[17,5],[17,17],[11,26]],z:[2,4,5]},{x:22,y:17,des:11,vol:[[17,17],[11,26]],z:[4,5]},{x:0,y:16,des:21,vol:[[5,16],[11,26]],z:[3,5]}],
  zones:[{n:'La Sapinière',r:[1,2,10,9],m:[['y',4,10],['y',6,1],['y',8,10]]},{n:'La Bleuetière',r:[13,1,21,9],m:[['y',3,13],['y',5,21],['y',7,13]]},
   {n:'L\'Érablière',r:[1,13,9,20],m:[['y',15,1],['y',17,9],['y',19,1]]},{n:'Le Gros Rocher',r:[12,13,21,21],m:[['y',15,21],['y',18,12],['y',20,21]]},{n:'Le Carrefour',r:[5,24,17,29],m:[['x',7,29],['x',15,29],['x',9,24],['x',13,24]]}],
  sentiers:[[5,1,5,1],[9,10,9,12],[14,10,14,12],[3,21,3,25],[4,25,4,25],[20,22,20,26],[18,26,19,26]],
  eau:[[0,11,6,11],[6,12,12,12],[11,10,11,12],[11,10,17,10],[17,11,22,11],[11,13,11,22],[7,22,11,22],[7,23,7,23]]}};
let NX,NY,SORTIE,PORTES,LIBRE,ZONE,FIXES,EAU,CARTE;
const KC=(x,y)=>y*NX+x;
function carte(id='chalet'){const c=CARTE=CARTES[id];NX=c.nx;NY=c.ny;SORTIE=c.sortie;PORTES=c.portes;LIBRE=new Set([...PORTES.map(p=>KC(p.x,p.y)),KC(...SORTIE)]);ZONE=new Uint8Array(NX*NY);FIXES=new Uint8Array(NX*NY);EAU=new Set();
 if(c.zones){const R=([a,b,x1,y1],f)=>{for(let y=b;y<=y1;y++)for(let x=a;x<=x1;x++)f(KC(x,y))};FIXES.fill(1);c.zones.forEach((z,i)=>R(z.r,k=>{ZONE[k]=i+1;FIXES[k]=0}));for(const s of c.eau)R(s,k=>EAU.add(k));for(const s of c.sentiers)R(s,k=>{FIXES[k]=0;LIBRE.add(k)});for(const k of LIBRE)FIXES[k]=0}}
carte();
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
// z : clairières traversées en partant de cette entrée. Une entrée dont le trajet ne croise aucun défenseur reste fermée.
const occupees=g=>g.mes?[...g.mes,...g.bots.map(b=>b.z)]:[];
const servie=(g,p)=>!g.mes||p.z.some(z=>occupees(g).includes(z));
const portes=g=>PORTES.filter(p=>g.vague>=p.des&&servie(g,p));
// Force des bêtes selon les clairières défendues (clé : somme de 2^(numéro-1)), mesurée avec des parties simulées.
const FORCE={1:.24,2:.24,3:.37,4:.32,5:.39,6:.42,7:.55,8:.31,9:.39,10:.39,11:.57,12:.49,13:.6,14:.58,15:.72,16:.23,17:.3,18:.26,19:.46,20:.35,21:.38,22:.57,23:.67,24:.3,25:.55,26:.33,27:.59,28:.78,29:.85,30:.85,31:1};
const force_=g=>g.mes?FORCE[occupees(g).reduce((s,z)=>s+2**(z-1),0)]||1:1;
const alea=g=>{g.graine=(g.graine+0x6D2B79F5)|0;let t=Math.imul(g.graine^g.graine>>>15,1|g.graine);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const VO=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[1,-1,14],[-1,1,14],[-1,-1,14]];
const passe=(m,x,y,a,b)=>{const X=x+a,Y=y+b;return X>=0&&Y>=0&&X<NX&&Y<NY&&!m[KC(X,Y)]&&!(a&&b&&(m[KC(X,y)]||m[KC(x,Y)]))};
// Distance de chaque case jusqu'au chalet.
function distances(m){const D=new Int32Array(NX*NY).fill(1e9),B=[[KC(...SORTIE)]];D[B[0][0]]=0;for(let d=0;d<B.length;d++)for(const c of B[d]||[]){if(D[c]!=d)continue;const x=c%NX,y=c/NX|0;for(const[a,b,w]of VO)if(passe(m,x,y,a,b)){const k=KC(x+a,y+b),e=d+w;if(e<D[k]){D[k]=e;(B[e]=B[e]||[]).push(k)}}}return D}
const plan=g=>{const m=FIXES.slice();for(const t of g.tours)m[KC(t.x,t.y)]=1;return m};
function apresCase(D,m,x,y){let r=null,v=D[KC(x,y)];for(const[a,b,w]of VO)if(passe(m,x,y,a,b)){const d=D[KC(x+a,y+b)];if(d+w<=v){v=d+w;r=[x+a,y+b]}}return r}
function chemin(D,m,p){const L=[[p.x,p.y]];let c=L[0];while(c&&D[KC(...c)]>0&&L.length<400){c=apresCase(D,m,...c);if(c)L.push(c)}return L}

// mes : clairières du joueur (forêt seulement). ords : clairières des ordinateurs, chacun avec son équipe. Les autres restent vides.
function partie(diff='normal',eq='brico',graine=(Math.random()*2**31)|0,ou='chalet',mes=[1],ords=[1,2,3,4,5].filter(z=>!mes.includes(z))){carte(ou);const g={v:1,carte:ou,diff,eqs:[eq],graine,vague:1,phase:'pause',vies:25,sous:CARTE.sous*(CARTE.zones?mes.length:1),tours:[],hist:[],id:1,chasses:0,fin:null,sansfin:false};
 if(CARTE.zones){g.mes=[...mes];const O=Object.keys(EQUIPE).filter(e=>e!=eq||!mes.length);for(let i=O.length-1;i>0;i--){const j=alea(g)*(i+1)|0;[O[i],O[j]]=[O[j],O[i]]}g.bots=CARTE.zones.map((_,i)=>i+1).filter(z=>ords.includes(z)&&!mes.includes(z)).map((z,i)=>({z,eqs:[O[i%O.length]],sous:CARTE.sous}));robots(g)}return g}
const payer=(g,p)=>{g.sous+=p*(g.mes?g.mes.length:1);for(const b of g.bots||[])b.sous+=p};
const aMoi=(g,x,y)=>!g.mes||g.mes.includes(ZONE[KC(x,y)]);
const en=(g,x,y)=>g.tours.find(t=>t.x==x&&t.y==y);
const dispo=g=>['cloture',...g.eqs.flatMap(e=>EQUIPE[e].l)];
const renfort=g=>g.phase=='pause'&&g.eqs.length<1+RENFORT.filter(n=>g.vague>=n).length;
function choisirRenfort(g,e){if(!renfort(g)||g.eqs.includes(e)||!EQUIPE[e])return false;g.eqs.push(e);return true}
const cout=(g,k,x,y)=>PATENTE[k].p-(en(g,x,y)?.k=='cloture'?PATENTE.cloture.p:0);
// Rend {ok, D} ou {m: raison du refus}
function verifier(g,k,x,y,b=g){if(g.fin)return{m:'La partie est finie.'};if(x<0||y<0||x>=NX||y>=NY)return{m:''};if(LIBRE.has(KC(x,y)))return{m:g.mes?'On ne bâtit pas sur le sentier.':'Les entrées doivent rester libres.'};if(g.mes){const z=ZONE[KC(x,y)];if(!z)return{m:'On bâtit seulement dans les clairières.'};if(b==g?!g.mes.includes(z):b.z!=z)return{m:g.bots.some(b=>b.z==z)?'Cette clairière est défendue par un ordinateur.':'Cette clairière est vide : personne n\'y bâtit.'}}const t=en(g,x,y);if(t&&(t.k!='cloture'||k=='cloture'))return{m:'Il y a déjà quelque chose ici.'};
 const m=plan(g);let D;if(!t){if(g.sim&&g.sim.E.some(e=>!e.M.vol&&(e.cx==x&&e.cy==y||e.but&&e.but[0]==x&&e.but[1]==y)))return{m:'Une bête est dans le chemin.'};m[KC(x,y)]=1;D=distances(m);if(PORTES.some(p=>D[KC(p.x,p.y)]>=1e9))return{m:'Ça bloquerait complètement le passage.'};if(g.sim&&g.sim.E.some(e=>!e.M.vol&&D[KC(e.cx,e.cy)]>=1e9))return{m:'Ça enfermerait une bête.'}}else D=distances(m);
 if(cout(g,k,x,y)>b.sous)return{m:'Pas assez de sous.',D,mur:m};return{ok:1,D,mur:m}}
function batir(g,k,x,y,b=g){if(!dispo(b).includes(k))return null;const v=verifier(g,k,x,y,b);if(!v.ok)return null;const c=cout(g,k,x,y);let t=en(g,x,y);const cl=!!t;b.sous-=c;if(t){t.k=k;t.mis+=c}else g.tours.push(t={id:g.id++,x,y,k,q:1,mis:c,deg:0});t.vg=g.phase=='pause'?g.vague:0;
 if(b!=g)t.bot=b.z;else if(g.phase=='pause')g.hist.push([t.id,c,cl]);if(g.sim){if(!cl){g.sim.D=v.D;g.sim.mur=v.mur;for(const e of g.sim.E)if(e.but&&!e.M.vol&&!passe(v.mur,e.cx,e.cy,e.but[0]-e.cx,e.but[1]-e.cy))e.but=null}equiper(g)}return t}
function annuler(g){if(g.phase!='pause')return false;while(g.hist.length){const[id,c,cl]=g.hist.pop(),t=g.tours.find(t=>t.id==id);if(!t)continue;g.sous+=c;t.mis-=c;if(cl=='q')t.q--;else if(cl)t.k='cloture';else g.tours=g.tours.filter(u=>u!=t);return true}return false}
const prixNiv=t=>t.k=='cloture'||t.q>=4?null:Math.round(PATENTE[t.k].p*FP[t.q-1]);
function monter(g,id,b=g){const t=g.tours.find(t=>t.id==id),p=t&&prixNiv(t);if(p==null||p>b.sous||g.fin||(b==g?t.bot:t.bot!=b.z))return false;b.sous-=p;t.q++;t.mis+=p;if(b==g&&g.phase=='pause')g.hist.push([t.id,p,'q']);if(g.sim)equiper(g);return true}
const revente=(g,t)=>g.phase=='pause'&&t.vg==g.vague?t.mis:Math.floor(t.mis*.75);
function vendre(g,id){const t=g.tours.find(t=>t.id==id);if(!t||g.fin||t.bot)return false;g.sous+=revente(g,t);g.tours=g.tours.filter(u=>u!=t);g.hist=g.hist.filter(h=>h[0]!=id);if(g.sim){g.sim.mur=plan(g);g.sim.D=distances(g.sim.mur);equiper(g)}return true}
function force(t){const b=PATENTE[t.k];if(!b.d)return null;const f=FD[t.q-1],n=t.q-1;return{...b,d:b.d*f,brule:(b.brule||0)*f,r:b.r+n*.15,lent:b.lent?Math.min(.7,b.lent+n*.06):0,cibles:b.cibles||1,aura:(b.aura||0)*(1+n*.6),ray:b.ray||0}}
function equiper(g){const S=g.sim,av=new Map(S.S.map(a=>[a.t.id,a]));S.S=g.tours.filter(t=>t.k!='cloture').map(t=>({t,s:force(t),att:av.get(t.id)?.att??alea(g)*.4,vit:1}));
 for(const a of S.S){let b=0;for(const c of S.S)if(c!=a&&c.s.aura&&Math.hypot(a.t.x-c.t.x,a.t.y-c.t.y)<=c.s.ray)b+=c.s.aura;a.vit=1+Math.min(1.5,b)}}
function lancerVague(g){if(g.phase!='pause'||g.fin||renfort(g))return false;const M=BETE[bete(g.vague)],mur=plan(g);g.hist=[];g.phase='vague';const nb=M.boss?Math.max(M.nb,CARTE.zones?2:1):Math.round(M.nb*CARTE.nb)+(g.vague>DER?2:0);g.sim={mur,D:distances(mur),P:portes(g),k:bete(g.vague),M,pv:pvBete(g.vague,g.diff)*M.pv*CARTE.pv*force_(g)*(M.boss?CARTE.boss||1:1),reste:nb,nb:0,prime:primeBete(g,M)*M.nb/nb*CARTE.gain,passe:{},att:.4,t:0,E:[],S:[],ev:[],perdus:0,or:0};equiper(g);return true}
const primeBete=(g,M)=>M.boss?(30+g.vague*3)/M.nb*1.4:(8+g.vague*2.5)*1.25/M.nb;
function frapper(g,e,d,o,br){if(e.mort)return;const S=g.sim;if(!br)d*=1-(e.M.arm||0);if(o)o.deg+=Math.min(d,e.pv);e.pv-=d;if(e.pv<=0){e.mort=1;g.chasses++;S.or+=S.prime;const p=Math.floor(S.or+1e-9);S.or-=p;payer(g,p);S.ev.push(['mort',e.x,e.y,e.k,p]);if(e.M.pue)for(const a of S.S)if(Math.hypot(a.t.x-e.x,a.t.y-e.y)<=1.7)a.att=Math.max(a.att,1.2)}}
function avancer(g,dt){const S=g.sim;if(!S)return;S.t+=dt;
 if(S.reste&&(S.att-=dt)<=0){S.reste--;S.att=S.k=='fourmi'?.34:S.k=='ecureuil'?.55:S.M.boss?3:.8;if(!S.M.boss)S.att/=CARTE.nb;const p=S.P[S.nb++%S.P.length];S.E.push({r:p.vol?[...p.vol,SORTIE]:[SORTIE],id:g.id++,k:S.k,M:S.M,x:p.x,y:p.y,cx:p.x,cy:p.y,pv:S.pv,max:S.pv,lent:0,tl:0,br:0,tb:0,ob:null,ph:alea(g)*6})}
 for(const e of S.E){if(e.tb>0){e.tb-=dt;frapper(g,e,e.br*dt,e.ob,1);if(e.mort)continue}if(e.tl>0&&(e.tl-=dt)<=0)e.lent=0;let m=e.M.vit*(1-e.lent)*dt;
  while(m>0&&!e.sorti){if(e.M.vol)e.but=e.r[0];else if(!e.but)e.but=apresCase(S.D,S.mur,e.cx,e.cy)||SORTIE;const[X,Y]=e.but,dx=X-e.x,dy=Y-e.y,l=Math.hypot(dx,dy);if(Math.abs(dx)>.01)e.dir=dx<0?-1:1;if(l>m){e.x+=dx/l*m;e.y+=dy/l*m;m=0}else{e.x=e.cx=X;e.y=e.cy=Y;m-=l;e.but=null;if(e.M.vol&&e.r.length>1)e.r.shift();const z=ZONE[KC(X,Y)];if(e.z&&z!=e.z)S.passe[e.z]=(S.passe[e.z]||0)+1;e.z=z;if(X==SORTIE[0]&&Y==SORTIE[1])e.sorti=1}}
  if(e.sorti){const p=e.M.vies||1;g.vies=Math.max(0,g.vies-p);S.perdus+=p;S.ev.push(['perte',e.x,e.y,p]);continue}
  e.rest=e.M.vol?e.r.reduce((s,p,i)=>s+Math.hypot(p[0]-(i?e.r[i-1][0]:e.x),p[1]-(i?e.r[i-1][1]:e.y)),0):S.D[KC(e.cx,e.cy)]/10-Math.hypot(e.x-e.cx,e.y-e.cy)}
 S.E=S.E.filter(e=>!e.mort&&!e.sorti);
 if(S.E.length)for(const a of S.S){if((a.att-=dt*a.vit)>0)continue;const{t,s}=a,L=[];for(const e of S.E)if(!e.mort&&!(s.sol&&e.M.vol)&&Math.hypot(e.x-t.x,e.y-t.y)<=s.r+.3)L.push(e);if(!L.length){a.att=0;continue}a.att=1/s.v;
  const touche=(e,d)=>{if(s.lent&&!e.M.mouille){e.lent=Math.max(e.lent,s.lent*(e.M.boss?.5:1));e.tl=1.6}if(s.brule&&(e.tb<=0||s.brule>=e.br)){e.br=s.brule;e.tb=3;e.ob=t}frapper(g,e,d*(e.M.vol?s.vol||1:1),t)};
  if(s.nova){S.ev.push(['zone',t.x,t.y,s.r+.3,t.k]);for(const e of L)touche(e,s.d);continue}
  L.sort((p,q)=>(s.lent?(p.lent>0)-(q.lent>0):0)||p.rest-q.rest);
  for(const e of L.slice(0,s.cibles)){let d=s.d,c=0;if(s.crit&&alea(g)<s.crit){d*=s.mult;c=1}S.ev.push(['tir',t.x,t.y,e.x,e.y,t.k,c]);if(s.zone){S.ev.push(['zone',e.x,e.y,s.zone,t.k]);for(const u of S.E)if(!u.mort&&!(s.sol&&u.M.vol)){const l=Math.hypot(u.x-e.x,u.y-e.y);if(u==e||l<=s.zone)touche(u,u==e?d:d*.6)}}else touche(e,d)}}
 S.E=S.E.filter(e=>!e.mort);
 if(g.vies<=0){g.fin='perdu';g.phase='fin';g.sim=null}else if(!S.reste&&!S.E.length){const or=Math.round((12+g.vague*3)*CARTE.gain);g.dernier={perdus:S.perdus,or:or*(g.mes?g.mes.length:1),passe:S.passe};payer(g,or);g.sim=null;if(g.vague==DER&&!g.sansfin){g.fin='gagne';g.phase='fin'}else{g.vague++;g.phase='pause';robots(g)}}}
function encore(g){g.fin=null;g.sansfin=true;g.vague++;g.phase='pause';robots(g)}
/* ---------- coéquipiers ordinateurs ---------- */
// Un robot garde toujours quelques patentes, puis monte les murs de son labyrinthe, puis améliore.
function robots(g){for(const b of g.bots||[])robot(g,b)}
function robot(g,b){const Z=CARTE.zones[b.z-1],[x0,y0,x1,y1]=Z.r,O=Object.keys(EQUIPE);while(b.eqs.length<1+RENFORT.filter(n=>g.vague>=n).length){const c=O.filter(e=>!b.eqs.includes(e));b.eqs.push(c[alea(g)*c.length|0])}
 const T=dispo(b).filter(k=>k!='cloture'),lim=g.vague<4?0:Math.min(Z.m.length,Math.floor(g.vague/3)),mur=[];for(const[s,n,trou]of Z.m.slice(0,lim))for(let i=s=='y'?x0:y0;i<=(s=='y'?x1:y1);i++)if(i!=trou)mur.push(s=='y'?[i,n]:[n,i]);
 for(let n=0;n<200;n++){const tr=g.tours.filter(t=>t.bot==b.z&&t.k!='cloture'),q=4+g.vague*.4,vols=tr.filter(t=>!PATENTE[t.k].sol).length;
  const w=tr.length>=4&&b.sous>=3&&mur.find(([x,y])=>!en(g,x,y)&&verifier(g,'cloture',x,y,b).ok);if(w&&batir(g,'cloture',...w,b))continue;
  let ok=false;if(tr.length<q){const c=T.filter(k=>PATENTE[k].p<=b.sous&&(!PATENTE[k].sol||vols>tr.length*.6)&&(g.vague>3||PATENTE[k].p<=10)).sort((a,c)=>PATENTE[c].p-PATENTE[a].p);
   if(c.length){const k=c[alea(g)*Math.min(3,c.length)|0],m=plan(g),D=distances(m),L=portes(g).flatMap(p=>chemin(D,m,p)).filter(([x,y])=>x>=x0-3&&x<=x1+3&&y>=y0-3&&y<=y1+3),C=[];
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=en(g,x,y);if(t&&t.k!='cloture')continue;const surMur=t||Z.m.some(([s,n,tr])=>(s=='y'?y:x)==n&&(s=='y'?x:y)!=tr);if(!surMur)continue;C.push([L.filter(c=>Math.hypot(c[0]-x,c[1]-y)<=PATENTE[k].r+.3).length+alea(g)*4,x,y])}
    for(const[,x,y]of C.sort((a,b)=>b[0]-a[0]).slice(0,8))if(batir(g,k,x,y,b)){ok=true;break}}}
  if(!ok){const u=tr.filter(t=>prixNiv(t)!=null&&prixNiv(t)<=b.sous);if(u.length&&tr.length>=q-1)ok=monter(g,u[alea(g)*u.length|0].id,b)}
  if(!ok)break}}
if(typeof module!='undefined')module.exports={FORCE,portes,CARTES,carte,robots,robot,aMoi,EQC,NIV,NX,NY,SORTIE,PORTES,PATENTE,EQUIPE,BETE,DER,KC,partie,en,dispo,renfort,choisirRenfort,verifier,batir,annuler,prixNiv,monter,vendre,revente,force,lancerVague,avancer,plan,distances,chemin,bete,encore};
