# Magnum Mantos — catálogo estático

Site pronto para publicar como HTML/CSS/JS puro. Envie **todos os arquivos da raiz** para um repositório novo no GitHub e importe na Vercel (framework Other, sem comando de build, diretório de saída padrão/raiz). Também funciona em hospedagem estática comum. Não requer Supabase, npm ou banco de dados.

- `configuracao.js`: nome, logo, cor, redes sociais, banners, escudos e links de cada clube.
- `index.html`: estrutura, metadados de compartilhamento e rodapé.
- `style.css`: layout responsivo, quatro colunas mobile e oito desktop.
- `script.js`: montagem das grades, pesquisa por liga/clube sem acentos, fallback de imagem e links.

Os nove grupos de futebol e seus 189 registros foram copiados da configuração GORDON 74 STORE. Os cinco clubes sem link original (Genoa, Montpellier, Nantes, Brest e FC Dallas) aparecem normalmente, sem distinção visual; o clique abre o WhatsApp da loja com uma mensagem de consulta ao catálogo do clube. Não foram incluídos NBA, pronta entrega, tênis, chuteiras, outras coleções ou banner principal. Os links e imagens continuam externos, portanto a disponibilidade depende dos provedores originais. Nenhum catálogo externo foi copiado, apenas os endereços originais. Ao trocar a marca em configuracao.js, atualize também os metadados e nome alternativo em index.html.

## Atualização — banners FUTSITE e menu principal
Os nove banners horizontais vieram do CSV exportado do Supabase. O Brasileirão aparece primeiro, seguido de Seleções, La Liga, Premier League, Serie A, Bundesliga, Ligue 1, Times da América e Resto do Mundo. Os links e escudos originais não foram alterados. O menu lateral permite navegar diretamente às seções; a lupa aceita alguns apelidos e abreviações comuns. Banners responsivos usam variantes de largura do ImageKit e mantêm a proporção 1804 × 872. O botão de voltar ao topo aparece após a rolagem. Testes de interface local com imagens simuladas passaram em 320, 375, 390, 430, 768 e 1280 px; disponibilidade externa e visual real dos banners não foram verificados.

## V3 — mobile e navegação
- Cabeçalho fixo, logo ampliada, ícones de 44 px, linha verde discreta e área segura do iPhone.
- Grade de 4 colunas até 599 px, 6 até 899 px e 8 a partir de 900 px. Banners FUTSITE sem recorte e com margem mobile de 4 px; os 189 registros e destinos da V2 foram mantidos.
- Menu lateral com abreviações de regiões/ligas (não são logos oficiais), busca e destaque da seção atual. Busca exibe apenas escudos e títulos de grupos, sem banners; fechar restaura a posição anterior.
- HTML estático com os catálogos disponíveis mesmo sem JavaScript; imagens tardias usam carregamento nativo, dimensões reservadas e fallback. Inter via Google Fonts com fallback local. Rodapé com o arquivo original padrão da marca do MAIN FUTSITE.
- Para editar os dados dos clubes e banners, altere configuracao.js e execute `python gerar.py` antes de publicar (Python 3, sem dependências). Para trocar a marca, atualize também logo, links sociais e metadados no HTML; os dados de contato do fallback dos clubes são gerados pelo script. A publicação não requer Python ou build.
- Validação V3: os 189 registros, 9 banners e destinos foram comparados com a configuração V2. Testes Chromium com HTML/CSS/JS incorporados e imagens simuladas passaram em 320, 375, 390, 430, 768 e 1280 px; também foi conferido o catálogo sem JavaScript. Não foi possível navegar ao arquivo ou host de teste diretamente devido à política do ambiente; não foram verificados Safari real, fontes externas, banners reais ou álbuns externos em produção.

## V4 — visual de catálogo de varejo
Cabeçalho compacto, sem introdução visual; banners sem cantos arredondados; grade contínua branca com divisórias finas, sem caixas cinza individuais. Fundo geral preto e detalhes verdes. Mantidos os 189 destinos, menu e pesquisa. Testes locais Chromium nas seis larguras com imagens simuladas; referência visual enviada não estava legível no ambiente e imagens externas não foram conferidas.

## V5 — tema preto e verde
Grade escura com cards individuais grafite, nomes brancos em caixa alta, divisória verde fina e última linha centralizada, conforme referência visual. Sem siglas ou marcadores de país no menu: nomes completos dos campeonatos. Mantidos 4/6/8 escudos por linha, nove banners FUTSITE, 189 clubes e respectivos links.

Validação V5: Chromium em 320, 375, 390, 430, 768 e 1280 px, sem rolagem horizontal, com menu e pesquisa funcionando e número de colunas conferido; imagens simuladas. Os links externos não foram testados em produção.
