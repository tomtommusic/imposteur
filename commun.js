// Partagé par tous les jeux : avatars, joueurs, groupes, sauvegarde, éditeur, cartes secrètes.
const KEY='imposteurs-v2',OLD='imposteurs-v1',$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>{const a=new Uint32Array(1),m=Math.floor(2**32/n)*n;do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n};
const pl=(n,w,p=w+'s')=>`${n} ${n>1?p:w}`;
const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a.at(-1);

/* ---------- personnages ---------- */
const K='stroke="#141414" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',L='fill="none" '+K;
const SKIN=[['Pêche','#f6cfae'],['Ivoire','#ffe6d2'],['Beige','#e8b088'],['Caramel','#c98a5b'],['Brun','#a8683f'],['Brun foncé','#6e4128']];
const HC=[['Noir','#141414'],['Brun foncé','#4a2c1a'],['Châtain','#8a5229'],['Roux','#c2571a'],['Blond','#f2c14e'],['Blanc','#f3f3f3'],['Bleu','#2f62e0'],['Rose','#ff7fb0']];
const BC=[['Bleu','#1743c9'],['Blanc','#ffffff'],['Rose','#ffa3c4'],['Noir','#141414'],['Bleu pâle','#7fb2ff'],['Vert','#1f7a4d'],['Rouge','#c8321f'],['Mauve','#8d6bd1']];
const ARC='M23 47C20 12 80 12 77 47 68 30 32 30 23 47Z';
// [nom, derrière la tête, devant]
const HAIR=[
 ['Courts','','M24 46C20 14 80 10 77 46 70 32 56 30 48 33 38 36 30 36 24 46Z'],
 ['Carré','','M20 72C10 20 34 10 50 11 68 10 90 22 80 72L72 70 73 42C58 40 48 36 42 28 38 38 32 42 27 44L29 70Z'],
 ['Longs','M22 48C14 4 86 4 78 48L87 104H13Z','M23 48C22 10 78 10 77 48 70 34 58 28 44 28 40 36 32 42 23 48Z'],
 ['Bouclés','','@'],
 ['Afro','M50 2A38 38 0 1 1 49.9 2Z','M25 42C30 14 70 14 75 42 62 32 38 32 25 42Z'],
 ['Piquants','','M25 42 22 20 36 26 42 8 53 23 66 9 67 26 80 22 75 42C62 32 38 32 25 42Z'],
 ['Queue de cheval','M66 26C98 16 102 62 88 88 78 72 86 50 66 44Z',ARC],
 ['Chignon','M50 2A12 12 0 1 1 49.9 2Z',ARC],
 ['Couettes','M24 40C4 38 2 78 14 92 26 80 22 60 28 50ZM76 40C96 38 98 78 86 92 74 80 78 60 72 50Z',ARC],
 ['Crête','','M41 32C32 14 42 2 50 1 58 2 68 14 59 32 52 28 48 28 41 32Z'],
 ['Rasés','','']];
const EYE=[['Ronds','<circle cx="39" cy="51" r="3.6"/><circle cx="61" cy="51" r="3.6"/>'],
 ['Grands',`<g fill="#fff" stroke="#141414" stroke-width="2.4"><circle cx="38" cy="51" r="7.5"/><circle cx="62" cy="51" r="7.5"/></g><circle cx="39" cy="52" r="3.4"/><circle cx="61" cy="52" r="3.4"/>`],
 ['Endormis',`<path d="M33 50q6 5 11 0M56 50q6 5 11 0" ${L}/>`],['Rieurs',`<path d="M33 53q6-8 11 0M56 53q6-8 11 0" ${L}/>`],
 ['Clin d\'œil',`<circle cx="39" cy="51" r="3.6"/><path d="M56 52h11" ${L}/>`],
 ['Méfiants',`<circle cx="39" cy="53" r="3.6"/><circle cx="61" cy="53" r="3.6"/><path d="M32 45l12 3M68 45l-12 3" ${L}/>`]];
const MOU=[['Sourire',`<path d="M42 66q8 8 16 0" ${L}/>`],['Grand sourire','<path d="M41 65h18q-2 9-9 9t-9-9Z" fill="#fff" stroke="#141414" stroke-width="2.6"/>'],['Neutre',`<path d="M44 68h12" ${L}/>`],
 ['En coin',`<path d="M42 69q12 6 18-3" ${L}/>`],['Surpris',`<ellipse cx="50" cy="69" rx="4.5" ry="5.5" fill="#141414"/>`],['Langue sortie',`<path d="M46 67v5q4 6 8 0v-5Z" fill="#ff7fa0" stroke="#141414" stroke-width="2.4"/><path d="M41 66q9 4 18 0" ${L}/>`]];
const ACC=['Aucun','Lunettes','Lunettes de soleil','Moustache','Barbe','Boucles d\'oreilles','Taches de rousseur','Joues roses'].map(x=>[x]);
const HAT=['Aucun','Tuque','Casquette','Haut-de-forme','Couronne','Casque d\'écoute','Chapeau de fête'].map(x=>[x]);
const PAT=['Uni','Rayé','Étoile','Note de musique','Cœur','Boutons'].map(x=>[x]);
const PARTS=[['h','Cheveux',HAIR],['c','Couleur des cheveux',HC,1],['s','Peau',SKIN,1],['e','Yeux',EYE],['m','Bouche',MOU],['a','Accessoire',ACC],['t','Chapeau',HAT],['b','Couleur du chandail',BC,1],['p','Motif du chandail',PAT]];
const rav=()=>{const v={};for(const[k,,l]of PARTS)v[k]=rnd(l.length);if(rnd(2))v.a=0;if(rnd(3))v.t=0;return v};
// Costumes du loup-garou : [ajustements de l'avatar, dessin derrière, dessin devant]
const DK='#2c2440',COST={
 loup:[{t:0,a:0},c=>`<path d="M27 42 17 2 48 25ZM73 42 83 2 52 25Z" fill="#8b909d" ${K}/><path d="M29 32 24 13 39 25ZM71 32 76 13 61 25Z" fill="#e0a3a8"/>`,()=>`<path d="M30 60C36 54 44 56 50 52 56 56 64 54 70 60 70 74 60 82 50 82S30 74 30 60Z" fill="#c9ccd4" ${K}/><ellipse cx="50" cy="58" rx="7" ry="4.500" fill="#141414"/><path d="M38 69q12 7 24 0" ${L}/><path d="M42 71l2.500 6 3-4.500ZM58 71l-2.500 6-3-4.500Z" fill="#fff" stroke="#141414" stroke-width="1.500"/><path d="M31 48 45 51 41 56 34 54ZM69 48 55 51 59 56 66 54Z" fill="#ffd02e" stroke="#141414" stroke-width="2"/><circle cx="40" cy="52.500" r="1.800"/><circle cx="60" cy="52.500" r="1.800"/>`],
 villageois:[{t:0},null,()=>`<path d="M28 30C28 6 72 6 72 30Z" fill="#f2c14e" ${K}/><path d="M28 26q22 6 44 0" fill="none" stroke="#a3201b" stroke-width="5"/><ellipse cx="50" cy="32" rx="42" ry="7" fill="#f2c14e" ${K}/>`],
 voyante:[{t:0},null,()=>`<path d="M20 58C12 2 88 2 80 58 74 34 62 28 50 28S26 34 20 58Z" fill="#7a4fc0" ${K}/><path d="M50 14l5 8-5 8-5-8Z" fill="#9fe3ff" ${K}/><path d="M34 118q0-8 16-8t16 8Z" fill="#8a5229" ${K}/><circle cx="50" cy="99" r="15" fill="#bfe6ff" ${K}/><path d="M42 95q3-6 9-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
 sorciere:[{t:0},null,()=>`<path d="M26 30C38 14 44 0 60-14 58 0 64 16 74 30Z" fill="${DK}" ${K}/><path d="M29 25q21 7 42 0l3 6H26Z" fill="#7fb069"/><ellipse cx="50" cy="32" rx="44" ry="7" fill="${DK}" ${K}/><path d="M69 90h10v8l6 10q2 8-6 8H69q-8 0-6-8l6-10Z" fill="#8fe0a0" ${K}/><rect x="68" y="86" width="12" height="6" rx="2" fill="#8a5229" ${K}/>`],
 chasseur:[{t:0},null,()=>`<path d="M68 22C72 4 84-8 92-10 92 4 84 18 74 26Z" fill="#c8321f" ${K}/><path d="M25 30C28 4 46 12 50 12S72 4 75 30Z" fill="#2f6b45" ${K}/><path d="M25 27q25 6 50 0" fill="none" stroke="#141414" stroke-width="5"/><path d="M12 30Q50 44 88 30 80 40 50 41 20 40 12 30Z" fill="#2f6b45" ${K}/><path d="M22 92 74 118" stroke="#8a5229" stroke-width="7"/>`],
 cupidon:[{t:0},()=>`<path d="M30 92C6 96-2 70 4 50 12 56 14 56 18 54 20 64 28 68 34 72ZM70 92C94 96 102 70 96 50 88 56 86 56 82 54 80 64 72 68 66 72Z" fill="#fff" ${K}/>`,()=>`<ellipse cx="50" cy="2" rx="20" ry="5.500" fill="none" stroke="#141414" stroke-width="8"/><ellipse cx="50" cy="2" rx="20" ry="5.500" fill="none" stroke="#ffd02e" stroke-width="4"/><path d="M50 117C32 104 37 91 45 93q4 1 5 6 1-5 5-6c8-2 13 11-5 24Z" fill="#c8321f" ${K}/>`],
 garde:[{t:0,a:0},null,()=>`<path d="M46 8C40-10 60-16 72-8 64-6 58 0 56 8Z" fill="#c8321f" ${K}/><path d="M20 62C16 0 84 0 80 62L70 66V42H30V66Z" fill="#a9b2bf" ${K}/><path d="M50 7V41" stroke="#141414" stroke-width="3"/><path d="M33 92Q50 96 67 92 68 110 50 119 32 110 33 92Z" fill="#a9b2bf" ${K}/><path d="M50 95v22M37 103h26" stroke="#141414" stroke-width="3"/>`],
 ancien:[{t:0,a:4,c:5},null,()=>`<g fill="none" stroke="#141414" stroke-width="2.200"><circle cx="39" cy="53" r="7"/><circle cx="61" cy="53" r="7"/><path d="M46 52q4-2 8 0"/></g><path d="M80 118V88q0-9 8-9t8 8" fill="none" stroke="#141414" stroke-width="10" stroke-linecap="round"/><path d="M80 118V88q0-9 8-9t8 8" fill="none" stroke="#a9692f" stroke-width="5" stroke-linecap="round"/>`],
 fille:[{t:0,h:8},null,()=>`<path d="M22 42 8 32V52ZM22 42 34 34V50ZM78 42 92 32V52ZM78 42 66 34V50Z" fill="#c8321f" ${K}/><rect x="44" y="96" width="12" height="22" rx="2" fill="#fff" ${K}/><path d="M50 80q9 9 0 15-9-6 0-15Z" fill="#ffb400" ${K}/>`]};
const ava=(v,mask,role)=>{
 const co=COST[role];if(co)v={...v,...co[0]};
 const b=BC[v.b][1],s=role=='loup'?'#8b909d':SKIN[v.s][1],h=HC[v.c][1],hc=v.b==0||v.b==4?'#ffa3c4':'#1743c9',dark=[0,3,5,6,7].includes(v.b),pc=dark?'#fff':'#141414';
 const cut=x=>v.t>0&&v.t<4?`<svg x="0" y="32" width="100" height="88" viewBox="0 32 100 88">${x}</svg>`:x;
 const back=HAIR[v.h][1],fr=HAIR[v.h][2];
 const front=fr=='@'?`<g fill="${h}" ${K}><circle cx="28" cy="32" r="11"/><circle cx="72" cy="32" r="11"/><circle cx="39" cy="20" r="12"/><circle cx="61" cy="20" r="12"/><circle cx="50" cy="24" r="12"/></g>`:fr?`<path d="${fr}" fill="${h}" ${K}/>`:'';
 const pat=['',`<path d="M12 101H88M8 111H92" stroke="${pc}" stroke-width="4"/>`,`<path d="M50 95l3.4 6.6 7.3 1-5.300 5.200 1.300 7.300-6.700-3.500-6.700 3.500 1.300-7.300-5.300-5.200 7.300-1Z" fill="${pc}"/>`,`<path d="M46 113V98l12-3v15" fill="none" stroke="${pc}" stroke-width="3"/><ellipse cx="43" cy="113" rx="4" ry="3" fill="${pc}"/><ellipse cx="55" cy="110" rx="4" ry="3" fill="${pc}"/>`,`<path d="M50 115C36 105 40 96 46 97q3 0 4 4 1-4 4-4c6-1 10 8-4 18Z" fill="${pc}"/>`,`<g fill="${pc}"><circle cx="50" cy="101" r="2.600"/><circle cx="50" cy="111" r="2.600"/></g>`][v.p];
 const gl='<circle cx="38" cy="51" r="9.500"/><circle cx="62" cy="51" r="9.500"/><path d="M47.500 50q2.500-2 5 0"/>';
 const acc=['',mask?'':`<g fill="none" stroke="#141414" stroke-width="2.600">${gl}</g>`,mask?'':`<g fill="#141414" stroke="#141414" stroke-width="2.600">${gl}</g><path d="M33 48l5-3M57 48l5-3" stroke="#fff" stroke-width="2"/>`,
  `<path d="M50 60C44 56 36 60 34 65 42 66 47 65 50 62 53 65 58 66 66 65 64 60 56 56 50 60Z" fill="${h}" stroke="#141414" stroke-width="2"/>`,'',
  `<g fill="#fff" stroke="#141414" stroke-width="2.200"><circle cx="22" cy="62" r="4"/><circle cx="78" cy="62" r="4"/></g>`,`<g fill="#7a3f1c"><circle cx="31" cy="61" r="1.500"/><circle cx="35.500" cy="64" r="1.500"/><circle cx="37" cy="59.500" r="1.500"/><circle cx="69" cy="61" r="1.500"/><circle cx="64.500" cy="64" r="1.500"/><circle cx="63" cy="59.500" r="1.500"/></g>`,`<g fill="#ff7f96" opacity=".75"><circle cx="33" cy="62" r="5"/><circle cx="67" cy="62" r="5"/></g>`][v.a];
 const beard=v.a==4?`<path d="M24 54C26 60 34 62 40 61 46 58 54 58 60 61 66 62 74 60 76 54 80 78 64 88 50 88S20 78 24 54Z" fill="${h}" stroke="#141414" stroke-width="2.600"/><ellipse cx="50" cy="68" rx="13" ry="7.500" fill="${s}"/>`:'';
 const hat=['',`<path d="M22 34H78C78 12 64 8 50 8S22 12 22 34Z" fill="${hc}" ${K}/><rect x="19" y="29" width="62" height="10" rx="5" fill="#fff" ${K}/><circle cx="50" cy="7" r="5.500" fill="#fff" ${K}/>`,
  `<path d="M22 36C22 8 78 8 78 36Z" fill="${hc}" ${K}/><path d="M44 30C66 26 88 28 97 37 82 41 60 39 44 38Z" fill="${hc}" ${K}/>`,
  `<path d="M31 30 28 3H72L69 30Z" fill="#141414" ${K}/><path d="M30.500 21H69.500L69 29H31Z" fill="${hc}"/><rect x="15" y="29" width="70" height="8" rx="4" fill="#141414" ${K}/>`,
  `<path d="M26 31 21 8 37 19 50 3 63 19 79 8 74 31Z" fill="#ffb400" ${K}/>`,
  `<path d="M20 50C14 2 86 2 80 50" fill="none" stroke="#141414" stroke-width="7"/><rect x="13" y="42" width="13" height="22" rx="6" fill="${hc}" ${K}/><rect x="74" y="42" width="13" height="22" rx="6" fill="${hc}" ${K}/>`,
  `<path d="M35 26 50 2 65 26Q50 31 35 26Z" fill="${hc}" ${K}/><path d="M41 18l15 7" stroke="#fff" stroke-width="3"/>`][v.t];
 const eyes=mask?`<path d="M18 44C30 38 42 42 50 46 58 42 70 38 82 44 82 60 66 66 50 56 34 66 18 60 18 44Z" fill="#141414"/><ellipse cx="37" cy="51" rx="6.500" ry="4.500" fill="#fff"/><ellipse cx="63" cy="51" rx="6.500" ry="4.500" fill="#fff"/><circle cx="40" cy="51" r="3"/><circle cx="66" cy="51" r="3"/>`:EYE[v.e][1];
 const body=w=>`${back?cut(`<path d="${back}" fill="${h}" ${K}/>`):''}<path d="M6 118C6 94 24 86 50 86S94 94 94 118Z" fill="${b}" ${K}/>${pat}<path d="M40 74h20v14q-10 9-20 0Z" fill="${s}" ${K}/><ellipse cx="50" cy="50" rx="27" ry="30" fill="${s}" ${K}/>${beard}${front?cut(front):''}${hat}${v.a==5||v.a>5?acc:''}${w?'':eyes+MOU[mask?3:v.m][1]}${v.a<4?acc:''}`;
 if(co)return `<svg viewBox="-3 -19 106 137" aria-hidden="true">${co[1]?.()||''}${body(role=='loup')}${co[2]()}</svg>`;
 return `<svg viewBox="0 0 100 118" aria-hidden="true">${body()}</svg>`};

/* ---------- chapeau de la boulette ---------- */
const ball=(x,y,r,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${r})"><path d="M-9-5-4-10 3-9 9-6 10 2 6 9-2 10-9 6-11 0Z" fill="#fff" ${K}/><path d="M-4-10-2-2-9 6M-2-2 6-1 9-6M6-1 3 5 6 9M3 5-2 10" fill="none" stroke="#141414" stroke-width="1.600" stroke-linejoin="round"/></g>`;
const HATS=`<svg class="hat" viewBox="0 0 200 190" aria-hidden="true">${ball(62,44,1.7,10)}${ball(138,40,1.8,60)}${ball(100,20,1.9,-20)}${ball(28,20,1.2,40)}${ball(174,16,1.2,-30)}${ball(84,66,1.7,90)}${ball(120,66,1.7,150)}<ellipse cx="100" cy="82" rx="58" ry="13" fill="#2b2b2b" ${K}/>${ball(74,74,1.5,30)}${ball(104,72,1.6,-40)}${ball(130,75,1.4,80)}<path d="M42 82Q100 104 158 82L148 168H52Z" fill="#141414" ${K}/><path d="M50 146Q100 162 150 146L148 168Q100 180 52 168Z" fill="#ffd02e" ${K}/><path d="M56 98 63 138" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M12 168Q100 194 188 168 184 188 100 189 16 188 12 168Z" fill="#141414" ${K}/></svg>`;

/* ---------- livre du dictionnaire ---------- */
const tuile=(x,y,a,t,f)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-15" y="-15" width="30" height="30" rx="5" fill="${f}" ${K}/><text y="8" text-anchor="middle" font-family="Abril Fatface,Georgia,serif" font-size="23" fill="${f=='#8c2332'?'#fff':'#141414'}">${t}</text></g>`;
const LIVRE=`<svg class="hat" viewBox="0 0 220 190" aria-hidden="true">${tuile(46,52,-14,'Z','#fff')}${tuile(84,28,10,'É','#8c2332')}${tuile(126,42,-8,'?','#ffd02e')}${tuile(170,30,14,'A','#fff')}${tuile(108,78,6,'Œ','#fff')}<path d="M6 100Q60 84 110 106 160 84 214 100V182Q160 168 110 186 60 168 6 182Z" fill="#8c2332" ${K}/><path d="M16 92Q66 78 110 100V176Q66 156 16 170Z" fill="#fffaf0" ${K}/><path d="M204 92Q154 78 110 100V176Q154 156 204 170Z" fill="#fffaf0" ${K}/><g fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round"><path d="M30 104Q50 99 62 101" stroke="#8c2332" stroke-width="6"/><path d="M30 117Q66 109 96 121M30 129Q66 121 96 133M30 141Q66 133 96 145M124 109Q154 97 190 104M124 121Q154 109 190 116M124 145Q154 133 190 140M124 157Q146 147 168 150"/><path d="M124 133Q146 124 160 125" stroke="#8c2332" stroke-width="6"/></g></svg>`;

/* ---------- feuille du gribouillis ---------- */
const CROQUIS=`<svg class="hat" viewBox="0 0 220 200" aria-hidden="true"><g transform="rotate(-4 105 105)"><rect x="24" y="16" width="160" height="176" rx="8" fill="#fff" ${K}/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"><path d="M58 150V104L98 70 138 104V150Z" stroke="#1743c9"/><path d="M88 150V122H108V150" stroke="#1743c9"/><path d="M50 108 98 66 146 108" stroke="#d3261a" stroke-width="7"/><path d="M150 44m-13 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0M150 22v-3M172 44h5M166 28l4-4M134 28l-4-4M128 44h-4" stroke="#ff8126"/><path d="M36 164q9-14 18 0t18 0 18 0 18 0 18 0 18 0 18 0" stroke="#1f8a4d"/><path d="M40 52q10-12 20-2 12-6 16 6-2 9-14 7H46q-12 0-6-11Z" stroke="#6fc3ff"/></g></g><g transform="translate(166 112) rotate(38)"><path d="M-11-62H11V44H-11Z" fill="#ffd02e" ${K}/><path d="M-4-62V44M4-62V44" stroke="#141414" stroke-width="1.600"/><path d="M-11-62V-74Q0-84 11-74V-62Z" fill="#ff8fc0" ${K}/><path d="M-11 44 0 72 11 44Z" fill="#f6cfae" ${K}/><path d="M-4.500 61 0 72 4.500 61Z" fill="#141414"/></g></svg>`;

// Jeu : ce que chaque page fournit (st : son état, render, opts, card, etc.)
const Jeu={};
/* ---------- état et joueurs ---------- */
const ST=['games','pts','imp','esc','gue','good','votes','team','wrong'],LG=['games','wins','wolf','wwins','surv','mj'],BL=['games','wins','found','best','turns'],DC=['games','wins','pts','found','fooled','votes'],GB=['games','wins','pts','found','drawn'];
const clean=p=>{const v={},st={},lg={},bl={},dc={},gb={};for(const[k,,l]of PARTS){const n=Math.floor(+p?.av?.[k]);v[k]=n>=0&&n<l.length?n:0}for(const k of ST)st[k]=Math.max(0,Math.floor(+p?.st?.[k])||0);for(const k of LG)lg[k]=Math.max(0,Math.floor(+p?.lg?.[k])||0);for(const k of DC)dc[k]=Math.max(0,Math.floor(+p?.dc?.[k])||0);for(const k of GB)gb[k]=Math.max(0,Math.floor(+p?.gb?.[k])||0);for(const k of BL)bl[k]=Math.max(0,Math.floor(+p?.bl?.[k])||0);
 return{id:/^p[a-z0-9]{4,20}$/.test(p?.id)?p.id:uid(),name:typeof p?.name=='string'?p.name.slice(0,24):'',av:v,st,lg,bl,dc,gb}};
const uid=()=>'p'+rnd(2**31).toString(36)+rnd(2**31).toString(36);
const mk=(name='')=>{const av=rav();if(av.a==3||av.a==4)av.a=0;return clean({name,av})};
let S={roster:[],table:[],ses:{},imp:1,cats:['Animaux','Nourriture','Objets','Lieux'],own:'',used:[],scr:'set',g:null,tab:0,groups:[],grp:null},editId=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));Jeu.save?.()}catch{}};
const P=id=>S.roster.find(p=>p.id==id);
const label=(p,i)=>p.name.trim()||(i>=0?'Joueur '+(i+1):'Sans nom');
const addP=(name='')=>{const p=mk(name);S.roster.push(p);S.table.push(p.id);return p};
const G=()=>S.groups.find(x=>x.id==S.grp),same=(a,b)=>a.length==b.length&&a.every((x,i)=>x==b[i]);
const cleanG=x=>({id:/^g[a-z0-9]{4,20}$/.test(x?.id)?x.id:'g'+uid(),name:String(x?.name??'').trim().slice(0,30)||'Groupe',ids:[...new Set(Array.isArray(x?.ids)?x.ids:[])].filter(P).slice(0,30)});
// Un joueur sans nom, hors de la table et de tout groupe, n'est pas conservé.
const prune=()=>{S.roster=S.roster.filter(p=>p.name.trim()||S.table.includes(p.id)||S.groups.some(x=>x.ids.includes(p.id)));for(const k in S.ses)if(!P(k))delete S.ses[k]};
function groups(){
 const a=G(),mod=a&&!same(a.ids,S.table);$('groups').hidden=!S.groups.length;
 $('groups').innerHTML=S.groups.map(x=>`<button data-gr="${x.id}" aria-pressed="${x.id==S.grp}">${esc(x.name)} (${x.ids.length})</button>`).join('');
 $('gnote').textContent=!S.groups.length?'Sauvegarde ta tablée sous un nom, comme Famille ou Amis, pour la retrouver en un toucher.':!a?'Touche un groupe pour l\'installer autour de la table.':mod?`La table a changé depuis la sauvegarde de « ${a.name} ».`:`« ${a.name} » est autour de la table.`;
 $('gsave').hidden=!mod;$('gact').hidden=!a;$('gnew').textContent=a?'Sauvegarder comme nouveau groupe':'Sauvegarder ce groupe'}
function names(){groups();
 $('names').innerHTML=S.table.map((id,i)=>{const p=P(id),n=esc(label(p,i));return`<div class="row"><button class="face" data-e="${id}" aria-label="Modifier le personnage de ${n}">${ava(p.av)}</button><input id="n${i}" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="next" aria-label="Nom du joueur ${i+1}" placeholder="Joueur ${i+1}" value="${esc(p.name)}"><button class="sq" data-x="${i}" aria-label="Retirer ${n} de la table" ${S.table.length<4?'disabled':''}>×</button></div>`}).join('');
 $('add').disabled=S.table.length>=30;
 const rest=S.roster.filter(p=>!S.table.includes(p.id));$('savedbox').hidden=!rest.length;
 $('saved').innerHTML=rest.map(p=>`<button data-p="${p.id}" aria-label="Ajouter ${esc(label(p))} à la table">${ava(p.av)}<span>+ ${esc(label(p))}</span></button>`).join('');
 $('crowd').innerHTML=Jeu.crowd?Jeu.crowd():S.table.slice(0,5).map((id,i)=>ava(P(id).av,i==2&&!Jeu.star,i==2&&Jeu.star)).join('')}

{let s=null,o=null;try{s=JSON.parse(localStorage.getItem(KEY));o=JSON.parse(localStorage.getItem(OLD))}catch{}
 if(s&&Array.isArray(s.roster)){S={...S,...s};S.roster=S.roster.map(clean);S.table=S.table.filter(P);S.groups=(Array.isArray(S.groups)?S.groups:[]).map(cleanG).filter(x=>x.ids.length);if(!G())S.grp=null}
 else if(o&&Array.isArray(o.names)){for(const n of o.names)addP(String(n).trim());S.imp=o.imp||1;S.own=o.own||'';S.cats=[...(o.cats||S.cats)].map(c=>c=='Sports et loisirs'?'Sports':c)}
 for(const n=S.roster.length?3:4;S.table.length<n;)addP();
}

/* ---------- écrans ---------- */
function show(scr){
 const st=Jeu.st,g=st.g;st.scr=scr;hide();const el=Jeu.map?.[scr]||scr;for(const m of document.querySelectorAll('main'))m.hidden=m.id!='s-'+el;
 if(scr=='set'){names();Jeu.opts()}
 if(scr=='av')editor(1);
 if(scr=='pass'){paint(g.i);$('cnt').textContent=g.again?'Revoir sa carte':`Carte ${g.i+1} sur ${g.N.length}`;$('quit').hidden=g.again;$('pav').innerHTML=ava(g.A[g.i]);$('pname').textContent=g.N[g.i];
  $('next').disabled=!g.seen;$('next').textContent=g.again?'Retour à la partie':g.i==g.N.length-1?Jeu.last:'Joueur suivant'}
 Jeu.render(scr);scrollTo(0,0);save()}
function editor(full){
 const p=P(editId),i=S.table.indexOf(editId);$('pic').innerHTML=ava(p.av);if(full){$('avn').value=p.name;$('avn').placeholder=i<0?'Nom du joueur':'Joueur '+(i+1)}
 $('ol').innerHTML=PARTS.map(([k,n,l,col])=>`<div><p>${n} : ${l[p.av[k]][0].toLowerCase()}</p><div class="o">${l.map((x,j)=>`<button data-k="${k}" data-j="${j}" aria-label="${esc(n+' : '+x[0])}" aria-pressed="${p.av[k]==j}" ${col?`class="c" style="background:${x[1]}"`:''}>${col?'':ava({...p.av,[k]:j,...(k=='h'?{t:0}:{})})}</button>`).join('')}</div></div>`).join('');save()}

let yes=null,nope=null;
function ask(t,p,y,fn,items='',no='Annuler',nf=null){nope=nf;$('dt').textContent=t;$('dp').textContent=p;$('dp').hidden=!p;$('dl').innerHTML=items;$('dl').hidden=!items;$('dy').hidden=!y;$('dy').textContent=y;$('dn').textContent=y||items?no:'D\'accord';yes=fn;$('dlg').showModal()}

/* ---------- couleur de carte : une couleur et un motif par place à la table (30 combinaisons uniques) ---------- */
const CARD=[['#1743c9',1],['#ffa3c4',0],['#17693f',1],['#ff8126',0],['#6a35b0',1],['#92d3ff',0],['#b92a1a',1],['#a9eec6',0],['#0a6f78',1],['#d9b8ff',0]];
const MOT=[k=>[`radial-gradient(${k} 5px,transparent 5.500px)`,'34px 34px'],k=>[`repeating-linear-gradient(45deg,${k} 0 12px,transparent 12px 34px)`,'auto'],k=>[`conic-gradient(${k} 25%,transparent 0 50%,${k} 0 75%,transparent 0)`,'64px 64px'],k=>[`repeating-linear-gradient(0deg,${k} 0 10px,transparent 10px 36px)`,'auto'],k=>[`repeating-linear-gradient(90deg,${k} 0 10px,transparent 10px 36px)`,'auto']];
var paint=i=>{const[c,w]=(Jeu.palette||CARD)[i%10],[m,z]=MOT[(i+(i/10|0))%5](w?'#ffffff24':'#0000001c'),e=document.body.style;for(const[k,v]of[['c',c],['f',w?'#fff':'#141414'],['m',m],['z',z]])e.setProperty('--'+k,v)};


/* ---------- carte secrète : visible seulement pendant l'appui ---------- */
let held=false;
function reveal(){
 const g=Jeu.st.g,card=$('card'),sec=$('sec');if(!g||held||Jeu.st.scr!=(Jeu.ecran||'pass')||Jeu.bloque?.())return;held=true;
 const H=card.offsetHeight;card.style.flex='none';card.style.height=H+'px';card.style.minHeight=0;card.classList.add('on');
 sec.innerHTML=Jeu.card(g);
 // Le plus gros possible, sans couper un mot ni déborder de la carte.
 const w=$('word');let z=Jeu.maxi||104;do w.style.fontSize=(z-=4)+'px';while(z>24&&(w.scrollWidth>w.clientWidth||sec.lastElementChild.getBoundingClientRect().bottom-sec.firstElementChild.getBoundingClientRect().top>sec.clientHeight-(Jeu.marge??32)));
 $('swoosh').style.width=Math.min(w.clientWidth,Math.max(110,w.firstChild.getBoundingClientRect().width))+'px';
 $('ptxt').textContent='Relâche pour cacher';$('next').disabled=true}
function hide(){
 const was=held,card=$('card');held=false;$('sec').innerHTML=Jeu.cover;card.classList.remove('on');card.style.cssText='';$('ptxt').textContent='Maintiens ton doigt ici';
 if(was&&Jeu.st.g){Jeu.st.g.seen=true;$('next').disabled=false;Jeu.vu?.();save()}}
const word=t=>`<span class="big" id="word"><span>${esc(t)}</span></span><svg id="swoosh" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M2 16Q50 0 98 10" fill="none" stroke="var(--pill)" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;

/* ---------- mise en place des écrans partagés ---------- */
function monte(){
$('tablebox').innerHTML=`<h2>Les groupes</h2><p class="note" id="gnote"></p><div id="groups" class="chips"></div><button id="gsave">Enregistrer les changements</button><button id="gnew">Sauvegarder ce groupe</button><div id="gact" class="row"><button id="gren" style="flex:1">Renommer</button><button id="gdel" style="flex:1">Supprimer</button></div>
      <h2 style="margin-top:18px">Autour de la table</h2><p class="note">Dans l'ordre où l'appareil va circuler. Touche un personnage pour le modifier.</p><div id="names" style="display:grid;gap:8px"></div><button id="add">Nouveau joueur</button>
      <div id="savedbox"><p style="font-weight:800;margin:8px 0">Joueurs sauvegardés</p><div id="saved" class="chips"></div></div>`;
$('backup').outerHTML=`<details class="box"><summary>Copie de sauvegarde</summary><p class="note">Les joueurs, leurs groupes et leurs statistiques de tous les jeux sont gardés dans ce navigateur, sur cet appareil. Copie ce texte dans tes notes pour les récupérer plus tard ou les transférer sur un autre appareil.</p><textarea id="bk" rows="4" style="margin:10px 0" aria-label="Texte de sauvegarde"></textarea><div class="btns"><button id="bcopy">Copier ma sauvegarde</button><button id="brest">Restaurer à partir du texte</button></div><p id="bmsg" role="status" style="font-weight:800;margin-top:8px"></p></details>`;
document.body.insertAdjacentHTML('beforeend',`<main id="s-relais" class="play" hidden>
  <div class="head"><span id="ri"></span><button id="rq">Quitter</button></div>
  <div class="scene"><p id="rp">Passe l'appareil à</p><div id="rav"></div><h1 id="rnom"></h1><p id="rt"></p></div>
  <button class="go" id="rok"></button>
</main><main id="s-av" class="play" hidden>
  <div id="prev"><div><div id="pic"></div><div class="side"><input id="avn" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nom du joueur" placeholder="Nom du joueur"><button id="avr">Au hasard</button><button id="avok" class="go" style="min-height:50px;font-size:17px">Terminé</button></div></div></div>
  <div id="opts"><div><div id="ol" style="display:grid;gap:20px"></div><button id="avdel">Supprimer ce joueur</button></div></div>
</main>
<main id="s-pass" class="play" hidden>
  <div class="head"><span id="cnt"></span><button id="quit">Quitter</button></div>
  <div class="who"><div id="pav"></div><div><p>Passe l'appareil à</p><h1 id="pname"></h1></div></div>
  <button id="card" aria-label="Maintenir pour voir ma carte secrète"><span id="sec"></span>
    <span id="pad"><svg viewBox="0 0 60 64" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M12 14a26 26 0 0 1 36 0M7 30a23 23 0 0 1 46 0v8M13 50c2-6 2-12 2-20a15 15 0 0 1 30 0c0 9 0 15-2 22M22 57c2-8 2-16 2-27a6 6 0 0 1 12 0c0 11 0 20-3 30"/></svg><span id="ptxt">Maintiens ton doigt ici</span></span></button>
  <button class="go" id="next" disabled>Joueur suivant</button>
</main>
<dialog id="dlg"><h2 id="dt"></h2><p id="dp"></p><div id="dl"></div><div class="btns"><button class="go" id="dy"></button><button id="dn">Annuler</button></div></dialog>
`);
$('ol').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const{k,j}=b.dataset;P(editId).av[k]=+j;editor();$('ol').querySelector(`[data-k="${k}"][data-j="${j}"]`).focus({preventScroll:true})};
$('avr').onclick=()=>{P(editId).av=rav();editor()};
$('avn').oninput=e=>{P(editId).name=e.target.value;save()};$('avn').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
$('avok').onclick=()=>show('set');
$('avdel').onclick=()=>{if(S.table.includes(editId)&&S.table.length<4)return ask('Il faut au moins 3 joueurs','Ajoute un autre joueur à la table avant de supprimer celui-ci.','',null);
 ask('Supprimer ce joueur ?','Son personnage, ses points et ses statistiques seront effacés pour de bon.','Supprimer',()=>{S.roster=S.roster.filter(p=>p.id!=editId);S.table=S.table.filter(x=>x!=editId);for(const x of S.groups)x.ids=x.ids.filter(y=>y!=editId);S.groups=S.groups.filter(x=>x.ids.length);delete S.ses[editId];Jeu.st.g=null;show('set')})};


$('dy').onclick=()=>{$('dlg').close();yes()};$('dn').onclick=()=>{$('dlg').close();nope?.()};
$('dl').onclick=e=>{const b=e.target.closest('[data-p]');if(b){$('dlg').close();Jeu.pick(b.dataset.p)}};

$('names').oninput=e=>{P(S.table[+e.target.id.slice(1)]).name=e.target.value;Jeu.opts();save()};
$('names').onkeydown=e=>{if(e.key=='Enter'&&e.target.id){const n=$('n'+(+e.target.id.slice(1)+1));n?n.focus():e.target.blur()}};
$('names').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.e){editId=b.dataset.e;return show('av')}
 S.table.splice(+b.dataset.x,1);prune();names();Jeu.opts();save()};
$('saved').onclick=e=>{const b=e.target.closest('[data-p]');if(b&&S.table.length<30){S.table.push(b.dataset.p);names();Jeu.opts();save()}};
const askName=(t,y,v,fn)=>{ask(t,'',y,()=>fn($('gin').value.trim().slice(0,30)||v||'Groupe '+(S.groups.length+1)),`<input id="gin" maxlength="30" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" aria-label="Nom du groupe" placeholder="Nom du groupe" value="${esc(v)}">`);$('gin').focus();$('gin').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('dy').click()}}};
$('groups').onclick=e=>{const b=e.target.closest('[data-gr]');if(!b)return;S.grp=b.dataset.gr;S.table=[...G().ids];while(S.table.length<3)addP();prune();names();Jeu.opts();save()};
$('gnew').onclick=()=>askName('Nommer le groupe','Sauvegarder','',n=>{const x={id:'g'+uid(),name:n,ids:[...S.table]};S.groups.push(x);S.grp=x.id;groups();save()});
$('gren').onclick=()=>askName('Renommer le groupe','Renommer',G().name,n=>{G().name=n;groups();save()});
$('gsave').onclick=()=>{G().ids=[...S.table];prune();names();save()};
$('gdel').onclick=()=>ask(`Supprimer « ${G().name} » ?`,'Seul le groupe sera supprimé. Les joueurs et leurs points restent.','Supprimer',()=>{S.groups=S.groups.filter(x=>x.id!=S.grp);S.grp=null;prune();names();save()});
$('add').onclick=()=>{addP();names();Jeu.opts();save();$('n'+(S.table.length-1)).focus()};

$('bcopy').onclick=async()=>{const t=JSON.stringify({imposteurs:2,roster:S.roster,groups:S.groups,own:S.own});$('bk').value=t;try{await navigator.clipboard.writeText(t);$('bmsg').textContent='Copié. Colle ce texte dans tes notes.'}catch{$('bk').focus();$('bk').select();$('bmsg').textContent='Sélectionne le texte ci-dessus et copie-le.'}};
$('brest').onclick=()=>{let d;try{d=JSON.parse($('bk').value)}catch{}if(!Array.isArray(d?.roster)||!d.roster.length)return void($('bmsg').textContent='Ce texte n\'est pas une sauvegarde valide.');
 const R=[...new Map(d.roster.slice(0,300).map(clean).map(p=>[p.id,p])).values()];
 ask('Restaurer cette sauvegarde ?',`${pl(R.length,'joueur')} dans la sauvegarde. Les joueurs qui portent le même identifiant seront remplacés, les autres restent.`,'Restaurer',()=>{for(const p of R){const i=S.roster.findIndex(x=>x.id==p.id);i<0?S.roster.push(p):S.roster[i]=p}if(S.table.every(id=>!P(id).name.trim()&&!P(id).st.games)&&R.length>2){const T=S.table;S.table=R.slice(0,30).map(p=>p.id);S.roster=S.roster.filter(p=>!T.includes(p.id)||S.table.includes(p.id))}for(const x of(Array.isArray(d.groups)?d.groups:[]).slice(0,100).map(cleanG).filter(x=>x.ids.length)){const i=S.groups.findIndex(y=>y.id==x.id);i<0?S.groups.push(x):S.groups[i]=x}if(typeof d.own=='string'&&d.own&&!S.own)S.own=d.own;$('bmsg').textContent='Sauvegarde restaurée.';show('stat')})};


const card=$('card');
card.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{card.setPointerCapture(e.pointerId)}catch{}reveal()});
for(const x of['pointerup','pointercancel','lostpointercapture','blur'])card.addEventListener(x,()=>held&&hide());
card.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
card.addEventListener('contextmenu',e=>e.preventDefault());
card.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();if(!e.repeat)reveal()}});
card.addEventListener('keyup',()=>held&&hide());
addEventListener('blur',()=>held&&hide());document.addEventListener('visibilitychange',()=>held&&hide());


$('next').onclick=()=>{const g=Jeu.st.g;if(held||!g.seen)return;if(g.again||g.i==g.N.length-1)return Jeu.after(g);g.i++;g.seen=false;show('pass')};
$('quit').onclick=()=>Jeu.quit()}

// Une page ressortie de la mémoire du navigateur aurait de vieilles données.
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch{}
