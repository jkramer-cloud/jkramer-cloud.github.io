/* PlayForge Blades v32.3: UI adapter for the exact v32.2 catalog engine. */
const PFB2_LEGACY = new URLSearchParams(location.search).get('legacy') === '1' || typeof pfb4 === 'undefined';
const pfb2 = (() => {
  const $ = id => document.getElementById(id);
  const data = [
    ['home','Home','#37668e','#9dd9ff','#0b213c','M3 11 12 3l9 8v10h-6v-7H9v7H3z'],
    ['math','Math','#075ee5','#46e1ff','#06235c','M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M7 6h10v3H7z M8 13h1m6 0h1m-8 4h1m6 0h1'],
    ['language','ELA','#6834c9','#c9a7ff','#291459','M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-2 10-1V4c-2-1-6-2-10 1v15'],
    ['science','Science','#237d30','#8dff9a','#103c26','M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M7 15h10'],
    ['social','World','#087aa5','#6ee7ff','#073f56','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20M12 2q-9 10 0 20 9-10 0-20'],
    ['curiosity','Curiosity','#197b76','#83ffe0','#073e45','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M15 9l-2 4-4 2 2-4z'],
    ['creative','Creative','#b82772','#ff91cf','#501238','M12 3a9 9 0 1 0 0 18h2q2 0 1-3t2-3h2a3 3 0 0 0 2-4c-1-5-5-8-9-8z M6 10h.1M9 6h.1M15 6h.1M18 10h.1'],
    ['arcade','Arcade','#b86108','#ffd278','#582c04','M7 7h10q4 0 5 7l1 3q0 3-3 2l-4-4H8l-4 4q-3 1-3-2l1-3q1-7 5-7z M6 10v5m-2.5-2.5h5M17 10h.1M20 13h.1'],
    ['life','Life Skills','#07836f','#73ffe0','#064639','M15 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M5 12l5-3 3 4 5 1m-8-5-2 7-5 4m5-4 6 2 1 4'],
    ['student','Student','#3f47bf','#a9b1ff','#1b205f','M8 6V4h8v2 M6 6h12q2 0 2 3v12H4V9q0-3 2-3z M4 13h16M8 16h8v3H8z'],
    ['staff','Teacher','#485c79','#c6ddff','#222e46','M3 3h18v13H3z M12 16v5m-5 0h10 M6 12l4-4 3 2 4-4']
  ];
  const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  const read=(key,def)=>{try{return localStorage.getItem(key)??def}catch{return def}};
  const write=(key,v)=>{try{localStorage.setItem(key,v)}catch{}};
  const introKey='playforge-blades-intro-v1', motionKey='playforge-blades-motion-v1', soundKey='playforge-blades-sound-v1';
  let active='home', shell, panel, hero, gateways, discovery, header, config, deptPanel, shelf, fullButton, introTimer, introFinishTimer, beforeIntro;
  const slots=new Map(), buttons=new Map();
  function init(c){
    if(PFB2_LEGACY)return;
    config=c; const activities=$('activities'); if(!activities)throw Error('Missing activities section');
    document.body.classList.add('pfb2');
    document.body.classList.toggle('pfb2-no-motion',read(motionKey,'on')==='off');
    // Move existing DOM nodes, not copies. All IDs, handlers and game data stay intact.
    shell=document.createElement('div');shell.id='pfb2-shell';shell.className='pfb2-shell';shell.setAttribute('aria-label','PlayForge Blades departments');
    activities.before(shell);
    panel=document.createElement('div');panel.id='pfb2-panel';panel.className='pfb2-panel';
    header=document.createElement('div');header.className='pfb2-panel-heading';header.innerHTML='<span class="pfb2-panel-icon"></span><div><strong id="pfb2-title"></strong><small id="pfb2-subtitle"></small></div>';
    fullButton=document.createElement('button');fullButton.type='button';fullButton.className='pfb2-full-catalog';fullButton.textContent='Full catalog';fullButton.hidden=true;fullButton.onclick=()=>config.fullCatalog();header.append(fullButton);panel.append(header,activities);if(typeof pfCuriosity!=='undefined')pfCuriosity.init(panel,activities,()=>navigate('curiosity'));
    for(const [id,label,a,b,d,path] of data){
      const slot=document.createElement('div');slot.className='pfb2-slot';slot.dataset.blade=id;
      slot.style.setProperty('--blade-color',a);slot.style.setProperty('--blade-light',b);slot.style.setProperty('--blade-dark',d);
      const btn=document.createElement('button');btn.type='button';btn.className='pfb2-tab';btn.setAttribute('aria-controls','pfb2-panel');btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label',label+' department');btn.innerHTML=icon(path)+'<span>'+label+'</span>';
      btn.addEventListener('click',()=>navigate(id));btn.addEventListener('keydown',e=>{const i=data.findIndex(x=>x[0]===id);const next=e.key==='ArrowRight'?(i+1)%data.length:e.key==='ArrowLeft'?(i+data.length-1)%data.length:e.key==='Home'?0:e.key==='End'?data.length-1:-1;if(next>=0){e.preventDefault();const target=data[next][0];navigate(target);buttons.get(target).focus({preventScroll:true});}});
      slot.append(btn);shell.append(slot);slots.set(id,slot);buttons.set(id,btn);
    }
    slots.get(active).append(panel);slots.get(active).classList.add('active');buttons.get(active).setAttribute('aria-pressed','true');
    // Existing search stays in the active panel. Discovery and illustrated gateways remain accessible but below primary shelves.
    hero=document.querySelector('main > .hero');if(hero)$('pf32-hub').before(hero);
    shelf=$('pf32-shelves');deptPanel=$('pf32-dept-panel'); discovery=$('pf33-discover'); if(discovery)shelf.after(discovery);
    const g=$('pf34-gateways');gateways=document.createElement('details');gateways.className='pfb2-gateways';gateways.innerHTML='<summary>Illustrated department gallery</summary>';discovery.after(gateways);gateways.append(g);
    const footer=document.createElement('div');footer.className='pfb2-footer';footer.innerHTML='<span><kbd>↵</kbd> Select</span><span><kbd>← →</kbd> Navigate blades</span><span>★ Save favorites</span><span class="pfb2-build">BLADES · V32.3</span>';shell.after(footer);
    // Hidden previous layout selection remains in the original source; URL flag is an explicit recovery mode.
    const options=document.createElement('button');options.type='button';options.className='pfb2-settings-button';options.textContent='⚙ Startup';options.addEventListener('click',()=> $('pfb2-prefs').showModal());document.querySelector('.header-actions').append(options);
    document.body.insertAdjacentHTML('beforeend',`<dialog id="pfb2-prefs" class="pfb2-prefs"><form method="dialog"><header><h2>PlayForge startup</h2><button aria-label="Close startup settings">×</button></header></form><label><input id="pfb2-intro-enabled" type="checkbox"> Play intro when opening PlayForge</label><label><input id="pfb2-motion-enabled" type="checkbox"> Animate blades and intro (if system allows)</label><label><input id="pfb4-sound-enabled" type="checkbox"> Enable startup sound (optional)</label><button type="button" id="pfb2-replay">Replay startup</button><p>Sound is off by default. Browsers may block sound until you interact; use Replay startup to hear it. System reduced-motion settings take priority.</p></dialog><div id="pfb2-intro" class="pfb2-intro" role="dialog" aria-modal="true" aria-label="PlayForge startup" hidden><div class="pfb2-intro-sky"></div><div class="pfb2-ring"></div><div class="pfb2-ring pfb2-ring-gold"></div><div class="pfb2-sweep"></div><div class="pfb4-horizon"></div><div class="pfb4-trail pfb4-trail-blue"></div><div class="pfb4-trail pfb4-trail-gold"></div><div class="pfb4-particles" aria-hidden="true"></div><div class="pfb2-intro-mark"><div class="pfb4-logo"><img id="pfb4-logo-source" src="assets/branding/playforge-logo.webp" alt="PlayForge, with your adventurer and three dogs"><canvas id="pfb4-logo-canvas" width="1000" height="323" aria-hidden="true" hidden></canvas></div><span>LEARN · PLAY · CREATE · EXPLORE</span><small id="pfb4-edition" hidden></small></div><button id="pfb2-skip" type="button">Skip intro ↵</button></div>`);
    $('pfb4-sound-enabled').checked=read(soundKey,'off')==='on';$('pfb4-sound-enabled').onchange=e=>write(soundKey,e.target.checked?'on':'off');pfb4.prepare($('pfb2-intro'));
    $('pfb2-intro-enabled').checked=read(introKey,'on')!=='off';$('pfb2-motion-enabled').checked=read(motionKey,'on')!=='off';
    $('pfb2-intro-enabled').onchange=e=>write(introKey,e.target.checked?'on':'off');$('pfb2-motion-enabled').onchange=e=>{write(motionKey,e.target.checked?'on':'off');document.body.classList.toggle('pfb2-no-motion',!e.target.checked)};
    $('pfb2-replay').onclick=()=>{$('pfb2-prefs').close();startIntro(true)};$('pfb2-skip').onclick=finishIntro;
    $('pfb2-intro').addEventListener('pointerdown',finishIntro);document.addEventListener('visibilitychange',()=>{if(document.hidden)finishIntro()});document.addEventListener('keydown',e=>{if(!$('pfb2-intro').hidden){e.preventDefault();e.stopImmediatePropagation();finishIntro()}},true);
    if(read(introKey,'on')!=='off'&&!document.hidden)startIntro(false);
  }
  function navigate(id){if(!config)return;config.navigate(id==='home'?'home':'dept:'+id);panel.scrollTop=0;}
  function sync(page,term,view,departments){
    if(!shell)return;
    let id=active;
    if(!term){if(page.startsWith('dept:'))id=page.slice(5);else if(page.startsWith('collection:')){const group=page.slice(11);id=departments.find(d=>d.id===active&&d.sub.some(s=>s[0]===group))?.id||departments.find(d=>d.sub.some(s=>s[0]===group))?.id||'home';}else id='home';}
    if(!slots.has(id))id='home';
    if(id!==active){const focused=panel.contains(document.activeElement)?document.activeElement:null;slots.get(active).classList.remove('active');buttons.get(active).setAttribute('aria-pressed','false');slots.get(id).classList.add('active');buttons.get(id).setAttribute('aria-pressed','true');slots.get(id).append(panel);active=id;if(focused&&focused.isConnected)focused.focus({preventScroll:true});panel.scrollTop=0;}
    const row=data.find(d=>d[0]===active);if(header.dataset.icon!==active){header.querySelector('.pfb2-panel-icon').innerHTML=icon(row[5]);header.dataset.icon=active;}$('pfb2-title').textContent=term?'Search PlayForge':active==='home'?'PlayForge Home':departments.find(d=>d.id===active)?.name||row[1];$('pfb2-subtitle').textContent=term?'Search across every department':active==='home'?'Your next adventure awaits.':departments.find(d=>d.id===active)?.desc||'';
    const onHome=page==='home'&&!term&&document.body.dataset.pfhome==='true';if(hero)hero.hidden=!onHome;gateways.hidden=!onHome;
    // Keep the original title focusable and visible on filtered results, but don't repeat it on home and landing pages.
    const landing=page.startsWith('dept:')&&!term&&view==='arcade'&&!shelf.hidden; shell.classList.toggle('pfb2-home',onHome);shell.classList.toggle('pfb2-landing',landing);fullButton.hidden=!landing; if(landing&&shelf.nextElementSibling!==deptPanel)shelf.after(deptPanel);else if(!landing&&deptPanel.nextElementSibling!==shelf)shelf.before(deptPanel);
    const curious=active==='curiosity'&&!term; if(curious){$('pfb2-subtitle').textContent='Discover something remarkable every day.';fullButton.hidden=true;}
    if(typeof pfCuriosity!=='undefined')pfCuriosity.sync(curious,onHome);
    panel.setAttribute('aria-label',row[1]+' blade');
  }
  function startIntro(replay){
    const intro=$('pfb2-intro');if(!intro||!intro.hidden)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||read(motionKey,'on')==='off';if(reduced&&!replay)return;
    clearTimeout(introFinishTimer);beforeIntro=document.activeElement;intro.classList.remove('exit');intro.hidden=false;document.body.classList.add('pfb2-intro-open');document.querySelector('.wrap').inert=true;$('pfb2-skip').focus({preventScroll:true});pfb4.start({reduced,sound:read(soundKey,'off')==='on'&&!reduced});introTimer=setTimeout(finishIntro,reduced?900:3200);
  }
  function finishIntro(){const intro=$('pfb2-intro');if(!intro||intro.hidden||intro.classList.contains('exit'))return;clearTimeout(introTimer);pfb4.stop();intro.classList.add('exit');pfb4.arrival();introFinishTimer=setTimeout(()=>{intro.hidden=true;intro.classList.remove('exit');document.body.classList.remove('pfb2-intro-open');document.querySelector('.wrap').inert=false;if(beforeIntro?.isConnected&&beforeIntro!==document.body)beforeIntro.focus({preventScroll:true});else document.querySelector('.brand')?.focus({preventScroll:true});},220);}
  return {init,sync,scroll:()=>panel?.scrollTop||0,restoreScroll:y=>{if(panel)panel.scrollTop=Math.max(0,Number(y)||0);}};
})();
