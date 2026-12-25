# Grizzo's Hub — v1.0.4

Catálogo profissional de jogos e aplicativos: página inicial com os itens
**Em alta**, telas próprias de **Jogos** e **Apps**, pesquisa por nome com
filtro de categoria e tela de detalhe de cada item. Fundo preto puro
(full black), sem texto pessoal, sem backend, sem cadastro, sem coleta de
dados e sem anúncios. Instalável na tela inicial (PWA).

Cada tela tem endereço próprio (hash): `#/` início, `#/jogos`, `#/apps` e
`#/item/<id>` para cada item — dá para compartilhar o link direto e o
botão voltar do navegador funciona.

## Arquivos

- `index.html` — estrutura da página (topo, menu, pesquisa).
- `styles.css` — visual full black, cartões e menu lateral.
- `app.js` — **o catálogo fica no topo deste arquivo** (lista `ITENS`),
  comentado em português; o resto é o funcionamento (rotas, busca, menu).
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
- `nome`, `descricao` (frase do cartão), `detalhe` e `recursos`
  (tela do item).
- `categoria` — `'jogos'` ou `'apps'`.
- `status` — `'no ar'` ou `'em breve'`.
- `link` — endereço do jogo/app (vazio se ainda não existe).
- `icone` — um emoji ou um desenho SVG embutido.
- `destaque` — `true` para o item aparecer em **Em alta** na página
  inicial. É um campo manual do catálogo: a hub não conta visitas e não
  mostra número nenhum de visitas.
- `ordem` — número menor aparece primeiro (Em alta e listas).

Salve, suba o arquivo no GitHub e a publicação atualiza sozinha. A busca
é instantânea no navegador e a grade é responsiva, então o catálogo
aguenta centenas de itens sem mudar o código — quem quiser contribuir
só precisa editar essa lista.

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

- **Rumo a Liberdade Financeira** (Apps, no ar, em alta) →
  https://app-investimento.cantonbiel.workers.dev/
- **Jogo diário de anime** (Jogos, em breve, em alta, nome provisório) —
  sem link até o jogo existir.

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
