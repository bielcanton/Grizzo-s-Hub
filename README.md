# Grizzo's Hub — v1.0.8

Catálogo profissional de jogos e aplicativos: página inicial com
dropdown **Ordenar por: Em alta / Mais visitados / Mais recentes**,
telas próprias de **Jogos** e **Apps**, pesquisa automática dentro do
menu (acima de Início, sem botão: digitar já mostra resultados e Enter
abre a tela de resultados) e tela de detalhe de cada item com galeria,
tags, avisos e relacionados. Os cartões são retangulares em
quadrantes (foto no canto superior esquerdo, nome ao lado, status no
pé esquerdo) e a galeria do detalhe tem quantidade configurável por
item (4 a 16 quadradinhos, 2 por linha). O voltar retorna sempre à tela
imediatamente anterior (pilha de navegação: home, categoria, busca
ou outro detalhe aberto por Relacionados), coerente com o voltar
do navegador. Fundo preto puro (full black), sem texto pessoal, sem
backend, sem cadastro, sem coleta de dados e sem anúncios. Instalável
na tela inicial (PWA).

Cada tela tem endereço próprio (hash): `#/` início, `#/jogos`, `#/apps`,
`#/busca` resultados da pesquisa e `#/item/<id>` para cada item — dá
para compartilhar o link direto e o botão voltar do navegador funciona.

## Arquivos

- `index.html` — estrutura da página (topo e menu com a pesquisa).
- `styles.css` — visual full black, cartões compactos e menu lateral.
- `app.js` — **o catálogo fica no topo deste arquivo** (lista `ITENS`),
  comentado em português; o resto é o funcionamento (rotas, busca,
  ordenação, menu).
- `manifest.webmanifest` + `icon.svg` / `icon-192.png` / `icon-512.png` —
  identidade do aplicativo instalável. A hub **não tem service worker**
  (removido na v1.0.2): sem ele, alguns navegadores podem não oferecer o
  aviso automático de "instalar aplicativo", mas "Adicionar à tela
  inicial" no menu do navegador continua funcionando com ícone e nome.

## Como adicionar um jogo ou aplicativo (escala para 100+ itens)

Abra o `app.js`. No topo há a lista `ITENS`, um bloco por item. Copie um
bloco, cole na lista e troque os campos:

- `id` — identificador curto, sem espaço (ex.: `'meu-jogo'`); vira o
  endereço `#/item/meu-jogo`.
- `nome`, `descricao` (frase curta da tela do item), `detalhe` e
  `recursos` (tela do item). O **cartão é clean, em quadrantes**:
  foto/ícone no canto superior esquerdo, nome ao lado e status no pé
  esquerdo — a descrição não aparece no cartão, só ao clicar.
- `categoria` — `'jogos'` ou `'apps'`.
- `status` — `'completo'`, `'em progresso'` ou `'não iniciado'`
  (aparece no cartão como Completo / Em progresso / Não iniciado).
- `tags` — palavras-chave da tela do item (ex.: `['finanças',
  'aplicativo', 'gestão pessoal']`); também entram na pesquisa.
- `avisos` — texto de responsabilidade da tela do item (`''` se não
  tiver). Ex.: ferramenta financeira avisa que não é recomendação de
  investimento nem substitui profissional habilitado.
- `fotos` — lista de endereços de imagens/screenshots **reais** para a
  galeria do detalhe (vazio `[]` se ainda não tiver).
- `qtdFotos` — quantos quadradinhos a galeria do detalhe tem, **de 4 a
  16**, escolhido por item conforme o tamanho dele (ex.: app grande
  `12`, jogo `16`, app simples `4`). A grade é sempre **2 por linha**,
  preenchendo para baixo. As fotos reais ocupam os primeiros
  quadradinhos; os que sobrarem mostram a arte do ícone como espaço
  reservado — nunca um screenshot inventado. Sem o campo, vale 4 (ou a
  quantidade de fotos reais, até 16).
- `link` — endereço do jogo/app (vazio se ainda não existe).
- `icone` — um emoji ou um desenho SVG embutido.
- `destaque` — `true` para o item aparecer em **Em alta** na página
  inicial.
- `ordem` — número menor aparece primeiro (Em alta e listas).

### Ordenação da página inicial (sem backend)

O seletor da home ordena só com campos do catálogo:

- **Em alta** — itens com `destaque: true`, depois `ordem`.
- **Mais visitados** — campo `visitas`, número **manual** que você
  atualiza no catálogo quando quiser. Ele **nunca é exibido** na tela,
  só ordena. Deixe `null` se não souber: aí vale a `ordem`.
- **Mais recentes** — campo `data`, data de lançamento/atualização no
  formato `'AAAA-MM-DD'`. Sem data (`null`), o item vai para o fim.

Salve, suba o arquivo no GitHub e a publicação atualiza sozinha. A busca
é instantânea no navegador e a grade é responsiva (2 colunas no
celular, 3–4 no desktop), então o catálogo aguenta centenas de itens
sem mudar o código — quem quiser contribuir só precisa editar essa
lista.

## Publicação e limites

**Publicação recomendada: Cloudflare**, igual ao Rumo a Liberdade
Financeira. O GitHub Pages também funciona (é site estático).

1. Repositório no GitHub com **todos os arquivos desta pasta** na raiz.
2. Na Cloudflare, projeto conectado ao repositório, sem comando de build
   e com a raiz como pasta de saída.
3. Domínio próprio depois, apontando para este projeto.

Sobre escala: **cada jogo/app pode ser um projeto e repositório próprio**
(com seu endereço), e a hub só cataloga os links na lista `ITENS`. Ou
seja, crescer para 100 ou 200 jogos não depende de um limite único da
hub: a hub continua sendo uma página leve, e cada jogo vive no projeto
dele. Se um dia uma conta/plano apertar, os jogos podem ficar espalhados
em contas/projetos diferentes sem mudar a hub — é só o `link` de cada
item apontar para onde ele estiver.

## Conteúdo atual

- **Rumo a Liberdade Financeira** (Apps, Completo, em alta, galeria de
  12 quadradinhos) → https://app-investimento.cantonbiel.workers.dev/
- **Jogo diário de anime** (Jogos, Não iniciado, em alta, galeria de 16
  quadradinhos, nome provisório) — sem link até o jogo existir.

## Histórico

- **v1.0.1** — menu lateral abria e não fechava (`display:flex` vencia o
  atributo `hidden`); corrigido no CSS e no JavaScript.
- **v1.0.2** — service worker removido (servia versão antiga após
  publicar); bloco de limpeza desregistra SWs e apaga caches antigos.
  Ao publicar, apague o `service-worker.js` do repositório se ele ainda
  estiver lá.
- **v1.0.3** — marca **Grizzo's Hub**, sem Instagram nem link social.
- **v1.0.4** — redesign profissional: full black, zero texto pessoal,
  só Jogos e Apps, sem chips, home "Em alta", pesquisa com filtro,
  telas de categoria com endereço próprio. Rodapé mínimo:
  "Feito por Grizzo · ano · v1.0.4".
- **v1.0.6** — ajustes da review ao vivo: ordenação da home vira
  dropdown óbvio ("Ordenar por" + seta, clicar abre as opções);
  voltar do detalhe respeita a origem (home preservando o modo de
  ordenação, categoria ou busca); pesquisa sem botão Buscar e sem
  seletor Tudo/Jogos/Apps — digitar mostra resultados ao vivo no menu
  e Enter abre a tela de resultados.
- **v1.0.5** — pesquisa sai da tela inicial e mora no menu, acima de
  Início (buscar leva à tela de resultados com filtro Jogos/Apps);
  home com seletor Em alta / Mais visitados / Mais recentes (campos
  `destaque`/`ordem`, `visitas` manual nunca exibido e `data`);
  cartões menores e clean (foto/ícone + nome + status Completo / Em
  progresso / Não iniciado, grade 2/3/4 colunas); detalhe com galeria
  (fotos reais ou arte do ícone), tags, avisos de responsabilidade e
  relacionados embaixo.
- **v1.0.7** — cartões retangulares em quadrantes (foto/ícone no canto
  superior esquerdo, nome ao lado, status no pé esquerdo; descrição só
  no detalhe) e galeria do detalhe configurável por item: campo
  `qtdFotos` de 4 a 16 quadradinhos, sempre 2 por linha preenchendo
  para baixo, fotos reais nos primeiros e arte do ícone nos restantes
  (álbum 12, jogo de anime 16).
- **v1.0.8** — cartões um por linha: retângulo largo de largura total,
  um debaixo do outro (lado a lado o nome ficava apertado), mantendo os
  quadrantes (foto superior esquerda, nome ao lado com espaço, status
  no pé esquerdo, setinha no pé direito). "Ordenar por" e o resto
  aprovados sem alteração. Voltar em cadeia corrigido na mesma versão:
  pilha de navegação de verdade — Jogos → jogo → Relacionados → outro
  item → voltar retorna ao detalhe do jogo (antes caía em Jogos),
  preservando ordenação da home e termo da busca.
