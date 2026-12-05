/* Phase 4: local, bounded artwork animation and optional original audio. */
const pfb4=(()=>{
 let intro,img,canvas,ctx,source,frame,raf=0,active=false,started=0,last=0,audio,arrivalTimer,variant=0;
 // Localized deformation regions on the ORIGINAL 1000×323 logo. The wordmark is never warped.
 // x/y, radii, movement, independent phase. Tails and ears stay attached; no separate invented sprites.
 const regions=[
  {name:'adventurer head',x:144,y:58,rx:28,ry:27,dx:2.3,dy:1.3,p:.4,f:1.1},
  {name:'adventurer shoulder',x:166,y:113,rx:24,ry:31,dx:1.2,dy:1.6,p:1,f:.8},
  {name:'Zoey head and ears',x:82,y:170,rx:29,ry:29,dx:4.7,dy:2.3,p:0,f:1.7},
  {name:'Zoey tail',x:93,y:278,rx:25,ry:11,dx:2.6,dy:3.7,p:.4,f:3.4},
  {name:'Bailey head and ears',x:207,y:173,rx:29,ry:29,dx:3.9,dy:2.9,p:2.1,f:1.4},
  {name:'Bailey tail',x:236,y:273,rx:21,ry:11,dx:2.6,dy:3.8,p:2.5,f:3},
  {name:'Missy head and ears',x:257,y:176,rx:25,ry:25,dx:3.3,dy:2.5,p:3.4,f:1.8},
  {name:'Missy shoulder',x:262,y:223,rx:20,ry:23,dx:1.4,dy:1.3,p:3.2,f:1.1}
 ];
 const W=320,H=323;
 // Build the small pixel deformation maps once, on demand; avoid per-frame geometry.
 let maps;
 function makeMaps(){return regions.map(r=>{const pixels=[];for(let y=Math.max(0,Math.floor(r.y-r.ry));y<Math.min(H,Math.ceil(r.y+r.ry));y++)for(let x=Math.max(0,Math.floor(r.x-r.rx));x<Math.min(W,Math.ceil(r.x+r.rx));x++){const q=((x-r.x)/r.rx)**2+((y-r.y)/r.ry)**2;if(q<1)pixels.push([x,y,(1-q)**2,(y*W+x)*4]);}return {r,pixels};})}
 function prepare(el){intro=el;img=el.querySelector('#pfb4-logo-source');canvas=el.querySelector('#pfb4-logo-canvas');
  const particles=el.querySelector('.pfb4-particles');for(let i=0;i<20;i++){let e=document.createElement('i');e.style.setProperty('--angle',`${i*137.508%360}deg`);e.style.setProperty('--distance',`${18+(i*17%33)}vmin`);e.style.setProperty('--delay',`${.25+(i%7)*.08}s`);e.style.setProperty('--size',`${2+i%3}px`);particles.append(e)}
 }
 function ensureSource(){if(source||!img.complete||img.naturalWidth!==1000||img.naturalHeight!==323)return;try{ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return;ctx.clearRect(0,0,1000,323);ctx.drawImage(img,0,0);source=ctx.getImageData(0,0,W,H);frame=ctx.createImageData(W,H);maps=maps||makeMaps()}catch{source=null}}
 function edition(date){const m=date.getMonth()+1,d=date.getDate();return m===1&&d===1?['newyear','New year edition']:m===10&&d===31?['harvest','Halloween edition']:m===12&&d===25?['winter','Holiday edition']:m===7&&d===4?['summer','Summer celebration']:['standard','']}
 function start({reduced,sound}){if(!intro)return;stop();active=true;variant=Math.random()*Math.PI*2;const [id,label]=edition(new Date());intro.dataset.edition=id;const tag=intro.querySelector('#pfb4-edition');tag.textContent=label;tag.hidden=!label;intro.classList.toggle('pfb4-static',reduced);started=performance.now();last=0;
  if(!reduced)raf=requestAnimationFrame(tick);if(sound){try{audio=new Audio('assets/blades-v2/startup-chime.wav');audio.volume=.42;const attempt=audio.play();attempt?.catch(()=>{intro.dataset.audio='blocked'});intro.dataset.audio='requested';}catch{intro.dataset.audio='unavailable'}}else intro.dataset.audio='muted';
 }
 function tick(now){if(!active)return;raf=requestAnimationFrame(tick);const t=(now-started)/1000;if(t<.9||t>2.85||now-last<50)return;ensureSource();if(!source)return;last=now;
  const envelope=Math.min(1,(t-.9)*4,(2.85-t)*5);const src=source.data,dst=frame.data;dst.set(src);
  for(const {r,pixels} of maps){const amp=Math.sin((t-.9)*Math.PI*2*r.f+r.p+variant)*envelope;const ay=Math.sin((t-.9)*Math.PI*2*r.f+r.p+variant+.9)*envelope;
   for(const [x,y,weight,k] of pixels){const sx=Math.max(0,Math.min(W-2,x-r.dx*amp*weight)),sy=Math.max(0,Math.min(H-2,y-r.dy*ay*weight));const ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy,j=(iy*W+ix)*4;
    for(let c=0;c<4;c++)dst[k+c]=(src[j+c]*(1-fx)+src[j+4+c]*fx)*(1-fy)+(src[j+W*4+c]*(1-fx)+src[j+W*4+4+c]*fx)*fy;
   }
  }
  ctx.putImageData(frame,0,0);canvas.hidden=false;intro.classList.add('pfb4-art-animated');intro.dataset.animatedFrames=String(Number(intro.dataset.animatedFrames||0)+1);
 }
 function stop(){active=false;cancelAnimationFrame(raf);raf=0;if(intro){intro.classList.remove('pfb4-art-animated');if(canvas)canvas.hidden=true;intro.dataset.animatedFrames='0'}if(audio){audio.pause();audio=null}}
 function arrival(){if(intro?.classList.contains('pfb4-static')||matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('pfb2-no-motion'))return;clearTimeout(arrivalTimer);document.body.classList.remove('pfb4-arrival');void document.body.offsetWidth;document.body.classList.add('pfb4-arrival');arrivalTimer=setTimeout(()=>document.body.classList.remove('pfb4-arrival'),650)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return {prepare,start,stop,arrival};
})();
