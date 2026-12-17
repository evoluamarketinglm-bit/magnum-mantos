"""Gera o conteúdo estático a partir de configuracao.js. Python 3, sem dependências."""
import json, html, re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode
root=Path(__file__).resolve().parent
cfg=json.loads((root/'configuracao.js').read_text().split('const configuracao = ',1)[1].strip().rstrip(';'))
E=lambda x:html.escape(str(x),quote=True)
def safe(u):
    return u if isinstance(u,str) and urlsplit(u).scheme=='https' and urlsplit(u).netloc else ''
def transformed(url,w):
    p=urlsplit(url); q=dict(parse_qsl(p.query,keep_blank_values=True)); q['tr']=f'w-{w},c-at_max,q-85'; return urlunsplit(p._replace(query=urlencode(q)))
def replace_block(s,name,body):
    return re.sub(r'<!-- '+name+r':start -->.*?<!-- '+name+r':end -->',lambda _:f'<!-- {name}:start -->\n{body}\n<!-- {name}:end -->',s,flags=re.S)
marks={'brasileirao':'BR','selecoes':'INT','la-liga':'ES','premier-league':'ENG','serie-a':'IT','bundesliga':'DE','ligue-1':'FR','times-da-america':'AM','resto-do-mundo':'MUN'}
sections=[]; menu=[]
for i,g in enumerate(cfg['ligas']):
    id=E(g['id']); name=E(g['nome']); title=E(g.get('menuNome',g['nome'])); url=safe(g['bannerDesktop']); attrs=''
    if urlsplit(url).hostname=='ik.imagekit.io':
        attrs=' srcset="'+E(', '.join(f'{transformed(url,w)} {w}w' for w in [480,768,1080,1804]))+'" sizes="(min-width:1080px) 1056px, calc(100vw - 8px)"'
    banner=f'<img src="{E(url)}"{attrs} alt="{name}" width="1804" height="872" loading="{"eager" if i==0 else "lazy"}" decoding="async"'+(' fetchpriority="high"' if i==0 else '')+'>'
    cards=[]
    for c in g['clubes']:
        cname=E(c['nome']); link=safe(c['link']); contact=not link
        if not link:
            p=urlsplit(cfg['loja']['whatsapp']); q=dict(parse_qsl(p.query,keep_blank_values=True)); q['text']='Olá! Gostaria de ver o catálogo de '+c['nome']+'.'; link=urlunsplit(p._replace(query=urlencode(q)))
        initials=E(''.join(x[0] for x in c['nome'].split()[:2]).upper())
        cards.append(f'<a class="club" href="{E(link)}" target="_blank" rel="noopener noreferrer" aria-label="{"Consultar" if contact else "Abrir"} catálogo de {cname} (nova aba)"><span class="crest"><span class="crest-fallback" hidden>{initials}</span><img src="{E(safe(c["imagem"]))}" alt="" width="96" height="96" loading="lazy" decoding="async"></span><span class="club-name">{cname}</span></a>')
    sections.append(f'<section class="league" id="{id}" aria-labelledby="{id}-title" data-name="{name} {title}"><h2 class="league-title" id="{id}-title">{title}</h2><div class="banner">{banner}<span class="banner-fallback" hidden>{name}</span></div><div class="club-grid">\n'+'\n'.join(cards)+'\n</div></section>')
    menu.append(f'<a class="menu-link" href="#{id}" data-league="{id}"><span class="league-mark" aria-hidden="true">{marks.get(g.get("slug"),"•")}</span><span class="menu-text">{title}</span><span class="chevron" aria-hidden="true">›</span></a>')
s=(root/'index.html').read_text(); s=replace_block(s,'ligas','\n'.join(sections));s=replace_block(s,'menu','\n'.join(menu));(root/'index.html').write_text(s)
print(f'{len(sections)} ligas, {sum(len(g["clubes"]) for g in cfg["ligas"])} clubes')
