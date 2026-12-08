/* PlayForge Environment Batch 3 — lunar and astronomical events.
   Offline ephemeris 2026–2030; fixed Naches viewpoint like Batch 2.
   Sources: https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html
   https://science.nasa.gov/moon/supermoons/
   https://science.nasa.gov/image-article/apod-2026-november-1-colors-of-the-moon/
   https://science.nasa.gov/solar-system/meteors-meteorites/meteor-showers/
   https://www.weather.gov/fsd/meteor
   https://science.nasa.gov/image-article/apod-2000-may-15-a-halo-around-the-moon/
   Renderings are scenic illustrations, not observation forecasts. */
(()=>{
'use strict';
const D=window.PF_ENV_B3_DATA;if(!D?.samples?.length)return;
const NS='http://www.w3.org/2000/svg',R=Math.PI/180,TAU=Math.PI*2,DAY=86400000;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const mod=(n,m)=>((n%m)+m)%m;
const cyclic=(a,b,t,m)=>mod(a+(mod(b-a+m/2,m)-m/2)*t,m);
const node=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
const dateParts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const local=t=>Object.fromEntries(dateParts.formatToParts(t).filter(p=>p.type!=='literal').map(p=>[p.type,+p.value]));
function sample(t){const q=(t-D.start)/D.step,i=Math.floor(q),f=q-i;if(i<0||i>=D.samples.length-1)return null;const a=D.samples[i],b=D.samples[i+1];return {ra:cyclic(a[0],b[0],f,360000)/1000,dec:mix(a[1],b[1],f)/1000,phase:cyclic(a[2],b[2],f,100000)/100000,km:mix(a[3],b[3],f)};}
function project(ra,dec,t){const j=t/DAY+2440587.5-2451545,lst=280.46061837+360.98564736629*j-120.70,h=mod(lst-ra+180,360)*R-Math.PI,d=dec*R,lat=46.73*R;const alt=Math.asin(clamp(Math.sin(lat)*Math.sin(d)+Math.cos(lat)*Math.cos(d)*Math.cos(h),-1,1))/R,az=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(lat)-Math.tan(d)*Math.cos(lat))/R;return {alt,az,x:720+az*4,y:400-alt*4.30};}
function moonPosition(m,t){const p=project(m.ra,m.dec,t),parallax=Math.asin(6378/m.km)/R*Math.cos(p.alt*R);p.alt-=parallax;p.y=400-p.alt*4.30;return p;}
function sceneTime(now){const mode=document.getElementById('valley-time')?.value||'auto';if(mode==='auto')return +now;const c=local(now),target={night:120,day:720,dawn:410,dusk:1100}[mode];return target===undefined?+now:+now+(target-c.hour*60-c.minute)*60000-c.second*1000;}
const monthNames=['Wolf Moon','Snow Moon','Worm Moon','Pink Moon','Flower Moon','Strawberry Moon','Buck Moon','Sturgeon Moon','Corn Moon','Hunter’s Moon','Beaver Moon','Cold Moon'];
const harvests=new Set(D.equinox.map(t=>D.fulls.reduce((a,b)=>Math.abs(a[0]-t)<Math.abs(b[0]-t)?a:b)[0]));
function fullInfo(t){const full=D.fulls.reduce((a,b)=>Math.abs(a[0]-t)<Math.abs(b[0]-t)?a:b);if(Math.abs(full[0]-t)>DAY*1.5)return null;const c=local(full[0]);const monthlyBlue=D.fulls.some(f=>{const p=local(f[0]);return f[0]<full[0]&&p.year===c.year&&p.month===c.month});const name=monthlyBlue?'Blue Moon':harvests.has(full[0])?'Harvest Moon':monthNames[c.month-1];return {name,supermoon:full[1]<=360000,km:full[1],at:full[0]};}
function eclipse(t){for(const row of D.eclipses){const [type,peak,p1,u1,u2,u3,u4,p4,um,pm]=row;if(t<p1||t>p4)continue;const pen=.25*clamp(pm)*smooth(t<peak?(t-p1)/(peak-p1):(p4-t)/(p4-peak));let depth=0,total=false;if(u1&&t>=u1&&t<=u4){if(type==='total'){total=t>=u2&&t<=u3;depth=total?1:t<u2?smooth((t-u1)/(u2-u1)):smooth((u4-t)/(u4-u3));}else depth=clamp(um)*smooth(t<peak?(t-u1)/(peak-u1):(u4-t)/(u4-peak));}return {type,depth,pen,total,peak};}return null;}
function color(a,b,t){return '#'+a.map((v,i)=>Math.round(mix(v,b[i],clamp(t))).toString(16).padStart(2,'0')).join('');}
function skyColor(alt){if(alt<8)return color([225,119,60],[255,211,144],smooth(alt/8));if(alt<23)return color([255,211,144],[245,244,231],smooth((alt-8)/15));return '#f5f4e7';}
function litPath(phase,r){const waxing=phase<=.5,term=Math.cos(TAU*(waxing?phase:1-phase)),edge=waxing?1:-1,inner=waxing?term:-term,pts=[];for(let i=0;i<=64;i++){const y=-r+2*r*i/64;pts.push([edge*Math.sqrt(Math.max(0,r*r-y*y)),y]);}for(let i=64;i>=0;i--){const y=-r+2*r*i/64;pts.push([inner*Math.sqrt(Math.max(0,r*r-y*y)),y]);}return 'M'+pts.map(p=>p.map(x=>x.toFixed(2)).join(',')).join('L')+'Z';}
function cloudCover(){const n=parseFloat(document.documentElement.style.getPropertyValue('--scene-cloud-opacity'));return Number.isFinite(n)?clamp((n-.04)/.89):({sunny:.05,partly:.44,cloudy:.9,rain:.94,snow:.87,storm:.97,fog:.91}[document.body.dataset.sky]??.42);}
function hash(n){let x=Math.imul(n^0x9e3779b9,0x85ebca6b);x=Math.imul(x^(x>>>13),0xc2b2ae35);return ((x^(x>>>16))>>>0)/4294967296;}
const css=`
body[data-pf-env-b3] :is(.pf-env-celestial,.pf-env-enhanced-sky > g[clip-path]) > g:not(.pf-env-stars):not(.pf-b3-layer) > g > g:has(>path[fill="#fff2d3"],>path[fill="#ffcf9a"]){display:none!important}
.pf-b3-layer{pointer-events:none}.pf-b3-moonlight{position:absolute;inset:0;pointer-events:none;z-index:1;background:linear-gradient(180deg,transparent 48%,rgba(139,176,226,var(--pf-b3-groundlight,0)) 78%,rgba(155,190,238,var(--pf-b3-groundlight,0)) 100%);mix-blend-mode:screen}
body:not([data-pf-env-b3]) .pf-b3-moonlight,body:not([data-time="night"]) .pf-b3-moonlight,body[data-pf-lw-cave="full"] .pf-b3-moonlight,body[data-pf-lw-world="mars"] .pf-b3-moonlight{display:none}
body[data-pf-lw-world="mars"] .pf-b3-layer{visibility:hidden!important}
.pf-b3-shower-streak{animation:pf-b3-shoot 1.35s ease-out both}
@keyframes pf-b3-shoot{0%{opacity:0;transform:translate(0,0)}15%{opacity:.9}70%{opacity:.55}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
body[data-motion="off"] .pf-b3-shower-streak{display:none!important}@media(prefers-reduced-motion:reduce){.pf-b3-shower-streak{display:none!important}}
#pf-b3-note{grid-column:1/-1;margin:0;padding:7px 10px;font-size:.76rem;line-height:1.5;color:inherit;border:1px solid #92b7d34d;border-radius:8px;}
`;
let id=0;const layers=new WeakMap(),rendered=new WeakMap();
function targets(){const result=[];for(const sky of document.querySelectorAll('.pf-env-celestial,.pf-env-enhanced-sky > g[clip-path]')){let g=layers.get(sky);if(!g){g=node('g',{class:'pf-b3-layer','aria-hidden':'true'});sky.append(g);layers.set(sky,g);}result.push(g);}return result;}
function draw(layer,m,p,e,cover,halo,night,t){const alpha=(night?1:.68)*Math.max(.03,1-cover**3*.92),illum=(1-Math.cos(TAU*m.phase))/2;const r=39*384400/m.km;layer.replaceChildren();if(p.alt<.9||illum<.004)return;
const g=node('g',{transform:`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`,opacity:alpha.toFixed(3)});const tint=skyColor(p.alt),depth=e?.depth||0;
if(halo&&!depth){g.append(node('circle',{r:r*3.4,fill:'none',stroke:'#d9e7ff','stroke-width':2.4,opacity:'.15'}),node('circle',{r:r*3.48,fill:'none',stroke:'#ffdcba','stroke-width':'.9',opacity:'.09'}));}
for(const [scale,op] of [[2.15,.055],[1.55,.1]])g.append(node('circle',{r:r*scale,fill:depth?'#d7794e':tint,opacity:op*illum*(1-depth*.8)}));
const clipid='pf-b3-lunar-disc-'+(++id);const defs=node('defs'),clip=node('clipPath',{id:clipid});clip.append(node('circle',{r}));defs.append(clip);g.append(defs);const disc=node('g',{'clip-path':`url(#${clipid})`});disc.append(node('circle',{r,fill:'#657189',opacity:'.24'}));
const phase=e?.depth>0?.5:m.phase;const lit=node('path',{d:litPath(phase,r),fill:e?.total?'#ba6843':tint,opacity:1-(e?.pen||0)});disc.append(lit);
// Restrained lunar maria/crater markings clipped to the illuminated shape.
const litid=clipid+'-lit',litclip=node('clipPath',{id:litid});litclip.append(node('path',{d:litPath(phase,r)}));defs.append(litclip);const marks=node('g',{'clip-path':`url(#${litid})`,opacity:'.18',fill:'#64707e'});for(const [x,y,rx,ry] of [[-.25,-.21,.24,.18],[.17,-.31,.18,.13],[.26,.12,.23,.17],[-.13,.26,.12,.09],[-.4,.06,.13,.20],[.04,.41,.09,.07]])marks.append(node('ellipse',{cx:r*x,cy:r*y,rx:r*rx,ry:r*ry}));disc.append(marks);
if(depth>0&&!e.total){const shadow=node('circle',{cx:(e.peak>=t?-1:1)*r*(3-2*depth),cy:r*.10,r:r*2,fill:'#542e31',opacity:'.89'});disc.append(shadow);}if(e?.total)disc.append(node('circle',{r,fill:'#70372e',opacity:'.24'}));g.append(disc);layer.append(g);}
const showers=[['Quadrantids',1,3,2,230,49],['Lyrids',4,22,2,271,34],['Eta Aquariids',5,6,3,338,-1],['Perseids',8,12,3,48,58],['Orionids',10,22,3,95,16],['Leonids',11,17,2,152,22],['Geminids',12,14,3,112,33],['Ursids',12,22,2,217,76]];
function showerAt(t){const p=local(t),d=Date.UTC(2000,p.month-1,p.day);return showers.find(s=>Math.abs(d-Date.UTC(2000,s[1]-1,s[2]))<=s[3]*DAY)||null;}
let lastSlot=-1;
function meteor(s,t,now,cover){if(!s||cover>.65||document.body.dataset.time!=='night'||document.body.dataset.motion==='off'||document.body.dataset.pfLwWorld==='mars'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const radiant=project(s[4],s[5],t);if(radiant.alt<8)return;const slot=Math.floor(now/45000);if(slot===lastSlot||now%45000>10000||hash(slot)<.28)return;lastSlot=slot;for(const group of document.querySelectorAll('.pf-env-stars[data-pf-b2-ready]')){const a=TAU*hash(slot+41),x=radiant.x+Math.cos(a)*(65+hash(slot+42)*100),y=radiant.y+Math.sin(a)*(65+hash(slot+42)*100);if(x<40||x>1400||y<15||y>280)continue;const dx=Math.cos(a)*110,dy=Math.sin(a)*110,g=node('g',{class:'pf-b3-shower-streak'});g.style.setProperty('--dx',dx.toFixed(1)+'px');g.style.setProperty('--dy',dy.toFixed(1)+'px');g.append(node('path',{d:`M${x-dx*.55} ${y-dy*.55}L${x} ${y}`,stroke:'#e1efff','stroke-width':1.6,'stroke-linecap':'round',opacity:'.78'}),node('circle',{cx:x,cy:y,r:1.7,fill:'#fff'}));group.append(g);setTimeout(()=>g.remove(),1400);}}
let queued=false,installed=false;
function refresh(){queued=false;if(document.hidden||!document.body.dataset.pfEnvB1)return;const now=Date.now(),t=sceneTime(now),m=sample(t),groups=targets();if(!groups.length)return;if(!m){delete document.body.dataset.pfEnvB3;for(const g of groups)g.replaceChildren();document.getElementById('pf-b3-note')?.remove();return;}
const night=document.body.dataset.time==='night',p=moonPosition(m,t),cover=cloudCover(),e=eclipse(t),full=fullInfo(t),shower=showerAt(t),illum=(1-Math.cos(TAU*m.phase))/2;
const l=local(t),halo=night&&p.alt>15&&illum>.72&&['partly','frost'].includes(document.body.dataset.sky)&&cover<.65&&hash(l.year*10000+l.month*100+l.day)<.22;
const key=[Math.floor(t/30000),night,cover.toFixed(2),halo].join(':');for(const g of groups){if(rendered.get(g)!==key){draw(g,m,p,e,cover,halo,night,t);rendered.set(g,key);}}
const moonlight=night&&p.alt>0?(.12*illum**1.5*clamp(p.alt/35)*(1-cover)*(1-(e?.depth||0)*.95)):0;if(document.documentElement.style.getPropertyValue('--pf-b3-groundlight')!==moonlight.toFixed(4))document.documentElement.style.setProperty('--pf-b3-groundlight',moonlight.toFixed(4));
for(const host of document.querySelectorAll('.valley-backdrop,.hero-landscape'))if(!host.querySelector(':scope > .pf-b3-moonlight')){const glow=document.createElement('div');glow.className='pf-b3-moonlight';glow.setAttribute('aria-hidden','true');host.append(glow);}
const base=document.getElementById('astro-note');if(base){let note=document.getElementById('pf-b3-note');if(!note){note=document.createElement('p');note.id='pf-b3-note';base.after(note);}const preview=document.getElementById('valley-time')?.value!=='auto';const name=full?`${full.name}${full.supermoon?' · near-perigee full Moon (supermoon)':''}`:'Moon';const parts=[`${preview?'Illustrated preview':'Naches astronomy'}: ${name} · ${Math.round(illum*100)}% illuminated · ${Math.round(m.km).toLocaleString('en-US')} km from Earth (approx.)`,p.alt>.9?'above the horizon':'below the horizon'];if(e)parts.push(`${e.total?'Total lunar eclipse (copper-red Moon)':e.depth?'Partial eclipse phase':'Penumbral eclipse phase'}${p.alt<=.9?' — not above the local horizon':''}`);if(shower)parts.push(`${shower[0]} typical peak period (decorative meteors, not a rate forecast)`);if(halo)parts.push('Illustrative ice-crystal halo');if(full?.name==='Blue Moon')parts.push('Blue Moon is a calendar name, not a color');const text=parts.join(' · ')+'.';if(note.textContent!==text)note.textContent=text;}
document.body.dataset.pfEnvB3='yes';document.body.dataset.pfB3Eclipse=e?.total?'total':e?.depth?'partial':e?'penumbral':'none';document.body.dataset.pfB3MoonAbove=p.alt>.9?'yes':'no';document.body.dataset.pfB3Shower=shower?.[0]||'none';meteor(shower,t,now,cover);}
function queue(){if(!queued){queued=true;requestAnimationFrame(refresh);}}
function init(){if(installed)return;installed=true;const style=document.createElement('style');style.id='pf-env-batch3-style';style.textContent=css;document.head.append(style);new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-pf-env-b1','data-pf-env-b2','data-time','data-sky','data-pf-lw','data-pf-lw-world','data-pf-lw-cave','data-motion']});for(const host of document.querySelectorAll('.valley-backdrop,.hero-landscape'))new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.pf-env-celestial,.pf-env-enhanced-sky,.pf-lw-landscape')||n.querySelector?.('.pf-env-celestial,.pf-env-enhanced-sky')))))queue();}).observe(host,{childList:true,subtree:true});document.addEventListener('change',e=>{if(e.target?.id==='valley-time')queue()});document.addEventListener('pf-lw-mode',queue);document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue()});setInterval(()=>{if(!document.hidden)queue()},10000);queue();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
