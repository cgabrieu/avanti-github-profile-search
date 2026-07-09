## Avanti - GitHub Profile Search take home

Aplicação de busca de perfis do Github desenvolvida como teste técnico. Reproduz fielmente o layout do Figma com versões desktop e mobile.

🔗 **Demo:** [avanti-github-profile-search.cgabrieu.online](https://avanti-github-profile-search.cgabrieu.online)

### Tecnologias

- React 19
- TypeScript
- Vite
- CSS Modules
- [API pública do GitHub](https://docs.github.com/en/rest/users/users)

### Estrutura

```
.
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── github-icon.svg
│   │   ├── github-text.svg
│   │   └── search-icon.svg
│   ├── components/
│   │   ├── ErrorMessage/
│   │   ├── Header/
│   │   ├── Layout/
│   │   ├── Loading/
│   │   ├── SearchBar/
│   │   └── UserCard/
│   ├── services/
│   │   └── githubApi.ts
│   ├── types/
│   │   └── github.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── tsconfig.json
└── vite.config.ts
```

### Como rodar

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Lint
npm run lint

# Format
npm run format
```

Após rodar o `dev`, acesse `http://localhost:5173`.

### Funcionalidades

- Busca de perfis do GitHub por nome de usuário
- Exibição de foto, nome e bio do perfil
- Tratamento diferenciado de erros:
  - Perfil não encontrado (404)
  - Limite de requisições atingido (403/429)
  - Erro de conexão
  - Erro genérico
- Estado de loading com spinner animado
- Suporte a tema claro via query param (`?theme=light`)
- Layout responsivo (mobile < 768px)
- Layout desktop fiel ao Figma

### Design tokens

As cores estão centralizadas como CSS custom properties no `index.css`. Apenas o `--color-page-bg` muda entre os temas — as demais cores são compartilhadas via `:root`.

### Notas

- O consumo da API usa `fetch` nativo, sem bibliotecas externas
- Erros da API são encapsulados em uma classe `GitHubApiError` com códigos específicos, facilitando o tratamento na camada de UI
- Os elementos decorativos (glows e grid de pontos) foram recriados via CSS puro para evitar imagens desnecessárias
