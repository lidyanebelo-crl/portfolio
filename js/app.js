// Montagem das páginas. O conteúdo fica em dados.js.
{
const $=s=>document.querySelector(s),m=$('#m'),u=(i,s='')=>`<svg aria-hidden="true" viewBox="${i=='flor'?'0 0 100 100':'0 0 57.81 59.05'}" ${s}><use href="#${i}"/></svg>`;
const PAR={rosa:['claro','rosa'],limao:['claro','rosa'],marinho:['claro','marinho'],claro:['rosa','claro']};
const arte=(cor,rot,nome)=>{const[a,b]=PAR[cor];return`<div class="art" role="img" aria-label="${rot}" style="--a:var(--${a});--b:var(--${b})">${nome?`<strong>${nome}</strong>`:u('asterisco')}</div>`};
const lista=c=>{const ps=PROJS.filter(p=>p.cats.includes(c.id));return Array.from({length:Math.max(VAGAS,ps.length)},(_,i)=>ps[i])};
const cat=id=>CATS.find(c=>c.id==id);

const seta='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>';
const O=(w,h,hh,g,x)=>`<svg viewBox="0 0 ${w} ${h}" style="--hh:${hh}%;--g:${g}deg">${x}</svg>`,R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="var(--${f})"/>`,U=(id,x,y,w,h,c)=>`<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(--${c})"/>`;
// tecido com borda picotada e estampa
const pano=(f,a,b)=>{const n=12,k=10,P=[];for(let i=0;i<n*2;i++)P.push([i*k/1,i%2?0:5]);for(let i=0;i<n*2+4;i++)P.push([i%2?240:235,i*k]);for(let i=n*2;i>0;i--)P.push([i*k,i%2?280:275]);for(let i=n*2+4;i>0;i--)P.push([i%2?0:5,i*k]);
 return`<path d="M${P.map(p=>p.join(' ')).join('L')}Z" fill="var(--${f})"/>`+[0,1,2,3].map(y=>[0,1,2].map(x=>U((x+y)%2?'asterisco':'flor',16+x*72,14+y*66,(x+y)%2?46:60,(x+y)%2?46:60,(x+y)%2?b:a)).join('')).join('')};
const OBJ=[
 O(170,260,96,-7,R(0,0,170,260,'marinho',8)+U('asterisco',45,44,80,80,'limao'))+O(300,190,78,5,R(0,0,300,190,'claro',6)+U('empilhado',62,26,176,118,'rosa')+'<path d="M232 34V-14a11 11 0 0 1 22 0V44a17 17 0 0 1-34 0V-4" stroke="var(--marinho)" stroke-width="5" stroke-linecap="round"/>'),
 O(240,280,82,6,pano('marinho','limao','claro'))+O(240,280,98,-5,pano('claro','rosa','marinho')),
 O(220,260,96,-6,R(0,0,220,260,'claro',4)+R(16,16,188,178,'rosa')+'<circle cx="140" cy="84" r="44" fill="var(--limao)"/><path d="M16 194V150q50-46 96-8t92-16v68Z" fill="var(--marinho)"/>')+O(210,250,86,4,['marinho','rosa','claro'].map((c,i)=>`<g transform="rotate(${-16+i*16} 105 260)">${R(62,0,86,250,'claro',6)+R(62,0,86,96,c,6)}<path d="M74 122h40M74 138h26" stroke="var(--marinho)" stroke-width="5"/>${c=='claro'?'<path d="M62 96h86" stroke="var(--marinho)" stroke-width="2"/>':''}</g>`).join('')),
 O(150,270,98,-5,R(0,0,150,270,'claro',20)+R(9,9,132,252,'limao',13)+'<circle cx="28" cy="31" r="10" fill="var(--rosa)"/><path d="M46 31h52" stroke="var(--marinho)" stroke-width="6" stroke-linecap="round"/>'+R(9,52,132,132,'rosa')+U('flor',26,69,98,98,'claro'))+O(190,150,64,6,'<path d="M22 0H168a22 22 0 0 1 22 22V88a22 22 0 0 1-22 22H76L40 148V110H22A22 22 0 0 1 0 88V22A22 22 0 0 1 22 0Z" fill="var(--rosa)"/><path d="M95 88C40 52 62 20 82 26q10 3 13 13 3-10 13-13c20-6 42 26-13 62Z" fill="var(--claro)"/>')];
// pastas visíveis: com mostrarPastasVazias=false, somem as que não têm projeto
const visiveis=()=>CATS.filter(c=>mostrarPastasVazias||PROJS.some(p=>p.cats.includes(c.id)));
// currículo: o botão só aparece se o arquivo curriculo.pdf existir na raiz do site
const CV='curriculo.pdf';
const temCV=location.protocol.startsWith('http')?fetch(CV,{method:'HEAD',cache:'no-store'}).then(r=>r.ok&&!/text\/html/.test(r.headers.get('content-type')||'')).catch(()=>false):Promise.resolve(false);
const botaoCV=()=>temCV.then(ok=>{const b=$('#cv');if(ok&&b)b.innerHTML=`<a class="botao" href="${CV}" download>Baixar currículo</a>`});
const pastas=()=>`<div class="pilha" id="pastas">${visiveis().map((c,i)=>`<a class="pasta" data-c="${c.cor}" href="#${c.id}"><span class="verso"></span><span class="folha"></span><span class="obj ${i<2?'d':'e'}" aria-hidden="true">${OBJ[CATS.indexOf(c)]}</span><span class="frente"><h2 style="--l:${['4vw','20vw','44vw','62vw'][i]};--lm:${['2vw','9vw','calc(94vw - 226px)','calc(98vw - 236px)'][i]}">${c.nome}${seta}</h2></span></a>`).join('')}</div>`;
// etiqueta da colagem: nome do projeto; projetos fictícios aparecem como "projeto autoral"
const etiqueta=()=>{const p=PROJS.find(p=>p.id==COLAGEM.projeto);return p?`<a class="tag" href="#projeto-${p.id}">${p.nome} · ${/^projeto autoral/i.test(p.texto)?'projeto autoral':'ver projeto'}${seta}</a>`:''};
const inicio=()=>`<section class="abre w" id="inicio"><div class="abre-txt"><h1>Marcas, estampas e imagens <span class="dest">com afeto</span></h1>
<div class="cta"><a class="c1" href="#trabalhos">Ver trabalhos</a><a class="c2" href="#contato">Falar comigo</a></div></div>
<div class="cola">${u('asterisco','class="c-ast"')}${COLAGEM.pecas.slice(0,4).map((x,i)=>`<img class="st s${i+1}" src="img/${x[0]}.webp" alt="${x[1]}" width="400" height="400">`).join('')}<svg class="c-clipe" viewBox="215 -30 44 96" aria-hidden="true"><path d="M232 34V-14a11 11 0 0 1 22 0V44a17 17 0 0 1-34 0V-4"/></svg>${u('flor','class="c-flor"')}${etiqueta()}</div></section>
<div class="faixa-w" aria-hidden="true"><div class="faixa"><div class="trilho">${[0,1].map(()=>`<span>${FACO.map(x=>`${x}${u('asterisco')}`).join('')}</span>`).join('')}</div></div></div>
${pastas()}
<section class="sob w" id="sobre"><div class="ft"><div class="moldura"><img class="foto" src="img/luiza.webp" alt="Foto de Luiza Belo" width="800" height="1000" loading="lazy"></div><svg class="clipe" viewBox="215 -30 44 96" aria-hidden="true"><path d="M232 34V-14a11 11 0 0 1 22 0V44a17 17 0 0 1-34 0V-4"/></svg>${u('flor','class="selo"')}</div><div><h2 class="big ola">Oi, eu sou a Luiza</h2>
<p>Sou designer gráfica de Fortaleza e estudo Design na Universidade Federal do Ceará. Trabalho com branding, estamparia e peças digitais.</p>
<div class="hab">${u('asterisco')}<h3>O que eu faço</h3><div class="pil">${FACO.map(x=>`<span>${x}</span>`).join('')}</div>${u('asterisco')}<h3>Habilidades técnicas</h3><div class="ico">${FERR.map(f=>`<i class="${f[0]}" role="img" aria-label="${f[1]}" title="${f[1]}"></i>`).join('')}</div></div><div id="cv"></div></div></section>`;

const categoria=c=>`<section class="cab w"><h1 class="big" style="font-size:clamp(42px,7vw,104px)">${c.nome}</h1></section>${lista(c).length?'':'<p class="embreve w">Projetos em breve.</p>'}<section class="grade w">${lista(c).map(p=>p?`<a href="#projeto-${p.id}"><div class="m"><img src="img/${p.capa}.webp" alt="" width="1213" height="910" loading="lazy" decoding="async"></div><h3>${p.nome}</h3></a>`:`<div><div class="m">${arte(c.cor,'Espaço para a capa')}</div><h3>Nome do projeto</h3></div>`).join('')}</section>`;

const projeto=p=>{const c=cat(p.cats[0]);return`<section class="topo w"><a class="volta" href="#${c.id}" aria-label="Voltar para ${c.nome}">${seta}</a><h1>${p.nome}</h1><p>${p.texto}</p></section>
<section class="apl w">${p.imgs.map((x,i)=>`<img class="${x[2]||''}" src="img/${x[0]}.webp" alt="${x[1]}"${i>1?' loading="lazy"':''}>`).join('')}</section>`};

// seções da página inicial: o logo leva ao topo; os links do menu rolam até a seção
const BASE=document.title; // título da página inicial (vem do index.html)
const SEC={inicio:0,trabalhos:'#pastas',sobre:'#sobre',contato:'#contato'};
const vai=(h,suave)=>{const y=h=='inicio'?0:h=='trabalhos'?$('#pastas').getBoundingClientRect().top+scrollY+60:$(SEC[h]).getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:suave&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})};
const desenha=()=>{let h=decodeURIComponent(location.hash.slice(1)),c=cat(h),p=h.startsWith('projeto-')&&PROJS.find(p=>'projeto-'+p.id==h);
 const ativa=c||(p&&cat(p.cats[0]));
 document.body.dataset.p=ativa?'trabalho':'home';document.body.dataset.c=ativa?ativa.cor:'limao';
 m.innerHTML=c?categoria(c):p?projeto(p):inicio();
 document.title=c?`${c.nome} · Luiza Belo`:p?`${p.nome} · Luiza Belo`:BASE;
 const ab=$('#abas');ab.hidden=!ativa;ab.innerHTML=visiveis().map(x=>`<a href="#${x.id}" data-c="${x.cor}" ${x==ativa?'aria-current="page"':''}>${x.nome}</a>`).join('');
 const at=ab.querySelector('[aria-current]');if(at)ab.scrollLeft=at.offsetLeft-20;
 if(!ativa)botaoCV();
 scrollTo(0,0);if(!ativa&&h in SEC)vai(h)};
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;
 const r=a.getBoundingClientRect(),x=e.clientX||r.x+r.width/2,y=e.clientY||r.y;
 document.documentElement.style.setProperty('--x',x+'px');document.documentElement.style.setProperty('--y',y+'px');
 const h=a.hash.slice(1);if(h in SEC&&(h=='contato'||document.body.dataset.p=='home')){e.preventDefault();vai(h,true)}});
const troca=()=>{if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return desenha();
 const v=document.startViewTransition(desenha);v.ready.catch(()=>{});v.finished.catch(()=>{})};
// ícones do contato (traço, herdam a cor do texto)
const ICO={
 whatsapp:'<path d="M4.5 19.5l1.2-4A8 8 0 1 1 8.8 18.6z"/><path d="M9 8.6c.2 2.9 2.6 5.3 5.5 5.5l1-1.6-2-.9-.8.8a4 4 0 0 1-2-2l.8-.8-.9-2z" fill="currentColor" stroke="none"/>',
 email:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
 horario:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
 linkedin:'<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16"/>',
 behance:'<path d="M3.5 7h4.2a2.3 2.3 0 0 1 0 4.6H3.5zM3.5 11.6h4.8a2.5 2.5 0 0 1 0 5H3.5zM3.5 7v9.6M14.5 8h5M13.8 13.4h6.4a3.2 3.2 0 1 0-.9 2.3"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
const contato=()=>{const k=CONTATO,wa='https://wa.me/55'+k.whatsapp.replace(/\D/g,''),redes=k.redes.filter(r=>r[3]);
 return`<div class="w fale"><h2>Fale comigo</h2><p>${k.frase}</p><div class="cta"><a class="c1" href="${wa}" target="_blank" rel="noopener">${ic('whatsapp')}WhatsApp</a><a class="c2" href="mailto:${k.email}">${ic('email')}E-mail</a></div></div>
<div class="w listas"><div><h3>Contato</h3><ul><li><a href="${wa}" target="_blank" rel="noopener">${ic('whatsapp')}${k.whatsapp}</a></li><li><a href="mailto:${k.email}">${ic('email')}${k.email}</a></li><li>${ic('horario')}${k.horario}</li></ul></div>
${redes.length?`<div><h3>Redes sociais</h3><ul>${redes.map(r=>`<li><a href="${r[3]}" target="_blank" rel="noopener">${ic(r[0])}${r[1]}${r[2]?` <span>${r[2]}</span>`:''}</a></li>`).join('')}</ul></div>`:''}</div>
<div class="w assina"><svg viewBox="0 0 218.39 41.88" role="img" aria-label="Luiza Belo"><use href="#horizontal"/></svg></div>`};
$('#contato').innerHTML=contato();
addEventListener('hashchange',troca);desenha();
}
