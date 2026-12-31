// Dessin vectoriel partagé par le téléphone et l'écran de projection. Feuille de 1000 x 1000.
// Un trait : {c: numéro de couleur, w: épaisseur, p: [x,y,x,y…]}. Une page effacée : {x:1}.
const ENCRE=[['Noir','#141414'],['Rouge','#d3261a'],['Orange','#ff8126'],['Jaune','#ffd02e'],['Vert','#1f8a4d'],['Bleu pâle','#6fc3ff'],['Bleu','#1743c9'],['Mauve','#8a4fd0'],['Rose','#ff8fc0'],['Brun','#8a5229'],['Efface','#ffffff']],GOMME=10;
const TAILLE=[10,24,52];
const chemin=p=>{if(p.length<4)return`M${p[0]} ${p[1]}l.1 0`;let d=`M${p[0]} ${p[1]}`;for(let i=2;i<p.length-2;i+=2)d+=`Q${p[i]} ${p[i+1]} ${(p[i]+p[i+2])/2} ${(p[i+1]+p[i+3])/2}`;return d+`L${p[p.length-2]} ${p[p.length-1]}`};
const utiles=ops=>{let k=-1;ops.forEach((o,i)=>{if(o.x)k=i});return ops.slice(k+1)};
const feuille=ops=>`<svg class="feuille" viewBox="0 0 1000 1000" role="img" aria-label="Dessin">${utiles(ops).map(o=>`<path d="${chemin(o.p)}" fill="none" stroke="${ENCRE[o.c][1]}" stroke-width="${o.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
function trait(ctx,o){ctx.strokeStyle=ENCRE[o.c][1];ctx.lineWidth=o.w;ctx.lineCap=ctx.lineJoin='round';ctx.stroke(new Path2D(chemin(o.p)))}
function peindre(cv,ops){const s=Math.max(1,Math.round(cv.clientWidth*(window.devicePixelRatio||1)));if(cv.width!=s)cv.width=cv.height=s;const x=cv.getContext('2d');x.setTransform(s/1000,0,0,s/1000,0,0);x.fillStyle='#fff';x.fillRect(0,0,1000,1000);for(const o of utiles(ops))trait(x,o)}
// Ce qui arrive d'un autre appareil est toujours vérifié avant d'être dessiné.
const propre=o=>{if(!o||typeof o!='object')return null;if(o.x)return{x:1};const c=o.c|0,w=o.w|0;if(c<0||c>=ENCRE.length||w<1||w>200||!Array.isArray(o.p)||o.p.length<2||o.p.length>8000)return null;return{c,w,p:o.p.map(n=>Math.max(-100,Math.min(1100,Math.round(+n)||0)))}};
const PREFIXE='soiree-jeux-tom-';
