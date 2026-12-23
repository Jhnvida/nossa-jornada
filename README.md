# Nossa Jornada — Linha do Tempo e Memórias do Casal

Aplicação web desenvolvida para casais acompanharem e imortalizarem marcos de seu relacionamento, reunindo contagem de tempo em tempo real, linha do tempo editorial com layout masonry e marcos em destaque, livro de receitas afetivas, lista de planos compartilhados e galeria de fotos, construída com **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **Lenis** e **Supabase**.

---

[![Next.js 16](https://img.shields.io/badge/Next.js-16.5-black?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-BaaS-3FCF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![GSAP](https://img.shields.io/badge/Motion-GSAP_3-88CE02?style=flat&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![Lenis](https://img.shields.io/badge/Scroll-Lenis-black?style=flat)](https://github.com/darkroomengineering/lenis)
[![pnpm](https://img.shields.io/badge/Package_Manager-pnpm-F69220?style=flat&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![ESLint](https://img.shields.io/badge/Linter-ESLint-4B32C3?style=flat&logo=eslint&logoColor=white)](https://eslint.org/)
[![Licença Privada](https://img.shields.io/badge/License-Privado-lightgrey?style=flat)](#licença)

---

## Sumário

- [Visão Geral](#visão-geral)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Instalação e Execução](#instalação-e-execução)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Módulos e Navegação](#módulos-e-navegação)
- [Padrões de Versionamento](#padrões-de-versionamento)
- [Licença](#licença)

---

## Visão Geral

O **Nossa Jornada** foi idealizado para transformar momentos especiais em uma narrativa visual minimalista e interativa. Construído sobre o **Next.js 16 (App Router)** com Turbopack e estilização 100% em **Tailwind CSS v4**, o projeto combina tipografia editorial (`Outfit` e `Inter` via `next/font/google`), rolagem suave inercial com **Lenis** e animações orquestradas na GPU com **GSAP ScrollTrigger** (incluindo parallax de imagens e contadores animados).

Além da área pública concebida para visualização das memórias, a aplicação conta com um painel administrativo protegido por autenticação via **Supabase Auth** com chave de acesso compartilhada configurável, permitindo ao casal gerenciar facilmente todos os registros e fotos do acervo.

---

## Funcionalidades Principais

- **Contador em Tempo Real:** Cálculo e exibição animada da duração do relacionamento em anos, meses e dias a partir da data configurada.
- **Momentos (Linha do Tempo):** Apresentação cronológica com layout masonry escalonado no desktop, marcos especiais em largura total e parallax suave nas fotos (`SmoothImage`).
- **Cozinha:** Caderno digital com as receitas favoritas preparadas a dois, descrições e lista estruturada de ingredientes.
- **Planos:** Lista de sonhos, metas e objetivos compartilhados com acompanhamento de progresso e marcação rápida de conclusão.
- **Galeria de Fotos:** Upload múltiplo (clique ou arrastar e soltar) para o Supabase Storage, visualização em lightbox, cópia rápida de URL e seletor integrado nos formulários.
- **Painel Administrativo Completo:** Visão geral com métricas animadas e atalhos rápidos, além de CRUD completo para momentos, receitas, planos, galeria e configurações.
- **Autenticação Segura:** Controle de acesso às rotas do painel via Supabase Auth com chave compartilhada atualizável diretamente nas configurações.

---

## Tecnologias Utilizadas

### Core & Framework

- **[Next.js 16](https://nextjs.org/):** Framework React com App Router, Turbopack e otimização nativa de fontes (`next/font/google`).
- **[React 19](https://react.dev/):** Biblioteca para construção declarativa da interface.
- **[TypeScript](https://www.typescriptlang.org/):** Tipagem estática ponta a ponta para componentes, hooks e entidades do banco.

### Estilização, Animações & Utilitários

- **[Tailwind CSS v4](https://tailwindcss.com/):** Motor atômico de estilização integrado ao Turbopack (`@tailwindcss/turbopack`) com tokens de tema em `@theme inline`.
- **[GSAP 3](https://greensock.com/gsap/):** Animações de revelação no scroll (`ScrollTrigger`), parallax de imagens e contadores numéricos.
- **[Lenis](https://github.com/darkroomengineering/lenis):** Rolagem suave sincronizada com o ticker do GSAP e suporte a `prefers-reduced-motion`.
- **[Date-fns](https://date-fns.org/):** Formatação de datas em `pt-BR` e cálculo de intervalos de tempo.
- **[Lucide React](https://lucide.dev/):** Biblioteca de ícones vetoriais consistentes.

### Backend & Serviços

- **[Supabase](https://supabase.com/):** Backend-as-a-Service para banco relacional PostgreSQL com _Row Level Security_ (RLS), autenticação (`Supabase Auth`) e armazenamento de fotos (`Supabase Storage`).

### Qualidade de Código

- **[ESLint 10](https://eslint.org/):** Análise estática com `eslint-config-next` (`core-web-vitals` e `typescript`).

---

## Estrutura do Projeto

```text
nossa-jornada/
├── public/                             # Favicons, ícones PWA e site.webmanifest
├── src/
│   ├── app/                            # Rotas do Next.js App Router
│   │   ├── dashboard/                  # Painel administrativo protegido
│   │   │   ├── chapters/               # Gestão de planos (/dashboard/chapters)
│   │   │   ├── gallery/                # Galeria de fotos (/dashboard/gallery)
│   │   │   ├── recipes/                # Gestão de receitas (/dashboard/recipes)
│   │   │   ├── settings/               # Data de início e chave de acesso (/dashboard/settings)
│   │   │   ├── timeline/               # Gestão de momentos (/dashboard/timeline)
│   │   │   ├── layout.tsx              # Layout autenticado com ProtectedRoute e Sidebar
│   │   │   └── page.tsx                # Visão geral do painel (/dashboard)
│   │   ├── login/                      # Autenticação com chave de acesso (/login)
│   │   ├── favicon.ico                 # Ícone do site
│   │   ├── globals.css                 # Import do Tailwind v4, tokens @theme e keyframes
│   │   ├── layout.tsx                  # Layout raiz com fontes Inter/Outfit e Providers
│   │   ├── not-found.tsx               # Redirecionamento automático de rotas inválidas para /
│   │   └── page.tsx                    # Página inicial pública (/)
│   ├── components/                     # Componentes React organizados por domínio
│   │   ├── dashboard/                  # Telas e formulários do painel administrativo
│   │   ├── home/                       # Seções (Hero, Timeline, Kitchen, Chapters) e cards
│   │   ├── layout/                     # DashboardHeader e Sidebar responsiva
│   │   ├── login/                      # Interface de login (LoginClient)
│   │   ├── providers/                  # AuthProvider, ToastProvider e Providers raiz
│   │   ├── routing/                    # Guarda de proteção de rota (ProtectedRoute)
│   │   └── ui/                         # Primitivas reutilizáveis (Modal, SmoothImage, etc.)
│   ├── hooks/                          # Hooks customizados organizados por responsabilidade
│   │   ├── animation/                  # useSmoothScroll e useIsomorphicLayoutEffect
│   │   ├── supabase/                   # useAuth, useHomeData, useEvents, useRecipes, etc.
│   │   ├── ui/                         # useMediaQuery e useToast
│   │   └── index.ts                    # Barrel file de exportação dos hooks
│   ├── lib/                            # Clientes e utilitários (supabase.ts, gsap.ts, utils.ts)
│   ├── types/                          # Interfaces TypeScript das entidades do domínio
│   └── utils/                          # Funções auxiliares de formatação e cálculo de datas
├── .env.example                        # Modelo de variáveis de ambiente
├── eslint.config.mjs                   # Configuração do ESLint
├── next.config.ts                      # Configurações do Next.js e Turbopack
├── package.json                        # Manifesto de dependências e scripts pnpm
├── pnpm-lock.yaml                      # Bloqueio determinístico de versões do pnpm
└── tsconfig.json                       # Configuração do compilador TypeScript
```

---

## Pré-requisitos

Antes de executar o projeto localmente, certifique-se de possuir:

- [Node.js](https://nodejs.org/) (versão 20.0.0 ou superior recomendada)
- [pnpm](https://pnpm.io/) (versão 10 ou superior recomendada)
- Um projeto ativo no [Supabase](https://supabase.com/) com as tabelas `settings`, `timeline_events`, `recipes`, `chapters`, `gallery_photos` e o bucket `journey_images` configurados.

---

## Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto com base no arquivo `.env.example`:

```bash
cp .env.example .env.local
```

Preencha os valores conforme seu projeto Supabase:

| Variável                               | Escopo  | Descrição                           | Exemplo                           |
| -------------------------------------- | ------- | ----------------------------------- | --------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Público | URL de endpoint do projeto Supabase | `https://seu-projeto.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Público | Chave pública do Supabase           | `sb_publishable_xxx`              |

---

## Instalação e Execução

1. **Clone o repositório:**

    ```bash
    git clone https://github.com/Jhnvida/nossa-jornada.git
    cd nossa-jornada
    ```

2. **Instale as dependências:**

    ```bash
    pnpm install
    ```

3. **Configure as variáveis de ambiente:**
   Copie `.env.example` para `.env.local` e preencha as credenciais públicas do Supabase.

4. **Inicie o servidor de desenvolvimento:**

    ```bash
    pnpm dev
    ```

5. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000).

---

## Scripts Disponíveis

| Comando      | Descrição                                                        |
| ------------ | ---------------------------------------------------------------- |
| `pnpm dev`   | Inicia o servidor de desenvolvimento do Next.js com Turbopack.   |
| `pnpm build` | Compila a aplicação otimizada para produção.                     |
| `pnpm start` | Inicializa o servidor executando a compilação gerada pelo build. |
| `pnpm lint`  | Executa a análise estática de código com o ESLint.               |

---

## Módulos e Navegação

| Rota                  | Acesso   | Descrição                                                                 |
| --------------------- | -------- | ------------------------------------------------------------------------- |
| `/`                   | Público  | Página inicial com contador ao vivo, momentos, cozinha e planos.          |
| `/login`              | Público  | Autenticação com chave de acesso compartilhada para entrada no painel.    |
| `/dashboard`          | Restrito | Visão geral com contadores animados, itens recentes e conclusão rápida.   |
| `/dashboard/timeline` | Restrito | Criação, edição, filtro por marcos e exclusão de momentos históricos.     |
| `/dashboard/recipes`  | Restrito | Cadastro e gerenciamento de receitas, ingredientes e fotos da cozinha.    |
| `/dashboard/chapters` | Restrito | Gestão de planos compartilhados com filtro por status e barra de avanço.  |
| `/dashboard/gallery`  | Restrito | Upload múltiplo, lightbox, cópia de URL e exclusão de fotos do storage.   |
| `/dashboard/settings` | Restrito | Atualização da data de início do relacionamento e da chave de acesso.     |

---

## Padrões de Versionamento

Este repositório segue a especificação [Conventional Commits](https://www.conventionalcommits.org/pt-br/):

- `feat:` Novas funcionalidades, seções ou rotas adicionadas.
- `fix:` Correções de bugs ou ajustes em cálculos e integrações.
- `docs:` Alterações e melhorias na documentação técnica.
- `style:` Ajustes visuais ou de formatação sem impacto comportamental.
- `refactor:` Refatorações na arquitetura, hooks e organização de componentes.
- `perf:` Otimizações em renderizações, carregamento de mídia ou animações.
- `chore:` Atualizações de dependências e arquivos de configuração.

---

## Licença

Este projeto é de natureza privada e desenvolvimento pessoal. Não possui licença pública aberta para uso comercial ou distribuição. Todos os direitos reservados.
