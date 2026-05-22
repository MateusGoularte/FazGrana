# 💸 Finanças Jovem — Blog Financeiro para Jovens

Atividade de Extensão — UNIP  
Blog educacional que desmistifica investimentos para jovens de 16 a 25 anos.

---

## Stack

- **Next.js 14** (App Router, JS — sem TypeScript)
- **Tailwind CSS** para estilização
- **Lucide React** para ícones
- **Recharts** para gráficos na calculadora
- **Vercel** para deploy (zero config)

---

## Início Rápido

```bash
npx create-next-app@latest financas-jovem --javascript --tailwind --eslint --app --no-src-dir --no-import-alias
cd financas-jovem
npm install lucide-react recharts
npm run dev
```

Acesse: http://localhost:3000

---

## Estrutura de Pastas

```
financas-jovem/
├── CLAUDE.md
├── app/
│   ├── layout.js              ← Layout raiz (Navbar + Footer globais)
│   ├── page.js                ← Home
│   ├── globals.css            ← Estilos globais + variáveis CSS
│   │
│   ├── investimentos/
│   │   ├── page.js            ← Hub de todos os investimentos
│   │   ├── cdb/page.js
│   │   ├── cdi/page.js
│   │   ├── selic/page.js
│   │   ├── fii/page.js
│   │   ├── acoes/page.js
│   │   ├── crypto/page.js
│   │   └── tesouro/page.js
│   │
│   ├── calculadora/
│   │   └── page.js            ← Calculadora de juros compostos
│   │
│   └── comece-agora/
│       └── page.js            ← Guia prático do zero
│
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── InvestmentCard.js      ← Card reutilizável por investimento
│   └── InvestmentLayout.js   ← Layout padrão das páginas de investimento
│
└── lib/
    └── investimentos.js       ← Dados centralizados de cada investimento
```

---

## Design & Estética

### Tema: Dark Neon Financeiro

Dark mode por padrão, tipografia grande, cards com glassmorphism, verde neon como cor dominante.

### Paleta (globals.css)

```css
:root {
  --bg: #0a0a0a;
  --surface: #141414;
  --surface-2: #1e1e1e;
  --accent: #00e5a0;        /* verde neon — cor principal */
  --accent-alt: #7c3aed;    /* roxo — destaque secundário */
  --text: #f0f0f0;
  --text-muted: #888;
  --border: #262626;
}
```

### Tailwind Config (tailwind.config.js)

Extender com as cores acima para usar como classes (`bg-accent`, `text-accent` etc.):

```js
theme: {
  extend: {
    colors: {
      bg: '#0a0a0a',
      surface: '#141414',
      'surface-2': '#1e1e1e',
      accent: '#00e5a0',
      'accent-alt': '#7c3aed',
      muted: '#888',
      border: '#262626',
    },
    fontFamily: {
      display: ['Syne', 'sans-serif'],
      body: ['DM Sans', 'sans-serif'],
    },
  },
}
```

Adicionar no `layout.js`:
```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
```

### Tom Visual
- Títulos com `font-display font-extrabold text-4xl+`
- Cards: `bg-surface border border-border rounded-2xl hover:border-accent transition`
- Emojis como ícones visuais: 🪙 💰 📈 🚀 🏦 🏠 ₿
- Animações: `transition-all duration-300` nos hovers
- Mobile-first, totalmente responsivo

---

## Páginas e Conteúdo

### `app/page.js` — Home

- Hero: frase de impacto + CTA
  - Ex: *"Seu futuro começa com R$50"*
- Grid de cards com todos os investimentos (link para cada rota)
- Seção: "Por que começar cedo?" com simulação visual simples
- CTA para a calculadora

### `app/investimentos/[slug]/page.js` — Cada Investimento

Usar `InvestmentLayout.js` como wrapper. Cada página cobre:

1. **O que é** — explicação em linguagem simples
2. **Como funciona** — analogia do cotidiano
3. **Vantagens e riscos** — lista com ✅ e ⚠️
4. **Pra quem é indicado** — perfil do investidor
5. **Como começar** — passo a passo curto
6. **Mito vs Realidade** — desmistificar 2-3 medos comuns

**Investimentos:**

| Rota | Tema |
|---|---|
| `/investimentos/cdb` | CDB — Certificado de Depósito Bancário |
| `/investimentos/cdi` | CDI — o índice que rege a renda fixa |
| `/investimentos/selic` | Selic — a taxa básica do Brasil |
| `/investimentos/fii` | FII — Fundos de Investimento Imobiliário |
| `/investimentos/acoes` | Ações — ser sócio de empresas |
| `/investimentos/crypto` | Cripto — Bitcoin, Ethereum e o básico |
| `/investimentos/tesouro` | Tesouro Direto — emprestando pro governo |

### `app/calculadora/page.js` — Calculadora

Componente client (`'use client'`) com:
- Inputs: valor inicial, aporte mensal, taxa anual (%), prazo em anos
- Output: total acumulado, total investido, juros ganhos
- Gráfico de área com `Recharts` mostrando a evolução
- Presets rápidos: "Selic atual", "CDB 100%", "Poupança"

### `app/comece-agora/page.js` — Guia Prático

- Checklist interativo com `useState`
- Passo a passo: conta digital → reserva de emergência → primeiro aporte
- Cards de apps recomendados (Nubank, Rico, XP, Toro)
- Frase motivacional de encerramento

---

## Componentes

### `components/Navbar.js`

```jsx
// Logo + links de navegação
// Hamburger menu para mobile (useState)
// Links: Home / Investimentos / Calculadora / Começar
```

### `components/Footer.js`

```jsx
// "Feito como atividade de extensão — UNIP 2025"
// Aviso obrigatório: "Conteúdo educacional. Não é recomendação de investimento."
```

### `components/InvestmentCard.js`

Props: `emoji`, `title`, `description`, `href`, `color`  
Card clicável com hover animado linkando para a rota do investimento.

### `components/InvestmentLayout.js`

Wrapper para páginas de investimento com:
- Breadcrumb: Home > Investimentos > [Nome]
- Título + emoji grandes no topo
- Aviso de disclaimer no rodapé da página

---

## Dados Centralizados

`lib/investimentos.js` exporta um array com todos os investimentos:

```js
export const investimentos = [
  {
    slug: 'cdb',
    emoji: '🏦',
    title: 'CDB',
    fullTitle: 'Certificado de Depósito Bancário',
    description: 'Empreste dinheiro pro banco e receba com juros.',
    color: '#00e5a0',
    risco: 'Baixo',
    liquidez: 'Varia',
    rendimento: 'CDI %',
  },
  // ... demais
]
```

---

## Diretrizes de Conteúdo

- ✅ Linguagem simples, sem jargão sem explicação
- ✅ Analogias do cotidiano (CDB = "você empresta pro banco, não o contrário")
- ✅ Valores acessíveis (R$30, R$50, R$100)
- ✅ Aviso de disclaimer em toda página de investimento
- ❌ Sem promessas de retorno garantido
- ❌ Sem linguagem elitista ou acadêmica

---

## Deploy no Vercel

```bash
# 1. Suba o código no GitHub

# 2. Acesse vercel.com → "Add New Project" → importe o repo

# 3. Vercel detecta Next.js automaticamente — só clicar em Deploy

# 4. Seu site fica em: https://financas-jovem.vercel.app (ou domínio customizado)
```

Push na `main` = deploy automático. Sem nenhuma configuração extra.

---

## Comandos para o Claude Code

```
"Crie o app/layout.js com Navbar e Footer globais seguindo o CLAUDE.md"

"Crie a home em app/page.js com hero, grid de investimentos e CTA para a calculadora"

"Crie o componente InvestmentCard.js reutilizável"

"Crie a página app/investimentos/fii/page.js explicando FIIs de forma simples para jovens"

"Crie todas as 7 páginas de investimento seguindo o InvestmentLayout"

"Crie a calculadora de juros compostos em app/calculadora/page.js com Recharts"

"Crie a página comece-agora com checklist interativo usando useState"

"Configure o tailwind.config.js com as cores e fontes do CLAUDE.md"

"Revise a responsividade mobile de todas as páginas"
```

---

## Observações

- Projeto acadêmico de extensão universitária — UNIP
- Toda página de investimento deve ter o disclaimer no rodapé
- Manter componentes simples e bem comentados para facilitar apresentação
