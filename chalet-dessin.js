// Dessins de « Pas touche au chalet ! » : chaque image est une liste de formes [tracé, couleur, sans contour], dans un carré de 40. Même source pour les boutons (SVG) et le plateau (canvas).
const TR='#1d1a17',O=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`,B=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
const IMG={
 cloture:[['M4 12l4-5 4 5v24H4ZM16 12l4-5 4 5v24h-8ZM28 12l4-5 4 5v24h-8Z','#c98f55'],[B(2,17,36,5),'#a56c38'],[B(2,27,36,5),'#a56c38']],
 // Bricoleurs
 balles:[[B(8,26,24,10),'#8b5a33'],['M13 26L18 8l12 4-6 16Z','#e2483d'],[O(25,8,6),'#fff3d6']],
 bottes:[[O(11,33,5),'#8b5a33'],[O(29,33,5),'#8b5a33'],['M8 30L29 13l4 4-20 16Z','#c98f55'],['M22 3h8v9l8 4v5H22Z','#e2483d']],
 ventilo:[[B(17,24,6,12),'#7b8794'],[B(10,34,20,4),'#7b8794'],[O(20,17,14),'#dfe9ef'],['M20 17Q12 4 20 5T20 17Q33 14 31 22T20 17Q10 28 7 20T20 17Z','#e2483d'],[O(20,17,2.5),TR,1]],
 patates:[['M6 26L25 7l9 9-19 19Z','#6f7f8c'],[O(12,31,7),'#8b5a33'],['M25 5q9-4 11 5t-6 8q-9-4-5-13Z','#d9a441'],[O(30,9,1),TR,1],[O(33,12,1),TR,1]],
 robot:[[B(9,18,22,16),'#e2483d'],[B(12,6,16,12),'#dfe9ef'],[O(17,12,2),TR,1],[O(24,12,2),TR,1],['M20 6V2','none'],['M9 22H3v8M31 22h6v8','none'],[B(12,34,5,4),'#6f7f8c'],[B(23,34,5,4),'#6f7f8c'],[B(14,23,12,5),'#ffd66b']],
 // Arroseurs
 pistolet:[['M4 12h26v-4h5v14H21l-3 13h-9l3-13H4Z','#3aa0e8'],[O(13,9,6),'#dff4ff']],
 gicleur:[[B(16,20,8,14),'#6f7f8c'],[B(8,33,24,5),'#6f7f8c'],[B(9,15,22,6),'#3aa0e8'],['M9 14Q5 6 2 13M31 14q4-8 7-1M20 14V4','none']],
 ballounes:[[B(9,29,22,8),'#6f7f8c'],['M20 29q-14-7-9-19t18 0-9 19Z','#3aa0e8'],['M17 29l3-4 3 4Z','#3aa0e8'],['M14 14q1-5 5-5','#dff4ff',1]],
 glacons:[[B(7,28,26,9),'#6f7f8c'],['M20 3l13 7v13l-13 7-13-7V10Z','#c9efff'],['M7 10l13 7 13-7M20 17v13','none']],
 borne:[[B(8,33,24,5),'#a82a22'],[B(12,14,16,19),'#3aa0e8'],['M11 14Q20 0 29 14Z','#3aa0e8'],[B(5,18,7,8),'#dff4ff'],[B(28,18,7,8),'#dff4ff'],[O(20,23,4),'#dff4ff']],
 // Cuistots
 poivre:[['M12 36q-2-10 5-16-4-8 3-9 7 1 3 9 7 6 5 16Z','#8b5a33'],[O(20,7,5),'#ffd66b']],
 crepes:[[O(17,20,14,12),'#3b3f45'],[O(17,18,10,7),'#f2c46d'],['M29 24l9 10-4 3-9-9Z','#8b5a33']],
 bbq:[['M12 26L6 38M28 26l6 12M20 28v10','none'],['M4 16h32q-2 13-16 13T4 16Z','#3b3f45'],['M9 16q0-7 4-8-1 4 3 3 0-6 5-9 0 6 4 6 4-1 5 8Z','#ff8a2a']],
 piquante:[[B(12,15,16,22),'#e2483d'],[B(16,7,8,8),'#e2483d'],[B(15,2,10,5),'#2f8f4e'],['M20 19q6 7 0 13-6-6 0-13Z','#ffd66b']],
 marmite:[['M5 17h30l-3 18H8Z','#6f7f8c'],[O(20,17,16,5),'#ff8a2a'],[O(14,16,2.5),'#ffd66b'],[O(24,18,3),'#ffd66b'],['M28 16L36 3','none']],
 // Musiciens
 triangle:[['M20 5L36 33H5Z','#ffd66b'],['M20 15l8 13H12Z','#fff3d6'],['M30 8l7-5','none']],
 tambour:[['M5 14h30v19H5Z','#7a4bc2'],[O(20,14,15,6),'#fff3d6'],['M5 32l7-13 8 14 8-14 7 13','none'],['M12 13L4 3M28 13l8-10','none']],
 trompette:[['M4 17h20Q31 15 35 7v26q-4-8-11-10H4Z','#ffd66b'],[B(10,9,4,8),'#7a4bc2'],[B(17,9,4,8),'#7a4bc2'],['M9 23q1 9 11 6V23','none']],
 chef:[['M8 38q0-17 12-17t12 17Z','#3b3f45'],['M16 22l4 7 4-7Z','#fff3d6'],[O(20,13,8),'#e9b48a'],['M12 11Q14 1 24 4q6 2 4 8-8-4-16-1Z','#7a4bc2'],['M31 26L38 9','none']],
 amplis:[[B(3,20,16,17),'#3b3f45'],[B(21,20,16,17),'#3b3f45'],[B(11,3,18,17),'#3b3f45'],[O(11,29,5),'#b99be6'],[O(29,29,5),'#b99be6'],[O(20,12,6),'#b99be6'],[O(20,12,2),TR,1]],
 // Campeurs
 lampe:[['M14 16h12v21H14Z','#2f8f4e'],['M9 5h22l-5 11H14Z','#3b3f45'],[O(20,5,11,3.5),'#ffe98a']],
 lanterne:[['M11 11Q20-3 29 11','none'],[B(9,10,22,5),'#2f8f4e'],[B(11,15,18,17),'#ffe98a'],['M20 18v11M15 18v11M25 18v11','none'],[B(8,32,24,5),'#2f8f4e']],
 frisbee:[[B(16,24,8,13),'#8b5a33'],[O(20,25,15,5),'#2f8f4e'],[O(20,18,14,5),'#ff8a2a'],[O(20,11,13,5),'#ffe98a']],
 pagaie:[[B(6,32,28,6),'#8b5a33'],['M17 33V17h6v16Z','#c98f55'],['M12 4q8-5 16 0v11q-8 7-16 0Z','#2f8f4e'],['M12 9h16','none']],
 feu:[['M4 32l31-7 2 6-31 7Z','#8b5a33'],['M5 26l31 6-1 6L4 32Z','#a56c38'],['M8 25Q5 13 15 10q0 5 4 4-2-9 5-13 0 8 6 11 5 7 1 14Q20 32 8 25Z','#ff8a2a'],['M15 25q-1-7 6-10 6 5 4 10-5 3-10 0Z','#ffe98a',1]],
 // Bêtes, tournées vers la droite
 raton:[['M12 26Q1 30 3 17q5 1 10 4Z','#8d8f94'],['M4 22l4-3M6 27l4-4','none'],[O(19,25,11,9),'#8d8f94'],['M20 12l2-8 6 5ZM31 9l5-4 0 8Z','#8d8f94'],[O(28,16,9,8),'#c9ccd1'],['M20 15q8-5 17 0-2 6-8 2-6 4-9-2Z','#33363b',1],[O(25,16,1.6),'#fff',1],[O(33,16,1.6),'#fff',1],[O(31,22,2),TR,1]],
 ecureuil:[['M14 34Q-3 26 5 9 14 0 17 11q-7 3-1 13Z','#d9682b'],[O(20,27,8,8),'#d9682b'],['M23 13l1-8 5 6Z','#d9682b'],[O(27,17,8,7),'#d9682b'],[O(30,16,1.8),TR,1],[O(34,19,1.6),TR,1],[O(23,29,4,5),'#fbe2c4',1]],
 porc:[['M28 32L2 33l5-6-7-2 7-4-4-6 8 1 0-8 6 5 4-8 4 8 7-4 1 9Z','#5b4636'],[O(29,26,8,7),'#a5866b'],[O(31,24,1.7),TR,1],[O(37,27,2),TR,1]],
 moustique:[['M18 18Q2 12 5 3q12 0 15 13ZM22 17Q24 1 34 4q0 10-10 14Z','#dff4ff'],['M14 26l-4 10M20 27v10M25 26l4 10','none'],[O(16,23,10,5),'#5a6370'],[O(27,20,6),'#5a6370'],['M32 22l8 7','none'],[O(29,19,2),'#fff',1]],
 fourmi:[['M12 26l-5 8M20 26v9M27 26l5 8M31 14l4-7M27 14V6','none'],[O(9,23,8,6),'#7c2d1e'],[O(20,23,5,4),'#7c2d1e'],[O(30,20,7,6),'#7c2d1e'],[O(32,18,1.8),'#fff',1]],
 castor:[['M12 27Q0 20 1 32q3 6 13 1Z','#4a3528'],[O(18,24,12,11),'#8a5a35'],[O(29,17,9,8),'#a06c42'],[O(23,10,3),'#8a5a35'],[O(31,15,1.7),TR,1],[O(37,17,2),TR,1],[B(31,23,5,6),'#fff']],
 mouffette:[['M13 30Q-4 24 5 5 18 2 14 13q-5 4 1 12Z','#26262b'],['M9 23Q1 17 8 8q4-1 3 3-5 4 0 12Z','#fff',1],[O(20,28,10,7),'#26262b'],[O(30,21,8,7),'#26262b'],['M24 16q6-4 13 3-8-1-10 2Z','#fff',1],[O(32,21,1.6),'#fff',1],[O(37,23,1.8),'#e79ab0',1]],
 orignal:[['M10 28v10M15 29v9M24 29v9M28 27v11','none'],['M22 11Q10 12 11 1l5 4 1-5 4 5 4-3ZM30 10Q42 10 40 0l-4 4-2-4-3 5-4-2Z','#e0bd86'],[O(17,24,12,8),'#6b4527'],['M23 9h10l5 13q-2 6-8 4l-9-8Z','#84592f'],[O(29,14,1.6),TR,1],[O(35,22,1.2),TR,1]],
 ours:[[O(18,24,15,11),'#4a3222'],['M7 30v8h6v-6M22 31v7h7v-9','#4a3222'],[O(23,8,4),'#4a3222'],[O(35,8,3.5),'#4a3222'],[O(29,16,10,9),'#5f4330'],[O(33,20,5,4),'#c79a6f'],[O(27,13,1.7),TR,1],[O(34,13,1.7),TR,1],[O(35,18,2),TR,1]]};
const TEINTE={cloture:'#c98f55'};for(const[e,c]of[['brico','#e2483d'],['eau','#3aa0e8'],['cuisine','#ff8a2a'],['musique','#7a4bc2'],['camp','#2f8f4e']])for(const k of EQUIPE[e].l)TEINTE[k]=c;
const svgI=(k,q=0)=>`<svg viewBox="-1 -1 42 ${q?48:42}" aria-hidden="true">${IMG[k].map(([d,f,s])=>`<path d="${d}" fill="${f}"${s?'':` stroke="${TR}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`}/>`).join('')}${Array.from({length:q},(_,i)=>`<circle cx="${20+(i-(q-1)/2)*8}" cy="43" r="2.800" fill="#fff" stroke="${TR}" stroke-width="1.500"/>`).join('')}</svg>`;
const P2={};
function img(c,k,x,y,s,dir=1){P2[k]=P2[k]||IMG[k].map(([d,f,n])=>[new Path2D(d),f,n]);c.save();c.translate(x,y);c.scale(dir*s/40,s/40);c.translate(-20,-20);c.lineJoin=c.lineCap='round';c.lineWidth=2.2;c.strokeStyle=TR;for(const[p,f,n]of P2[k]){if(f!='none'){c.fillStyle=f;c.fill(p)}if(!n)c.stroke(p)}c.restore()}
function patenteCV(c,t,x,y,T){if(t.k=='cloture')return img(c,'cloture',x,y,T*.98);c.fillStyle='#efe3c8';c.strokeStyle=TR;c.lineWidth=T*.06;c.beginPath();c.roundRect(x-T*.46,y-T*.46,T*.92,T*.92,T*.16);c.fill();c.stroke();img(c,t.k,x,y-(t.q>1?T*.07:0),T*.74);if(t.q>1)for(let i=0;i<t.q-1;i++){c.beginPath();c.arc(x+(i-(t.q-2)/2)*T*.22,y+T*.37,T*.085,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=T*.045;c.stroke()}}
function beteCV(c,k,x,y,T,t,dir,mouille,brule){const s=T*({orignal:2,ours:2,fourmi:.62,porc:1,castor:1,moustique:.85}[k]||.92),vol=k=='moustique',b=Math.sin(t*(k=='ecureuil'?16:9));c.fillStyle='#00000033';c.beginPath();c.ellipse(x,y+(vol?T*.55:s*.36),s*.32,s*.1,0,0,7);c.fill();img(c,k,x,y-(vol?T*.15:0)-Math.abs(b)*T*.07-(s>T*1.5?T*.35:0),s,dir);
 const g=(d,f,X)=>{c.save();c.translate(X,y-T*.32);c.scale(T/40,T/40);c.lineWidth=2;c.strokeStyle=TR;const p=new Path2D(d);c.fillStyle=f;c.fill(p);c.stroke(p);c.restore()};if(mouille)g('M0-8q8 9 0 14-8-5 0-14Z','#3aa0e8',x-T*.36);if(brule)g('M0-9q2 5 5 5 3 9-5 10-8-1-5-10 3 2 5-5Z','#ff8a2a',x+T*.36)}
function pelouse(c,T,W=NX,H=NY){for(let y=0;y<H;y++)for(let x=0;x<W;x++){c.fillStyle=(x+y)%2?'#cfe0a3':'#d9e8b0';c.fillRect(x*T,y*T,T+1,T+1)}}
function garde(c,x,y,T){c.fillStyle='#a82a22';c.strokeStyle=TR;c.lineWidth=T*.07;c.lineJoin='round';c.beginPath();c.moveTo(x-T*.95,y+T*.02);c.lineTo(x,y-T*.6);c.lineTo(x+T*.95,y+T*.02);c.closePath();c.fill();c.stroke();c.fillStyle='#c98f55';c.fillRect(x-T*.7,y+T*.02,T*1.4,T*.48);c.strokeRect(x-T*.7,y+T*.02,T*1.4,T*.48);c.fillStyle='#ffe98a';c.fillRect(x-T*.17,y+T*.08,T*.34,T*.42);c.strokeRect(x-T*.17,y+T*.08,T*.34,T*.42)}
// Petite scène d'aperçu, pour le menu et l'accueil du jeu.
function demoChalet(c){const W=c.clientWidth||340,d=Math.min(3,devicePixelRatio||1);c.width=W*d;c.height=W*.5*d;const x=c.getContext('2d'),T=c.width/14;pelouse(x,T,14,7);
 ['ccccTccccccc..','............c.','.cccAccBccCc..','.c............','.ccDcccEccFccc','..............','ccccccGccccc..'].forEach((l,j)=>[...l].forEach((k,i)=>{const m={T:['trompette',3],A:['bbq',2],B:['frisbee',4],C:['robot',2],D:['ballounes',3],E:['chef',1],F:['tambour',2],G:['marmite',3]}[k];if(k=='c')patenteCV(x,{k:'cloture',q:1},(i+.5)*T,(j+.5)*T,T);else if(m)patenteCV(x,{k:m[0],q:m[1]},(i+.5)*T,(j+.5)*T,T)}));
 [['raton',2.3,1.5,1],['ecureuil',5.5,1.5,1],['mouffette',8.5,1.5,1],['porc',11,3.5,-1],['castor',7.4,3.5,-1],['ours',3.7,3.6,-1],['fourmi',2,5.5,1],['fourmi',2.8,5.6,1],['fourmi',3.6,5.4,1],['raton',7,5.5,1],['moustique',9.8,4.9,1]].forEach(([k,a,b,s],i)=>beteCV(x,k,a*T,b*T,T,i,s));garde(x,12.8*T,5.7*T,T*1.15)}
// La grande forêt : arbres, ruisseau, ponts et clairières. mes = clairières du joueur.
function foretCV(c,T,mes,ords){const Z=CARTE.zones,h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)};c.fillStyle='#2f5140';c.fillRect(0,0,T*NX,T*NY);c.lineJoin=c.lineCap='round';
 const eau=(x,y)=>EAU.has(KC(x,y));for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const k=KC(x,y);if(eau(x,y)){c.fillStyle='#4f9fd0';c.fillRect(x*T,y*T,T+1,T+1);c.strokeStyle='#d8f0fb';c.lineWidth=T*.06;c.beginPath();c.moveTo((x+.2+h(x,y)*.2)*T,(y+.5)*T);c.quadraticCurveTo((x+.45)*T,(y+.35)*T,(x+.7)*T,(y+.5)*T);c.stroke()}}
 Z.forEach((z,i)=>{const[a,b,d,e]=z.r,m=mes.includes(i+1),v=!m&&!ords.includes(i+1);c.beginPath();c.roundRect(a*T-T*.12,b*T-T*.12,(d-a+1)*T+T*.24,(e-b+1)*T+T*.24,T*.5);c.fillStyle=m?'#fff3d6':TR;c.fill();c.save();c.beginPath();c.roundRect(a*T,b*T,(d-a+1)*T,(e-b+1)*T,T*.4);c.clip();for(let y=b;y<=e;y++)for(let x=a;x<=d;x++){c.fillStyle=(x+y)%2?(m?'#cfe0a3':v?'#92a27f':'#bccb9b'):(m?'#d9e8b0':v?'#9aaa86':'#c6d4a6');c.fillRect(x*T,y*T,T+1,T+1)}if(v){c.strokeStyle='#5f7058';c.lineWidth=T*.09;c.beginPath();for(let k=a+b-1;k<d+e+2;k+=1.5){c.moveTo((k-b)*T,b*T);c.lineTo((k-e-1)*T,(e+1)*T)}c.stroke()}c.restore()});
 // sentiers, puis ponts là où passe le ruisseau
 for(const k of LIBRE){const x=k%NX,y=k/NX|0;if(ZONE[k])continue;const pont=eau(x-1,y)&&eau(x+1,y)||eau(x,y-1)&&eau(x,y+1)||eau(x,y);c.fillStyle='#d8c08a';c.fillRect(x*T-1,y*T-T*.13,T+2,T*1.26);if(pont){for(let i=0;i<4;i++){c.fillStyle='#b07a45';c.strokeStyle=TR;c.lineWidth=T*.05;c.fillRect((x-.12)*T,(y+i*.25)*T,T*1.24,T*.22);c.strokeRect((x-.12)*T,(y+i*.25)*T,T*1.24,T*.22)}}}
 for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const k=KC(x,y);if(!FIXES[k]||eau(x,y)||h(x,y)<.16)continue;const X=(x+.5+(h(y,x)-.5)*.3)*T,Y=(y+.55)*T,s=T*(.42+h(x+9,y)*.14);c.strokeStyle=TR;c.lineWidth=T*.05;c.fillStyle='#6b4527';c.fillRect(X-s*.14,Y+s*.5,s*.28,s*.4);c.fillStyle=h(x,y+5)>.5?'#3f7a55':'#4c8a5f';for(const[u,w]of[[.25,1],[-.35,.72]]){c.beginPath();c.moveTo(X,Y+(u-1)*s);c.lineTo(X+w*s*.85,Y+(u+.4)*s);c.lineTo(X-w*s*.85,Y+(u+.4)*s);c.closePath();c.fill();c.stroke()}}}
// Petite carte pour choisir ses clairières.
function planForet(c,mes,ords){const av=Object.keys(CARTES).find(k=>CARTES[k]==CARTE);carte('foret');const W=c.clientWidth||300,d=Math.min(3,devicePixelRatio||1);c.width=W*d;c.height=W*NY/NX*d;const x=c.getContext('2d'),T=c.width/NX;foretCV(x,T,mes,ords);for(const p of PORTES)if(!p.z.some(z=>mes.includes(z)||ords.includes(z)))img(x,'cloture',(p.x+.5)*T,(p.y+.5)*T,T*1.4);garde(x,(SORTIE[0]+.5)*T,(SORTIE[1]+.3)*T,T*1.5);
 CARTE.zones.forEach((z,i)=>{const[a,b,e,f]=z.r,X=(a+e+1)/2*T,Y=(b+f+1)/2*T;x.textAlign='center';x.textBaseline='middle';x.fillStyle=TR;x.font=`400 ${T*2.6}px Chango,sans-serif`;x.fillText(i+1,X,Y-T*.9);x.font=`800 ${T*1.35}px Figtree,sans-serif`;const s=mes.includes(i+1)?'Toi':ords.includes(i+1)?'Ordi':'Vide';if(s=='Vide'){x.lineWidth=T*.4;x.lineJoin='round';x.strokeStyle='#dfe6cf';x.strokeText(s,X,Y+T*1.3);x.font=`400 ${T*2.6}px Chango,sans-serif`;x.strokeText(i+1,X,Y-T*.9);x.fillText(i+1,X,Y-T*.9);x.font=`800 ${T*1.35}px Figtree,sans-serif`}x.fillText(s,X,Y+T*1.3)});carte(av)}
