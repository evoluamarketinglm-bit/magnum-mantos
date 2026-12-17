# Magnum Mantos — catálogo estático

Site pronto para publicar como HTML/CSS/JS puro. Envie **todos os arquivos da raiz** para um repositório novo no GitHub e importe na Vercel (framework Other, sem comando de build, diretório de saída padrão/raiz). Também funciona em hospedagem estática comum. Não requer Supabase, npm ou banco de dados.

- `configuracao.js`: nome, logo, cor, redes sociais, banners, escudos e links de cada clube.
- `index.html`: estrutura, metadados de compartilhamento e rodapé.
- `style.css`: layout responsivo, quatro colunas mobile e oito desktop.
- `script.js`: montagem das grades, pesquisa por liga/clube sem acentos, fallback de imagem e links.

Os nove grupos de futebol e seus 189 registros foram copiados da configuração GORDON 74 STORE. Os cinco clubes sem link original (Genoa, Montpellier, Nantes, Brest e FC Dallas) aparecem normalmente, sem distinção visual; o clique abre o WhatsApp da loja com uma mensagem de consulta ao catálogo do clube. Não foram incluídos NBA, pronta entrega, tênis, chuteiras, outras coleções ou banner principal. Os links e imagens continuam externos, portanto a disponibilidade depende dos provedores originais. Nenhum catálogo externo foi copiado, apenas os endereços originais. Ao trocar a marca em configuracao.js, atualize também os metadados e nome alternativo em index.html.
