'use strict';
/* ============================================================
   ITENS DA HUB — para adicionar um jogo ou aplicativo novo,
   copie um bloco abaixo, cole na lista e troque os textos.
   Campos:
     id        identificador curto, sem espaço (ex.: 'meu-jogo')
     nome      nome que aparece no cartão
     categoria 'jogos' | 'apps'
     status    'no ar' | 'em breve'
     descricao frase curta do cartão
     detalhe   texto maior da tela do item
     recursos  lista de tópicos da tela do item
     link      endereço do aplicativo ('' se ainda não existe)
     icone     desenho SVG embutido ou um emoji entre aspas
     destaque  true para aparecer em "Em alta" na página inicial
     ordem     número menor aparece primeiro (em alta e nas listas)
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
    status: 'no ar',
    descricao: 'O álbum gamificado dos seus investimentos: marque quadradinhos, desbloqueie conquistas e veja a carteira crescer.',
    detalhe: 'Um álbum de investimentos em formato de jogo. São 50 posições numa malha, cada uma com 100 quadradinhos para marcar conforme você aporta — R$ 502.500 de meta no total. Tem conquistas, cotações atualizadas, relatório de aportes e dividendos, calculadoras e gráficos. Seus dados ficam só no seu celular: sem cadastro e sem ninguém vendo sua carteira.',
    recursos: [
      '🗂️ Malha com 50 posições e marcação manual dos quadradinhos',
      '🏆 166 conquistas, do primeiro aporte ao Rebirth',
      '📈 Cotações de ações, FIIs, ETFs, cripto, euro, CDI e Selic',
      '🧾 Relatório completo: aportes, vendas, dividendos e diário',
      '🔒 Dados só no seu aparelho, com backup em arquivo seu',
    ],
    link: 'https://app-investimento.cantonbiel.workers.dev/',
    icone: ICONE_ALBUM,
    destaque: true,
    ordem: 1,
  },
  {
    id: 'jogo-anime',
    nome: 'Jogo diário de anime',
    categoria: 'jogos',
    status: 'em breve',
    descricao: 'Central de joguinhos diários de anime: adivinhe o personagem, pelo emoji, pelo áudio e mais. Nome provisório.',
    detalhe: 'Em construção: uma central de desafios diários para quem ama anime — adivinhar o personagem, o anime pelo emoji, pelo áudio e pela abertura. Desafio novo todo dia, sequência para manter e resultado para compartilhar. O nome ainda é provisório.',
    recursos: [
      '🎭 Quem é esse personagem?',
      '😀 Adivinhe o anime pelo emoji',
      '🎧 Adivinhe pelo áudio e pela intro',
      '🔥 Sequência diária e resultado compartilhável',
    ],
    link: '',
    icone: '🎌',
    destaque: true,
    ordem: 2,
  },
];
/* ================= fim da lista de itens ================= */

const $ = (s) => document.querySelector(s);
const view = $('#view');
const drawer = $('#drawer'), scrim = $('#scrim'), menuBtn = $('#menu-btn');
const searchInput = $('#search-input'), searchCategoria = $('#search-categoria');

const rotuloCategoria = { jogos: 'Jogo', apps: 'App' };
const tituloCategoria = { jogos: 'Jogos', apps: 'Apps' };

function normalizar(t) {
  return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function ordenados(itens) {
  return [...itens].sort((a, b) => (a.ordem ?? 999) - (b.ordem ?? 999) || a.nome.localeCompare(b.nome, 'pt-BR'));
}
function iconeHtml(item) {
  return item.icone.trim().startsWith('<') ? item.icone : `<span aria-hidden="true">${item.icone}</span>`;
}
function tagsHtml(item) {
  const status = item.status === 'no ar'
    ? '<span class="tag live">● no ar</span>'
    : '<span class="tag soon">em breve</span>';
  const hot = item.destaque ? '<span class="tag hot">🔥 Em alta</span>' : '';
  return `<div class="tags"><span class="tag">${rotuloCategoria[item.categoria] || item.categoria}</span>${status}${hot}</div>`;
}
function cartaoHtml(item) {
  return `
    <a class="card" href="#/item/${item.id}">
      <div class="icon">${iconeHtml(item)}</div>
      <h2>${item.nome}</h2>
      <p>${item.descricao}</p>
      ${tagsHtml(item)}
    </a>`;
}
function gradeHtml(titulo, itens, vazio) {
  return `<h1 class="section-title">${titulo}</h1>` + (itens.length
    ? `<section class="grid">${ordenados(itens).map(cartaoHtml).join('')}</section>`
    : `<p class="empty">${vazio}</p>`);
}

function renderInicio() {
  const emAlta = ITENS.filter((i) => i.destaque);
  view.innerHTML = gradeHtml('🔥 Em alta', emAlta.length ? emAlta : ITENS, 'Nada por aqui ainda.');
}
function renderCategoria(categoria) {
  view.innerHTML = gradeHtml(tituloCategoria[categoria], ITENS.filter((i) => i.categoria === categoria),
    'Nada por aqui ainda. Em breve.');
}
function renderBusca() {
  const termo = normalizar(searchInput.value.trim());
  const categoria = searchCategoria.value;
  const resultados = ITENS.filter((i) =>
    (categoria === 'tudo' || i.categoria === categoria) &&
    (!termo || normalizar(i.nome).includes(termo) || normalizar(i.descricao).includes(termo)));
  view.innerHTML = gradeHtml('Resultados', resultados, 'Nenhum resultado para essa pesquisa.');
}
function renderDetalhe(id) {
  const item = ITENS.find((i) => i.id === id);
  if (!item) { view.innerHTML = '<p class="empty">Item não encontrado.</p>'; return; }
  const botao = item.link
    ? `<a class="cta" href="${item.link}" target="_blank" rel="noopener">Abrir ${item.categoria === 'jogos' ? 'jogo' : 'aplicativo'} →</a>
       <p class="hint">Abre no navegador. Para instalar na tela inicial, use “Adicionar à tela inicial” no menu do navegador.</p>`
    : `<span class="cta disabled">Em breve</span>
       <p class="hint">Ainda em construção. Quando lançar, o botão de abrir aparece aqui.</p>`;
  view.innerHTML = `
    <a class="back-btn" href="#/${item.categoria}">← ${tituloCategoria[item.categoria]}</a>
    <article class="detail-card">
      <div class="icon">${iconeHtml(item)}</div>
      <h1>${item.nome}</h1>
      ${tagsHtml(item)}
      <p class="long">${item.detalhe}</p>
      <ul class="features">${item.recursos.map((r) => `<li>${r}</li>`).join('')}</ul>
      ${botao}
    </article>`;
}

/* Rotas (hash = endereço próprio de cada tela; o voltar do
   navegador funciona porque cada tela entra no histórico):
     #/            início (Em alta)
     #/jogos       tela de Jogos
     #/apps        tela de Apps
     #/item/<id>   tela do item                                        */
function rotaAtual() {
  const h = location.hash.replace(/^#\/?/, '');
  if (!h) return { tela: 'inicio' };
  if (h === 'jogos' || h === 'apps') return { tela: 'categoria', categoria: h };
  if (h.startsWith('item/')) return { tela: 'item', id: h.slice(5) };
  /* Links antigos (#rumo-liberdade) continuam funcionando. */
  if (ITENS.some((i) => i.id === h)) return { tela: 'item', id: h };
  return { tela: 'inicio' };
}
function render() {
  const rota = rotaAtual();
  if (searchInput.value.trim()) renderBusca();
  else if (rota.tela === 'categoria') renderCategoria(rota.categoria);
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
  el.addEventListener('click', () => { abrirMenu(false); searchInput.value = ''; }));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

searchInput.addEventListener('input', render);
searchCategoria.addEventListener('change', render);
$('#search-form').addEventListener('submit', (e) => e.preventDefault());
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
