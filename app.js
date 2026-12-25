'use strict';
/* ============================================================
   ITENS DA HUB — para adicionar um jogo ou aplicativo novo,
   copie um bloco abaixo, cole na lista e troque os textos.
   Campos:
     id        identificador curto, sem espaço (ex.: 'meu-jogo')
     nome      nome que aparece no cartão e no detalhe
     categoria 'jogos' | 'apps'
     status    'completo' | 'em progresso' | 'não iniciado'
               (aparece no cartão: Completo / Em progresso /
               Não iniciado)
     descricao frase curta (tela do item e pesquisa; o cartão
               é clean, em quadrantes: foto/ícone no canto
               superior esquerdo, nome ao lado e status no
               pé esquerdo — descrição só no detalhe)
     detalhe   texto maior da tela do item
     recursos  lista de tópicos da tela do item
     tags      palavras-chave da tela do item
               (ex.: ['finanças', 'aplicativo'])
     avisos    texto de responsabilidade da tela do item
               ('' se não tiver)
     fotos     lista de endereços de imagens/screenshots reais
               para a galeria do detalhe ([] se não tiver)
     qtdFotos  quantos quadradinhos a galeria do detalhe tem:
               de 4 a 16, escolhido por item (ex.: app grande
               12, jogo 16, app simples 4). A grade é sempre
               2 por linha, preenchendo para baixo. As fotos
               reais ocupam os primeiros quadradinhos; os que
               sobrarem mostram a arte do ícone como espaço
               reservado — nunca um screenshot inventado.
               Sem o campo, vale 4 (ou a quantidade de fotos
               reais, até 16).
     link      endereço do aplicativo ('' se ainda não existe)
     icone     desenho SVG embutido ou um emoji entre aspas
     destaque  true para aparecer em "Em alta" na página inicial
     ordem     número menor aparece primeiro (em alta e nas listas)
     visitas   número MANUAL de visitas, só para ordenar
               "Mais visitados" (nunca é exibido na tela;
               deixe null se não souber — aí vale a ordem)
     data      data de lançamento/atualização 'AAAA-MM-DD',
               para ordenar "Mais recentes" (null se não tiver)
   ============================================================ */
const ICONE_ALBUM = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade colorida com seta subindo">
<rect width="100" height="100" fill="#0b0d16"/>
<g>${Array.from({length:49},(_,i)=>{const x=8+(i%7)*12.4,y=8+Math.floor(i/7)*12.4;const cores=['#e5484d','#f76b15','#ffb224','#46a758','#3e9b4f','#30a46c','#12a594'];return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10" height="10" rx="2.5" fill="${cores[Math.min(6,Math.floor(i/7))]}" opacity="${0.45+ (i%7)*0.08}"/>`}).join('')}</g>
<polyline points="14,82 38,58 54,66 84,26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="66,24 85,24 85,43" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const ITENS = [
  {
    id: 'rumo-liberdade',
    nome: 'Rumo a Liberdade Financeira',
    categoria: 'apps',
    status: 'completo',
    descricao: 'O álbum gamificado dos seus investimentos: marque quadradinhos, desbloqueie conquistas e veja a carteira crescer.',
    detalhe: 'Um álbum de investimentos em formato de jogo. São 50 posições numa malha, cada uma com 100 quadradinhos para marcar conforme você aporta — R$ 502.500 de meta no total. Tem conquistas, cotações atualizadas, relatório de aportes e dividendos, calculadoras e gráficos. Seus dados ficam só no seu celular: sem cadastro e sem ninguém vendo sua carteira.',
    recursos: [
      '🗂️ Malha com 50 posições e marcação manual dos quadradinhos',
      '🏆 166 conquistas, do primeiro aporte ao Rebirth',
      '📈 Cotações de ações, FIIs, ETFs, cripto, euro, CDI e Selic',
      '🧾 Relatório completo: aportes, vendas, dividendos e diário',
      '🔒 Dados só no seu aparelho, com backup em arquivo seu',
    ],
    tags: ['finanças', 'aplicativo', 'gestão pessoal', 'investimentos'],
    avisos: 'Ferramenta de organização pessoal. Não é recomendação de investimento e não substitui profissional habilitado, inclusive para declaração de imposto de renda.',
    fotos: [],
    qtdFotos: 12,
    link: 'https://app-investimento.cantonbiel.workers.dev/',
    icone: ICONE_ALBUM,
    destaque: true,
    ordem: 1,
    visitas: null,
    data: '2026-12-25',
  },
  {
    id: 'jogo-anime',
    nome: 'Jogo diário de anime',
    categoria: 'jogos',
    status: 'não iniciado',
    descricao: 'Central de joguinhos diários de anime: adivinhe o personagem, pelo emoji, pelo áudio e mais. Nome provisório.',
    detalhe: 'Em construção: uma central de desafios diários para quem ama anime — adivinhar o personagem, o anime pelo emoji, pelo áudio e pela abertura. Desafio novo todo dia, sequência para manter e resultado para compartilhar. O nome ainda é provisório.',
    recursos: [
      '🎭 Quem é esse personagem?',
      '😀 Adivinhe o anime pelo emoji',
      '🎧 Adivinhe pelo áudio e pela intro',
      '🔥 Sequência diária e resultado compartilhável',
    ],
    tags: ['anime', 'quiz', 'desafio diário'],
    avisos: 'Em desenvolvimento: nome, modos e data de lançamento podem mudar.',
    fotos: [],
    qtdFotos: 16,
    link: '',
    icone: '🎌',
    destaque: true,
    ordem: 2,
    visitas: null,
    data: null,
  },
];
/* ================= fim da lista de itens ================= */

const $ = (s) => document.querySelector(s);
const view = $('#view');
const drawer = $('#drawer'), scrim = $('#scrim'), menuBtn = $('#menu-btn');
const searchInput = $('#search-input'), searchLive = $('#search-live');

const rotuloCategoria = { jogos: 'Jogo', apps: 'App' };
const tituloCategoria = { jogos: 'Jogos', apps: 'Apps' };
const rotuloStatus = {
  'completo': 'Completo',
  'em progresso': 'Em progresso',
  'não iniciado': 'Não iniciado',
};
const classeStatus = {
  'completo': 'live',
  'em progresso': 'soon',
  'não iniciado': 'idle',
};

function normalizar(t) {
  return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function ordenados(itens) {
  return [...itens].sort((a, b) => (a.ordem ?? 999) - (b.ordem ?? 999) || a.nome.localeCompare(b.nome, 'pt-BR'));
}
/* Ordenações da página inicial (sem backend, tudo do catálogo):
   em-alta    destaque primeiro, depois ordem
   visitados  campo visitas (manual, nunca exibido); sem o campo,
              cai para a ordem do catálogo
   recentes   campo data (lançamento/atualização); sem data, por último */
function ordenarHome(itens, modo) {
  const lista = [...itens];
  if (modo === 'visitados') {
    return lista.sort((a, b) =>
      ((b.visitas ?? -1) - (a.visitas ?? -1)) ||
      ((a.ordem ?? 999) - (b.ordem ?? 999)) ||
      a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  if (modo === 'recentes') {
    return lista.sort((a, b) =>
      String(b.data || '').localeCompare(String(a.data || '')) ||
      ((a.ordem ?? 999) - (b.ordem ?? 999)) ||
      a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  return lista.sort((a, b) =>
    ((b.destaque ? 1 : 0) - (a.destaque ? 1 : 0)) ||
    ((a.ordem ?? 999) - (b.ordem ?? 999)) ||
    a.nome.localeCompare(b.nome, 'pt-BR'));
}
function iconeHtml(item) {
  return item.icone.trim().startsWith('<') ? item.icone : `<span aria-hidden="true">${item.icone}</span>`;
}
function statusTagHtml(item) {
  const rotulo = rotuloStatus[item.status] || item.status;
  const classe = classeStatus[item.status] || 'idle';
  return `<span class="tag ${classe}">${rotulo}</span>`;
}
function tagsHtml(item) {
  const hot = item.destaque ? '<span class="tag hot">🔥 Em alta</span>' : '';
  return `<div class="tags"><span class="tag">${rotuloCategoria[item.categoria] || item.categoria}</span>${statusTagHtml(item)}${hot}</div>`;
}
/* Cartão em quadrantes (v1.0.7, plano cartesiano):
   foto/ícone no quadrante superior esquerdo (x negativo, y positivo),
   nome ao lado dela (quadrante superior direito) e status no pé
   esquerdo (terceiro quadrante). A descrição mora na tela do item,
   ao clicar. */
function cartaoHtml(item) {
  return `
    <a class="card" href="#/item/${item.id}">
      <div class="card-q2 icon">${iconeHtml(item)}</div>
      <div class="card-q1"><h2>${item.nome}</h2></div>
      <div class="card-q3"><div class="tags"><span class="tag">${rotuloCategoria[item.categoria] || item.categoria}</span>${statusTagHtml(item)}</div></div>
      <div class="card-q4" aria-hidden="true"><span class="card-arrow">→</span></div>
    </a>`;
}
function gradeHtml(itens) {
  return `<section class="grid">${itens.map(cartaoHtml).join('')}</section>`;
}
function listaHtml(titulo, itens, vazio) {
  return `<h1 class="section-title">${titulo}</h1>` + (itens.length
    ? gradeHtml(itens)
    : `<p class="empty">${vazio}</p>`);
}

const MODOS_HOME = [
  { id: 'em-alta', rotulo: '🔥 Em alta' },
  { id: 'visitados', rotulo: 'Mais visitados' },
  { id: 'recentes', rotulo: 'Mais recentes' },
];
let modoHome = 'em-alta';

function renderInicio() {
  /* Dropdown óbvio (v1.0.6): clicar em "🔥 Em alta ▾" abre as opções
     Em alta / Mais visitados / Mais recentes. */
  const seletor = `<div class="sort"><label for="sort-select">Ordenar por</label>` +
    `<div class="sort-wrap"><select id="sort-select" aria-label="Ordenar página inicial">` +
    MODOS_HOME.map((m) =>
      `<option value="${m.id}"${m.id === modoHome ? ' selected' : ''}>${m.rotulo}</option>`).join('') +
    `</select></div></div>`;
  let itens;
  if (modoHome === 'em-alta') {
    const emAlta = ITENS.filter((i) => i.destaque);
    itens = ordenarHome(emAlta.length ? emAlta : ITENS, modoHome);
  } else {
    itens = ordenarHome(ITENS, modoHome);
  }
  view.innerHTML = seletor + (itens.length
    ? gradeHtml(itens)
    : '<p class="empty">Nada por aqui ainda.</p>');
}
function renderCategoria(categoria) {
  view.innerHTML = listaHtml(tituloCategoria[categoria],
    ordenados(ITENS.filter((i) => i.categoria === categoria)),
    'Nada por aqui ainda. Em breve.');
}
function buscarItens(termoBruto) {
  const termo = normalizar((termoBruto || '').trim());
  if (!termo) return [];
  return ordenados(ITENS.filter((i) =>
    normalizar(i.nome).includes(termo) ||
    normalizar(i.descricao).includes(termo) ||
    (i.tags || []).some((t) => normalizar(t).includes(termo))));
}
function renderBusca() {
  view.innerHTML = listaHtml('Resultados', buscarItens(searchInput.value),
    'Nenhum resultado para essa pesquisa.');
}
/* Resultados ao vivo dentro do menu, enquanto digita (v1.0.6):
   sem botão Buscar e sem seletor Tudo/Jogos/Apps. */
function renderBuscaAoVivo() {
  const termo = searchInput.value.trim();
  if (!termo) { searchLive.innerHTML = ''; return; }
  const resultados = buscarItens(termo).slice(0, 8);
  searchLive.innerHTML = resultados.length
    ? resultados.map((i) =>
        `<a href="#/item/${i.id}"><span>${i.nome}</span><small>${rotuloCategoria[i.categoria] || i.categoria}</small></a>`).join('')
    : '<p class="none">Nenhum resultado.</p>';
}
/* Galeria configurável (v1.0.7): qtdFotos (4 a 16) quadradinhos,
   sempre 2 por linha, preenchendo para baixo. Fotos reais ocupam os
   primeiros; os restantes mostram a arte do ícone como espaço
   reservado, sem screenshot inventado. */
function galeriaHtml(item) {
  const fotos = (item.fotos || []).filter(Boolean).slice(0, 16);
  const pedida = Number(item.qtdFotos);
  let total = Number.isFinite(pedida) && pedida > 0 ? pedida : Math.max(4, fotos.length);
  total = Math.min(16, Math.max(4, Math.round(total), fotos.length));
  const celulas = [];
  for (let i = 0; i < total; i++) {
    celulas.push(fotos[i]
      ? `<div class="gallery-cell"><img src="${fotos[i]}" alt="${item.nome} — imagem ${i + 1}" loading="lazy"></div>`
      : `<div class="gallery-cell gallery-placeholder" aria-hidden="true"><div class="gallery-icon">${iconeHtml(item)}</div></div>`);
  }
  return `<div class="gallery">${celulas.join('')}</div>`;
}
function renderDetalhe(id) {
  const item = ITENS.find((i) => i.id === id);
  if (!item) { view.innerHTML = '<p class="empty">Item não encontrado.</p>'; return; }
  const botao = item.link
    ? `<a class="cta" href="${item.link}" target="_blank" rel="noopener">Abrir ${item.categoria === 'jogos' ? 'jogo' : 'aplicativo'} →</a>
       <p class="hint">Abre no navegador. Para instalar na tela inicial, use “Adicionar à tela inicial” no menu do navegador.</p>`
    : `<span class="cta disabled">Em breve</span>
       <p class="hint">Ainda em construção. Quando lançar, o botão de abrir aparece aqui.</p>`;
  const tags = (item.tags || []).length
    ? `<div class="tags detail-tags">${item.tags.map((t) => `<span class="tag">#${t}</span>`).join('')}</div>`
    : '';
  const avisos = item.avisos
    ? `<p class="notice">⚠️ ${item.avisos}</p>`
    : '';
  const relacionados = ordenarHome(ITENS.filter((i) => i.id !== item.id), 'visitados').slice(0, 8);
  const relacionadosHtml = relacionados.length
    ? `<h2 class="section-title related-title">Relacionados</h2>${gradeHtml(relacionados)}`
    : '';
  /* Voltar em cadeia: o botão retorna à tela imediatamente anterior
     na pilha (inclusive outro detalhe aberto por Relacionados), via
     history.back() para ficar coerente com o voltar do navegador.
     Sem pilha (link direto), cai na categoria do item. */
  const anterior = pilhaNavegacao.length > 1
    ? pilhaNavegacao[pilhaNavegacao.length - 2] : null;
  const voltar = anterior
    ? `<button class="back-btn" type="button" data-voltar>← ${anterior.rotulo}</button>`
    : `<a class="back-btn" href="#/${item.categoria}">← ${tituloCategoria[item.categoria]}</a>`;
  view.innerHTML = `
    ${voltar}
    <article class="detail-card">
      <div class="icon">${iconeHtml(item)}</div>
      <h1>${item.nome}</h1>
      ${tagsHtml(item)}
      <p class="long">${item.descricao}</p>
      ${galeriaHtml(item)}
      <p class="long">${item.detalhe}</p>
      <ul class="features">${item.recursos.map((r) => `<li>${r}</li>`).join('')}</ul>
      ${tags}
      ${avisos}
      ${botao}
    </article>
    ${relacionadosHtml}`;
}

/* Rotas (hash = endereço próprio de cada tela; o voltar do
   navegador funciona porque cada tela entra no histórico):
     #/            início (Em alta / Mais visitados / Mais recentes)
     #/jogos       tela de Jogos
     #/apps        tela de Apps
     #/busca       resultados da pesquisa do menu
     #/item/<id>   tela do item                                        */
function rotaAtual() {
  const h = location.hash.replace(/^#\/?/, '');
  if (!h) return { tela: 'inicio' };
  if (h === 'jogos' || h === 'apps') return { tela: 'categoria', categoria: h };
  if (h === 'busca') return { tela: 'busca' };
  if (h.startsWith('item/')) return { tela: 'item', id: h.slice(5) };
  /* Links antigos (#rumo-liberdade) continuam funcionando. */
  if (ITENS.some((i) => i.id === h)) return { tela: 'item', id: h };
  return { tela: 'inicio' };
}
/* Pilha de navegação (v1.0.8): cada tela visitada entra na pilha e
   o voltar retorna sempre à imediatamente anterior — home (modo de
   ordenação preservado), categoria, busca (termo preservado no campo)
   ou outro detalhe aberto por Relacionados. Antes guardava só a
   origem inicial, então Jogos → jogo → relacionado caía em Jogos.
   Quando a tela nova é a penúltima da pilha, é um voltar (botão
   interno ou do navegador): desempilha em vez de empilhar de novo. */
const pilhaNavegacao = [];
function telaDaRota(rota) {
  if (rota.tela === 'categoria')
    return { hash: '#/' + rota.categoria, rotulo: tituloCategoria[rota.categoria] };
  if (rota.tela === 'busca') return { hash: '#/busca', rotulo: 'Resultados' };
  if (rota.tela === 'item') {
    const item = ITENS.find((i) => i.id === rota.id);
    return { hash: '#/item/' + rota.id, rotulo: item ? item.nome : 'Item' };
  }
  return { hash: '#/', rotulo: 'Início' };
}
function registrarNavegacao(rota) {
  const atual = telaDaRota(rota);
  const topo = pilhaNavegacao[pilhaNavegacao.length - 1];
  if (topo && topo.hash === atual.hash) { topo.rotulo = atual.rotulo; return; }
  const anterior = pilhaNavegacao[pilhaNavegacao.length - 2];
  if (anterior && anterior.hash === atual.hash) { pilhaNavegacao.pop(); return; }
  pilhaNavegacao.push(atual);
}
function render() {
  const rota = rotaAtual();
  registrarNavegacao(rota);
  if (rota.tela === 'categoria') renderCategoria(rota.categoria);
  else if (rota.tela === 'busca') renderBusca();
  else if (rota.tela === 'item') renderDetalhe(rota.id);
  else renderInicio();
  document.querySelectorAll('.drawer-item').forEach((el) =>
    el.classList.toggle('active',
      (rota.tela === 'inicio' && el.dataset.route === 'inicio') ||
      (rota.tela === 'categoria' && el.dataset.route === rota.categoria)));
  window.scrollTo(0, 0);
}

let menuAberto = false;
function abrirMenu(abrir) {
  menuAberto = abrir;
  drawer.hidden = !abrir;
  scrim.hidden = !abrir;
  menuBtn.setAttribute('aria-expanded', String(abrir));
  menuBtn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  document.body.style.overflow = abrir ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => abrirMenu(!menuAberto));
scrim.addEventListener('click', () => abrirMenu(false));
document.querySelectorAll('.drawer-item').forEach((el) =>
  el.addEventListener('click', () => { abrirMenu(false); }));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

/* Botão voltar do detalhe (delegação: recriado a cada render).
   history.back() mantém pilha interna e histórico do navegador
   andando juntos. */
view.addEventListener('click', (e) => {
  const alvo = e.target;
  const botao = alvo && alvo.closest ? alvo.closest('[data-voltar]')
    : (alvo && alvo.dataset && 'voltar' in alvo.dataset ? alvo : null);
  if (botao) history.back();
});

/* Seletor de ordenação da home (delegação: o dropdown é recriado
   a cada render da página inicial). */
view.addEventListener('change', (e) => {
  if (!e.target || e.target.id !== 'sort-select') return;
  if (!MODOS_HOME.some((m) => m.id === e.target.value)) return;
  modoHome = e.target.value;
  renderInicio();
});

/* Pesquisa mora no menu e é automática (v1.0.6): digitar já mostra
   resultados ao vivo no menu; Enter fecha o menu e abre a tela de
   resultados. Sem botão e sem seletor de categoria. */
searchInput.addEventListener('input', renderBuscaAoVivo);
searchLive.addEventListener('click', () => { abrirMenu(false); });
$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  abrirMenu(false);
  if (location.hash === '#/busca') render();
  else location.hash = '#/busca';
});
window.addEventListener('hashchange', () => { abrirMenu(false); render(); });

$('#year').textContent = new Date().getFullYear();
abrirMenu(false);
render();

/* A hub não usa service worker (v1.0.2): ele servia versão antiga
   depois de publicar correção. Este bloco limpa o que versões
   anteriores deixaram no aparelho: desregistra service workers
   antigos e apaga os caches deles, para o visitante se curar
   sozinho na próxima visita, sem limpar dados na mão. */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then((regs) => Promise.all(regs.map((r) => r.unregister())))
    .catch(() => {});
}
if ('caches' in window) {
  window.caches.keys()
    .then((nomes) => Promise.all(nomes.map((n) => window.caches.delete(n))))
    .catch(() => {});
}
