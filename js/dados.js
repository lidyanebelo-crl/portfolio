// ===== CONTEÚDO DO SITE: edite aqui =====
// Categorias (pastas): id vira o endereço (#identidade-visual), cor é uma das 4 da marca.
// Projetos: texto com no máximo 2 linhas; capa 4:3; imgs = [arquivo sem .webp, descrição, 'g' = largura total].
// Projeto fictício: comece o texto com "Projeto autoral.". Trabalho de equipe: diga o papel da Luiza.
const CATS=[
 {id:'identidade-visual',nome:'Identidade visual',cor:'rosa'},
 {id:'estamparia',nome:'Estamparia',cor:'limao'},
 {id:'banners-digitais',nome:'Banners digitais',cor:'marinho'},
 {id:'social-media',nome:'Social media',cor:'claro'}];
const FERR=[['ai','Adobe Illustrator'],['ps','Adobe Photoshop'],['cv','Canva'],['cc','CapCut']];
const FACO=['Identidade visual','Estamparia','Banners digitais','Social media']; // cápsulas do bloco "O que eu faço"
// texto: no máximo 2 linhas. capa: 4:3. imgs: [arquivo, descrição, 'g' = largura total]
const PROJS=[
 {id:'ecej25',nome:'ECEJ 25: Farol da Mudança',cats:['identidade-visual'],texto:'Identidade visual do Encontro Cearense de Empresas Juniores. Criei a marca, os materiais do evento, os produtos da lojinha e o social media.',capa:'ecej-capa',imgs:[
  // 'g' = largura inteira; 'm' = metade no computador e inteira no celular (vai em pares); 'r' = retrato 4:5 (vai em pares); sem nada = quadrado
  ['ecej-keyvisual','Peça principal: farol com facho de luz amarelo e a marca ecej25 Farol da Mudança','g'],
  ['ecej-logo','Logo oficial ecej25 e logo completa com Farol da Mudança, em branco sobre azul','g'],
  ['ecej-cores','Paleta: Amarelo Brilho, Laranja Farol, Azul Alto-Mar, Bege Areia, Azul Navegante e Azul Céu','m'],
  ['ecej-elementos','Elementos principais: barco, bússola, leme e farol em textura de gravura','m'],
  ['ecej-backdrop','Backdrop do evento com o farol e a marca, com participantes tirando foto','g'],
  ['ecej-palco','Telão do palco com o farol e a marca ECEJ 25 Farol da Mudança','g'],
  ['ecej-cracha','Crachá de congressista com tirante, nas cores azul, amarelo e laranja','r'],
  ['ecej-tirante','Tirantes vermelhos e azuis com a marca ecej25 e ícones de farol e leme','r'],
  ['ecej-camisa-azul','Costas de camiseta azul com a arte Siga a luz, Seja o farol','g'],
  ['ecej-camisa-navegar','Mockup de camiseta azul-marinho com a arte Vai navegar ou continuar perdido?','g'],
  ['ecej-camisa-farol','Mockup de camiseta creme com farol e a frase Acenda o farol repetida','g'],
  ['ecej-bone','Boné bege com o farol bordado em azul e laranja','r'],
  ['ecej-ecobag','Ecobag com farol, barco e as frases Siga a luz, Sinta o brilho, Seja o farol','r']]},
 {id:'enraiza',nome:'Enraíza Café',cats:['identidade-visual'],texto:'Projeto autoral. Cafeteria pensada como espaço afetivo, com um símbolo de duas mãos cuidando de um grão.',capa:'enraiza-capa',imgs:[
  ['enraiza-logo','Logo da Enraíza, café artesanal e afetivo, sobre espuma de café','g'],
  ['enraiza-simbolo','Símbolo com duas mãos segurando um grão de café'],
  ['enraiza-copo','Copo verde de café latte com a marca Enraíza'],
  ['enraiza-embalagens','Sacola, copos e embalagem de pão da Enraíza sobre uma mesa','g'],
  ['enraiza-guardanapo','Papel de bandeja com a marca repetida, sob um pão doce'],
  ['enraiza-pacote','Pacote de papel com a frase pra comer quentinho'],
  ['enraiza-cores','Paleta da marca: vermelho, marrom, creme e verde','g'],
  ['enraiza-farda','Camisetas verdes da equipe e pano com estampa do símbolo'],
  ['enraiza-sacola','Arte da sacola com a frase pra levar e ilustração de café'],
  ['enraiza-fachada','Fachada da cafeteria com a marca aplicada nas vitrines','g']]}];
const VAGAS=0; // blocos vazios "Nome do projeto" por categoria (0 = só os projetos reais)
// Colagem da abertura: 4 recortes (imagens quadradas ficam melhores), na ordem:
// 1 grande à esquerda, 2 em cima à direita, 3 embaixo no meio, 4 embaixo à direita.
// [arquivo em img/ sem .webp, descrição]. A etiqueta leva ao projeto indicado em "projeto".
const COLAGEM={projeto:'enraiza',pecas:[
 ['enraiza-sacola','Arte da sacola Pra levar, da Enraíza'],
 ['enraiza-copo','Copo de café da Enraíza'],
 ['enraiza-simbolo','Símbolo da Enraíza: duas mãos segurando um grão'],
 ['enraiza-farda','Camisetas da equipe da Enraíza']]};
// Contato (rodapé). Rede sem link fica escondida até o link ser preenchido.
const CONTATO={
 frase:'Disponível para freelas e vagas.',
 whatsapp:'(85) 98413-6943',
 horario:'Segunda a sexta, até 19h',
 email:'lidyane.belo@gmail.com',
 redes:[
  ['instagram','Instagram','@luizabelodesign','https://www.instagram.com/luizabelodesign/'],
  ['linkedin','LinkedIn','luizabeloo','https://www.linkedin.com/in/luizabeloo/'],
  ['behance','Behance','',''] // link a preencher
 ]};
// true: mostra todas as pastas. false: pastas sem nenhum projeto somem da página inicial e das abas.
const mostrarPastasVazias=true;
