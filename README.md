# Site institucional — Distribuidora Peres & Araújo

Site estático (HTML/CSS/JS puro, sem dependências pagas), publicado pelo **GitHub Pages**
a partir da branch `master`, no domínio `distribuidoraperesearaujo.com.br`.

As páginas são **geradas** pelo `build.py` (Python 3, sem bibliotecas externas) a partir de:

- `_src/pages/*.html` — conteúdo de cada página (Home, Quem somos, Segmentos, Como atendemos, Consultoria, Contato);
- `novidades/novidades.json` — notícias da aba Novidades (uma entrada por notícia).

**Não edite à mão** `index.html`, `sobre/`, `segmentos/`, `como-atendemos/`, `consultoria/`, `contato/`, `novidades/index.html`,
`novidades/feed.xml`, `sitemap.xml`, `404.html` nem os redirecionamentos `*.html` — edite as fontes e rode
`python3 build.py`. A página `/links/` é a exceção: é mantida à mão em `links/index.html`.

### Publicar uma notícia
Veja `ROTINA-NOVIDADES.md`. Resumo: acrescentar o registro no JSON → `python3 build.py --check` →
`python3 build.py` → commit e push no `master`.

### 12 anos (08/01/2027 a 31/01/2027)
Programado por data, sem depender de ninguém: logo comemorativa no header e na `/links/`, faixa na home,
post "DPA completa 12 anos" e `og.jpg` comemorativa. Em 01/02/2027 tudo volta ao padrão. O JavaScript faz a
troca visual na hora exata e o workflow `.github/workflows/atualizar-site.yml` (diário, 00:07) regera o site
e troca a `og.jpg`. Para testar: `DPA_HOJE=2027-01-10 python3 build.py` (depois rode `python3 build.py` de novo).

### Aviso de boas festas e recesso (21/12/2026 a 03/01/2027)
Janela com a imagem `assets/img/recesso/recesso-2026.webp` e botão X, aberta pelo `avisoRecesso()` do
`assets/js/site.js` quando o visitante chega ao site (não reabre ao navegar entre as páginas; fecha no X, no Esc ou
clicando fora). Some sozinha em 04/01/2027 e não grava nada no navegador. Para ver em qualquer página: `?aviso=1`.
Para o próximo recesso: trocar a imagem, o texto alternativo e as duas datas na função.

## Consultoria e gestão em licitações (`/consultoria/`)

Serviço para empresas (não para órgãos). Conteúdo em `_src/pages/consultoria.html`; no `build.py` ficam as etapas
(`PASSOS_CONS`), as perguntas frequentes (`FAQ_CONS`, que também geram os dados estruturados para o Google), a
mensagem do WhatsApp (`MSG_WA_CONS`, usada pelo marcador `{{WA_CONS:classes|rótulo}}`) e os sócios (`EQUIPE`, bloco
`{{EQUIPE}}` usado também em Quem somos). O formulário de contato abre com o assunto marcado em
`/contato/?assunto=consultoria`.

Cuidados no texto: **não prometer resultado** ("garantimos a vitória"), não oferecer serviço jurídico/advocacia em nome
da DPA (a consultoria é empresarial e atua na esfera administrativa) e não publicar formação, número ou nome de cliente
sem confirmação do Júnio.

## Privacidade (LGPD)

- Política de Privacidade e de Cookies: `_src/pages/privacidade.html` → `/privacidade/` (link no rodapé de todas as
  páginas e na `/links/`). Canal de privacidade e data de vigência ficam em `PRIV_EMAIL` e `PRIV_DATA` no `build.py`.
  Mudou o texto? Atualize a data e a versão no topo da página.
- O site **não usa cookies, armazenamento local, estatística nem scripts de terceiros** — por isso não há banner de
  cookies. **Antes de incluir** Google Analytics, pixel, fontes externas, vídeo/mapa incorporado ou qualquer recurso de
  terceiro, é obrigatório: (1) bloquear o recurso até o consentimento do visitante, com opção de recusar tão fácil
  quanto a de aceitar; (2) atualizar a seção "Cookies" da política.
- O mapa do Google em `/contato/` só carrega com o clique do visitante (consentimento). Não volte a pôr o `<iframe>`
  direto no HTML.
- O formulário de contato tem o aviso de privacidade junto aos botões; ao criar novo ponto de coleta de dados, repita
  o aviso com link para a política.

## Área restrita (ERP)

O link "Área restrita" do rodapé e o atalho `/sistema/` (gerado pelo `build.py`, `noindex`) apenas levam à tela de
entrar do ERP em `sistema.distribuidoraperesearaujo.com.br` (`ERP_URL` no `build.py`). **Nunca** colocar formulário de
login, senha ou o ERP em `<iframe>` neste site: a senha só pode ser digitada no endereço do próprio sistema.

## Como ver localmente

Os links usam caminhos absolutos (`/assets/...`), então sirva por HTTP:

```bash
python3 build.py
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Domínio

**Registrado:** `distribuidoraperesearaujo.com.br` (já refletido em todo o site:
canonical, Open Graph, `robots.txt` e `sitemap.xml`).

## Como publicar (custo mínimo: só o domínio, já pago)

Este site é 100% estático, então a hospedagem pode ser **gratuita**. Três opções,
todas sem custo de servidor — escolha uma:

### Opção 1 — Cloudflare Pages (recomendado)

1. Criar um repositório no GitHub e enviar esta pasta (`git remote add origin ...`
   e `git push`).
2. Em [pages.cloudflare.com](https://pages.cloudflare.com), conectar esse
   repositório — build command vazio, output directory `/` (raiz).
3. Em **Custom domains**, adicionar `distribuidoraperesearaujo.com.br` e
   `www.distribuidoraperesearaujo.com.br`.
4. No painel do registro.br, apontar o DNS do domínio para a Cloudflare
   (a própria Cloudflare Pages mostra os registros exatos — geralmente 2
   registros `NS`, ou `CNAME`/`A` se preferir manter o DNS no registro.br).

### Opção 2 — GitHub Pages

1. Mesmo passo 1 acima (subir para um repositório GitHub).
2. Nas configurações do repositório → **Pages** → escolher a branch `master`
   e pasta raiz.
3. Em **Custom domain**, informar `distribuidoraperesearaujo.com.br`.
4. No registro.br, criar os registros DNS que o GitHub Pages indicar
   (tipicamente `A` apontando para os IPs do GitHub Pages + um `CNAME` para
   `www`).

### Opção 3 — Netlify

1. Arrastar esta pasta direto no painel da Netlify (ou conectar ao GitHub).
2. Em **Domain settings**, adicionar `distribuidoraperesearaujo.com.br`.
3. Apontar o DNS conforme instruções da Netlify.

Em qualquer uma das três, o certificado HTTPS é emitido automaticamente e
sem custo pela própria plataforma.

## Formulário de contato

O formulário da página `/contato/` não usa serviço externo: ele monta a mensagem com os dados
preenchidos e abre pronta no WhatsApp do sócio escolhido (Leonardo ou Júnio) ou no e-mail
`distribuidora.peres@hotmail.com`. Nada precisa ser configurado ou confirmado.

## Estrutura

```
build.py                 Gerador do site (valida e gera as páginas)
_src/pages/              Conteúdo das páginas (não publicado; o Jekyll do GitHub Pages ignora pastas com "_")
novidades/novidades.json Notícias
links/                   Página de links (index.html, og.jpg, contato.vcf)
assets/css/site.css      Estilo único (identidade grafite e vermelho, Anton + Montserrat)
assets/js/site.js        Menu, seletor de WhatsApp, animações, contagem de anos, período de 12 anos, filtro
assets/fonts/            Anton e Montserrat (woff2, hospedadas no site)
assets/img/              Logo (WebP), favicons, og-padrao.jpg, mosaico do Instagram, glifo oficial do Instagram
assets/img/12anos/       Logos oficiais de 12 anos e og-12anos.jpg
assets/img/marca/        Kit de marca: capa, logotipo e fotos do Perfil da Empresa no Google; capas de destaques do Instagram
_src/marca/gerar_marca.py Gera o kit de marca (Playwright + Chrome)
.github/workflows/       Regeração diária automática
```

O glifo do Instagram (`assets/img/instagram-glyph-branco.svg`) é o arquivo oficial do Meta Brand Resources
(versão branca), usado sem alterações de forma ou cor.
