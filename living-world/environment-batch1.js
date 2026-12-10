/* PlayForge Environment Batch 1. Additive rendering repair for the existing Hub. */
(() => {
'use strict';
const NS='http://www.w3.org/2000/svg';
const make=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
const names=['squirrel','rabbit','deer','elk','coyote','fox','owl','raccoon','bear'];
const anchors={squirrel:[185,740,.58,16],rabbit:[290,740,.60,17],deer:[1240,722,.48,78],elk:[1120,716,.48,80],coyote:[1280,728,.64,22],fox:[1170,739,.53,35],owl:[1235,649,.52,42],raccoon:[230,745,.57,27],bear:[1250,740,.48,34]};
const enhanced={squirrel:[.797,.439,.21,16],rabbit:[.810,.439,.19,17],deer:[.820,.438,.15,78],elk:[.830,.438,.15,80],coyote:[.807,.439,.19,22],fox:[.819,.439,.18,35],owl:[.790,.420,.18,42],raccoon:[.801,.439,.19,27],bear:[.835,.438,.17,34]};
const style=`
body[data-pf-env-b1] .valley-backdrop::before{content:none!important}
body[data-pf-env-b1] :is(.valley-backdrop,.hero-landscape) > .astronomy-svg{visibility:hidden!important}
body[data-pf-env-b1] .pf-wildlife-window{display:none!important}
/* Mobile hotfix: the hidden wildlife strip must not collapse the third row of blades. */
@media(max-width:559px){
  body[data-pf-env-b1].pfb2 .pfb2-shell .pfb2-panel{grid-row:4}
  body[data-pf-env-b1].pfb2 .pfb2-shell .pfb2-tab{align-self:start;box-sizing:border-box;min-width:0}
  body[data-pf-env-b1].pfb2 #activities .controls.compact-controls{flex-wrap:wrap}
  body[data-pf-env-b1].pfb2 #activities .controls .pf38-searchwrap{order:-1;flex:0 0 100%;width:100%;max-width:100%;min-width:0;box-sizing:border-box}
  body[data-pf-env-b1].pfb2 #activities .controls .search{width:100%;max-width:100%;min-width:0;height:auto;box-sizing:border-box}
  body[data-pf-env-b1].pfb2 #activities .controls .search input{flex:1 1 0;min-width:0;width:0}
  body[data-pf-env-b1].pfb2 #activities .controls #favorites-only,
  body[data-pf-env-b1].pfb2 #activities .controls #more-filters{flex:1 1 0;min-width:0;box-sizing:border-box}
  body[data-pf-env-b1].pfb2 #activities .controls #more-filters{position:static}
  body[data-pf-env-b1].pfb2 #activities .controls #more-filters>summary{width:100%;box-sizing:border-box}
  body[data-pf-env-b1].pfb2 #activities .controls #more-filters .advanced-controls{left:0;right:0;min-width:0;max-width:100%;box-sizing:border-box}
}
@media(min-width:560px) and (max-width:850px){
  body[data-pf-env-b1].pfb2 .pfb2-shell .pfb2-panel{grid-row:3}
}
body[data-pf-env-b1] .valley-backdrop .wildlife{filter:none!important}
body[data-pf-env-b1] :is(.valley-backdrop,.hero-landscape) > .valley-svg > .pf-env-celestial{pointer-events:none}
body[data-pf-env-b1] .pf-env-stars{display:none;opacity:var(--pf-env-star-opacity,.68)}
body[data-pf-env-b1][data-time="night"] .pf-env-stars{display:block}
body[data-pf-env-b1][data-time="night"] .valley-svg > .pf-env-celestial{filter:brightness(2.1)}
body[data-pf-env-b1][data-pf-lw][data-wildlife="deer"] .pf-lw-landscape .pf-lw-legacy-animals .animal-deer{display:block!important}
body[data-pf-env-b1][data-pf-lw][data-wildlife="none"] .pf-lw-legacy-animals .wildlife{display:none!important}
body[data-pf-env-b1] .pf-env-enhanced-sky{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
body[data-pf-env-b1] .pf-lw-landscape > img{z-index:0}
body[data-pf-env-b1] .pf-lw-landscape > .pf-lw-motion{z-index:3}
body[data-pf-env-b1] .pf-lw-landscape::after{z-index:4}
body[data-pf-env-b1] .pf-lw-legacy-animals{z-index:2!important;right:auto!important;bottom:auto!important;pointer-events:none}
body[data-pf-env-b1][data-pf-lw-world="mars"] .pf-env-enhanced-sky,body[data-pf-env-b1][data-pf-lw-cave="full"] .valley-backdrop :is(.pf-env-enhanced-sky,.pf-lw-legacy-animals){visibility:hidden!important}
body[data-pf-env-b1][data-motion="off"] .pf-env-celestial *,body[data-pf-env-b1][data-motion="off"] .wildlife{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){body[data-pf-env-b1] .wildlife{animation:none!important;transition:none!important}}
`+names.map(n=>`body[data-pf-env-b1][data-wildlife="${n}"] :is(.valley-backdrop,.hero-landscape) > .valley-svg .animal-${n}{display:block!important}`).join('\n');
function starField(){const g=make('g',{class:'pf-env-stars'});for(const [dx,dy,sx,sy,r,fill] of [[11,23,151,167,1.4,'#e4eeff'],[85,105,233,197,1,'#dceaff'],[43,161,277,257,1,'#fff1cb']])for(let y=dy;y<446;y+=sy)for(let x=dx;x<1440;x+=sx)g.append(make('circle',{cx:x,cy:y,r,fill,opacity:Math.max(.05,1-y/470).toFixed(2)}));return g;}
const scenes=[];let scheduled=false;
function setTransform(g,x,y,s,foot){if(!g)return;const t=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s}) translate(0px,${-foot}px)`;if(g.style.getPropertyValue('transform')!==t)g.style.setProperty('transform',t,'important');g.style.setProperty('transform-origin','0 0','important');g.style.setProperty('transform-box','view-box','important');}
function originalAnimals(scene){const {original}=scene,r=original.getBoundingClientRect();if(!r.width||!r.height)return;const scale=Math.max(r.width/1440,r.height/860),vw=Math.min(1440,r.width/scale),vh=Math.min(860,r.height/scale),left=(1440-vw)/2,bottom=(860+vh)/2;for(const n of names){let [x,y,s,foot]=anchors[n];const margin=Math.min(75,vw*.19);x=Math.max(left+margin,Math.min(left+vw-margin,x));if(n==='owl'){x=35+100*Math.round((x-35)/100);}else if(bottom>=665){y=Math.max(650,Math.min(y,bottom-26));}setTransform(original.querySelector('.animal-'+n),x,y,s,foot);}}
function updateGlyphs(scene){const content=scene.sourceGlyph.innerHTML;if(scene.glyph.innerHTML!==content)scene.glyph.innerHTML=content;if(scene.enhancedGlyph&&scene.enhancedGlyph.innerHTML!==content)scene.enhancedGlyph.innerHTML=content;}
function syncEnhanced(scene){const layer=scene.host.querySelector(':scope > .pf-lw-landscape');if(!layer){scene.layer=null;scene.enhancedGlyph=null;return;}if(layer!==scene.layer){scene.layer=layer;const svg=make('svg',{class:'pf-env-enhanced-sky',viewBox:'0 0 1440 860',preserveAspectRatio:'xMidYMid slice','aria-hidden':'true'});const defs=make('defs'),clip=make('clipPath',{id:'pf-env-sky-clip-'+scene.id});const maskPath=scene.source.querySelector('mask > path');if(maskPath){const path=make('path',{d:maskPath.getAttribute('d'),fill:'#fff'}); // Conservative sky area: exclude original ridge via evenodd subtraction.
const d=path.getAttribute('d');clip.append(make('path',{d:'M0 0H1440V860H0Z '+d,'clip-rule':'evenodd'}));}else clip.append(make('rect',{width:1440,height:260}));defs.append(clip);svg.append(defs);const sky=make('g',{'clip-path':`url(#pf-env-sky-clip-${scene.id})`});sky.append(starField());scene.enhancedGlyph=make('g');sky.append(scene.enhancedGlyph);svg.append(sky);layer.append(svg);if(scene.resize)scene.resize.observe(layer);}
const overlay=layer.querySelector('.pf-lw-legacy-animals'),img=layer.querySelector('img');if(overlay&&img){const r=layer.getBoundingClientRect();if(r.width&&r.height){const pos=getComputedStyle(img).objectPosition.split(/\s+/).map(v=>parseFloat(v)/100);const scale=Math.max(r.width/1672,r.height/941),w=1672*scale,h=941*scale;overlay.setAttribute('viewBox','0 0 1672 941');overlay.setAttribute('preserveAspectRatio','none');Object.assign(overlay.style,{left:(r.width-w)*(Number.isFinite(pos[0])?pos[0]:.54)+'px',top:(r.height-h)*(Number.isFinite(pos[1])?pos[1]:.5)+'px',width:w+'px',height:h+'px'});for(const n of names){const [x,y,s,foot]=enhanced[n];setTransform(overlay.querySelector('.animal-'+n),x*1672,y*941,s,foot);}}}
updateGlyphs(scene);}
function weather(){const raw=parseFloat(document.documentElement.style.getPropertyValue('--scene-cloud-opacity'));const cover=Number.isFinite(raw)?Math.max(0,Math.min(1,(raw-.04)/.89)):({sunny:.05,partly:.44,cloudy:.90,rain:.94,snow:.87,fog:.91,storm:.97}[document.body.dataset.sky]??.42);const value=(.68*Math.max(0,1-cover**2.4)).toFixed(3);if(document.documentElement.style.getPropertyValue('--pf-env-star-opacity')!==value)document.documentElement.style.setProperty('--pf-env-star-opacity',value);}
function refresh(){scheduled=false;weather();if(document.body.dataset.pfLw&&document.body.dataset.wildlife==='deer'&&document.body.dataset.pfWildlifePlaced!=='yes')document.body.dataset.pfWildlifePlaced='yes';for(const scene of scenes){originalAnimals(scene);syncEnhanced(scene);updateGlyphs(scene);}}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh);}}
function init(){if(document.body.dataset.pfEnvB1)return;for(const [id,host] of [...document.querySelectorAll('.valley-backdrop,.hero-landscape')].entries()){const original=host.querySelector(':scope > .valley-svg'),source=host.querySelector(':scope > .astronomy-svg'),cloud=original?.querySelector(':scope > .cloudscape'),sourceGlyph=source?.querySelector('.astronomy-glyphs');if(!original||!sourceGlyph||!cloud)continue;const celestial=make('g',{class:'pf-env-celestial'}),glyph=make('g');celestial.append(starField(),glyph);original.insertBefore(celestial,cloud);const scene={id,host,original,source,sourceGlyph,glyph,layer:null,enhancedGlyph:null};scenes.push(scene);new MutationObserver(()=>updateGlyphs(scene)).observe(sourceGlyph,{childList:true,subtree:true});new MutationObserver(queue).observe(host,{childList:true});if(typeof ResizeObserver==='function'){scene.resize=new ResizeObserver(queue);scene.resize.observe(host);}}
if(!scenes.length)return;const el=document.createElement('style');el.id='pf-env-batch1-style';el.textContent=style;document.head.append(el);document.body.dataset.pfEnvB1='yes';new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['data-time','data-sky','data-wildlife','data-pf-lw','data-pf-lw-world','data-pf-lw-cave','data-pf-wildlife-placed']});new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['style']});window.addEventListener('resize',queue,{passive:true});document.addEventListener('pf-lw-mode',queue);document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue();});refresh();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
