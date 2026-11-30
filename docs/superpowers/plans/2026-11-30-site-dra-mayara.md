# Site da Dra. Mayara Santarém — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar um site estático de duas páginas que apresenta a Dra. Mayara Santarém, abre o WhatsApp e o Calendly, explica o pré-agendamento via PIX e mostra o cadastro na APEPI e na ABRACE para quem já tem receita.

**Architecture:** Vite serve duas páginas HTML. TypeScript monta o HTML a partir de um único `site` config e de módulos de texto. O CSS, não o JavaScript, resolve celular, tablet e monitor. Vitest com happy-dom testa links, textos e a presença das regras de layout no CSS. Não há backend, banco nem integração de pagamento.

**Tech Stack:** Vite 6, TypeScript 5, Vitest 3, happy-dom. Fontes Newsreader e Source Sans 3 via Google Fonts.

## Global Constraints

- Nome visível: Dra. Mayara Santarém. CRM: CRM-PR 32431.
- Preço na abertura: `Consulta online · R$ 200 · 45 a 60 minutos. Retorno incluso, em até 30 dias.`
- Calendly da primeira consulta: `https://calendly.com/dramayarasantarem`, sempre `target="_blank"`.
- `returnCalendlyUrl` fica `""`. Nenhum botão de retorno enquanto esse valor estiver vazio.
- WhatsApp exibido: `+55 41 9711-1138`. Link: `https://wa.me/554197111138`.
- Mensagem dos botões gerais: `Olá, Dra. Mayara, vim pelo site.`
- Mensagem do comprovante: `Olá, Dra. Mayara, segue o comprovante do PIX da minha consulta.`
- Chave PIX: `mayara.santarem@gmail.com`.
- Aviso: `Ao escolher um horário, ele fica como pré-agendamento. A consulta só é confirmada quando eu recebo o comprovante do PIX de R$ 200 no WhatsApp. Se o comprovante não chegar no mesmo dia, eu libero o horário.`
- Cores: fundo `#F6F1EA`, texto `#2C2825`, texto secundário `#5E564E`, cartão `#FFFCF8`, botão `#3E6B52`, hover `#2F5340`, coral `#E07A6A` só num detalhe.
- Títulos em Newsreader. Corpo e botões em Source Sans 3.
- Miolo no máximo `1120px`. Texto longo no máximo `65ch`.
- Abaixo de 1024 px: uma coluna, foto acima do texto, barra fixa embaixo, topo só com o nome.
- A partir de 1024 px: texto à esquerda e foto à direita, atalhos no topo, sem barra de baixo.
- Até 719 px: ícones em duas colunas e um depoimento por vez. De 720 px em diante: dois depoimentos.
- Botões com pelo menos 44 px de altura. Sem rolagem horizontal. `overflow-x: hidden` no body.
- A inicial não contém `APEPI`, `ABRACE`, `Desembargador` nem `Araucárias`.
- Cartões de CBD e a página de associações não listam dose em mg, catálogo de óleo nem modo de usar.
- O carrossel não usa `setInterval` nem autoplay.
- Textos longos e as cinco perguntas saem do spec `docs/superpowers/specs/2026-11-30-site-dra-mayara-design.md`, íntegros, com a frase extra do retorno incluso.
- Não alterar `git config`. Se o commit falhar por falta de autor, parar e pedir nome e e-mail. Não inventar identidade.
- Não criar README nem integração de pagamento.

---

## File structure

- `package.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore` — ferramenta.
- `src/config.ts` — únicos valores de contato, preço e links.
- `src/links.ts` — monta os hrefs de WhatsApp e decide se o retorno aparece.
- `src/html.ts` — `escapeHtml`.
- `src/render/shell.ts` — topo, rodapé e barra fixa.
- `src/content/home.ts` — cuidados, depoimentos, textos longos, CBD e perguntas.
- `src/content/associations.ts` — texto e passos das duas associações.
- `src/render/home.ts` — HTML da inicial.
- `src/render/associations.ts` — HTML de `/associacoes`.
- `src/carousel.ts` — setas do carrossel, sem autoplay.
- `src/styles/global.css` — visual e breakpoints.
- `src/home.ts`, `src/associations.ts` — entradas.
- `index.html`, `associacoes.html` — documentos.
- `public/images/mayara.jpg` — retrato aprovado.
- `tests/*.test.ts` — um arquivo de teste por tarefa.

### Task 1: Configuração e links

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `src/config.ts`
- Create: `src/links.ts`
- Test: `tests/links.test.ts`

**Interfaces:**
- Consumes: nada.
- Produces: `site`, `whatsappHref(message: string): string`, `generalWhatsappHref(): string`, `receiptWhatsappHref(): string`, `showReturnBooking(): boolean`.

- [ ] **Step 1: Write the failing test**

Create `tests/links.test.ts`:

```typescript
import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import {
  generalWhatsappHref,
  receiptWhatsappHref,
  showReturnBooking,
  whatsappHref,
} from "../src/links"

describe("links", () => {
  it("keeps contact values from the spec", () => {
    expect(site.whatsappDisplay).toBe("+55 41 9711-1138")
    expect(site.whatsappE164).toBe("554197111138")
    expect(site.pixKey).toBe("mayara.santarem@gmail.com")
    expect(site.calendlyUrl).toBe("https://calendly.com/dramayarasantarem")
    expect(site.returnCalendlyUrl).toBe("")
    expect(site.name).toBe("Dra. Mayara Santarém")
    expect(site.crm).toBe("CRM-PR 32431")
  })

  it("builds a wa.me link with the encoded message", () => {
    expect(whatsappHref("Olá, teste")).toBe(
      "https://wa.me/554197111138?text=Ol%C3%A1%2C%20teste",
    )
  })

  it("uses two different prepared messages", () => {
    expect(generalWhatsappHref()).toContain(
      encodeURIComponent("Olá, Dra. Mayara, vim pelo site."),
    )
    expect(receiptWhatsappHref()).toContain(
      encodeURIComponent(
        "Olá, Dra. Mayara, segue o comprovante do PIX da minha consulta.",
      ),
    )
    expect(generalWhatsappHref()).not.toBe(receiptWhatsappHref())
  })

  it("hides the return booking until a url exists", () => {
    expect(showReturnBooking()).toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/links.test.ts`

Expected: FAIL because `src/config.ts` and `src/links.ts` do not exist. If Vitest itself is missing, do Step 3's install first and run this command again. The test must fail on missing modules before the implementation exists.

- [ ] **Step 3: Write minimal implementation**

Create `package.json`:

```json
{
  "name": "dra-mayara",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "devDependencies": {
    "happy-dom": "^20.0.10",
    "typescript": "^5.9.3",
    "vite": "^7.2.6",
    "vitest": "^4.0.15"
  }
}
```

Create `vite.config.ts`:

```typescript
import { resolve } from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        associacoes: resolve(__dirname, "associacoes.html"),
      },
    },
  },
  test: {
    environment: "happy-dom",
    include: ["tests/**/*.test.ts"],
  },
})
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "lib": ["ES2022", "DOM"],
    "types": ["vite/client"],
    "skipLibCheck": true
  },
  "include": ["src", "tests", "vite.config.ts"]
}
```

Create `.gitignore`:

```
node_modules
dist
```

Create `src/config.ts`:

```typescript
export const site = {
  name: "Dra. Mayara Santarém",
  crm: "CRM-PR 32431",
  priceLine:
    "Consulta online · R$ 200 · 45 a 60 minutos. Retorno incluso, em até 30 dias.",
  calendlyUrl: "https://calendly.com/dramayarasantarem",
  returnCalendlyUrl: "",
  whatsappE164: "554197111138",
  whatsappDisplay: "+55 41 9711-1138",
  pixKey: "mayara.santarem@gmail.com",
  doctoraliaReviewsUrl:
    "https://www.doctoralia.com.br/perfil/mayara-santarem#profile-reviews",
  generalWhatsappMessage: "Olá, Dra. Mayara, vim pelo site.",
  receiptWhatsappMessage:
    "Olá, Dra. Mayara, segue o comprovante do PIX da minha consulta.",
  prebookingNotice:
    "Ao escolher um horário, ele fica como pré-agendamento. A consulta só é confirmada quando eu recebo o comprovante do PIX de R$ 200 no WhatsApp. Se o comprovante não chegar no mesmo dia, eu libero o horário.",
  portraitSrc: "/images/mayara.jpg",
  portraitAlt:
    "Dra. Mayara Santarém sorrindo, de jaleco branco e camisa verde, com um quadro colorido ao fundo.",
} as const
```

Create `src/links.ts`:

```typescript
import { site } from "./config"

export function whatsappHref(message: string): string {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`
}

export function generalWhatsappHref(): string {
  return whatsappHref(site.generalWhatsappMessage)
}

export function receiptWhatsappHref(): string {
  return whatsappHref(site.receiptWhatsappMessage)
}

export function showReturnBooking(): boolean {
  return site.returnCalendlyUrl.trim().length > 0
}
```

Run: `npm install`

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/links.test.ts`

Expected: PASS, 4 tests.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vite.config.ts tsconfig.json .gitignore src/config.ts src/links.ts tests/links.test.ts
git commit -m "Add site contact config and WhatsApp links."
```

If commit fails because git has no author, stop and ask. Do not run `git config`.

### Task 2: CSS responsivo

**Files:**
- Create: `src/styles/global.css`
- Test: `tests/responsive.test.ts`

**Interfaces:**
- Consumes: as cores e larguras dos Global Constraints.
- Produces: classes `.wrap`, `.prose`, `.hero`, `.care-grid`, `.carousel-track`, `.sticky-bar`, `.header-nav`, `.button`, `.accent`.

- [ ] **Step 1: Write the failing test**

Create `tests/responsive.test.ts`:

```typescript
import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const css = readFileSync("src/styles/global.css", "utf8")

describe("responsive css", () => {
  it("locks the palette and type", () => {
    expect(css).toContain("#F6F1EA")
    expect(css).toContain("#2C2825")
    expect(css).toContain("#5E564E")
    expect(css).toContain("#FFFCF8")
    expect(css).toContain("#3E6B52")
    expect(css).toContain("#2F5340")
    expect(css).toContain("#E07A6A")
    expect(css).toContain("Newsreader")
    expect(css).toContain("Source Sans 3")
  })

  it("keeps a centered column on large monitors", () => {
    expect(css).toContain("max-width: 1120px")
    expect(css).toContain("65ch")
    expect(css).toContain("overflow-x: hidden")
  })

  it("switches layout at 1024px and stacks cards on phones", () => {
    expect(css).toContain("@media (max-width: 1023px)")
    expect(css).toContain("@media (min-width: 1024px)")
    expect(css).toContain("@media (max-width: 719px)")
    expect(css).toContain("@media (min-width: 720px)")
    expect(css).toContain("min-height: 44px")
    expect(css).toContain("env(safe-area-inset-bottom)")
    expect(css).toContain("orientation: landscape")
  })

  it("does not autoplay the carousel", () => {
    expect(css).not.toContain("animation:")
    expect(css).toContain("scroll-snap-type: x mandatory")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/responsive.test.ts`

Expected: FAIL because `src/styles/global.css` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/styles/global.css` with exactly this stylesheet:

```css
:root {
  --bg: #F6F1EA;
  --ink: #2C2825;
  --muted: #5E564E;
  --card: #FFFCF8;
  --sage: #3E6B52;
  --sage-dark: #2F5340;
  --coral: #E07A6A;
  --serif: "Newsreader", Georgia, serif;
  --sans: "Source Sans 3", "Segoe UI", sans-serif;
}

*,
*::before,
*::after { box-sizing: border-box; }

html, body { overflow-x: hidden; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 1.125rem;
  line-height: 1.6;
}

img { max-width: 100%; height: auto; display: block; }

a { color: var(--sage-dark); }

h1, h2, .serif { font-family: var(--serif); font-weight: 560; line-height: 1.15; }

h1 { font-size: clamp(2rem, 5vw, 4rem); margin: 0.4rem 0; }

h2 { font-size: clamp(1.7rem, 3vw, 2.6rem); margin: 0 0 1rem; }

.wrap { width: min(1120px, calc(100% - 2rem)); margin-inline: auto; }

.prose { max-width: 65ch; }

.accent {
  display: inline-block;
  width: 2.5rem;
  height: 3px;
  background: var(--coral);
  border: 0;
  margin: 0 0 1rem;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: color-mix(in srgb, var(--bg) 92%, white);
  border-bottom: 1px solid color-mix(in srgb, var(--ink) 8%, transparent);
}

.header-inner, .header-actions, .sticky-actions { display: flex; align-items: center; gap: 0.75rem; }

.header-inner { justify-content: space-between; min-height: 4rem; }

.brand { color: var(--ink); text-decoration: none; font-family: var(--serif); font-size: 1.25rem; }

.header-nav { display: flex; gap: 1rem; }

.header-nav a { color: var(--ink); text-decoration: none; }

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
}

.button-primary { background: var(--sage); color: white; }
.button-primary:hover { background: var(--sage-dark); }
.button-secondary { background: transparent; color: var(--sage-dark); border: 1px solid var(--sage); }

.link-fallback { color: var(--muted); font-size: 0.95rem; overflow-wrap: anywhere; }

.hero, .section { padding: 2.5rem 0; }

.hero-photo {
  width: 100%;
  border-radius: 1.25rem;
  object-fit: cover;
  object-position: center 20%;
  max-height: 70vh;
}

.kicker, .sticky-note, .proof { color: var(--muted); }

.proof { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding: 0; list-style: none; }
.proof a { color: inherit; }

.care-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.care-grid article, .cbd-card, .association, .carousel-card, .faq-item {
  background: var(--card);
  border-radius: 1rem;
  padding: 1rem 1.1rem;
}

.carousel-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 100%;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.carousel-card { scroll-snap-align: start; }
.carousel-controls { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
.carousel-controls button { min-height: 44px; min-width: 44px; }

.sticky-bar {
  display: none;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  background: var(--card);
  padding: 0.5rem 1rem calc(0.5rem + env(safe-area-inset-bottom));
  box-shadow: 0 -8px 24px color-mix(in srgb, var(--ink) 8%, transparent);
}
.sticky-actions { display: grid; grid-template-columns: 1fr 1fr; }

.footer { padding: 2rem 0 3rem; color: var(--muted); }

@media (max-width: 1023px) {
  .header-nav, .header-actions { display: none; }
  .sticky-bar { display: block; }
  body { padding-bottom: calc(6.5rem + env(safe-area-inset-bottom)); }
}

@media (min-width: 720px) {
  .carousel-track { grid-auto-columns: calc(50% - 0.5rem); }
  .proof { grid-template-columns: repeat(4, 1fr); }
}

@media (max-width: 719px) {
  .care-grid { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 1024px) {
  .hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3rem; align-items: center; }
  .hero-copy { order: 1; }
  .hero-photo { order: 2; }
  .care-grid { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
  .sticky-bar { display: none; }
}

@media (max-width: 1023px) and (orientation: landscape) {
  .hero-photo { max-height: 42vh; }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/responsive.test.ts`

Expected: PASS, 4 tests.

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css tests/responsive.test.ts
git commit -m "Add responsive layout styles for every screen width."
```

### Task 3: Topo, rodapé e barra fixa

**Files:**
- Create: `src/html.ts`
- Create: `src/render/shell.ts`
- Test: `tests/shell.test.ts`

**Interfaces:**
- Consumes: `site`, `generalWhatsappHref`, `showReturnBooking` from Task 1. `escapeHtml(value: string): string`.
- Produces: `renderHeader()`, `renderFooter()`, `renderStickyBar()`, `renderShell(main: string): string`.

- [ ] **Step 1: Write the failing test**

Create `tests/shell.test.ts`:

```typescript
import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { generalWhatsappHref } from "../src/links"
import { renderShell } from "../src/render/shell"

describe("shell", () => {
  it("renders identity, one agenda link, and the general WhatsApp", () => {
    document.body.innerHTML = renderShell("<main>conteudo</main>")
    expect(document.body.textContent).toContain(site.name)
    expect(document.body.textContent).toContain(site.crm)
    expect(document.body.textContent).toContain("conteudo")

    const agendas = [...document.querySelectorAll("a")].filter(
      (anchor) => anchor.getAttribute("href") === site.calendlyUrl,
    )
    expect(agendas.length).toBeGreaterThan(0)
    expect(
      [...document.querySelectorAll("a")].some(
        (anchor) => anchor.getAttribute("href") === generalWhatsappHref(),
      ),
    ).toBe(true)
    expect(document.body.textContent).not.toContain("Retorno — consulta online")
    expect(document.querySelector(".sticky-bar")).not.toBeNull()
    expect(document.querySelector('a[href="/associacoes"]')).not.toBeNull()
    expect(document.body.innerHTML).toContain("Se não abrir, copie este endereço")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/shell.test.ts`

Expected: FAIL because `src/render/shell.ts` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/html.ts`:

```typescript
export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}
```

Create `src/render/shell.ts`:

```typescript
import { site } from "../config"
import { escapeHtml } from "../html"
import { generalWhatsappHref, showReturnBooking } from "../links"

const nav = [
  ["/#cuidado", "Cuidado"],
  ["/#cannabis", "Cannabis"],
  ["/#sobre", "Sobre"],
  ["/#perguntas", "Perguntas"],
] as const

function actionLinks(): string {
  const whatsapp = generalWhatsappHref()
  const calendly = site.calendlyUrl
  const returnLink = showReturnBooking()
    ? `<a class="button button-secondary" href="${escapeHtml(site.returnCalendlyUrl)}" target="_blank" rel="noopener noreferrer">Agendar retorno</a>`
    : ""
  return `${returnLink}
    <a class="button button-secondary" href="${escapeHtml(whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(whatsapp)}</p>
    <a class="button button-primary" href="${escapeHtml(calendly)}" target="_blank" rel="noopener noreferrer">Agendar consulta</a>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(calendly)}</p>`
}

export function renderHeader(): string {
  const links = nav
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join("")
  return `<header class="header"><div class="wrap header-inner">
    <a class="brand" href="/">${escapeHtml(site.name)}</a>
    <nav class="header-nav">${links}</nav>
    <div class="header-actions">${actionLinks()}</div>
  </div></header>`
}

export function renderStickyBar(): string {
  return `<div class="sticky-bar"><div class="wrap">
    <p class="sticky-note">Pré-agendamento. A confirmação é depois do PIX.</p>
    <div class="sticky-actions">${actionLinks()}</div>
  </div></div>`
}

export function renderFooter(): string {
  return `<footer class="footer"><div class="wrap">
    <p>${escapeHtml(site.name)} · ${escapeHtml(site.crm)} · consulta online</p>
    <p><a href="/#cuidado">Cuidado</a> · <a href="/#cannabis">Cannabis</a> · <a href="/#sobre">Sobre</a> · <a href="/#perguntas">Perguntas</a> · <a href="/associacoes">Já tenho receita</a></p>
  </div></footer>`
}

export function renderShell(main: string): string {
  return `${renderHeader()}<main>${main}</main>${renderFooter()}${renderStickyBar()}`
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/shell.test.ts`

Expected: PASS, 1 test.

- [ ] **Step 5: Commit**

```bash
git add src/html.ts src/render/shell.ts tests/shell.test.ts
git commit -m "Add the shared header, footer, and mobile action bar."
```

### Task 4: Conteúdo da página inicial

**Files:**
- Create: `src/content/home.ts`
- Test: `tests/home-content.test.ts`

**Interfaces:**
- Consumes: nada além das strings do spec.
- Produces: `careItems`, `reviews`, `longform`, `cbdCards`, `questions`, `associationsTeaser`. Cada item de `careItems` e `cbdCards` tem `title` e `body`. Cada review tem `name`, `when`, `quote`. Cada question tem `question` e `answer`. `longform` tem `clinica`, `cannabis`, `telemedicina`, `sobre`, cada um com `title` e `paragraphs: string[]`. `telemedicina` também tem `subtitle`.

- [ ] **Step 1: Write the failing test**

Create `tests/home-content.test.ts`:

```typescript
import { describe, expect, it } from "vitest"
import {
  careItems,
  cbdCards,
  longform,
  questions,
  reviews,
} from "../src/content/home"

describe("home content", () => {
  it("has five care items and eight reviews in the approved order", () => {
    expect(careItems.map((item) => item.title)).toEqual([
      "Exames de Rotina",
      "Prescrição de Cannabis",
      "Todas as idades e famílias",
      "Clínica Geral",
      "Tratamento Participativo",
    ])
    expect(reviews).toHaveLength(8)
    expect(reviews[0]?.name).toBe("Iarandu Mesquita")
    expect(reviews[7]?.name).toBe("DVS")
  })

  it("keeps the supplied long texts and the included return visit", () => {
    expect(longform.clinica.paragraphs.join(" ")).toContain("Programa de Saúde da Família")
    expect(longform.cannabis.paragraphs.join(" ")).toContain("USP")
    expect(longform.telemedicina.paragraphs.join(" ")).toContain("Conselho Federal de Medicina")
    expect(longform.sobre.paragraphs.join(" ")).toContain("Universidade de Lisboa")
    expect(questions).toHaveLength(5)
    expect(questions[2]?.answer).toContain("incluso nos R$ 200")
  })

  it("explains CBD in her voice without naming an association", () => {
    expect(cbdCards).toHaveLength(5)
    const joined = cbdCards.map((card) => card.body).join(" ")
    expect(joined).toContain("sistema endocanabinoide")
    expect(joined).not.toContain("APEPI")
    expect(joined).not.toContain("ABRACE")
    expect(joined).not.toMatch(/\d+\s*mg/)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/home-content.test.ts`

Expected: FAIL because `src/content/home.ts` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/content/home.ts` with this exact module. The strings are the approved copy.

```typescript
export const careItems = [
  { title: "Exames de Rotina", body: "A saúde começa na prevenção." },
  { title: "Prescrição de Cannabis", body: "Quando há indicação, pode ser um importante aliado no tratamento." },
  { title: "Todas as idades e famílias", body: "Da gestação ao envelhecer, todas as idades são bem vindas." },
  { title: "Clínica Geral", body: "Cuidado integral e saúde centralizada." },
  { title: "Tratamento Participativo", body: "Decisões compartilhadas, médico e paciente juntos no tratamento." },
]

export const reviews = [
  { name: "Iarandu Mesquita", when: "agosto de 2024", quote: "Dra Mayara tem um atendimento humanizado que é raro hoje em dia. Mesmo a consulta sendo online me senti muito acolhido. Dá pra ver que ela ama o que ela faz." },
  { name: "Giorgia", when: "julho de 2024", quote: "Abordagem integral da saúde, com escuta e sensibilidade." },
  { name: "AJS", when: "outubro de 2024", quote: "A Dra é muito acessível e explicou em detalhes o uso dos canabidióides. Eu gostei muito da explicação e da abordagem do atendimento. Ainda não iniciei o uso mas estou bastante confiante!" },
  { name: "Lunardo de Campos", when: "julho de 2024", quote: "Médica excelente, bastante atenciosa e competente! Investiga a fundo todas as questões da saúde, monta um histórico detalhado e explica todos os procedimentos e dúvidas que surgem." },
  { name: "Isidoro", when: "setembro de 2024", quote: "Dra. Muito atenciosa e ótima explanação. Não deixou dúvidas e bom acompanhamento." },
  { name: "Zeh Vidal", when: "janeiro de 2025", quote: "Excelente profissional! Estou providenciando meu óleo de CBD." },
  { name: "Romero Meireles", when: "julho de 2024", quote: "Excelente atendimento. Ótima profissional. Muito atenciosa e segura." },
  { name: "DVS", when: "outubro de 2024", quote: "Gostei muito, desde o atendimento da recepcionista até a consulta médica, as explicações e encaminhamentos." },
]

export const longform = {
  clinica: {
    title: "Porque ter uma Clínica Geral?",
    paragraphs: [
      "Na minha jornada de mais de 10 anos trabalhando em diversas áreas da medicina, tanto no sistema público de saúde quanto no setor privado, reconheço o valor inestimável do clínico geral no sistema de saúde. Nossa atuação vai muito além do tratamento de condições específicas; envolve fornecer um cuidado médico integrado e personalizado. Em meus atendimentos, procuro estabelecer um vínculo emocional profundo com meus pacientes, o que é fundamental para compreender suas necessidades únicas e proporcionar um tratamento mais efetivo.",
      "Além do cuidado direto, a interação com especialistas é vital, permitindo um tratamento mais completo e coordenado. Esta colaboração assegura que todos os aspectos da saúde do paciente sejam abordados. Nosso foco também inclui a promoção da saúde e a prevenção de doenças, considerando os aspectos físicos, mentais e emocionais. Esta abordagem, que valoriza o bem-estar integral do paciente, é uma parte essencial do que significa ser clínica geral, demonstrando o impacto positivo de um acompanhamento médico contínuo e abrangente.",
    ],
  },
  cannabis: {
    title: "Entenda os benefícios do Tratamento com Cannabis",
    paragraphs: [
      "A cannabis está se revelando uma alternativa de tratamento promissora na medicina, oferecendo ajuda para uma variedade de condições, incluindo dores constantes, inflamações, problemas de sono e até dependência química. O que torna esse tratamento especial é a forma como é personalizado para cada paciente, com os médicos ajustando cuidadosamente a dosagem para maximizar a eficácia e minimizar os riscos. As pesquisas científicas estão confirmando que a cannabis é um remédio natural com muitos benefícios e poucos riscos. Esses avanços estão mudando a forma como lidamos com doenças complexas. No final de minha própria jornada de aprendizado, após realizar cursos de prescrição na USP e na SBEC, fiquei encantada com as possibilidades oferecidas por essa ferramenta terapêutica. A oportunidade de proporcionar um tratamento com tantos benefícios e tão poucos riscos é realmente empolgante para o futuro da medicina e para o bem-estar dos pacientes.",
    ],
  },
  telemedicina: {
    title: "Atendimento sem fronteiras",
    subtitle: "Telemedicina",
    paragraphs: [
      "Em minha prática médica, a telemedicina se revelou como uma ferramenta valiosa, proporcionando praticidade e permitindo a manutenção de um contato constante com os pacientes, independentemente de sua localização. Essa modalidade permite consultas eficientes, mantendo um alto padrão de atendimento, mesmo à distância. Priorizo sempre a escuta ativa e uma comunicação clara em cada sessão virtual, criando um ambiente acolhedor e empático. Essa abordagem humanizada é fundamental para garantir que os pacientes se sintam cuidados e entendidos. A telemedicina, além de facilitar o acesso ao cuidado médico, é reconhecida pelo Conselho Federal de Medicina (CFM) como uma opção segura e eficaz, reafirmando seu papel importante no sistema de saúde atual.",
    ],
  },
  sobre: {
    title: "Mais de 12 anos de experiência",
    paragraphs: [
      "Minha carreira na medicina é marcada por experiências diversas e enriquecedoras. Por anos, trabalhei em prontos atendimentos, ganhando confiança e habilidade para lidar com emergências. Como coordenadora do ambulatório de um grande festival de música, por 8 anos, tive a oportunidade de implantar um atendimento focado no acolhimento e na escuta ativa, oferecendo cuidado respeitoso e integral. Minha experiência no CAPS reforçou minha compreensão sobre a saúde mental e a importância crucial de uma equipe multidisciplinar. No Programa de Saúde da Família (PSF) do SUS, aproximei-me dos pacientes e de suas famílias, atuando diretamente na comunidade. No ambulatório da Renault, além de atender emergências, foquei na promoção da saúde mental e física dos funcionários.",
      "Cresci em um lar acolhedor e libertador, guiada por educadores que me ensinaram o valor do conhecimento e da empatia. Desde cedo, desenvolvi uma forte conexão com a arte, uma paixão que permanece até hoje através do meu trabalho com fotografia. Acredito firmemente no poder da arte como uma expressão profunda da alma, e isso se reflete em minha abordagem à medicina, onde a subjetividade e a individualidade de cada paciente são valorizadas.",
      "Minha formação na Universidade Federal do Paraná (UFPR) foi apenas o começo de uma jornada como médica e em 2019 tive oportunidade de validar meu diploma pela Universidade de Lisboa, onde apresentei uma pesquisa importante sobre o atendimento ginecológico a mulheres lésbicas e bissexuais. Como parte da comunidade LGBTQIA+, compreendo a necessidade de um atendimento médico respeitoso e humanizado.",
      "A capacitação em parto domiciliar no Instituto GAMA em São Paulo e a experiência em partos domiciliares foram particularmente gratificantes, reforçando meu compromisso com uma medicina mais empática e focada na melhoria da qualidade de vida. Minha visão é por uma nova medicina, menos alopática e mais centrada no acolhimento, na escuta ativa e no respeito aos pacientes.",
    ],
  },
}

export const cbdCards = [
  { title: "O que é o CBD", body: "CBD é o apelido do canabidiol, uma substância da cannabis. Ele não é a mesma coisa que o THC, aquele que deixa a pessoa “alta”. Quando a gente fala de cannabis medicinal, muitas vezes está falando de CBD. Às vezes ele vem junto com outros componentes da planta. O que muda é a indicação, e isso a gente vê na consulta." },
  { title: "O seu corpo já tem um sistema para isso", body: "O nome é comprido: sistema endocanabinoide. Na prática, é uma rede de mensagens do corpo, ligada a dor, sono, humor e fome. Os componentes da cannabis conseguem conversar com essa rede. Por isso a mesma planta não serve do mesmo jeito para todo mundo." },
  { title: "O que a medicina já estudou", body: "Existe pesquisa para dor que não passa, inflamação, sono e outras situações. Isso não quer dizer que sirva para qualquer pessoa, nem que troque qualquer tratamento. Eu olho o que já foi estudado e, principalmente, o que faz sentido para você." },
  { title: "Como funciona no Brasil", body: "Aqui isso é regulamentado. Quando há indicação, eu posso prescrever. Em alguns casos, a ANVISA autoriza trazer o produto de fora. Não é para começar por conta própria. O caminho a gente vê junto, na consulta." },
  { title: "O que a gente conversa na consulta", body: "Eu quero ouvir a sua história, o que você já tentou, o que está sentindo e o que você espera. Só então eu digo se a cannabis faz sentido no seu caso. Se fizer, eu explico o caminho com calma. O retorno, incluso nos R$ 200, serve para a gente ajustar o cuidado." },
]

export const questions = [
  { question: "Como funciona o atendimento?", answer: "Meu atendimento é personalizado, seja online ou presencial, com consultas que duram entre 45 minutos e 1 hora. Priorizo um cuidado atencioso para entender e atender suas necessidades de saúde da melhor forma possível." },
  { question: "Quais são os meios de pagamento aceitos?", answer: "Aceitamos cartões, PIX e depósitos para sua comodidade." },
  { question: "Tenho direito a uma consulta de retorno?", answer: "Sim, todos os pacientes têm direito a uma consulta de retorno online, com duração média de 20 minutos, podendo se estender conforme a necessidade. Essa consulta pode ser agendada dentro de 30 dias após a consulta inicial. Esse retorno está incluso nos R$ 200 da consulta inicial." },
  { question: "O consultório aceita plano de saúde?", answer: "Não trabalhamos com planos de saúde, mas emitimos nota fiscal para possível reembolso." },
  { question: "O uso de cannabis é proibido no Brasil?", answer: "O uso de cannabis para fins medicinais é regulamentado no Brasil. A ANVISA permite a prescrição e a importação de medicamentos à base de cannabis para casos específicos, mediante autorização." },
]

export const associationsTeaser = "Se a consulta terminar com receita, eu te explico o caminho nas associações com que trabalho."
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/home-content.test.ts`

Expected: PASS, 3 tests.

- [ ] **Step 5: Commit**

```bash
git add src/content/home.ts tests/home-content.test.ts
git commit -m "Add the approved home page copy."
```

### Task 5: HTML da página inicial

**Files:**
- Create: `src/render/home.ts`
- Test: `tests/home-page.test.ts`

**Interfaces:**
- Consumes: `renderShell` from Task 3; `site` and link helpers from Task 1; content exports from Task 4.
- Produces: `renderBookingNotice(): string`, `renderHomePage(): string`.

- [ ] **Step 1: Write the failing test**

Create `tests/home-page.test.ts`:

```typescript
import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { receiptWhatsappHref } from "../src/links"
import { renderHomePage } from "../src/render/home"

describe("home page", () => {
  it("shows the hero, the booking rule, and the PIX key", () => {
    document.body.innerHTML = renderHomePage()
    const text = document.body.textContent ?? ""
    expect(text).toContain("Porque cada paciente é único, o cuidado também deve ser.")
    expect(text).toContain(site.priceLine)
    expect(text).toContain(site.prebookingNotice)
    expect(text).toContain(site.pixKey)
    expect(document.querySelector(`img[src="${site.portraitSrc}"]`)).not.toBeNull()
    expect(
      [...document.querySelectorAll("a")].some(
        (anchor) => anchor.getAttribute("href") === receiptWhatsappHref(),
      ),
    ).toBe(true)
  })

  it("renders every section without association names or a street address", () => {
    document.body.innerHTML = renderHomePage()
    for (const id of ["abertura", "prova", "cuidado", "opinioes", "clinica-geral", "cannabis", "telemedicina", "sobre", "perguntas", "fecho"]) {
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(document.querySelectorAll("#cuidado article")).toHaveLength(5)
    expect(document.querySelectorAll("#opinioes article")).toHaveLength(8)
    expect(document.querySelectorAll("#cannabis .cbd-card")).toHaveLength(5)
    const details = document.querySelectorAll("#perguntas details")
    expect(details).toHaveLength(5)
    expect(details[0]?.hasAttribute("open")).toBe(true)
    expect(details[1]?.hasAttribute("open")).toBe(false)
    expect(document.querySelector('a[href="/associacoes"]')?.textContent).toContain("Já tenho receita")
    const text = document.body.textContent ?? ""
    expect(text).not.toContain("APEPI")
    expect(text).not.toContain("ABRACE")
    expect(text).not.toContain("Desembargador")
    expect(text).not.toContain("Araucárias")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/home-page.test.ts`

Expected: FAIL because `src/render/home.ts` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/render/home.ts` with this exact module:

```typescript
import {
  associationsTeaser,
  careItems,
  cbdCards,
  longform,
  questions,
  reviews,
} from "../content/home"
import { site } from "../config"
import { escapeHtml } from "../html"
import { generalWhatsappHref, receiptWhatsappHref } from "../links"
import { renderShell } from "./shell"

function externalAnchor(label: string, href: string, kind: "primary" | "secondary"): string {
  return `<a class="button button-${kind}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(href)}</p>`
}

function agendaButtons(): string {
  return `${externalAnchor("WhatsApp", generalWhatsappHref(), "secondary")}
    ${externalAnchor("Agendar consulta", site.calendlyUrl, "primary")}`
}

export function renderBookingNotice(): string {
  const href = receiptWhatsappHref()
  return `<div class="booking-notice">
    <p>${escapeHtml(site.prebookingNotice)}</p>
    <p>Chave PIX: <strong>${escapeHtml(site.pixKey)}</strong></p>
    <p><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Enviar o comprovante no WhatsApp</a></p>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(href)}</p>
  </div>`
}

function paragraphs(items: string[]): string {
  return items.map((item) => `<p>${escapeHtml(item)}</p>`).join("")
}

export function renderHomePage(): string {
  const care = careItems
    .map((item) => `<article><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`)
    .join("")
  const quotes = reviews
    .map((review) => `<article class="carousel-card"><blockquote><p>${escapeHtml(review.quote)}</p></blockquote><p>${escapeHtml(review.name)} · ${escapeHtml(review.when)}</p></article>`)
    .join("")
  const cards = cbdCards
    .map((card) => `<article class="cbd-card"><h3>${escapeHtml(card.title)}</h3><p>${escapeHtml(card.body)}</p></article>`)
    .join("")
  const faqs = questions
    .map((item, index) => `<details class="faq-item"${index === 0 ? " open" : ""}><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`)
    .join("")

  const main = `<section id="abertura" class="hero"><div class="wrap hero-grid">
      <img class="hero-photo" src="${escapeHtml(site.portraitSrc)}" alt="${escapeHtml(site.portraitAlt)}" />
      <div class="hero-copy">
        <hr class="accent" />
        <p class="kicker">Clínica geral · consulta online</p>
        <h1>Porque cada paciente é único, o cuidado também deve ser.</h1>
        <p class="serif">${escapeHtml(site.name)}</p>
        <p>${escapeHtml(site.priceLine)}</p>
        ${renderBookingNotice()}
        ${agendaButtons()}
      </div>
    </div></section>
    <section id="prova" class="section"><div class="wrap">
      <ul class="proof">
        <li>Mais de 12 anos</li>
        <li>Clínica geral</li>
        <li>Consulta online</li>
        <li><a href="#opinioes">5 de 5 em 37 opiniões</a></li>
      </ul>
    </div></section>
    <section id="cuidado" class="section"><div class="wrap">
      <h2>Cuidado</h2>
      <div class="care-grid">${care}</div>
    </div></section>
    <section id="opinioes" class="section" data-carousel><div class="wrap">
      <h2>O que os pacientes contam</h2>
      <div class="carousel-track" data-carousel-track>${quotes}</div>
      <div class="carousel-controls">
        <button type="button" data-carousel-prev>Anterior</button>
        <button type="button" data-carousel-next>Próxima</button>
      </div>
      <p><a href="${escapeHtml(site.doctoraliaReviewsUrl)}" target="_blank" rel="noopener noreferrer">Ver as 37 opiniões no Doctoralia</a></p>
    </div></section>
    <section id="clinica-geral" class="section"><div class="wrap prose">
      <h2>${escapeHtml(longform.clinica.title)}</h2>
      ${paragraphs(longform.clinica.paragraphs)}
    </div></section>
    <section id="cannabis" class="section"><div class="wrap">
      <div class="prose">
        <h2>${escapeHtml(longform.cannabis.title)}</h2>
        ${paragraphs(longform.cannabis.paragraphs)}
      </div>
      ${cards}
      <p>${escapeHtml(associationsTeaser)}</p>
      <p><a href="/associacoes">Já tenho receita</a></p>
    </div></section>
    <section id="telemedicina" class="section"><div class="wrap prose">
      <h2>${escapeHtml(longform.telemedicina.title)}</h2>
      <p class="kicker">${escapeHtml(longform.telemedicina.subtitle)}</p>
      ${paragraphs(longform.telemedicina.paragraphs)}
    </div></section>
    <section id="sobre" class="section"><div class="wrap prose">
      <h2>${escapeHtml(longform.sobre.title)}</h2>
      ${paragraphs(longform.sobre.paragraphs)}
    </div></section>
    <section id="perguntas" class="section"><div class="wrap">
      <h2>Perguntas frequentes</h2>
      ${faqs}
    </div></section>
    <section id="fecho" class="section"><div class="wrap">
      <h2>Vamos cuidar de você?</h2>
      <p>${escapeHtml(site.priceLine)}</p>
      ${renderBookingNotice()}
      ${agendaButtons()}
    </div></section>`

  return renderShell(main)
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/home-page.test.ts`

Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add src/render/home.ts tests/home-page.test.ts
git commit -m "Render the home page from the approved copy."
```

### Task 6: Página das associações

**Files:**
- Create: `src/content/associations.ts`
- Create: `src/render/associations.ts`
- Test: `tests/associations.test.ts`

**Interfaces:**
- Consumes: `renderShell`, `escapeHtml`, `site.calendlyUrl`, `generalWhatsappHref`.
- Produces: `associations` and `renderAssociationsPage(): string`. `associations` is an array of two objects: `name`, `href`, `intro`, `steps: { body: string, href?: string }[]`.

- [ ] **Step 1: Write the failing test**

Create `tests/associations.test.ts`:

```typescript
import { describe, expect, it } from "vitest"
import { site } from "../src/config"
import { renderAssociationsPage } from "../src/render/associations"

describe("associations page", () => {
  it("explains both paths and sends people without a prescription to Calendly", () => {
    document.body.innerHTML = renderAssociationsPage()
    const text = document.body.textContent ?? ""
    expect(text).toContain("Ainda não tem receita?")
    expect(text).toContain("A associação não substitui a consulta.")
    expect(text).toContain("Associar-se")
    expect(text).toContain("5 dias úteis")
    expect(document.querySelector('a[href="https://associado.apepi.org/planos"]')).not.toBeNull()
    expect(document.querySelector('a[href="https://apepi.org"]')).not.toBeNull()
    expect(document.querySelector('a[href="https://abraceesperanca.org.br/cadastro-de-pacientes/"]')).not.toBeNull()
    expect(document.querySelector('a[href="https://abraceesperanca.org.br/"]')).not.toBeNull()
    expect(
      [...document.querySelectorAll("a")].some(
        (anchor) => anchor.getAttribute("href") === site.calendlyUrl,
      ),
    ).toBe(true)
    expect(text).not.toMatch(/\d+\s*mg/)
    expect(text).not.toContain("modo de usar")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/associations.test.ts`

Expected: FAIL because the associations modules do not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/content/associations.ts`:

```typescript
export const pageIntro = "Se a gente decidiu pela cannabis na consulta, o próximo passo é se associar. Eu trabalho com duas associações, a APEPI e a ABRACE. As duas pedem receita. Aqui está o caminho para quem já saiu da consulta com a receita na mão."

export const callout = "Ainda não tem receita? A associação não substitui a consulta. Agende a sua."

export const associations = [
  {
    name: "APEPI",
    href: "https://apepi.org",
    intro: "Associação de Apoio à Pesquisa e Pacientes de Cannabis Medicinal, no Rio de Janeiro. Produz óleos de cannabis no Brasil e fornece aos associados. Quem já tem receita válida não precisa passar pela consulta da própria APEPI.",
    steps: [
      { body: "Associar-se: escolher o plano, preencher o cadastro e enviar documento com foto e comprovante de residência.", href: "https://associado.apepi.org/planos" },
      { body: "Na área do associado, abrir “Já tem uma receita médica?” e enviar a receita, com o óleo que está escrito nela." },
      { body: "Depois da validação, pedir o óleo por lá, seguindo a receita. Pelo guia da APEPI, a receita vale até 6 meses." },
    ],
  },
  {
    name: "ABRACE",
    href: "https://abraceesperanca.org.br/",
    intro: "Associação Brasileira de Apoio Cannabis Esperança, em João Pessoa. Associação sem fins lucrativos. Desde 2017 tem autorização da Justiça para cultivar e fornecer derivados de cannabis aos associados, sempre com receita.",
    steps: [
      { body: "Separar a receita, o laudo com o CID e um documento com foto. Se outra pessoa fizer o cadastro, o documento dela também entra." },
      { body: "Enviar o cadastro no formulário da associação.", href: "https://abraceesperanca.org.br/cadastro-de-pacientes/" },
      { body: "Esperar até 5 dias úteis. Se faltar algo, a associação escreve no e-mail." },
      { body: "Pagar a taxa de associação e entrar com o login que eles enviam." },
      { body: "Fazer o pedido de acordo com a receita. O produto não sai sozinho. Pelo site da ABRACE, receita e laudo valem 1 ano, salvo se a médica tiver escrito um prazo menor." },
    ],
  },
]
```

Create `src/render/associations.ts`:

```typescript
import { associations, callout, pageIntro } from "../content/associations"
import { site } from "../config"
import { escapeHtml } from "../html"
import { generalWhatsappHref } from "../links"
import { renderShell } from "./shell"

function calloutBlock(): string {
  return `<div class="booking-notice">
    <p>${escapeHtml(callout)}</p>
    <p><a class="button button-primary" href="${escapeHtml(site.calendlyUrl)}" target="_blank" rel="noopener noreferrer">Agendar consulta</a></p>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(site.calendlyUrl)}</p>
    <p><a class="button button-secondary" href="${escapeHtml(generalWhatsappHref())}" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
    <p class="link-fallback">Se não abrir, copie este endereço: ${escapeHtml(generalWhatsappHref())}</p>
  </div>`
}

export function renderAssociationsPage(): string {
  const blocks = associations
    .map((association) => {
      const steps = association.steps
        .map((step) => {
          const body = step.href
            ? `<a href="${escapeHtml(step.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(step.body)}</a>`
            : escapeHtml(step.body)
          return `<li>${body}</li>`
        })
        .join("")
      return `<section class="association">
        <h2><a href="${escapeHtml(association.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(association.name)}</a></h2>
        <p>${escapeHtml(association.intro)}</p>
        <ol>${steps}</ol>
      </section>`
    })
    .join("")

  return renderShell(`<article class="section"><div class="wrap prose">
    ${calloutBlock()}
    <h1>Já tenho receita</h1>
    <p>${escapeHtml(pageIntro)}</p>
    ${blocks}
    ${calloutBlock()}
  </div></article>`)
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/associations.test.ts`

Expected: PASS, 1 test.

- [ ] **Step 5: Commit**

```bash
git add src/content/associations.ts src/render/associations.ts tests/associations.test.ts
git commit -m "Add the prescription registration page for APEPI and ABRACE."
```

### Task 7: Páginas, foto e carrossel

**Files:**
- Create: `index.html`
- Create: `associacoes.html`
- Create: `src/home.ts`
- Create: `src/associations.ts`
- Create: `src/carousel.ts`
- Create: `public/images/mayara.jpg`
- Test: `tests/carousel.test.ts`

**Interfaces:**
- Consumes: `renderHomePage`, `renderAssociationsPage`.
- Produces: `bindCarousel(root: HTMLElement): void`. It reads `[data-carousel-track]`, `[data-carousel-prev]`, and `[data-carousel-next]` inside `root`. Previous scrolls by negative `clientWidth`. Next scrolls by positive `clientWidth`. Behavior is `smooth`.

- [ ] **Step 1: Write the failing test**

Create `tests/carousel.test.ts`:

```typescript
import { readFileSync } from "node:fs"
import { describe, expect, it, vi } from "vitest"
import { bindCarousel } from "../src/carousel"

describe("carousel", () => {
  it("moves one viewport on each click and never autoplays", () => {
    document.body.innerHTML = `<div data-carousel>
      <div data-carousel-track></div>
      <button data-carousel-prev></button>
      <button data-carousel-next></button>
    </div>`
    const root = document.querySelector("[data-carousel]") as HTMLElement
    const track = root.querySelector("[data-carousel-track]") as HTMLElement
    Object.defineProperty(track, "clientWidth", { value: 320, configurable: true })
    const scrollBy = vi.fn()
    track.scrollBy = scrollBy
    bindCarousel(root)
    root.querySelector<HTMLButtonElement>("[data-carousel-next]")?.click()
    root.querySelector<HTMLButtonElement>("[data-carousel-prev]")?.click()
    expect(scrollBy).toHaveBeenNthCalledWith(1, { left: 320, behavior: "smooth" })
    expect(scrollBy).toHaveBeenNthCalledWith(2, { left: -320, behavior: "smooth" })
    expect(readFileSync("src/carousel.ts", "utf8")).not.toContain("setInterval")
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/carousel.test.ts`

Expected: FAIL because `src/carousel.ts` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/carousel.ts`:

```typescript
export function bindCarousel(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>("[data-carousel-track]")
  const prev = root.querySelector<HTMLButtonElement>("[data-carousel-prev]")
  const next = root.querySelector<HTMLButtonElement>("[data-carousel-next]")
  if (!track || !prev || !next) return
  prev.addEventListener("click", () => {
    track.scrollBy({ left: -track.clientWidth, behavior: "smooth" })
  })
  next.addEventListener("click", () => {
    track.scrollBy({ left: track.clientWidth, behavior: "smooth" })
  })
}
```

Create `src/home.ts`:

```typescript
import { bindCarousel } from "./carousel"
import { renderHomePage } from "./render/home"

const app = document.querySelector("#app")
if (!app) throw new Error("Missing #app")
app.innerHTML = renderHomePage()
const carousel = document.querySelector<HTMLElement>("[data-carousel]")
if (carousel) bindCarousel(carousel)
```

Create `src/associations.ts`:

```typescript
import { renderAssociationsPage } from "./render/associations"

const app = document.querySelector("#app")
if (!app) throw new Error("Missing #app")
app.innerHTML = renderAssociationsPage()
```

Create `index.html` and `associacoes.html` with `lang="pt-BR"`, viewport `width=device-width, initial-scale=1`, the Google Fonts stylesheet for Newsreader and Source Sans 3, and `/src/styles/global.css`.

`index.html` title: `Dra. Mayara Santarém · Clínica geral online`. Description: `Consulta online com a Dra. Mayara Santarém, clínica geral. R$ 200, 45 a 60 minutos, retorno incluso.` Script: `/src/home.ts`.

`associacoes.html` title: `Já tenho receita · Dra. Mayara Santarém`. Description: `Como se cadastrar na APEPI ou na ABRACE depois da consulta, com a receita em mãos.` Script: `/src/associations.ts`.

Both bodies contain only `<div id="app"></div>` and the module script.

Copy the approved portrait:

```powershell
New-Item -ItemType Directory -Force -Path public/images
Copy-Item "C:\Users\thami\.cursor\projects\c-dramayara-dramayara\assets\Mayara-7f0ce2b5-e727-4f05-9e5d-ece672a2a193.jpg" public/images/mayara.jpg
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run`

Expected: PASS for every test file.

Run: `npm run build`

Expected: exit 0 and `dist/index.html`, `dist/associacoes.html`, and `dist/images/mayara.jpg`.

- [ ] **Step 5: Commit**

```bash
git add index.html associacoes.html src/home.ts src/associations.ts src/carousel.ts src/styles/global.css public/images/mayara.jpg tests/carousel.test.ts
git commit -m "Serve the home page, the associations page, and the portrait."
```

`src/styles/global.css` is already committed in Task 2. Do not revert it. Include it in this commit only if this task changed it.

### Task 8: Conferência no navegador

**Files:**
- Modify: none, unless a viewport check fails. Then fix the smallest CSS or render cause and add a failing test that would have caught it before changing the implementation.

**Interfaces:**
- Consumes: the built site.
- Produces: a local server the reviewer can click through.

- [ ] **Step 1: Write the failing test**

No new unit test. The content and CSS contracts already ran in Task 7. This task checks the running pages at the widths named in the spec.

- [ ] **Step 2: Run the site**

Run: `npm run dev`

Open `/` and `/associacoes`.

- [ ] **Step 3: Check the required widths**

At 320, 390, 768, 1024, 1280, 1440, and 1920 px, in portrait and in landscape on the phone widths:

- There is no horizontal scroll.
- Below 1024 px the photo is above the text, the bottom bar is visible, and the last footer line is not hidden behind it.
- At 1024 px and above the header shows Cuidado, Cannabis, Sobre, and Perguntas, the bottom bar is gone, and the hero is two columns.
- At 1920 px the long text stays in a narrow column.
- Agendar opens `https://calendly.com/dramayarasantarem` in a new tab.
- The general WhatsApp buttons include `vim%20pelo%20site` in the href.
- The receipt link includes `comprovante%20do%20PIX` in the href.
- The PIX key `mayara.santarem@gmail.com` is visible as text.
- `/associacoes` opens the official APEPI and ABRACE links in a new tab.
- The carousel does not move by itself, and the next button reveals the following quote.

- [ ] **Step 4: Re-run the suite**

Run: `npx vitest run && npm run build`

Expected: PASS and build exit 0.

- [ ] **Step 5: Commit**

If Step 3 required a fix, commit that fix:

```bash
git add src tests
git commit -m "Fix the layout found during viewport checks."
```

If Step 3 found nothing, do not create an empty commit.

## Fora do código

A Mayara faz isto no Calendly, porque o site não altera a conta dela:

- O evento aberto por `https://calendly.com/dramayarasantarem` se chama `Pré-agendamento — consulta online`.
- O texto de confirmação do Calendly repete: `Ao escolher um horário, ele fica como pré-agendamento. A consulta só é confirmada quando eu recebo o comprovante do PIX de R$ 200 no WhatsApp. Se o comprovante não chegar no mesmo dia, eu libero o horário.`
- Quando o comprovante chega no WhatsApp `+55 41 9711-1138`, ela confere e troca o começo do nome do evento para `Confirmada`.
- Sem comprovante no mesmo dia, ela cancela o pré-agendamento.
- O retorno, sem PIX, só ganha botão no site depois que `returnCalendlyUrl` em `src/config.ts` deixar de ser uma string vazia.
