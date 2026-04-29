# CineDash - Decisões de Arquitetura

## Estrutura de Pastas: Feature-Sliced Design (FSD)

Adotei o **Feature-Sliced Design** como metodologia arquitetural por oferecer separação de responsabilidades clara e suporte ao crescimento do projeto.

```
src/
├── app/               # Bootstrap da aplicação (router, providers, layout raiz)
├── pages/             # Páginas-rota (shells finos que orquestram widgets/features)
├── widgets/           # Blocos compostos de UI (Navbar, MovieGrid, WatchlistTable, FilterPanel)
├── features/          # Interações do usuário (auth, watchlist actions, filters, theme-toggle)
├── entities/          # Entidades de negócio (movie, user) com types, API e UI atômica
└── shared/            # Reutilizável: api client, hooks, utils, ui primitives
```

**Regra de dependência FSD:** camadas superiores podem importar de camadas inferiores, nunca o contrário.

```
app → pages → widgets → features → entities → shared
```

---

## Autenticação sem Backend

A autenticação é **simulada no frontend** com as seguintes decisões:

1. **Validação via Zod** (`loginSchema`): exige e-mail válido e senha com mínimo 6 caracteres.
2. **Formulário com React Hook Form**: integrado ao Zod via `@hookform/resolvers/zod`.
3. **Token fictício**: gerado com `btoa(email + ':' + Date.now())` para simular um JWT opaco.
4. **Persistência via Zustand + persist middleware**: o token e os dados do usuário são salvos no `localStorage` com a chave `cinedash-auth`. A sessão sobrevive a recarregamentos.
5. **Proteção de rotas**: implementada com `beforeLoad` do TanStack Router, que lê o estado do `useAuthStore.getState()` de forma síncrona antes de renderizar qualquer rota protegida.

---

## Gerenciamento de Estado

| Responsabilidade      | Solução                          | Persistência  |
|-----------------------|----------------------------------|---------------|
| Autenticação          | Zustand (`useAuthStore`)         | localStorage  |
| Watchlist             | Zustand (`useWatchlistStore`)    | localStorage  |
| Tema dark/light       | Zustand (`useThemeStore`)        | localStorage  |
| Dados da API TMDB     | TanStack Query                   | Cache em memória (staleTime configurado por endpoint) |
| Estado de formulário  | React Hook Form                  | Memória (ciclo de vida do componente) |

---

## Consumo da API TMDB

- **Client HTTP:** Axios com instância base em `shared/api/tmdb.ts`, injetando o Bearer Token de leitura via variável de ambiente `VITE_TMDB_TOKEN`.
- **Query Keys tipadas:** Objeto `movieKeys` em `movie.queries.ts` garante consistência de cache e invalidação.
- **Paginação suave:** `keepPreviousData` do TanStack Query v5 evita flash de loading entre páginas.
- **Debounce:** Hook `useDebounce(query, 300)` previne flood de requests durante digitação.
- **Filtros compostos:** quando há busca textual, usa `/search/movie`; caso contrário usa `/discover/movie` com parâmetros de gênero, ano e nota mínima.

---

## Desafios Encontrados

1. **Tailwind v4 + Shadcn:** O Shadcn CLI ainda não suporta Tailwind v4 completamente (usa `@theme` em vez de `tailwind.config.js`). Optei por implementar os primitivos UI manualmente, seguindo o código-fonte do Shadcn.

2. **TanStack Router code-based:** Preferi o estilo code-based (sem geração de arquivo de rotas) para ter controle explícito e legibilidade imediata da árvore de rotas.

3. **TypeScript strict + Zustand persist:** O middleware `persist` requer tipagem cuidadosa para evitar erros de inferência. A solução foi tipar explicitamente as interfaces de state.

---

## Stack Técnica

| Categoria           | Tecnologia                    | Versão  |
|---------------------|-------------------------------|---------|
| Framework           | React                         | 19      |
| Build               | Vite                          | 8       |
| Linguagem           | TypeScript (strict)           | 6       |
| Routing             | TanStack Router               | 1.x     |
| Server State        | TanStack Query                | 5.x     |
| Table               | TanStack Table                | 8.x     |
| Client State        | Zustand                       | 5.x     |
| UI Components       | Shadcn/ui (manual)            | -       |
| CSS                 | Tailwind CSS                  | 4.x     |
| Forms               | React Hook Form + Zod         | 7.x / 4.x |
| Tests               | Vitest + React Testing Library | 4.x / 16.x |
| HTTP Client         | Axios                         | 1.x     |
