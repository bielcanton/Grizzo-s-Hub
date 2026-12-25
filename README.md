# Hub do Biel Canton — v1.0.1

Site guarda-chuva dos aplicativos e jogos do Biel: uma página só, fundo negro,
menu hambúrguer (Jogos / Sites / Apps) que filtra os cartões, tela de detalhe
de cada item dentro do próprio site e seção Sobre no fim. Sem backend, sem
cadastro, sem coleta de dados e sem anúncios. Instalável na tela inicial (PWA).

## Arquivos

- `index.html` — estrutura da página (topo, menu, hero, sobre).
- `styles.css` — visual (tema escuro, cartões, menu lateral).
- `app.js` — **a lista de itens fica no topo deste arquivo**, comentada em
  português; o resto é o funcionamento (filtro, detalhe, menu).
- `manifest.webmanifest` + `icon.svg` / `icon-192.png` / `icon-512.png` —
  identidade do aplicativo instalável.
- `service-worker.js` — guarda uma cópia para abrir offline. Ao publicar uma
  versão nova, troque o nome do cache (`hub-biel-v1-0-1`) para o celular pegar
  os arquivos novos sem precisar limpar cache na mão.

## Como publicar (mesmo esquema do álbum)

**Publicação recomendada: Cloudflare**, igual ao Rumo a Liberdade Financeira —
mesmo fluxo, mesmo endereço `.workers.dev` e domínio próprio fácil depois.
O GitHub Pages também funciona (é site estático), mas aí o endereço fica
`bielcanton.github.io/...` e o domínio futuro exige um passo a mais; se já
publicou lá, não quebra nada, só vale migrar quando for divulgar o link.

1. Crie um **repositório novo** no GitHub (ex.: `hub` ou `bielcanton`).
2. Envie **todos os arquivos desta pasta** para a raiz do repositório
   (não a pasta, os arquivos dentro dela).
3. Na Cloudflare, crie um projeto Pages/Workers conectado a esse repositório,
   sem comando de build e com a raiz como pasta de saída — é site estático.
4. O endereço sai como `alguma-coisa.cantonbiel.workers.dev`. Quando comprar
   um domínio próprio, aponte ele para este projeto na Cloudflare; os
   aplicativos continuam nos endereços deles e a hub só linka para eles.

## Como adicionar um item novo

Abra o `app.js`. No topo há a lista `ITENS`, com um bloco por aplicativo.
Copie um bloco, cole na lista e troque: `id`, `nome`, `categoria`
(`'jogos'`, `'sites'` ou `'apps'`), `status` (`'no ar'` ou `'em breve'`),
`descricao`, `detalhe`, `recursos`, `link` e `icone` (um emoji ou um SVG).
Salve, suba o arquivo no GitHub e a Cloudflare atualiza sozinha.
Lembre de trocar o nome do cache no `service-worker.js`.

## Como trocar nome e links

- Nome da marca: título e cabeçalho no `index.html`, `name`/`short_name` no
  `manifest.webmanifest`.
- Link social: seção Sobre no `index.html` (hoje só Instagram @bielcanton).
- Link de cada aplicativo: campo `link` do item no `app.js`.

## Conteúdo atual

- **Rumo a Liberdade Financeira** (Apps, no ar) →
  https://app-investimento.cantonbiel.workers.dev/
- **Jogo diário de anime** (Jogos, em breve, nome provisório) — sem link até
  o jogo existir; quando lançar, é só preencher o `link` e mudar o `status`.

## Correção v1.0.1

O menu lateral abria e não fechava ao tocar fora: a classe `.drawer` usa
`display:flex`, que vencia o atributo `hidden` do HTML. Corrigido com
`[hidden]{display:none!important}` no CSS e estado do menu controlado no
JavaScript (hambúrguer alterna, tocar fora fecha, item e Sobre fecham).
