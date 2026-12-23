# Briefing: portfólio Luiza Belo

Site estático neste repositório, publicado pelo GitHub Pages a partir da branch `main`. Conteúdo em `js/dados.js`, cores e fonte em `css/variaveis.css`; o README explica onde editar cada coisa. A prévia original (`portfolio-luiza-belo.html`) foi a referência visual da primeira versão.

## Decisões da Luiza

- Públicos: recrutadores e clientes freela, com o mesmo peso.
- Conceito de fichário: pastas coloridas com etiqueta curva e objetos saindo de dentro.
- Página inicial única, nesta ordem: abertura, pastas de trabalhos, sobre, contato. Os trabalhos vêm antes da apresentação pessoal.
- Abertura em colagem, sem ser uma apresentação pessoal: à esquerda o h1 "Marcas, estampas e imagens com afeto" (provisório, "com afeto" num bloco marinho) e os botões "Ver trabalhos" e "Falar comigo"; à direita, 4 recortes de projetos como adesivos, definidos em `COLAGEM` no `js/dados.js` (por enquanto sacola, copo, símbolo e camisetas da Enraíza), com etiqueta que leva ao projeto ("Enraíza · projeto autoral"). Abaixo, faixa rosa correndo com as áreas separadas pelo asterisco (parada com animações reduzidas). As pastas continuam na primeira tela.
- O significado do asterisco não é explicado no site; fica para o Instagram. As pastas começam na primeira tela, inclusive no celular.
- Menu: Trabalhos, Sobre, Contato. O logo leva ao topo.
- Sobre: foto da Luiza na moldura com clipe (`img/luiza.webp`), já que o sobre fica embaixo, perto do contato. Título "Oi, eu sou a Luiza" em uma linha, depois "O que eu faço" (no lugar de interesses) e "Habilidades técnicas".
- Botão "Baixar currículo" aparece só se existir `curriculo.pdf` na raiz do site.
- Banners digitais (antes "Direção de arte"): banners para sites de empresas. Não chamar de landing page nem web design, porque o site não foi criado pela Luiza.
- Estamparia é estampa de camisa: a página da pasta é uma grade de projetos comum, sem a estampa de exemplo com controle de escala.
- Pastas sem capas de projetos.
- Categorias com grade regular, capas do mesmo tamanho.
- Página de projeto: nome, texto de até 2 linhas e muito espaço para aplicações. Voltar só com seta.
- Contato no estilo da referência: título "Fale comigo", a linha "Disponível para freelas e vagas.", botões WhatsApp e E-mail; listas "Contato" (WhatsApp (85) 98413-6943, e-mail, segunda a sexta até 19h) e "Redes sociais" (Instagram @luizabelodesign, LinkedIn, Behance); logo grande no fim. Dados em `CONTATO` no `js/dados.js`.
- `mostrarPastasVazias` em `js/dados.js`: true mostra todas as pastas; false esconde as que não têm projeto.
- Sem blocos vazios "Nome do projeto" (`VAGAS=0`): a grade mostra só projetos reais; pasta vazia mostra "Projetos em breve.".
- Página de projeto com formatos variados: `'g'` largura inteira, `'m'` metade no computador, `'r'` retrato 4:5. Fotos com destaque, sem mockups de fundo branco.
- Marca (extraída do arquivo "marca pessoal.ai"):
  - Cores: rosa #DB1374, limão #D3DC64, claro #EFF6EC, marinho #004767.
  - Fonte: Josefin Sans (Google Fonts).
  - Atributos: jovial, acessível, divertida, autêntica.
  - Símbolo: asterisco.
  - Logos em SVG: empilhado, empilhado sem descritor e horizontal.

## Falta definir

- [x] Enraíza: capa e 10 aplicações na pasta `img` (símbolo e copo estão em baixa resolução)
- [x] ECEJ 25: Farol da Mudança (identidade visual real, da FEJECE): manual (peça principal, logo, cores, elementos), evento, camisas, boné e ecobag
- [ ] Outros projetos de cada pasta
- [ ] Ícones das ferramentas em vetor (os atuais são recortes provisórios)
- [ ] Currículo em PDF (`curriculo.pdf` na raiz)
- [x] E-mail (lidyane.belo@gmail.com), LinkedIn, WhatsApp e Instagram
- [ ] Link do Behance (a entrada fica escondida até o link ser preenchido)
- [x] Autorização: trabalhos da empresa onde trabalhou e da empresa júnior podem ir para o portfólio
- [x] Endereço: GitHub Pages (domínio próprio pode vir depois)
- [ ] No lançamento: apagar a linha `noindex` do `index.html`
- [ ] No lançamento: cadastrar no Google Search Console e enviar o `sitemap.xml`
- [ ] Domínio próprio, para o `robots.txt` passar a valer (no GitHub Pages em `/portfolio/` ele não é lido)

## Regras para o código

- Contraste: branco sobre rosa; marinho sobre limão e claro; claro ou limão sobre marinho. Nunca texto marinho sobre rosa, nem rosa sobre marinho.
- Cores e fontes em variáveis globais; projetos e categorias em arquivo de dados.
- Não inventar clientes, depoimentos, números ou prêmios.
- Projeto fictício sempre identificado como "Projeto autoral".
- Em trabalho de equipe, o papel da Luiza aparece com clareza.
- Manter teclado, contraste, celular e animações reduzidas funcionando.
- Publicação: GitHub Pages pela branch `main`. Atualizar (git pull) antes de editar.
