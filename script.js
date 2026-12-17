(() => {
  'use strict';
  const cfg = configuracao, $ = id => document.getElementById(id);
  const safe = value => { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; } };
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const el = (tag, cls, text) => { const n = document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
  const img = (src, alt, width, height, eager, fallback) => { const n = el('img'); n.alt=alt;n.width=width;n.height=height;n.loading=eager?'eager':'lazy';n.decoding='async';if(eager)n.fetchPriority='high';n.addEventListener('error',()=>{n.hidden=true;fallback.hidden=false;},{once:true}); const url=safe(src); if(url)n.src=url;else{n.hidden=true;fallback.hidden=false;}return n; };
  if(/^#[0-9a-f]{6}$/i.test(cfg.loja.cor))document.documentElement.style.setProperty('--accent',cfg.loja.cor);
  document.title=cfg.loja.nome+' | Catálogo de camisas';
  const logo=$('logo');logo.alt=cfg.loja.nome;$('brand-fallback').textContent=cfg.loja.nome;
  logo.addEventListener('error',()=>{logo.hidden=true;$('brand-fallback').hidden=false;},{once:true});
  const logoUrl=safe(cfg.loja.logoCabecalho);if(logoUrl){logo.src=logoUrl;$('favicon').href=logoUrl;}else{logo.hidden=true;$('brand-fallback').hidden=false;}
  for(const key of ['instagram','whatsapp']){const url=safe(cfg.loja[key]);if(url)$(key).href=url;else $(key).hidden=true;}
  const groups=[];const fragment=document.createDocumentFragment();
  for(const [index,liga] of cfg.ligas.entries()){
    const section=el('section','league');section.id=liga.id;const heading=el('h2','sr-only',liga.nome);heading.id=liga.id+'-title';section.setAttribute('aria-labelledby',heading.id);
    const banner=el('div','banner');const fallback=el('span','banner-fallback',liga.nome);fallback.hidden=true;
    const bannerImage=img(liga.bannerDesktop,liga.nome,1080,608,index===0,fallback);
    if(safe(liga.bannerMobile)){const picture=el('picture');const source=el('source');source.media='(max-width: 699px)';source.srcset=safe(liga.bannerMobile);picture.style.cssText='width:100%;height:100%;display:block';picture.append(source,bannerImage);banner.append(picture);}else banner.append(bannerImage);banner.append(fallback);
    const grid=el('div','club-grid');const clubs=[];
    for(const club of liga.clubes){const catalogUrl=safe(club.link);let url=catalogUrl;if(!url&&safe(cfg.loja.whatsapp)){const contact=new URL(cfg.loja.whatsapp);contact.searchParams.set('text','Olá! Gostaria de ver o catálogo de '+club.nome+'.');url=contact.href;}const card=el(url?'a':'div','club');if(url){card.href=url;card.target='_blank';card.rel='noopener noreferrer';card.setAttribute('aria-label',(catalogUrl?'Abrir catálogo de ':'Consultar catálogo de ')+club.nome+' (nova aba)');}
      const crest=el('span','crest');const initials=club.nome.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();const fallback=el('span','crest-fallback',initials);fallback.hidden=true;crest.append(img(club.imagem,'',96,96,false,fallback),fallback);card.append(crest,el('span','club-name',club.nome));grid.append(card);clubs.push({card,name:normalize(club.nome)});
    }
    section.append(heading,banner,grid);fragment.append(section);groups.push({section,clubs,name:normalize(liga.nome)});
  }
  $('ligas').append(fragment);
  const field=$('search'), toggle=$('search-toggle'), panel=$('search-panel');
  function filter(){const q=normalize(field.value);const terms=q.split(' ').filter(Boolean);let total=0;for(const g of groups){let count=0;for(const c of g.clubs){const match=terms.every(term=>(c.name+' '+g.name).includes(term));c.card.hidden=!match;if(match)count++;}g.section.hidden=count===0;total+=count;}$('empty').hidden=total!==0;$('search-status').textContent=q?`${total} ${total===1?'resultado':'resultados'}`:'';}
  function openSearch(){panel.hidden=false;toggle.setAttribute('aria-expanded','true');field.focus();}
  function closeSearch(){field.value='';filter();panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}
  toggle.addEventListener('click',()=>panel.hidden?openSearch():closeSearch());$('search-close').addEventListener('click',closeSearch);field.addEventListener('input',filter);field.addEventListener('keydown',e=>{if(e.key==='Enter')field.blur();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeSearch();});
})();
