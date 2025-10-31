# top-frontend-users

Microfrontend de CRUD de usuários.

## Stack

- React + TypeScript
- Vite
- Module Federation (Remote)
- Chakra UI
- React Hook Form + Zod
- Vitest

## Instalação

```bash
npm install
cp .env.example .env
```

Configure o `.env`:

```env
VITE_API_URL=http://localhost:3333
```

## Executar

###  IMPORTANTE - Module Federation Remote

Este frontend é um **REMOTE** no Module Federation. Para funcionar corretamente com o frontend principal (`top-frontend-main`), você deve rodar em **modo build/preview**, não em dev mode:

```bash
#  CORRETO - Build + Preview (obrigatório para Module Federation)
npm run build && npm run preview
```

```bash
#  INCORRETO - Dev mode não funciona como remote
npm run dev
```

**Por quê?**
- O Module Federation precisa do arquivo `remoteEntry.js` gerado pelo build
- Em dev mode, este arquivo não é gerado corretamente
- O frontend principal (host) não consegue carregar o remote em dev mode

### Executar Standalone (sem Module Federation)

Se quiser rodar isoladamente para desenvolvimento:

```bash
npm run dev  # Porta 3001 - standalone apenas
```

###  Executar no Docker (Recomendado)

```bash
# Na pasta docker-compose-infra
docker-compose up -d
```

Acessa em: http://localhost:3001

## Testes

```bash
npm test
npm run test:coverage
```

Cobertura mínima: 80%.

## Funcionalidades

- Listagem de usuários com paginação
- Filtros por status e busca
- Criar novo usuário
- Editar usuário existente
- Excluir usuário (soft delete)

## Validação

Campos obrigatórios:
- Nome (2-100 caracteres)
- Email (formato válido)
- Endereço completo
- CEP (8-9 caracteres)
- Estado (2 caracteres - UF)

## API

Consome endpoints do top-api-gateway:
- `GET /users` - Listar
- `POST /users` - Criar
- `PUT /users/:id` - Atualizar
- `DELETE /users/:id` - Excluir

---

**Desenvolvido por Gabriel Neves**
