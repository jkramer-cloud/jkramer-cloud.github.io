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
    ['music','Music','#7042a0','#f8da91','#321b50','M9 18V5l12-3v13M9 9l12-3 M9 18a3 2 0 1 1-6 0 3 2 0 1 1 6 0 M21 15a3 2 0 1 1-6 0 3 2 0 1 1 6 0'],
    ['arcade','Arcade','#b86108','#ffd278','#582c04','M7 7h10q4 0 5 7l1 3q0 3-3 2l-4-4H8l-4 4q-3 1-3-2l1-3q1-7 5-7z M6 10v5m-2.5-2.5h5M17 10h.1M20 13h.1'],
    ['life','Life Skills','#07836f','#73ffe0','#064639','M15 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M5 12l5-3 3 4 5 1m-8-5-2 7-5 4m5-4 6 2 1 4'],
    ['student','Student','#3f47bf','#a9b1ff','#1b205f','M8 6V4h8v2 M6 6h12q2 0 2 3v12H4V9q0-3 2-3z M4 13h16M8 16h8v3H8z'],
    ['parent','Parents','#64852d','#c5f39a','#2c4a24','M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M16 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M2 21v-5q0-4 6-4t6 4v5 M14 12q8-1 8 4v5'],
    ['staff','Teacher','#485c79','#c6ddff','#222e46','M3 3h18v13H3z M12 16v5m-5 0h10 M6 12l4-4 3 2 4-4']
  ];
  const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
  const read=(key,def)=>{try{return localStorage.getItem(key)??def}catch{return def}};
  const write=(key,v)=>{try{localStorage.setItem(key,v)}catch{}};
  const introKey='playforge-blades-intro-v1', motionKey='playforge-blades-motion-v1', soundKey='playforge-blades-sound-v1';
  let active='home', shell, panel, hero, gateways, discovery, header, config, deptPanel, shelf, fullButton, introTimer, introFinishTimer, beforeIntro;
  const slots=new Map(), buttons=new Map();
  // Parent Blade: static links only. No parent catalog, iframe, or remote requests.
  const parentBase='https://jkramer-cloud.github.io/playforge-parent-portal/';
  let parentRoot;
  const parentSections=[
    ['game-guide','Educational Games','Find games by grade and subject.','#28566a','M7 8h10q3 0 4 3l2 6q0 3-3 2l-4-4H8l-4 4q-3 1-3-2l2-6q1-3 4-3z M6 10v5m-2.5-2.5h5M17 11h.1M20 14h.1'],
    ['technology-academy','Technology Academy','School devices, files and apps.','#4e4272','M3 3h18v14H3z M1 20h22M8 20l1-3m7 3-1-3M7 7h10m-10 4h7'],
    ['homework-help','Homework Help','Coach learning without doing the work.','#75512c','M4 3h12v18H4z M7 7h6M7 11h6M7 15h3M16 16l5-5 2 2-5 5-3 1z'],
    ['study-skills','Study & Organization','Plan assignments and build habits.','#355a3c','M4 5h16v16H4z M8 2v6m8-6v6M4 10h16M8 15l2 2 5-5'],
    ['digital-safety','Digital Safety','Privacy, scams and healthy online habits.','#793c45','M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6'],
    ['help-navigator','Help Navigator','Find answers to everyday frustrations.','#2d5c63','M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M15 15l7 7M8 8q0-3 4-2 3 2 0 4l-2 1v1m0 2h.1'],
    ['family-challenges','Family Challenges','Learn, create and play together.','#365d53','M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M16 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M2 21v-5q0-4 6-4t6 4v5 M14 12q8-1 8 4v5'],
    ['esports','Understanding Esports','Teams, tournaments and healthy play.','#554777','M7 3h10v8q0 5-5 5t-5-5z M7 5H3v3q0 4 5 4m9-7h4v3q0 4-5 4M12 16v5m-5 0h10']
  ];
  function parentStyles(){
    const style=document.createElement('style');style.id='pfparent-styles';style.textContent=`
    body.pfb2 .pfparent-active>#activities{display:none!important}
    #pfparent-root[hidden]{display:none!important}
    @media(max-width:559px){body.pfb2 .pfb2-shell>.pfb2-slot:nth-of-type(12)>.pfb2-tab{grid-row:3;grid-column:4}}
    @media(min-width:560px) and (max-width:850px){body.pfb2 .pfb2-shell>.pfb2-slot:nth-of-type(12)>.pfb2-tab{grid-row:2;grid-column:6}}
    body.pfb2 .pfparent-root{color:#f3f8f1;min-width:0;display:grid;gap:12px;font-family:inherit}
    .pfparent-hero{position:relative;isolation:isolate;overflow:hidden;padding:clamp(14px,2vw,26px);border-radius:16px;border:1px solid #c9e5b86b;background:radial-gradient(ellipse at 100% 0,#73ab6466,transparent 66%),linear-gradient(135deg,#183c32,#12302c);box-shadow:inset 0 1px 0 #ffffff30,0 6px 15px #0004}
    .pfparent-hero::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:repeating-linear-gradient(130deg,transparent 0 28px,#b6e5a00a 29px 30px)}
    .pfparent-kicker{font-size:.66rem;letter-spacing:.17em;text-transform:uppercase;color:#c5f3a2;font-weight:800;margin:0 0 5px}
    .pfparent-root h2{font-size:clamp(1.45rem,2.8vw,2.4rem);line-height:1.12;margin:0 0 8px;color:#f5fff2;letter-spacing:-.035em}
    .pfparent-root p{margin:0;color:#e2ede1;font-size:.84rem;line-height:1.5}
    .pfparent-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}
    .pfparent-root a{box-sizing:border-box;text-decoration:none}
    .pfparent-primary,.pfparent-secondary{display:inline-flex;align-items:center;justify-content:center;border:1px solid #bde4a0;border-radius:8px;padding:10px 13px;min-height:44px;font-size:.8rem;font-weight:800;line-height:1.35}
    .pfparent-primary{background:#c4eea3;color:#172f20!important}.pfparent-secondary{background:#182e28;color:#edf9e9!important;border-color:#a8d4a06b}
    .pfparent-heading{margin:1px 0 -3px;font-size:.83rem;letter-spacing:.09em;text-transform:uppercase;color:#e1f4d4;font-weight:800}
    .pfparent-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:9px}
    .pfparent-tile{display:grid;grid-template-columns:36px minmax(0,1fr);gap:8px;align-items:start;background:linear-gradient(140deg,var(--pfparent-tint),#11272e 90%);border:1px solid #ffffff45;border-radius:12px;padding:12px;min-height:104px;color:#fff!important;box-shadow:inset 0 1px 0 #fff2,0 3px 7px #0004}
    .pfparent-tile svg{width:32px;height:32px;fill:none;stroke:#e4f7e8;stroke-width:1.65;stroke-linejoin:round;stroke-linecap:round}
    .pfparent-tile strong{display:block;font-size:.88rem;line-height:1.25;margin:0 0 4px;overflow-wrap:anywhere}
    .pfparent-tile small{display:block;font-size:.73rem;line-height:1.4;color:#ebf1ec}
    .pfparent-tile span{display:block;margin-top:7px;font-size:.68rem;font-weight:700;color:#c8efac}
    .pfparent-root a:hover{border-color:#d9ffb8;filter:brightness(1.12)}.pfparent-root a:focus-visible{outline:3px solid #fff;outline-offset:2px}
    .pfparent-bridge{grid-template-columns:minmax(90px,150px) minmax(0,1fr);align-items:center;max-width:560px}.pfparent-bridge img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:8px;display:block}
    .pfparent-note{font-size:.72rem!important;color:#e3efdf!important;padding:3px 0 8px}
    @media(forced-colors:active){.pfparent-root a{border:1px solid LinkText!important;color:LinkText!important}.pfparent-root p,.pfparent-root h2,.pfparent-tile small,.pfparent-tile span{color:CanvasText!important}}
    `;document.head.append(style);
  }
  function openParent(show){
    panel.classList.toggle('pfparent-active',show);
    if(!show){if(parentRoot)parentRoot.hidden=true;return;}
    if(!parentRoot){
      parentRoot=document.createElement('section');parentRoot.id='pfparent-root';parentRoot.className='pfparent-root';parentRoot.setAttribute('aria-label','Parent Resource Center shortcuts');
      parentRoot.innerHTML=`<div class="pfparent-hero"><div class="pfparent-kicker">PlayForge for families</div><h2>Learning together.</h2><p>Practical help with school technology, homework, digital citizenship and learning at home.</p><div class="pfparent-actions"><a class="pfparent-primary" href="${parentBase}#home">Open Parent Resource Center →</a><a class="pfparent-secondary" href="${parentBase}#help-navigator">Find help by question →</a></div></div><div class="pfparent-heading">Explore parent resources</div><div class="pfparent-grid">${parentSections.map(([id,title,description,tint,path])=>`<a class="pfparent-tile" style="--pfparent-tint:${tint}" href="${parentBase}#${id}">${icon(path)}<div><strong>${title}</strong><small>${description}</small><span>Explore →</span></div></a>`).join('')}</div><div class="pfparent-heading">Accessibility &amp; family support</div><a class="pfparent-tile pfparent-bridge" style="--pfparent-tint:#24677b" href="https://jkramer-cloud.github.io/conversation-bridge/"><img src="assets/card-art/conversation-bridge.webp" width="180" height="120" loading="lazy" decoding="async" alt=""/><div><strong>Conversation Bridge</strong><small>Build spoken messages with pictures, large keys and personalized words. For family members of all ages.</small><span>Open communication aid →</span></div></a><div class="pfparent-actions"><a class="pfparent-secondary" lang="es" href="${parentBase}#espanol">Inicio rápido en español →</a></div><p class="pfparent-note">Opens the separate parent resource site. No account required. General educational resources, not an official school records portal.</p>`;
      panel.insertBefore(parentRoot,$('activities'));
    }
    parentRoot.hidden=false;
  }
  // Music & Performing Arts: extend the existing discovery controller in place.
  // The homepage, catalog, existing navigation and Living World files are not replaced.
  function installMusicDepartment(){
    if(typeof pfDepartments==='undefined'||typeof pfDeptThemes==='undefined'||typeof pfButton!=='function')return false;
    if(pfDepartments.some(d=>d.id==='music'))return false;
    const creative=pfDepartments.find(d=>d.id==='creative');if(!creative)return false;
    creative.desc='Digital art, keyboard skills and computers.';
    creative.cats=creative.cats.filter(x=>x!=='music');
    creative.sub=creative.sub.filter(x=>x[0]!=='music-studio');
    const music={id:'music',name:'Music & Performing Arts',icon:'♫',desc:'Practice note reading, rhythm, music theory and performance skills.',cats:['music'],sub:[['music-studio','Music studio']]};
    pfDepartments.splice(pfDepartments.indexOf(creative)+1,0,music);
    pfDeptThemes.music={title:'Music & Performing Arts',label:'READ / COUNT / LISTEN / PERFORM',colors:['#35234f','#64418a','#f8da91'],symbol:'♫',intro:'Build confidence in band and choir with note recognition, rhythm diagramming and music practice. Explore new music tools as they become available.'};
    // pfInit builds the original quick links and drawer before pfb2.init runs.
    const quick=$('pf32-quick');const creativeQuick=quick?.querySelector('[data-pfpage="dept:creative"]');
    if(creativeQuick&&!quick.querySelector('[data-pfpage="dept:music"]'))creativeQuick.after(pfButton('Music & Performing Arts','dept:music'));
    const drawer=$('pf32-drawer-items');const creativeLink=drawer?.querySelector('[data-pfpage="dept:creative"]');const old=creativeLink?.closest('details');
    if(old&&!drawer.querySelector('[data-pfpage="dept:music"]')){
      const details=document.createElement('details');details.className='pf32-department';
      const summary=document.createElement('summary');summary.textContent='♫  Music & Performing Arts';
      const links=document.createElement('div');links.className='pf32-dept-links';
      links.append(pfButton('View all Music & Performing Arts','dept:music'));
      const studio=old.querySelector('[data-pfpage="collection:music-studio"]');links.append(studio||pfButton('Music studio','collection:music-studio'));
      details.append(summary,links);old.after(details);
    }
    // An existing return bookmark to the new blade can now resolve normally.
    try{const saved=JSON.parse(localStorage.getItem('playforge-browse-return-v32')||'null');if(saved?.page==='dept:music'&&typeof pfRestore==='function')pfRestore();}catch{}
    return true;
  }
  // Catalog organization v32.13: department topics and Arcade genres.
  // Keep the homepage and existing layout, render, filters and navigation engine.
  function installCatalogTopics(){
    if(typeof pfDepartments==='undefined'||typeof pfTopicCopy==='undefined'||typeof pfButton!=='function')return;
    const topics={"math":[["arithmetic","Arithmetic & number sense"],["algebra","Algebra & equations"],["geometry","Geometry & spatial reasoning"],["fractions","Fractions & measurement"],["data-probability","Data & probability"],["applied-math","Applied mathematics"],["math-logic","Number logic & reasoning"],["math-adventures","Math adventures"]],"language":[["reading","Reading & comprehension"],["writing","Writing & communication"],["grammar","Grammar & words"],["vocabulary","Vocabulary & spelling"],["ela-games","Language learning games"]],"science":[["biology","Biology & ecosystems"],["chemistry","Chemistry"],["physics-engineering","Physics & engineering"],["earth-astronomy","Earth & astronomy"],["physical-science","Physical science & engineering"],["space","Space & weather"],["investigations","Investigations"],["life-science","Life science & ecosystems"],["science-games","Science games"]],"social":[["geography","Geography & maps"],["history","History & timelines"],["economics","Economics & money"],["financial-literacy","Financial literacy"],["civics-culture","Civics, history & culture"]],"creative":[["digital-design","Digital art & design"],["typing","Typing"],["digital-literacy","Digital literacy & technology"],["productivity","Digital productivity"],["computer","Computer skills"],["creative","Creative studio"]],"music":[["music-notation","Note reading & notation"],["music-rhythm","Rhythm & meter"],["music-ear","Ear training"],["music-performance","Band & performance practice"],["music-creation","Composition & music exploration"],["music-studio","Music studio"]],"arcade":[["classic-boards","Classic board games"],["card-table","Card & tabletop games"],["arcade-puzzles","Puzzles & brain games"],["arcade-action","Action & adventure"],["racing","Racing & driving"],["arcade-defense","Strategy & tower defense"],["arcade-investigation","Mystery & investigation"],["arcade-learning","Learning challenges"],["platformers","Platformers"],["adventure","Adventures"],["boards","All board games"],["puzzles","All logic & puzzles"],["quiz","Quiz & review"],["arcade-events","Tournaments & events"],["arcade-games","All arcade games"]],"life":[["fitness","Fitness & movement"],["sports-strategy","Sports strategy"],["cooking","Cooking & nutrition skills"],["outdoor-preparedness","Outdoor skills & preparedness"],["life-finance","Money & everyday decisions"],["communication-access","Communication & accessibility"],["practical","Practical skills"]],"student":[["study-practice","Study & practice tools"],["student-planning","Planning & organization"],["student-access","Accessibility & communication"],["student-tools","Learning & organization"]],"staff":[["teacher-management","Classroom management"],["teacher-assessment","Worksheets & assessment"],["teacher-instruction","Instruction & activities"],["teacher-safety","Safety & review resources"],["educator-tools","All educator tools"]]};
    Object.assign(pfTopicCopy,{"classic-boards":"Chess, checkers and familiar board-game strategy.","card-table":"Solitaire, matching cards and tabletop favorites.","arcade-puzzles":"Deduction, patterns and challenging puzzles.","arcade-action":"Jump, dodge, explore and play through challenges.","arcade-defense":"Plan defenses and use strategy to win.","arcade-investigation":"Solve mysteries and investigate evidence.","arcade-learning":"Subject-based games and learning challenges.","arcade-events":"Tools for organizing games and competitions.","arcade-games":"Browse every cataloged student game, regardless of subject.","algebra":"Explore expressions, variables and equations.","applied-math":"Use math in science, money and everyday decisions.","data-probability":"Explore data, graphs, chance and probability.","math-logic":"Practice mathematical patterns and spatial reasoning.","writing":"Practice writing, communication and composition.","vocabulary":"Practice word meanings, spelling and language.","ela-games":"Learn language skills while playing.","chemistry":"Explore elements, atoms, bonds and reactions.","physics-engineering":"Investigate forces, design and engineering.","biology":"Explore living systems and the environment.","earth-astronomy":"Explore Earth, weather and the night sky.","science-games":"Practice scientific reasoning through games.","financial-literacy":"Explore budgeting, saving and financial decisions.","civics-culture":"Explore societies, culture and history.","digital-design":"Design visual projects and create digital media.","digital-literacy":"Build practical technology skills.","productivity":"Organize and communicate with digital tools.","music-notation":"Practice musical notes, clefs and staff reading.","music-rhythm":"Explore beats, rests and time signatures.","music-ear":"Practice listening and musical recognition.","music-performance":"Practice band skills, music reading and performance foundations.","music-creation":"Explore instruments and create musical ideas.","sports-strategy":"Plan plays and organize sporting competitions.","cooking":"Explore recipes and practical kitchen skills.","outdoor-preparedness":"Learn outdoor skills and preparedness.","life-finance":"Practice everyday financial decisions.","communication-access":"Explore communication and accessibility tools.","study-practice":"Practice skills independently.","student-planning":"Plan assignments and organize schoolwork.","student-access":"Explore tools for supported communication.","teacher-assessment":"Create or use practice materials and assessment tools.","teacher-management":"Manage classes, events and classroom routines.","teacher-instruction":"Explore instructional and classroom activity tools.","teacher-safety":"Adult-review safety resources; observe listed limitations."});
    for(const dept of pfDepartments){
      if(!topics[dept.id])continue;
      // Preserve any newer topic IDs introduced elsewhere.
      const next=topics[dept.id].map(x=>x.slice());
      for(const previous of dept.sub)if(!next.some(x=>x[0]===previous[0]))next.push(previous);
      dept.sub=next;
      if(dept.id==='arcade')dept.desc='Classic games, cards, puzzles, adventures, racing and every subject-based game.';
      const nav=$('pf32-drawer-items');
      const detail=nav?.querySelector('[data-pfpage="dept:'+dept.id+'"]')?.closest('details');
      const links=detail?.querySelector('.pf32-dept-links');
      if(links){
        links.replaceChildren(pfButton('View all '+dept.name,'dept:'+dept.id));
        for(const [id,label] of dept.sub)links.append(pfButton(label,'collection:'+id));
      }
    }
    // The original collection matcher admits staff records only in educator-tools.
    // Allow staff-only records in the new Teacher subsections too, never in student topics.
    if(typeof pfScope==='function'){
      const originalScope=pfScope;
      pfScope=function(item){
        if(!state.term.trim()&&pfPage.startsWith('collection:teacher-')&&item.audience==='staff'){
          return (item.collections||[]).includes(pfPage.slice(11));
        }
        return originalScope(item);
      };
    }
    // Keep old topic links and the full-game collection, but do not repeat their
    // broad preview shelves on the Arcade landing page. All still open as full catalogs.
    if(typeof pfDeptShelves==='function'){
      const originalShelves=pfDeptShelves;
      const featuredGenres=new Set(['classic-boards','card-table','arcade-puzzles','arcade-action','racing','arcade-defense','arcade-investigation','arcade-learning','arcade-events']);
      pfDeptShelves=function(ready,planned,shelves){
        const arcade=pfDepartments.find(d=>d.id==='arcade');
        if(pfPage!=='dept:arcade'||!arcade)return originalShelves(ready,planned,shelves);
        const all=arcade.sub;
        try{arcade.sub=all.filter(t=>featuredGenres.has(t[0]));return originalShelves(ready,planned,shelves);}
        finally{arcade.sub=all;}
      };
    }
    if(typeof pfRestore==='function')pfRestore();
  }
  // Balanced mobile rows; calculate from the actual blade count, not fixed rows.
  function balancedBladeRows(count, capacity){
    if(!count)return [];
    const rows=Math.ceil(count/capacity), size=Math.floor(count/rows), extra=count%rows;
    const sizes=Array(rows).fill(size);
    if(extra===1)sizes[Math.floor((rows-1)/2)]++;
    else for(let i=0;i<extra;i++)sizes[Math.round(i*(rows-1)/(extra-1))]++;
    return sizes;
  }
  function positionBalancedBlades(){
    const all=[...slots.values()];
    for(const [key,capacity] of [['portrait',5],['landscape',7]]){
      const sizes=balancedBladeRows(all.length,capacity), max=Math.max(1,...sizes);
      shell.style.setProperty('--balanced-'+key+'-tracks',String(max*2));
      shell.style.setProperty('--balanced-'+key+'-panel',String(sizes.length+1));
      let n=0;
      sizes.forEach((size,row)=>{for(let col=0;col<size;col++){
        const slot=all[n++];
        slot.style.setProperty('--balanced-'+key+'-row',String(row+1));
        slot.style.setProperty('--balanced-'+key+'-col',String(max-size+1+col*2));
      }});
    }
  }
  function musicBladeLayout(){
    const style=document.createElement('style');style.id='pfmusic-layout';style.textContent=`
      @media(min-width:851px){body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot:not(.active){flex-basis:clamp(27px,3.65vw,64px)}}
      @media (max-width:850px), (pointer:coarse) and (max-width:1100px) and (orientation:portrait), (pointer:coarse) and (max-width:1100px) and (max-height:600px) and (orientation:landscape){
        body.pfb2 #pfb2-shell.pfb2-music-layout{--balanced-tracks:var(--balanced-portrait-tracks);--balanced-panel:var(--balanced-portrait-panel);display:grid!important;grid-template-columns:repeat(var(--balanced-tracks),minmax(0,1fr))!important;grid-auto-rows:auto;align-items:stretch;height:auto;min-height:0;gap:4px}
        body.pfb2 #pfb2-shell.pfb2-music-layout::before,body.pfb2 #pfb2-shell.pfb2-music-layout::after,body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot::before,body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot::after{display:none}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot,body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot.active{display:contents}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab{--balanced-row:var(--balanced-portrait-row);--balanced-col:var(--balanced-portrait-col);grid-row:var(--balanced-row)!important;grid-column:var(--balanced-col) / span 2!important;min-width:0;align-self:stretch;position:relative;inset:auto;width:100%;height:auto;clip-path:none;min-height:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:5px 1px;box-sizing:border-box;border:1px solid var(--blade-light);border-radius:9px;background:linear-gradient(150deg,#ffffff28,transparent 65%),linear-gradient(155deg,var(--blade-color),var(--blade-dark));box-shadow:inset 1px 1px 1px #fff7;overflow:visible}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab svg{width:clamp(18px,4.8vw,22px);height:auto;flex:none}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab span{writing-mode:horizontal-tb;white-space:normal;text-align:center;font-size:clamp(9px,2.55vw,11px);line-height:1.1;letter-spacing:0;overflow-wrap:normal;max-width:100%}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot.active>.pfb2-tab{outline:2px solid var(--blade-light);outline-offset:0;box-shadow:0 0 11px var(--blade-light)}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab:focus-visible{outline:3px solid #fff;outline-offset:-3px;z-index:4}
        body.pfb2 #pfb2-shell.pfb2-music-layout .pfb2-panel{grid-row:var(--balanced-panel)!important;grid-column:1/-1!important;min-width:0;width:100%;box-sizing:border-box;min-height:460px;background:linear-gradient(140deg,var(--blade-color),var(--blade-dark));border:2px solid var(--blade-light);border-radius:15px;box-shadow:0 0 12px color-mix(in srgb,var(--blade-light) 55%,transparent);overflow:visible;padding:10px;scrollbar-gutter:auto}
        /* Older optional wildlife strip must never occupy a blade row. Current homepage removes it. */
        body.pfb2[data-pf-wildlife-window="on"] #pfb2-shell.pfb2-music-layout>.pf-wildlife-window{grid-row:var(--balanced-panel)!important;grid-column:1/-1!important}
        body.pfb2[data-pf-wildlife-window="on"] #pfb2-shell.pfb2-music-layout:has(>.pf-wildlife-window) .pfb2-panel{grid-row:calc(var(--balanced-panel) + 1)!important}
      }
      @media (min-width:560px) and (max-width:850px) and (orientation:landscape), (pointer:coarse) and (min-width:560px) and (max-width:1100px) and (max-height:600px) and (orientation:landscape){
        body.pfb2 #pfb2-shell.pfb2-music-layout{--balanced-tracks:var(--balanced-landscape-tracks);--balanced-panel:var(--balanced-landscape-panel)}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab{--balanced-row:var(--balanced-landscape-row);--balanced-col:var(--balanced-landscape-col);min-height:44px;padding:3px 1px;gap:2px}
        body.pfb2 #pfb2-shell.pfb2-music-layout>.pfb2-slot>.pfb2-tab svg{width:20px}
      }
    `;document.head.append(style);
  }
  // Catalog 32.14: full shelf contents, accessible grid expansion and search relevance.
  // Hooks the existing discovery functions; no changes to the blade layout or world layers.
  function installLibraryDiscovery(){
    if(typeof pfShelf!=='function'||typeof pfSearch!=='function'||typeof pfRender!=='function')return;
    const style=document.createElement('style');style.id='pf-library-3214';style.textContent=`
      body.pfb2 #pf32-shelves .pf-library-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:8px 9px;background:#091b2c80;border:1px solid #b4d5ec50;border-radius:12px;min-width:0;color:#f5f8ff}
      body.pfb2 .pf-library-toolbar strong{font-size:.84rem;margin-right:auto;line-height:1.35}
      body.pfb2 .pf-library-toolbar button,body.pfb2 #pf32-shelves .pf-library-toggle{min-height:34px;padding:6px 9px;border:1px solid #b9dbf188;border-radius:8px;color:#fff;background:#142d43;font-weight:700;font-size:.75rem;cursor:pointer;white-space:normal}
      body.pfb2 .pf-library-toolbar button:hover,body.pfb2 #pf32-shelves .pf-library-toggle:hover{background:#254b65}
      body.pfb2 #pf32-shelves .pf32-shelfhead{flex-wrap:wrap;align-items:flex-start}
      body.pfb2 #pf32-shelves .pf32-shelfcontrols{flex-wrap:wrap;justify-content:flex-end;max-width:100%;margin-left:auto}
      body.pfb2 #pf32-shelves .pf-library-count{font-size:.68rem;line-height:1.3;color:#e1edf8;font-weight:700;margin-top:4px;display:block}
      body.pfb2 #pf32-shelves .pf32-rail.pf-library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,144px),1fr));gap:8px;overflow:visible;scroll-snap-type:none}
      body.pfb2 #pf32-shelves .pf-library-grid>.pf32-tile{width:100%;min-width:0;max-width:none}
      body.pfb2 #pf32-shelves .pf-library-expanded .pf32-arrow{display:none!important}
      body.pfb2 #pf32-shelves .pf32-arrow:disabled{opacity:.45;cursor:default}
      body.pfb2 #pf32-shelves .pf-library-toggle[aria-pressed=true]{background:#324d66;border-color:#f3daa4}
      body.pfb2 #pf32-shelves .pf-library-shelf .pf32-tile-link:focus-visible{outline:3px solid #fff;outline-offset:-3px}
      @media(max-width:600px),(pointer:coarse){body.pfb2 .pf-library-toolbar button,body.pfb2 #pf32-shelves .pf-library-toggle,body.pfb2 #pf32-shelves .pf-library-shelf .pf32-viewall{min-height:44px}body.pfb2 #pf32-shelves .pf32-rail.pf-library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}}
      @media(prefers-reduced-motion:reduce){body.pfb2 #pf32-shelves .pf-library-shelf .pf32-tile{transition:none}}
    `;document.head.append(style);
    const gridPrefs=new Map();
    window.addEventListener('resize',()=>requestAnimationFrame(()=>{for(const rail of document.querySelectorAll('#pf32-shelves .pf32-rail'))rail.dispatchEvent(new Event('scroll'));}),{passive:true});
    const priority={ 'collection:classic-boards':['immortal-snail-chess-3d','checkers-academy'], 'collection:card-table':['solitaire-legends'] };
    const oldShelf=pfShelf;
    pfShelf=function(title,desc,items,page){
      // Department shelves are complete, not capped at ten. Home previews remain lightweight.
      const dept=typeof pfPage==='string'&&pfPage.startsWith('dept:');
      const ids=priority[page]||[];
      if(dept&&ids.length){const rank=a=>{const i=ids.indexOf(a.id);return i<0?ids.length:i};items=[...items].sort((a,b)=>rank(a)-rank(b));}
      const unique=[...new Map(items.map(a=>[a.id,a])).values()];
      const section=oldShelf(title,desc,unique,page);if(!section)return section;
      const rail=section.querySelector('.pf32-rail'),controls=section.querySelector('.pf32-shelfcontrols');
      if(!rail||!controls)return section;
      section.classList.add('pf-library-shelf');
      const key=rail.dataset.pfrail;const count=el('span','pf-library-count','');section.querySelector('.pf32-shelfhead>div')?.append(count);
      const all=section.querySelector('.pf32-viewall');if(all){all.textContent='Open collection';all.setAttribute('aria-label','Open '+title+' collection ('+unique.length+' activities)');
        if(page.startsWith('dept:')){const replacement=all.cloneNode(true);replacement.addEventListener('click',()=>{pfNavigate(page,false);pfDepartmentCatalog();});all.replaceWith(replacement);}
      }
      const arrows=[...section.querySelectorAll('.pf32-arrow')];
      const updateArrows=()=>{if(arrows.length===2){arrows[0].disabled=rail.scrollLeft<2;arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;}};
      const ensureAll=()=>{for(const item of unique.slice(rail.children.length))rail.append(pfTile(item));};
      const toggle=el('button','pf-library-toggle','');toggle.type='button';controls.prepend(toggle);
      const applyGrid=on=>{
        if(on||dept)ensureAll();
        else while(rail.children.length>10)rail.lastElementChild.remove();
        rail.classList.toggle('pf-library-grid',on);section.classList.toggle('pf-library-expanded',on);
        toggle.setAttribute('aria-pressed',String(on));toggle.textContent=on?'Scroll view':'Show all '+unique.length;
        count.textContent=rail.children.length===unique.length?unique.length+' available'+(on?' · grid view':' · swipe or scroll'):'Previewing '+rail.children.length+' of '+unique.length;
        rail.setAttribute('aria-label',title+' · '+rail.children.length+' of '+unique.length+' activities');
        requestAnimationFrame(updateArrows);
      };
      toggle.addEventListener('click',()=>{const on=!rail.classList.contains('pf-library-grid');gridPrefs.set(key,on);applyGrid(on);});
      rail.addEventListener('scroll',updateArrows,{passive:true});
      // The priority board and card shelves show every title without a horizontal swipe.
      applyGrid(gridPrefs.has(key)?gridPrefs.get(key):dept&&ids.length>0);
      return section;
    };
    // Use searchable aliases, keep existing filters and suggestions, and rank precise titles first.
    const fixes={solitare:'solitaire',solitair:'solitaire',chekers:'checkers',chesss:'chess',draught:'draughts',choire:'choir',rythm:'rhythm',rythym:'rhythm',rythms:'rhythm',rhythms:'rhythm',grammer:'grammar',algerba:'algebra',algebraic:'algebra',biolgy:'biology',soduku:'sudoku',suduko:'sudoku',minesweper:'minesweeper',majiang:'mahjong',majjong:'mahjong',keyboarding:'typing',maths:'math',multiplying:'multiplication',workouts:'exercise'};
    const queryWords=term=>pfNormalize(term).split(' ').filter(Boolean).map(w=>fixes[w]||w);
    const searchText=g=>pfNormalize([g.id,g.title,g.description,g.category,g.categoryLabel,g.gradeLabel,g.type,...(g.skills||[]),...(g.keywords||[]),...(g.collections||[]).map(pfCollectionName)].join(' '));
    const oldSearch=pfSearch;
    pfSearch=function(g,term){if(!term.trim())return true;const words=queryWords(term);if(!words.length)return oldSearch(g,term);const hay=searchText(g);return words.every(w=>hay.includes(w)||hay.includes(pfSynonyms[w]||w));};
    const oldOrder=orderCards;
    const searchRank=(a,term)=>{const q=queryWords(term).join(' '),t=pfNormalize(a.title),kw=(a.keywords||[]).map(pfNormalize);if(!q)return 0;const words=q.split(' ');return t===q?1000:t.startsWith(q)?850:t.includes(q)?750:kw.includes(q)?650:words.every(w=>t.includes(w))?550:words.every(w=>kw.some(k=>k.includes(w)))?450:100;};
    orderCards=function(items){const sorted=oldOrder(items);if(!state.term.trim()||state.sort!=='newest')return sorted;return sorted.sort((a,b)=>searchRank(b,state.term)-searchRank(a,state.term));};
    if(typeof pf38Candidates==='function'){
      const oldCandidates=pf38Candidates;
      pf38Candidates=function(term){const words=queryWords(term),clean=words.join(' ');if(clean.length<2)return oldCandidates(term);return oldCandidates(clean).sort((a,b)=>{const x=state.activities.find(g=>g.title===a.term),y=state.activities.find(g=>g.title===b.term);return (y?searchRank(y,term):0)-(x?searchRank(x,term):0)||b.score-a.score;});};
    }
    const oldRender=pfRender;
    pfRender=function(ready,planned){
      oldRender(ready,planned);
      const root=$('pf32-shelves');if(!root||root.hidden||!pfPage.startsWith('dept:')||state.term.trim())return;
      const toolbar=el('nav','pf-library-toolbar');toolbar.setAttribute('aria-label','Browse full department library');
      toolbar.append(el('strong','',ready.length+' available'+(planned.length?' · '+planned.length+' planned':'')));
      const all=el('button','','Browse all '+ready.length);all.type='button';all.onclick=()=>pfDepartmentCatalog();toolbar.append(all);
      if(pfPage==='dept:arcade'){
        const games=ready.filter(a=>a.type==='game'&&(a.collections||[]).includes('arcade-games')).length;
        const gameButton=el('button','','All '+games+' games');gameButton.type='button';gameButton.onclick=()=>{pfNavigate('collection:arcade-games',false);if(panel)panel.scrollTop=0;};toolbar.append(gameButton);
      }
      root.prepend(toolbar);
    };
  }

  // Catalog 32.15: release windows are based on explicit UTC calendar dates, not uploads or rank.
  function installReleaseWindows(){
    const DAY=86400000;
    const dayStamp=s=>{if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return NaN;const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?t:NaN;};
    const age=s=>Math.floor(Date.now()/DAY)-dayStamp(s)/DAY;
    const inWindow=(s,n)=>{const d=age(s);return Number.isFinite(d)&&d>=0&&d<n;};
    const student=a=>isAvailableActivity(a)&&a.audience!=='staff';
    const isNew=a=>student(a)&&inWindow(a.releaseDate,30);
    const isUpdated=a=>student(a)&&inWindow(a.lastSignificantUpdate,14)&&dayStamp(a.lastSignificantUpdate)>dayStamp(a.releaseDate||a.availableBy);
    const sortDate=(key)=>(a,b)=>dayStamp(b[key])-dayStamp(a[key])||newest(a,b);
    const newPool=items=>items.filter(isNew).sort(sortDate('releaseDate'));
    const updatedPool=items=>items.filter(isUpdated).sort(sortDate('lastSignificantUpdate'));
    pf33Pages.new=['New releases','All student-facing activities first listed in the last 30 calendar days.','No new releases in the last 30 days. Browse all activities.'];
    pf33Pages.updated=['Recently updated','Student-facing activities with a verified significant update in the last 14 calendar days.','No verified significant updates in the last 14 days. Browse all activities.'];
    const oldScope=pfScope;
    pfScope=function(a){if(!state.term.trim()){if(pfPage==='new')return isNew(a);if(pfPage==='updated')return isUpdated(a);}return oldScope(a);};
    const oldPool=pf33Pool;
    pf33Pool=function(page){if(page==='new')return newPool(state.activities);if(page==='updated')return updatedPool(state.activities);return oldPool(page);};
    const oldOrder=orderCards;
    orderCards=function(items){const sorted=oldOrder(items);if(state.sort==='newest'&&!state.term.trim()){if(pfPage==='new')return sorted.sort(sortDate('releaseDate'));if(pfPage==='updated')return sorted.sort(sortDate('lastSignificantUpdate'));}return sorted;};
    const oldShelf=pfShelf;
    pfShelf=function(title,desc,items,page){if(page==='new'){items=newPool(items);desc='First listed in the past 30 days.';}if(page==='updated'){items=updatedPool(items);desc='Significant feature updates in the past 14 days.';}return oldShelf(title,desc,items,page);};
    const style=document.createElement('style');style.id='pf-release-3215';style.textContent=`
      .pf-release-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 9px;border:1px solid #c4d9ef55;border-radius:10px;background:#11263caa;color:#f1f6fc;font-size:.78rem;min-width:0}
      .pf-release-toolbar button{min-height:44px;white-space:normal}
      .pf-release-tag{display:inline-block;max-width:100%;padding:2px 6px;border-radius:5px;border:1px solid #cad9ea66;background:#213b53;color:#f5f6fa;font-weight:700;font-size:.65rem;line-height:1.4;white-space:normal}
      .pf-release-tag.just{background:#184d38;color:#effff3}.pf-release-tag.updated{background:#4b3821;color:#fff2d6}
      .pf-release-tags{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:4px;min-width:0}
    `;document.head.append(style);
    function tags(node,a){if(!student(a))return;const list=el('div','pf-release-tags');if(isNew(a)){const first=inWindow(a.releaseDate,7);const tag=el('span','pf-release-tag'+(first?' just':''),first?'Just released':'New');tag.title='First listed '+a.releaseDate+' (UTC)';list.append(tag);}if(isUpdated(a)){const tag=el('span','pf-release-tag updated','Recently updated');tag.title='Significant update '+a.lastSignificantUpdate+' (UTC)';list.append(tag);}if(list.childElementCount)node.append(list);}
    const oldTile=pfTile;pfTile=function(a){const t=oldTile(a);const info=t.querySelector('.pf32-tile-info');if(info)tags(info,a);return t;};
    const oldCard=createCard;createCard=function(a,index){const t=oldCard(a,index);const body=t.querySelector('.card-body');if(body)tags(body,a);return t;};
    // Old classic display is still accessible from the normal controller. Keep that rail consistent too.
    const oldUpdateShelves=updateShelves;
    updateShelves=function(ready){oldUpdateShelves(ready);const items=newPool(ready);byId('newShelf').hidden=!items.length;byId('newRail').replaceChildren(...items.map(a=>shelfCard(a,inWindow(a.releaseDate,7)?'Just released':'New')));};
    function releaseNav(){const bar=el('nav','pf-release-toolbar');bar.setAttribute('aria-label','Release history');bar.append(pfButton('New releases ('+newPool(state.activities).length+')','new'),pfButton('Recently updated ('+updatedPool(state.activities).length+')','updated'));if(pfPage==='new'||pfPage==='updated')bar.append(pfButton('Back to home','home'));return bar;}
    const oldRender=pfRender;
    pfRender=function(ready,planned){oldRender(ready,planned);if(pfIsHome()){
      const root=byId('pf32-shelves');const bar=releaseNav();root.prepend(bar);
      const updates=updatedPool(state.activities);if(updates.length){const section=pfShelf('Recently updated','Significant feature updates in the past 14 days.',updates,'updated');if(section){const fresh=[...root.querySelectorAll('.pf32-shelf')].find(s=>s.querySelector('[data-pfpage="new"]'));if(fresh)fresh.after(section);else bar.after(section);}}
    }else if(!state.term.trim()&&(pfPage==='new'||pfPage==='updated')){
      const root=byId('pf33-discover');if(root)root.prepend(releaseNav());
      const note=byId('pf32-results-copy');if(note)note.textContent=pf33Pages[pfPage][1];
    }};
    for(const id of ['pf321-shortcuts','pf32-drawer-items']){const root=$(id);const prior=root?.querySelector('[data-pfpage="new"]');if(prior&&!root.querySelector('[data-pfpage="updated"]'))prior.after(pfButton('Recently updated','updated'));}
    if(typeof pfRestore==='function')pfRestore();
    let lastDay=Math.floor(Date.now()/DAY);const refreshDates=()=>{const today=Math.floor(Date.now()/DAY);if(today!==lastDay){lastDay=today;render();}};
    setInterval(refreshDates,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDates();});
  }

  function init(c){
    if(PFB2_LEGACY)return;
    installMusicDepartment();
    installCatalogTopics();
    installLibraryDiscovery();
    installReleaseWindows();
    config=c; const activities=$('activities'); if(!activities)throw Error('Missing activities section');
    document.body.classList.add('pfb2');
    parentStyles();
    musicBladeLayout();
    document.body.classList.toggle('pfb2-no-motion',read(motionKey,'on')==='off');
    // Move existing DOM nodes, not copies. All IDs, handlers and game data stay intact.
    shell=document.createElement('div');shell.id='pfb2-shell';shell.className='pfb2-shell pfb2-music-layout';shell.setAttribute('aria-label','PlayForge Blades departments');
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
    positionBalancedBlades();
    slots.get(active).append(panel);slots.get(active).classList.add('active');buttons.get(active).setAttribute('aria-pressed','true');
    // Existing search stays in the active panel. Discovery and illustrated gateways remain accessible but below primary shelves.
    hero=document.querySelector('main > .hero');if(hero)$('pf32-hub').before(hero);
    shelf=$('pf32-shelves');deptPanel=$('pf32-dept-panel'); discovery=$('pf33-discover'); if(discovery)shelf.after(discovery);
    const g=$('pf34-gateways');gateways=document.createElement('details');gateways.className='pfb2-gateways';gateways.innerHTML='<summary>Illustrated department gallery</summary>';discovery.after(gateways);gateways.append(g);
    const footer=document.createElement('div');footer.className='pfb2-footer';footer.innerHTML='<span><kbd>↵</kbd> Select</span><span><kbd>← →</kbd> Navigate blades</span><span>★ Save favorites</span><span class="pfb2-build">BLADES · CATALOG 32.16</span>';shell.after(footer);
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
    const landing=page.startsWith('dept:')&&!term&&view==='arcade'&&!shelf.hidden; shell.classList.toggle('pfb2-home',onHome);shell.classList.toggle('pfb2-landing',landing);const canReturn=!term&&!landing&&(page.startsWith('collection:')||page.startsWith('dept:'))&&departments.some(d=>d.id===active);fullButton.hidden=!(landing||canReturn);fullButton.textContent=landing?'Full catalog':'Back to shelves';fullButton.onclick=landing?()=>config.fullCatalog():()=>{config.navigate('dept:'+active);panel.scrollTop=0;}; if(landing&&shelf.nextElementSibling!==deptPanel)shelf.after(deptPanel);else if(!landing&&deptPanel.nextElementSibling!==shelf)shelf.before(deptPanel);
    if(!term&&(page==='new'||page==='updated')){fullButton.hidden=false;fullButton.textContent='Back to home';fullButton.onclick=()=>{config.navigate('home');panel.scrollTop=0;};}
    const curious=active==='curiosity'&&!term; if(curious){$('pfb2-subtitle').textContent='Discover something remarkable every day.';fullButton.hidden=true;}
    if(typeof pfCuriosity!=='undefined')pfCuriosity.sync(curious,onHome);
    const parent=active==='parent'&&!term;
    if(parent){$('pfb2-title').textContent='Parent Resource Center';$('pfb2-subtitle').textContent='Support learning at home.';fullButton.hidden=true;}
    openParent(parent);
    panel.setAttribute('aria-label',row[1]+' blade');
  }
  function startIntro(replay){
    const intro=$('pfb2-intro');if(!intro||!intro.hidden)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||read(motionKey,'on')==='off';if(reduced&&!replay)return;
    clearTimeout(introFinishTimer);beforeIntro=document.activeElement;intro.classList.remove('exit');intro.hidden=false;document.body.classList.add('pfb2-intro-open');document.querySelector('.wrap').inert=true;$('pfb2-skip').focus({preventScroll:true});pfb4.start({reduced,sound:read(soundKey,'off')==='on'&&!reduced});introTimer=setTimeout(finishIntro,reduced?900:3200);
  }
  function finishIntro(){const intro=$('pfb2-intro');if(!intro||intro.hidden||intro.classList.contains('exit'))return;clearTimeout(introTimer);pfb4.stop();intro.classList.add('exit');pfb4.arrival();introFinishTimer=setTimeout(()=>{intro.hidden=true;intro.classList.remove('exit');document.body.classList.remove('pfb2-intro-open');document.querySelector('.wrap').inert=false;if(beforeIntro?.isConnected&&beforeIntro!==document.body)beforeIntro.focus({preventScroll:true});else document.querySelector('.brand')?.focus({preventScroll:true});},220);}
  // Recovery mode retains the same music department in the classic catalog.
  if(PFB2_LEGACY)document.addEventListener('DOMContentLoaded',()=>{installMusicDepartment();installCatalogTopics();if(typeof render==='function')render();},{once:true});
  return {init,sync,scroll:()=>panel?.scrollTop||0,restoreScroll:y=>{if(panel)panel.scrollTop=Math.max(0,Number(y)||0);}};
})();
