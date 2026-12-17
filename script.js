(() => {
  'use strict';
  const cfg=configuracao, $=id=>document.getElementById(id);
  const safe=value=>{try{const u=new URL(value);return u.protocol==='https:'?u.href:'';}catch{return '';}};
  const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const aliases={'flamengo':'fla mengao','corinthians':'timao sccp','palmeiras':'verdao sep','vasco':'vascao crvg','sao paulo':'spfc tricolor','manchester united':'man utd manu mufc','manchester city':'man city mcfc','liverpool':'lfc','real madrid':'real rm','barcelona':'barca fcb','paris saint germain':'psg','psg':'paris saint germain','bayern de munique':'bayern munich fcb','borussia dortmund':'bvb','inter de milao':'inter internazionale','atletico mineiro':'galo cam','botafogo':'fogao','fluminense':'flu','gremio':'imortal','internacional':'inter colorado','brasil':'selecao brasileira','atletico de madrid':'atleti','olympique de marseille':'om marselha','juventus':'juve','sporting cp':'sporting lisboa','fc porto':'porto','newcastle united':'newcastle','tottenham':'spurs','athletico paranaense':'furacao cap','cruzeiro':'raposa','boca juniors':'boca','river plate':'river'};
  if(/^#[0-9a-f]{6}$/i.test(cfg.loja.cor))document.documentElement.style.setProperty('--accent',cfg.loja.cor);
  document.title=cfg.loja.nome+' | Catálogo de camisas';
  const logo=$('logo');logo.alt=cfg.loja.nome;$('brand-fallback').textContent=cfg.loja.nome;
  const logoUrl=safe(cfg.loja.logoCabecalho);if(logoUrl){if(logo.src!==logoUrl)logo.src=logoUrl;$('favicon').href=logoUrl;}
  for(const key of ['instagram','whatsapp']){const url=safe(cfg.loja[key]);for(const id of [key,'menu-'+key]){if(url)$(id).href=url;else $(id).hidden=true;}}
  // Content is present in the HTML even when JavaScript is unavailable.
  function fallback(img,alt){const fail=()=>{img.hidden=true;alt.hidden=false;};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail();}
  fallback(logo,$('brand-fallback'));
  for(const img of document.querySelectorAll('.banner img,.crest img'))fallback(img,img.parentElement.querySelector('.banner-fallback,.crest-fallback'));
  const groups=[...document.querySelectorAll('.league')].map(section=>({section,name:normalize(section.dataset.name),clubs:[...section.querySelectorAll('.club')].map(card=>{const name=normalize(card.querySelector('.club-name').textContent);return {card,name:name+' '+(aliases[name]||'')};})}));
  const field=$('search'),toggle=$('search-toggle'),panel=$('search-panel'),menu=$('main-menu'),menuToggle=$('menu-toggle'),topButton=$('back-top'),header=document.querySelector('.header');
  const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  let beforeSearch=0,queued=false,dialogFallback=false;
  function updateHeader(){document.documentElement.style.setProperty('--header-height',header.offsetHeight+'px');}
  if('ResizeObserver' in window)new ResizeObserver(updateHeader).observe(header);else window.addEventListener('resize',updateHeader);updateHeader();
  function filter(){const q=normalize(field.value),terms=q.split(' ').filter(Boolean);let total=0;for(const g of groups){let count=0;for(const c of g.clubs){const match=terms.every(term=>(c.name+' '+g.name).includes(term));c.card.hidden=!match;if(match)count++;}g.section.hidden=count===0;total+=count;}document.body.classList.toggle('searching',!!q);$('empty').hidden=total!==0;$('search-status').textContent=q?`${total} ${total===1?'resultado':'resultados'}`:'';}
  function finishMenu(){document.body.classList.remove('menu-open');menuToggle.setAttribute('aria-expanded','false');}
  function closeMenu(){if(!menu.open)return;if(dialogFallback){menu.removeAttribute('open');finishMenu();}else menu.close();}
  function openSearch(){closeMenu();beforeSearch=window.scrollY;panel.hidden=false;toggle.setAttribute('aria-expanded','true');updateHeader();updateScroll();field.focus({preventScroll:true});}
  function closeSearch(restoreFocus=true,restoreScroll=true){if(panel.hidden)return;field.value='';filter();panel.hidden=true;toggle.setAttribute('aria-expanded','false');updateHeader();updateScroll();if(restoreFocus)toggle.focus({preventScroll:true});if(restoreScroll)window.scrollTo({top:beforeSearch,behavior:'auto'});}
  toggle.addEventListener('click',()=>panel.hidden?openSearch():closeSearch());$('search-close').addEventListener('click',()=>closeSearch());field.addEventListener('input',()=>{filter();updateHeader();window.scrollTo({top:0,behavior:'auto'});});field.addEventListener('keydown',e=>{if(e.key==='Enter')field.blur();});
  function goTo(id){closeSearch(false,false);closeMenu();updateHeader();if(id==='inicio')window.scrollTo({top:0,behavior:motion()});else {const target=$(id);if(target)target.scrollIntoView({behavior:motion(),block:'start'});}}
  function openMenu(){closeSearch(false);if(typeof menu.showModal==='function'){menu.showModal();}else{dialogFallback=true;menu.setAttribute('open','');}document.body.classList.add('menu-open');menuToggle.setAttribute('aria-expanded','true');$('menu-close').focus();}
  menuToggle.addEventListener('click',openMenu);$('menu-close').addEventListener('click',closeMenu);menu.addEventListener('close',finishMenu);menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu();}});
  $('menu-search').addEventListener('click',()=>{closeMenu();requestAnimationFrame(openSearch);});
  menu.addEventListener('click',e=>{const link=e.target.closest('[data-league],[data-home]');if(!link)return;e.preventDefault();goTo(link.dataset.league||'inicio');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(menu.open&&dialogFallback)closeMenu();else if(!panel.hidden)closeSearch();}});
  const menuLinks=[...menu.querySelectorAll('[data-league],[data-home]')];
  function updateScroll(){queued=false;topButton.hidden=window.scrollY<500||!panel.hidden;let current='inicio';if(window.scrollY>60&&!document.body.classList.contains('searching'))for(const g of groups){if(g.section.getBoundingClientRect().top<=header.offsetHeight+24)current=g.section.id;}for(const link of menuLinks){if((link.dataset.league||'inicio')===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}},{passive:true});topButton.addEventListener('click',()=>goTo('inicio'));updateScroll();
  document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();goTo('inicio');});
})();
