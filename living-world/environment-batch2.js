/* PlayForge Environment Batch 2 — Living Night Sky. Requires environment-batch1.js.
   Bright stars: approximate J2000 RA (hours), declination (degrees), visual magnitude,
   broad spectral tint. Faint background points are decorative, not catalog stars.
   References: https://astro101.wwu.edu/a101_brightstars.html
   https://digitalmilkyway.com/en/physics/solar-system-and-universe/star-map/
   Fixed Naches viewpoint, matching the default PlayForge landscape. */
(() => {
'use strict';
const NS='http://www.w3.org/2000/svg', R=Math.PI/180, TAU=2*Math.PI;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const node=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
const stars=[
 ['Sirius',6.7525,-16.716,-1.46,'white'],['Arcturus',14.261,19.182,-.05,'orange'],['Vega',18.6156,38.784,.03,'blue'],['Capella',5.278,45.998,.08,'gold'],['Rigel',5.2423,-8.202,.13,'blue'],['Procyon',7.655,5.225,.34,'white'],['Betelgeuse',5.9195,7.407,.5,'orange'],['Altair',19.8463,8.867,.76,'white'],['Aldebaran',4.599,16.509,.87,'orange'],['Antares',16.490,-26.432,1.06,'orange'],['Spica',13.420,-11.161,.98,'blue'],['Pollux',7.755,28.026,1.14,'gold'],['Fomalhaut',22.961,-29.622,1.16,'white'],['Deneb',20.6905,45.2803,1.25,'blue'],['Regulus',10.1395,11.967,1.35,'blue'],['Castor',7.5767,31.888,1.58,'white'],['Bellatrix',5.4189,6.350,1.64,'blue'],['Alnilam',5.6036,-1.202,1.69,'blue'],['Alnitak',5.6793,-1.943,1.74,'blue'],['Alioth',12.9005,55.960,1.76,'white'],['Dubhe',11.0621,61.751,1.79,'gold'],['Mirfak',3.4054,49.861,1.79,'white'],['Alkaid',13.7923,49.313,1.85,'blue'],['Alhena',6.6285,16.399,1.93,'white'],['Polaris',2.5303,89.264,1.98,'gold'],['Hamal',2.1196,23.462,2.0,'orange'],['Algieba',10.3329,19.842,2.01,'gold'],['Nunki',18.9211,-26.297,2.05,'blue'],['Alpheratz',.1398,29.091,2.06,'white'],['Kochab',14.8451,74.155,2.08,'orange'],['Saiph',5.7959,-9.670,2.09,'blue'],['Algol',3.1361,40.956,2.12,'blue'],['Denebola',11.8177,14.572,2.14,'white'],['Sadr',20.3705,40.257,2.23,'gold'],['Mintaka',5.5334,-.299,2.23,'blue'],['Mizar',13.3987,54.926,2.23,'white'],['Caph',.1529,59.150,2.28,'white'],['Merak',11.0307,56.382,2.37,'white'],['Scheat',23.0629,28.083,2.42,'orange'],['Enif',21.7364,9.875,2.39,'orange'],['Phecda',11.8972,53.695,2.44,'white'],['Markab',23.0794,15.205,2.49,'blue'],['Schedar',.6751,56.537,2.23,'orange'],['Ruchbah',1.4303,60.235,2.68,'white'],['Gamma Cassiopeiae',.9451,60.717,2.47,'blue'],['Gienah',20.7702,33.970,2.48,'gold'],['Albireo',19.512,27.960,3.05,'orange'],['Megrez',12.2571,57.032,3.31,'white'],['Segin',1.9066,63.670,3.35,'blue'],['Alcyone',3.7914,24.105,2.87,'blue'],['Atlas',3.8194,24.053,3.62,'blue'],['Electra',3.7479,24.113,3.70,'blue'],['Maia',3.7638,24.367,3.87,'blue']
];
const colors={white:'#f4f6ff',blue:'#c6dfff',gold:'#fff0c4',orange:'#ffc9aa'};
function hash(n){let x=Math.imul(n^0x9e3779b9,0x85ebca6b);x=Math.imul(x^(x>>>13),0xc2b2ae35);return ((x^(x>>>16))>>>0)/4294967296;}
// Use a fixed seed in equatorial coordinates, not a new random screen pattern each reload.
const faint=Array.from({length:560},(_,i)=>['',24*hash(i*7+11),Math.asin(2*hash(i*7+12)-1)/R,3.8+2.5*hash(i*7+13),['white','white','white','blue','gold','orange'][Math.floor(hash(i*7+14)*6)]]);
// A sparse decorative Milky Way band around the actual galactic plane (J2000 north pole).
const poleRA=192.85948*R,poleDec=27.12825*R;
const band=Array.from({length:120},(_,i)=>{const a=TAU*hash(8000+i*4),b=(hash(8001+i*4)-.5)*.30;
 const u=[-Math.sin(poleRA),Math.cos(poleRA),0],v=[-Math.sin(poleDec)*Math.cos(poleRA),-Math.sin(poleDec)*Math.sin(poleRA),Math.cos(poleDec)],n=[Math.cos(poleDec)*Math.cos(poleRA),Math.cos(poleDec)*Math.sin(poleRA),Math.sin(poleDec)];
 const q=u.map((x,j)=>Math.cos(b)*(Math.cos(a)*x+Math.sin(a)*v[j])+Math.sin(b)*n[j]);
 return ['',((Math.atan2(q[1],q[0])/R+360)%360)/15,Math.asin(clamp(q[2],-1,1))/R,5.4+.85*hash(8002+i*4),'white'];});
const catalog=[...stars,...faint,...band];
function sidereal(date){const d=date.getTime()/86400000+2440587.5-2451545;return ((280.46061837+360.98564736629*d-120.70)%360+360)%360;}
function project(ra,dec,lst){const h=(lst-ra*15)*R,d=dec*R,lat=46.73*R;
 const alt=Math.asin(clamp(Math.sin(lat)*Math.sin(d)+Math.cos(lat)*Math.cos(d)*Math.cos(h),-1,1))/R;
 if(alt<1.5)return null;
 // Wide southern panorama with a continuous azimuth axis; north is near the far edges.
 const az=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(lat)-Math.tan(d)*Math.cos(lat))/R;
 return {x:720+az*4,y:400-alt*4.30,alt};
}
const style=`
body[data-pf-env-b2] .pf-env-stars:not([data-pf-b2-ready]){display:none!important}
body[data-pf-env-b2] .pf-env-stars[data-pf-b2-ready]{opacity:var(--pf-env-star-opacity,.68);pointer-events:none}
body[data-pf-env-b2] .pf-b2-dim{opacity:var(--pf-b2-moon-dim,1)}
body[data-pf-env-b2] .pf-b2-star{animation:pf-b2-twinkle var(--dur,5s) ease-in-out infinite alternate;animation-delay:var(--delay,0s)}
@keyframes pf-b2-twinkle{0%,100%{opacity:.38}45%{opacity:1}75%{opacity:.68}}
body[data-pf-env-b2] .pf-b2-meteor{animation:pf-b2-streak 1.35s ease-out both}
@keyframes pf-b2-streak{0%{opacity:0;translate:0 0}16%{opacity:.95}65%{opacity:.65}100%{opacity:0;translate:155px 68px}}
body[data-pf-env-b2][data-motion="off"] .pf-b2-star{animation:none!important;opacity:1}
body[data-pf-env-b2][data-motion="off"] .pf-b2-meteor{display:none!important}
@media(prefers-reduced-motion:reduce){.pf-b2-star{animation:none!important;opacity:1}.pf-b2-meteor{display:none!important}}
`;
function previewDate(now){if(document.getElementById('valley-time')?.value!=='night')return now;
 const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(now);const val=k=>Number(p.find(a=>a.type===k)?.value||0);
 return new Date(now.getTime()+(120-val('hour')*60-val('minute'))*60000-val('second')*1000);
}
function moonDim(){const note=document.getElementById('astro-note')?.textContent||'';const m=note.match(/(\d+)% illuminated/);return m&&note.includes('above the horizon')?1-.58*(Number(m[1])/100)**1.7:1;}
const rendered=new WeakMap();let lastMeteorSlot=-1,queued=false;
function targets(){return [...document.querySelectorAll('.pf-env-celestial > .pf-env-stars,.pf-env-enhanced-sky .pf-env-stars')];}
function build(group,date,key){const lst=sidereal(date);const dim=node('g',{class:'pf-b2-dim'}),bright=node('g');let count=0;
 for(let i=0;i<catalog.length;i++){const [name,ra,dec,mag,tint]=catalog[i];const p=project(ra,dec,lst);if(!p)continue;
  const named=Boolean(name),lum=clamp((6.6-mag)/7.9,0.03,1),ext=clamp(p.alt/15,.15,1);
  const radius=named?.9+2.0*lum:.40+.90*lum;
  const opacity=(named?.65+.35*lum:.23+.58*lum)*ext;
  const g=node('g',{opacity:opacity.toFixed(3)});
  const c=node('circle',{cx:p.x.toFixed(2),cy:p.y.toFixed(2),r:radius.toFixed(2),fill:colors[tint]});
  if(named){c.setAttribute('data-star',name);if(mag<1.4)g.append(node('circle',{cx:p.x.toFixed(2),cy:p.y.toFixed(2),r:(radius*2.35).toFixed(2),fill:colors[tint],opacity:'.14'}));}
  if(named||i%11===0){c.setAttribute('class','pf-b2-star');c.style.setProperty('--dur',(2.8+hash(i+5000)*6).toFixed(2)+'s');c.style.setProperty('--delay',(-hash(i+6000)*8).toFixed(2)+'s');}
  g.append(c);(named&&mag<2.5?bright:dim).append(g);count++;
 }
 group.replaceChildren(dim,bright);group.setAttribute('data-pf-b2-ready','yes');group.setAttribute('data-star-count',String(count));rendered.set(group,key);
}
function motionAllowed(){return !document.hidden&&document.body.dataset.motion!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;}
function meteor(groups,now){if(!motionAllowed()||!['sunny','partly','frost','wind'].includes(document.body.dataset.sky)||document.body.dataset.pfLwWorld==='mars')return;
 // A deterministic occasional opportunity, at most once per 7-minute slot and only in its first 20 seconds.
 const slot=Math.floor(now.getTime()/420000);if(slot===lastMeteorSlot||now.getTime()%420000>20000||hash(slot)<.47)return;lastMeteorSlot=slot;
 const x=180+hash(slot+1)*830,y=24+hash(slot+2)*105;
 for(const group of groups){const g=node('g',{class:'pf-b2-meteor',transform:`translate(${x} ${y})`});g.append(node('path',{d:'M-72 -30L0 0',stroke:'#e5f2ff','stroke-width':'1.3','stroke-linecap':'round',fill:'none',opacity:'.7'}),node('circle',{r:'1.8',fill:'#fff'}));group.append(g);setTimeout(()=>g.remove(),1450);}
}
function refresh(){queued=false;if(document.hidden||!document.body.dataset.pfEnvB1)return;const groups=targets();if(!groups.length)return;document.body.dataset.pfEnvB2='yes';
 if(document.body.dataset.time!=='night')return;const now=new Date(),date=previewDate(now),key=Math.floor(date.getTime()/60000);
 const d=moonDim().toFixed(3);for(const group of groups){if(rendered.get(group)!==key)build(group,date,key);if(group.style.getPropertyValue('--pf-b2-moon-dim')!==d)group.style.setProperty('--pf-b2-moon-dim',d);}meteor(groups,now);
}
function queue(){if(!queued){queued=true;requestAnimationFrame(refresh);}}
function init(){if(document.getElementById('pf-env-batch2-style'))return;const css=document.createElement('style');css.id='pf-env-batch2-style';css.textContent=style;document.head.append(css);
 new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-pf-env-b1','data-time','data-sky','data-pf-lw','data-pf-lw-world','data-motion','data-pf-lw-cave']});
 for(const host of document.querySelectorAll('.valley-backdrop,.hero-landscape'))new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.pf-env-celestial,.pf-env-enhanced-sky,.pf-lw-landscape')||n.querySelector?.('.pf-env-stars')))))queue();}).observe(host,{childList:true,subtree:true});
 document.addEventListener('change',e=>{if(e.target?.id==='valley-time')queue();});document.addEventListener('pf-lw-mode',queue);document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue();});setInterval(()=>{if(!document.hidden)queue();},10000);queue();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
