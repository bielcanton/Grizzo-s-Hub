'use strict';
/* ============================================================
   ITENS DA HUB — para adicionar um aplicativo/jogo/site novo,
   copie um bloco abaixo, cole na lista e troque os textos.
   Campos:
     id        identificador curto, sem espaço (ex.: 'meu-jogo')
     nome      nome que aparece no cartão
     categoria 'jogos' | 'sites' | 'apps'
     status    'no ar' | 'em breve'
     descricao frase curta do cartão
     detalhe   texto maior da tela do item
     recursos  lista de tópicos da tela do item
     link      endereço do aplicativo ('' se ainda não existe)
     icone     desenho SVG embutido ou um emoji entre aspas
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
  },
];
/* ================= fim da lista de itens ================= */

const $ = (s) => document.querySelector(s);
const grid = $('#items'), empty = $('#empty');
const homeView = $('#home-view'), detailView = $('#detail-view'), detail = $('#detail');
const drawer = $('#drawer'), scrim = $('#scrim'), menuBtn = $('#menu-btn');
let filtro = 'todos';

const rotuloCategoria = { jogos: '🎮 Jogo', sites: '🌐 Site', apps: '📱 App' };

function iconeHtml(item) {
  return item.icone.trim().startsWith('<') ? item.icone : `<span aria-hidden="true">${item.icone}</span>`;
}
function tagsHtml(item) {
  const status = item.status === 'no ar'
    ? '<span class="tag live">● no ar</span>'
    : '<span class="tag soon">em breve</span>';
  return `<div class="tags"><span class="tag">${rotuloCategoria[item.categoria] || item.categoria}</span>${status}</div>`;
}

function render() {
  const visiveis = ITENS.filter((i) => filtro === 'todos' || i.categoria === filtro);
  grid.innerHTML = visiveis.map((i) => `
    <button class="card" data-id="${i.id}">
      <div class="icon">${iconeHtml(i)}</div>
      <h2>${i.nome}</h2>
      <p>${i.descricao}</p>
      ${tagsHtml(i)}
    </button>`).join('');
  empty.hidden = visiveis.length > 0;
  grid.querySelectorAll('.card').forEach((c) =>
    c.addEventListener('click', () => abrirDetalhe(c.dataset.id)));
  document.querySelectorAll('.chip').forEach((c) =>
    c.classList.toggle('active', c.dataset.filter === filtro));
  document.querySelectorAll('.drawer-item[data-filter]').forEach((c) =>
    c.classList.toggle('active', c.dataset.filter === filtro));
}

function abrirDetalhe(id) {
  const item = ITENS.find((i) => i.id === id);
  if (!item) return;
  const botao = item.link
    ? `<a class="cta" href="${item.link}" target="_blank" rel="noopener">Abrir aplicativo →</a>
       <p class="hint">Abre no navegador. Para instalar na tela inicial, use “Adicionar à tela inicial” no menu do navegador.</p>`
    : `<span class="cta disabled">Em breve</span>
       <p class="hint">Ainda em construção. Quando lançar, o botão de abrir aparece aqui.</p>`;
  detail.innerHTML = `
    <div class="detail-card">
      <div class="icon">${iconeHtml(item)}</div>
      <h1>${item.nome}</h1>
      ${tagsHtml(item)}
      <p class="long">${item.detalhe}</p>
      <ul class="features">${item.recursos.map((r) => `<li>${r}</li>`).join('')}</ul>
      ${botao}
    </div>`;
  homeView.hidden = true;
  detailView.hidden = false;
  window.scrollTo(0, 0);
  location.hash = item.id;
}

function voltar() {
  detailView.hidden = true;
  homeView.hidden = false;
  if (location.hash) history.pushState('', document.title, location.pathname + location.search);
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
document.querySelectorAll('[data-filter]').forEach((el) =>
  el.addEventListener('click', () => {
    filtro = el.dataset.filter;
    if (!detailView.hidden) voltar();
    abrirMenu(false);
    render();
  }));
$('#drawer-sobre').addEventListener('click', () => { abrirMenu(false); if (!detailView.hidden) voltar(); });
$('#back-btn').addEventListener('click', voltar);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { abrirMenu(false); if (!detailView.hidden) voltar(); } });

$('#year').textContent = new Date().getFullYear();
abrirMenu(false);
render();
if (location.hash.length > 1) abrirDetalhe(location.hash.slice(1));

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').catch(() => {});
}
