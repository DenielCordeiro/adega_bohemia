# CONTEXTO DO PROJETO: ADEGA BOHEMIA

> Documento de continuidade para outra conta do Copilot ou outro assistente. Atualizado em 10/12/2026, com base nas decisões e no código compartilhado durante a conversa. O repositório não foi inspecionado diretamente; confira os arquivos atuais antes de modificar algo.

## 1. Objetivo e escopo

Adega Bohemia é um MVP de **site-vitrine responsivo** para apresentar bebidas, cardápio e eventos de um bar. O público não precisa criar contas ou fazer pedidos no site. A prioridade é fazer a aplicação funcionar antes de refinamentos visuais e integrações.

- Identidade visual provisória: preto, branco e cinzas, limpa e minimalista.
- Layout global: header/nav no `index.html`, conteúdo dinâmico em `<main id="app">`, footer no `index.html`.
- Páginas: **Home**, **Drinks**, **Events** e, futuramente, **Dashboard** administrativo.
- **Users foi descartada** depois de um protótipo funcional de formulário/modal; não faz parte do escopo de negócio. Remover rota, link, arquivos e referências caso ainda existam.
- **Cart também foi descartada**. A antiga página Products passou a se chamar **Drinks**.
- Dashboard deve permitir ao proprietário administrar conteúdo, mas a implementação e o modelo de autenticação ainda não foram definidos.

## 2. Ambiente e tecnologias

- Desenvolvimento em **GitHub Codespaces**, porque o notebook corporativo restringe instalações e USB.
- **Node.js** somente para ferramentas de desenvolvimento/build; não é necessário servidor Node.js em produção neste MVP.
- **pnpm** como gerenciador de pacotes.
- **TypeScript puro**, compilado pelo `tsc` para JavaScript; sem Angular, React ou Vite.
- **Sass** em sintaxe indentada `.sass`, compilado para CSS.
- HTML estático por página, carregado dinamicamente com `fetch` pelo router; SPA com navegação por hash (`#home`, `#drinks`, `#events`, `#dashboard`).
- **Google Apps Script + Google Sheets** foram escolhidos como possível backend e armazenamento, mas a integração ainda não foi implementada. Não pressupor APIs existentes.
- Hospedagem futura: **Netlify ou Vercel**, servindo o conteúdo estático da pasta `dist`.
- Servidor de preview: pacote `serve`, com script `pnpm run dev` executando `serve dist` (conforme relatado).
- Aviso `xsel: Can't open display` ao iniciar `serve` no Codespaces é apenas tentativa frustrada de copiar URL para clipboard; o servidor continua funcionando.

## 3. Organização de arquivos (referência, confirmar no repositório)

```text
adega_bohemia/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── router.ts
│   ├── data                 # dados mockados(apenas para testes)
│   │   ├── drinks.data.ts
│   │   └── events.data.ts
│   ├── pages/
│   │   ├── home/
│   │   │   ├── home.html
│   │   │   ├── home.sass
│   │   │   └── home.ts
│   │   ├── drinks/
│   │   │   ├── drinks.html
│   │   │   ├── drinks.sass
│   │   │   └── drinks.ts
│   │   ├── events/          # próxima implementação
│   │   │   ├── events.html
│   │   │   ├── events.sass
│   │   │   └── events.ts
│   │   └── dashboard/   
│   │   │   ├── dashboard.html
│   │   │   ├── dashboard.sass
│   │   │   └── dashboard.ts    # planejado
│   ├── interfaces/
│   │   └── events.interface.ts
│   ├── services/
│   ├── sass/
│   │   ├── _colors.sass     # ou colors.sass; confirmar
│   │   └── _sizes.sass      # ou sizes.sass; confirmar
│   └── styles/
│       └── main.sass
└── dist/                    # arquivos compilados e copiados
    ├── index.html
    ├── main.js
    ├── router.js
    ├── pages/
    └── styles/
```

**Convenção:** HTML, Sass e TS de uma tela ficam juntos em `src/pages/<nome>/`. Não separar em pastas por tipo sem necessidade. `services/` guarda acesso a dados, `interfaces/` guarda modelos.

## 4. Build e execução

O pipeline foi testado com sucesso:

1. `tsc` compila `.ts` em `.js` dentro de `dist`.
2. `sass src:dist --no-source-map` compila `.sass` em `.css`.
3. Um script copia `src/index.html` para `dist/index.html`.
4. Outro script copia os HTML de `src/pages/**` para a mesma hierarquia em `dist/pages/**` (foi instalado `cpy-cli`).
5. `serve dist` publica a aplicação localmente via porta encaminhada do Codespaces.

Scripts usados/discutidos, **não tratar como cópia garantida do package.json atual**:

```json
{
  "scripts": {
    "dev": "serve dist",
    "watch": "concurrently \"pnpm watch:ts\" \"pnpm watch:sass\"",
    "watch:sass": "sass --watch src:dist",
    "watch:ts": "tsc --watch",
    "build:ts": "tsc",
    "build:sass": "sass src:dist --no-source-map",
    "copy:index": "cp src/index.html dist/index.html",
    "copy:pages": "cpy \"src/pages/**/*.html\" dist/pages --parents",
    "build": "pnpm build:ts && pnpm build:sass && pnpm copy:index && pnpm copy:pages"
  },
}
```

**Verificar o destino real do `cpy --parents`**: o router espera `dist/pages/home/home.html`, etc.; o build deve preservar exatamente essa estrutura, sem inserir um prefixo `src/`. Testar com `find dist -name '*.html'`. Não mudar scripts que já funcionam sem antes verificar.

Comandos de trabalho:

```bash
pnpm install
pnpm build
pnpm run dev
find dist -name '*.html'
```

O `tsconfig.json` foi ajustado para módulos modernos (`NodeNext`/`NodeNext` foi recomendado e o build passou). Imports de módulos TypeScript usam extensão `.js` no código-fonte, por exemplo `import { Home } from './pages/home/home.js'`.

## 5. Router e ciclo de vida das telas

- O `index.html` contém o header/nav e footer permanentes, além de `<main id="app"></main>`.
- Links de navegação usam hash: `href="#home"`, `href="#drinks"`, etc.
- `main.ts` observa `hashchange` e chama `navigate(Routes.X)`; confirmar implementação atual.
- `navigate(page)` busca `./pages/${page}/${page}.html`, insere o HTML no `#app` e **só depois** instancia a classe da página em um `switch`.
- Esse detalhe resolveu um bug real: `new Home()` executado diretamente no fim de `home.ts` rodava antes da injeção de `home.html`, fazendo `getElementById('carousel')` retornar `null`.

Padrão conceitual:

```ts
const response = await fetch(`./pages/${page}/${page}.html`);
if (!response.ok) throw new Error(`Falha ao carregar ${page}`);
const html = await response.text();
const app = document.getElementById('app');
if (!app) return;
app.innerHTML = html;

switch (page) {
  case Routes.HOME:
    new Home();
    break;
  case Routes.DRINKS:
    new Drinks();
    break;
  // Events e Dashboard serão adicionados quando implementados.
}
```

Evitar um `default: new Home()` após carregar HTML de outra rota, pois a classe Home poderia tentar operar sobre elementos inexistentes. Tratar rotas desconhecidas no início da navegação. Cuidar também de erros HTTP e requisições concorrentes em navegação rápida.

## 6. Estilos globais

Paleta escolhida:

```sass
// CORES BRUTAS
$black: #000000
$white: #ffffff
$gray-100: #f5f5f5
$gray-200: #e5e5e5
$gray-300: #d4d4d4
$gray-500: #737373
$gray-700: #404040
$gray-900: #171717
$green: #22c55e
$orange: #f59e0b
$red: #ef4444

// CORES DA APLICAÇÃO
$background: $white
$text: $gray-900
$header-background: $white
$footer-background: $white
$border: $gray-200
$success: $green
$warning: $orange
$error: $red
```

Há um arquivo `sizes.sass` com tokens de espaçamento em `rem`, como `$space-sm`, `$space-md`, `$space-lg`, `$space-xl`, `$space-2xl`. Valores exatos devem ser conferidos no repositório.

O `main.sass` usa `@use '../sass/colors' as *` e `@use '../sass/sizes' as *`, reset CSS, `body` flex-column com `min-height: 100vh`, `.nav` flex, `#app { flex: 1 }`, footer ao final. Bordas devem ter espessura `1px`, não `$space-md`.

CSS de página é compilado para `dist/pages/<page>/<page>.css`; conferir links no `index.html` (por exemplo `./pages/home/home.css`). Não usar `href="home.css"` na raiz.

## 7. Telas e estado atual

### Home: implementada e funcional

- Dois cards de apresentação: Drinks e Eventos.
- Destaque 'Drinks da Casa' com botão para cardápio.
- Carrossel/rolagem horizontal de imagens de eventos.
- Dados de exemplo de eventos no `home.ts` e renderização via array `.map(...).join('')`.
- Container no HTML usa `id="carousel"` (confirmar nome atual) e é preenchido **depois** que o router injeta a página.
- Fotos temporárias podem usar URLs de `picsum.photos`; substituí-las por fotos reais no futuro.

### Drinks: implementada e funcional

- Menu/filtros: drinks com álcool, sem álcool, doses e especiais da casa.
- Grid de cards responsivo, com imagem, nome, descrição e preço.
- Dados fictícios locais em TS; filtros por categoria via `data-category` e `addEventListener`.
- Inicialmente se discutiu até 6 itens por categoria, sem paginação. Como o cliente tem poucos produtos, não há necessidade de limitar permanentemente a seis.
- Posteriormente substituir dados mock por Apps Script/Sheets.

### Users: protótipo descartado

- Foi implementado um formulário com `<dialog>`, validação HTML e renderização de lista local, mas **o negócio não necessita cadastro de clientes/usuários**.
- O usuário decidiu remover essa página. Confirmar se limpeza de arquivos/rotas foi realizada.

### Dashboard: futuro

- Área administrativa para gerenciar drinks, eventos e destaques, não um painel de vendas/clientes.
- Antes de expor operações de escrita, definir autenticação e autorização reais no backend; esconder link ou usar somente verificação no frontend não protege Google Sheets.

## 8. PRÓXIMA TAREFA: página Events

**Decisão final de produto:** mostrar **um único próximo evento em destaque + galeria de álbuns de eventos realizados**. A galeria principal mostra **uma capa por evento** (não todas as fotos). Ao clicar na capa, abre um `<dialog>` nativo contendo as fotos daquele evento.

### Design aprovado

1. Cabeçalho 'Eventos & Experiências', com descrição curta.
2. Seção 'Próximo Evento': card horizontal no desktop (foto grande à esquerda, título/data/hora/descrição e possível botão à direita); no celular, imagem em cima e texto abaixo.
3. Seção 'Eventos Realizados': grid responsivo de capas, com título e data; 3 colunas desktop, 2 tablet, 1 celular, conforme espaço.
4. `<dialog>` de álbum: título, data, botão fechar, fotos em grid (2 colunas desktop, 1 celular), rolagem vertical. Fechar pelo botão e ESC.
5. Paleta neutra, bordas cinzas, espaçamentos `rem`, sem bibliotecas externas ou carrossel dentro do modal.
6. Usar dados fictícios para a primeira versão. Integração Google Apps Script/Sheets virá depois.

### HTML planejado (ainda não confirmado como implementado)

```html
<section id="events-page">
  <header class="events-header">
    <h1>Eventos & Experiências</h1>
    <p>Momentos especiais da Adega Bohemia.</p>
  </header>

  <section id="next-event">
    <h2>Próximo Evento</h2>
    <div id="event-highlight"></div>
  </section>

  <section id="past-events">
    <h2>Eventos Realizados</h2>
    <div id="events-gallery"></div>
  </section>

  <dialog id="event-dialog" aria-labelledby="dialog-event-title">
    <div class="dialog-header">
      <h2 id="dialog-event-title"></h2>
      <button type="button" id="close-event-dialog" aria-label="Fechar álbum">✕</button>
    </div>
    <p id="dialog-event-date"></p>
    <div id="dialog-event-photos"></div>
  </dialog>
</section>
```

### Modelo de dados proposto

Já existe `events.interface.ts` usado pela Home. Avaliar compatibilidade antes de alterar:

```ts
export interface Events {
  _id: string;
  title: string;
  description: string;
  date: string;       // preferir ISO YYYY-MM-DD
  image: string;      // capa
  photos: string[];   // fotos do álbum
}
```

Talvez seja útil distinguir próximo evento de eventos passados com `status` ou filtragem por data, mas não implementar complexidade desnecessária. Horário pode exigir um campo separado se for mostrado no card.

### Classe planejada

```ts
export class EventsPage {
  constructor() { this.init(); }
  private init(): void {
    this.renderNextEvent();
    this.renderGallery();
    this.bindEvents();
  }
  private renderNextEvent(): void { /* ... */ }
  private renderGallery(): void { /* ... */ }
  private openAlbum(eventId: string): void { /* ... */ }
  private closeAlbum(): void { /* ... */ }
  private bindEvents(): void { /* ... */ }
}
```

Instanciar `new EventsPage()` no router **depois** de `app.innerHTML = html`, como feito na Home e Drinks. Adicionar `Routes.EVENTS`, link `#events` e CSS da página. Ao renderizar dados externos, preferir `createElement`/`textContent` para evitar injeção HTML; validar URLs de imagem.

### Critérios de conclusão

- Próximo evento aparece em destaque, ou mensagem amigável quando não houver.
- Capas dos eventos anteriores aparecem em grid responsivo.
- Clique em capa abre o álbum correto no `<dialog>`.
- Fechar funciona por botão e ESC.
- Não há erros no console nem 404 de HTML/CSS/JS.
- `pnpm build` e `pnpm run dev` funcionam no Codespaces.
- A página se comporta bem em telas pequenas.

## 9. Git e continuidade

- Branch `main` foi usada no começo.
- Foi orientado criar e trabalhar em `develop` com `git checkout -b develop` e `git push -u origin develop`.
- Confirmar branch atual com `git branch --show-current`.
- Após terminar Events, criar commit específico na `develop`, sem misturar alterações não relacionadas.
- Idealmente `dist/` fica no `.gitignore`, pois é gerado pelo build.

## 10. Preferências do desenvolvedor

- Comunicação em português brasileiro, com explicações práticas e passo a passo.
- Evitar frameworks, dependências e arquitetura excessiva sem necessidade real.
- Preservar HTML + Sass + TypeScript agrupados por página.
- Construir primeiro com dados fictícios, depois integrar dados reais.
- Priorizar uma tela funcional por vez, com design limpo e responsivo.
- Não sair implementando antes de alinhar decisões de negócio e UX.

## 11. Mensagem sugerida para abrir outra conversa

> Estou desenvolvendo o site Adega Bohemia com TypeScript puro, Sass, pnpm e GitHub Codespaces, sem Vite ou frameworks. Leia este arquivo de contexto e considere o repositório como fonte de verdade para os arquivos atuais. Home e Drinks já funcionam. Users e Cart saíram do escopo. Quero continuar pela tela Events: um próximo evento em destaque, capas de eventos realizados e um dialog para abrir o álbum de fotos. Vamos implementar aos poucos, preservando minha estrutura e meu router, começando pelo HTML e Sass e depois TypeScript.
