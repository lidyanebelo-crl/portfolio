# Portfólio Luiza Belo

Site estático: não precisa de instalação nem de build. Funciona em qualquer hospedagem de arquivos (GitHub Pages, Netlify, Cloudflare Pages).

## Onde mexer

| Quero mudar... | Arquivo |
|---|---|
| Projetos, categorias (pastas), ferramentas, "O que eu faço" | `js/dados.js` |
| Recortes da colagem da abertura e projeto da etiqueta | `js/dados.js` (`COLAGEM`) |
| Mostrar ou esconder pastas sem projeto | `js/dados.js` (`mostrarPastasVazias`) |
| Currículo | coloque `curriculo.pdf` na raiz; o botão aparece sozinho |
| Cores e fonte | `css/variaveis.css` |
| Abertura e texto do Sobre | `js/app.js` (função `inicio`) |
| Foto | `img/luiza.webp` (vertical, 4:5) |
| Contato (WhatsApp, horário, e-mail, redes, frase) | `js/dados.js` (`CONTATO`) |
| Imagens dos projetos | pasta `img/` (formato .webp) |
| Ícones das ferramentas | pasta `img/ferramentas/` |

## Adicionar um projeto

1. Coloque as imagens em `img/` (capa em 4:3; as outras em 1:1 ou largura total).
2. Em `js/dados.js`, copie o bloco do Enraíza dentro de `PROJS` e troque `id`, `nome`, `cats`, `texto`, `capa` e `imgs`. Em `imgs`, a terceira posição define o formato: `'g'` largura inteira, `'m'` metade no computador (em pares), `'r'` retrato 4:5 (em pares), vazio = quadrado.
3. Texto de no máximo 2 linhas. Se for fictício, comece com "Projeto autoral.". Se for de equipe, diga o seu papel.
4. A grade mostra só os projetos reais (`VAGAS` está em `0`). Pasta sem projeto mostra "Projetos em breve."; para escondê-la, use `mostrarPastasVazias=false`.

## Ver no computador

Abra um terminal nesta pasta e rode `python3 -m http.server`. Depois acesse http://localhost:8000.
Abrir o `index.html` com dois cliques também funciona, mas alguns navegadores não mostram os ícones das ferramentas nesse modo.

## Depois de cada atualização

No `index.html`, troque o número `?v=...` dos arquivos de CSS e JS (por exemplo, pela data do dia). Assim o navegador de quem visita busca a versão nova em vez de usar uma cópia guardada.

## Buscadores (SEO)

- `index.html`: título, descrição, endereço canônico, prévia de compartilhamento (`img/og.jpg`, 1200×630) e dados estruturados da Luiza (`application/ld+json`). Se mudar e-mail, redes ou descrição, atualize ali também.
- `sitemap.xml`: lista de páginas. Atualize a data em `<lastmod>` quando publicar mudanças grandes.
- `robots.txt`: libera todos os buscadores. Só vale na raiz de um domínio, então no endereço `.../portfolio/` ele ainda não é lido.
- Lançamento: apague a linha `<meta name="robots" content="noindex">` do `index.html` e cadastre o site no Google Search Console, enviando o `sitemap.xml`.
