# CineDash - Instruções de Execução

## Sobre o Projeto

**CineDash** é um dashboard de curadoria e descoberta de filmes para curadores de cinema, construído com React 19 + TypeScript + Vite. Consome a API pública do TMDB para listar, buscar e filtrar filmes, e permite ao curador manter uma lista pessoal de watchlist. A interface é totalmente responsiva, adaptando-se a dispositivos móveis, tablets e desktops.

---

## Pré-requisitos

- Node.js >= 18
- Bun >= 1.0 (gerenciador de pacotes e runtime)

- Obs.: Optei pelo bun por ter mais afinidade e, por ele demostrar ser um gerenciador de pacote completo e mais ágil que os demais (Yarn/Npm).
---

## Configuração

1. **Clone o repositório:**

```bash
git clone <url-do-repositorio>
cd react-frontend-challenge
```

2. **Instale as dependências:**

```bash
bun install
```

3. **Configure as variáveis de ambiente:**

Crie (ou edite) o arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Preencha com suas chaves do TMDB (disponíveis em [https://developer.themoviedb.org](https://developer.themoviedb.org)):

```env
VITE_TMDB_TOKEN=seu_bearer_token_de_leitura
VITE_TMDB_API_KEY=sua_chave_api
```

---

## Executar em desenvolvimento

```bash
bun dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

---

## Autenticação

Como não há backend, a autenticação é simulada no frontend:

- Use **qualquer e-mail válido** (ex: `curador@cinema.com`)
- A **senha** deve ter no mínimo **6 caracteres** (ex: `123456`)
- A sessão persiste no `localStorage` — ao recarregar a página, você permanece logado

---

## Build de produção

```bash
bun run build
bun run preview
```

---

## Testes

```bash
# Executar todos os testes (modo CI)
bun test

# Modo watch (desenvolvimento)
bun run test:watch

# Interface visual dos testes
bun run test:ui
```

---

## Funcionalidades

| Feature | Descrição |
|---------|-----------|
| Login | Validação com Zod (e-mail + senha 6+ chars), sessão persistida no localStorage |
| Rotas protegidas | Guard automático via `beforeLoad` — redireciona para login se não autenticado |
| Dashboard | Filmes trending com busca + debounce (300ms) + paginação |
| Filtros | Gênero, Ano de lançamento, Nota mínima |
| Watchlist | Lista pessoal persistida, visualização em tabela ordenável ou grid de cards |
| Detalhes | Sinopse, elenco, trailer YouTube, botão add/remove watchlist |
| Tema | Dark/Light mode persistido via Zustand |
| Feedback visual | Toasts de sucesso/erro em todas as ações, badge contador na navbar |

---

## Estrutura de Pastas

```
src/
├── app/          # Bootstrap: router, providers, layout raiz
├── pages/        # Páginas-rota (Login, Dashboard, Watchlist, MovieDetail)
├── widgets/      # Componentes compostos (Navbar, MovieGrid, WatchlistTable, FilterPanel)
├── features/     # Interações de usuário (auth, watchlist, filters, theme-toggle)
├── entities/     # Entidades de negócio (movie, user)
└── shared/       # Reutilizável (api, hooks, ui primitives, utils)
```

Baseado em **Feature-Sliced Design (FSD)**.
