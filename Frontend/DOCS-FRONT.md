# 📁 Documentação do Frontend

Para instalar as dependências:

```bash
bun install
```

Para iniciar o servidor de desenvolvimento:

```bash
bun dev
```

Para executar em produção:

```bash
bun start
```

Este projeto utiliza **Bun como runtime**, **React para UI** e **Tailwind CSS para estilização**, seguindo uma estrutura modular e escalável.

## 📁 Estrutura do Frontend — Bun + React + Tailwind

```txt
📁 FRONTEND/
│
├── 📁 public/
│   └── 📄 favicon.svg
│
├── 📁 src/
│   │
│   ├── 📁 app/
│   │   ├── 📄 App.tsx
│   │   ├── 📄 AuthContext.tsx
│   │   └── 📄 ProtectedRoute.tsx
│   │
│   ├── 📁 assets/
│   │   └── 📁 images/
│   │
│   ├── 📁 components/
│   │   ├── 📁 ui/
│   │   └── 📁 layout/
│   │       └── 📄 ProfileMenu.tsx
│   │
│   ├── 📁 features/
│   │   ├── 📁 auth/
│   │   │   ├── 📄 ForgotPassword.tsx
│   │   │   ├── 📄 Login.tsx
│   │   │   └── 📄 Register.tsx
│   │   │
│   │   ├── 📁 Dashboard/
│   │   │   ├── 📁 components
│   │   │   │   ├── 📄 CorrectActivitiesAI.tsx
│   │   │   │   ├── 📄 CreateLessonAI.tsx
│   │   │   │   ├── 📄 CreateSlidesAI.tsx
│   │   │   │   └── 📄 ViewReportsAI.tsx
│   │   │   │
│   │   │   └── 📄 Dashboard.tsx
│   │   │
│   │   ├── 📁 home/
│   │   │   └── 📄 HomePage.tsx
│   │   │
│   │   ├── 📁 profile/
│   │   │   └── 📄 ProfilePage.tsx
│   │   │
│   │   └── 📁 settings/
│   │       └── 📄 SettingsPage.tsx
│   │
│   ├── 📁 hooks/
│   │   └── 📄 useAuth.ts
│   │
│   ├── 📁 lib/
│   │   └── 📄 api.ts
│   │
│   ├── 📁 styles/
│   │   └── 📄 index.css
│   │
│   ├── 📁 types/
│   │   └── 📄 index.ts
│   │
│   └── 📄 frontend.tsx
│
├── 📄 .gitignore
├── 📄 build.ts
├── 📄 bun-env.d.ts
├── 📄 bun.lock
├── 📄 bunfig.toml
├── 📄 DOCS-FRONT.md
├── 📄 index.html
├── 📄 index.ts
├── 📄 package.json
└── 📄 tsconfig.json
```

---

## 📂 `src/` — Código-fonte da aplicação frontend

Contém todo o código executado no navegador.

---

## 📁 `src/app/` — Núcleo da aplicação

Responsável pela **orquestração global** do frontend.

### `App.tsx`

* Componente raiz da aplicação
* Define a estrutura base da UI
* Normalmente envolve rotas, layouts e providers

```tsx
<App />
```

---

### `routes.tsx`

* Centraliza as **rotas da aplicação**
* Utilizado com React Router ou biblioteca similar
* Evita espalhar lógica de navegação pelos componentes

Responsabilidade:

* Mapear páginas → URLs

---

### `providers.tsx`

* Agrupa **Context Providers globais**

  * AuthProvider
  * ThemeProvider
  * QueryClientProvider
* Mantém o `App.tsx` limpo

---

## 📄 `src/frontend.tsx` — Entry point do React

* **Ponto de entrada do frontend**
* Conecta o React ao DOM
* Equivalente ao `main.tsx` em projetos Vite

Responsabilidades:

* Inicializar o React
* Montar o `App` no `<div id="root">`

---

## 📁 `src/assets/` — Arquivos estáticos

### `assets/images/`

* Imagens usadas no frontend
* Logos, ícones, banners, ilustrações

---

## 📁 `src/components/` — Componentes reutilizáveis

Componentes **agnósticos de domínio**.

### `components/ui/`

* Componentes genéricos e reutilizáveis
* Não conhecem regras de negócio

Exemplos:

* Button
* Input
* Modal
* Spinner

---

### `components/layout/`

* Componentes estruturais da UI
* Controlam layout e navegação

Exemplos:

* Header
* Footer
* Sidebar
* Navbar

---

## 📁 `src/features/` — Organização por domínio (Feature-based)

Cada feature representa um **módulo funcional do sistema**.

### Exemplo: `features/auth/`

```txt
auth/
├── pages/
├── components/
├── services.ts
└── types.ts
```

#### `pages/`

* Páginas completas ligadas a rotas
* Ex: Login, Register, ForgotPassword

#### `components/`

* Componentes específicos da feature
* Não reutilizáveis fora dela

#### `services.ts`

* Comunicação com API
* Regras de negócio do domínio

Exemplo:

* login()
* logout()
* refreshToken()

#### `types.ts`

* Tipos TypeScript específicos da feature
* DTOs, interfaces de resposta, payloads

---

### Exemplo: `features/home/`

* Mesmo padrão do `auth`
* Mantém separação clara entre domínios

---

## 📁 `src/hooks/` — Hooks customizados

Hooks reutilizáveis que encapsulam lógica.

### `useAuth.ts`

* Centraliza lógica de autenticação
* Consome context, services e estado global

Boas práticas:

* Hooks sempre começam com `use`
* Não renderizam JSX

---

## 📁 `src/lib/` — Infraestrutura e utilitários

Código técnico reutilizável.

### `lib/api.ts`

* Configuração de HTTP client (fetch, Axios, etc.)
* Interceptors, headers, baseURL

---

### `lib/utils.ts`

* Funções utilitárias puras
* Formatadores, helpers, validações simples

---

## 📁 `src/styles/` — Estilos globais

### `styles/index.css`

* Importa Tailwind (`@tailwind base`, `components`, `utilities`)
* Define estilos globais
* Reset de CSS
* Variáveis CSS

---

## 📁 `src/types/` — Tipos globais

### `types/index.ts`

* Tipos compartilhados entre features
* Evita duplicação de interfaces

Exemplos:

* User
* Pagination
* APIResponse

---

## 📄 `index.html` — HTML base

* Documento HTML servido pelo Bun
* Contém o `<div id="root"></div>`
* Importa `frontend.tsx`

---

## 📄 `index.ts` — Servidor Bun (dev/prod)

* Configura o servidor HTTP do Bun
* Serve o frontend
* Define endpoints de API (se necessário)

---

## 📄 `build.ts` — Script de build

* Responsável pelo build de produção
* Pode gerar bundle, copiar assets, otimizar arquivos

---

## 📄 `bunfig.toml`

* Configuração do Bun
* Define entrypoints, loaders, plugins

---

## 📄 `bun-env.d.ts`

* Tipagens específicas do Bun
* Evita erros TypeScript com APIs do runtime

---

## 📄 `tsconfig.json`

* Configuração do TypeScript
* Paths, aliases, strict mode, JSX

---

## 📄 `package.json`

* Scripts do projeto
* Dependências e metadados

---

## 📄 `bun.lock`

* Lockfile do Bun
* Garante builds reproduzíveis

---

## 📄 `.gitignore`

* Arquivos ignorados pelo Git

---
