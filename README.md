# App

Gympass style app.

## 🚀 Como executar

### Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 18+ 

### Configuração do Banco de Dados

1. Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```bash
cp .env.example .env
```

2. Inicie o PostgreSQL usando Docker Compose:

```bash
docker-compose up -d
```

3. Gere o cliente Prisma:

```bash
npm run db:generate
```

4. Execute as migrações do banco de dados:

```bash
npm run db:migrate
```

5. Para parar o banco de dados:

```bash
docker-compose down
```

6. Para remover os volumes (apaga os dados):

```bash
docker-compose down -v
```

### Executando a aplicação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build
npm run build

# Executar em produção
npm start
```

### Comandos do Prisma

```bash
# Gerar o cliente Prisma (após mudanças no schema)
npm run db:generate

# Criar e executar uma nova migração
npm run db:migrate

# Sincronizar schema com o banco (sem criar migração)
npm run db:push

# Abrir Prisma Studio (interface visual para o banco)
npm run db:studio

# Executar seed (se configurado)
npm run db:seed
```

**Nota:** Sempre execute `npm run db:generate` após modificar o `prisma/schema.prisma` para regenerar o cliente Prisma.

## RFs (Requisitos funcionais)

- [ ] Deve ser possível se cadastrar;
- [ ] Deve ser possível se autenticar;
- [ ] Deve ser possível obter o perfil de um usuário logado;
- [ ] Deve ser possível obter o número de check-ins realizados pelo usuário logado;
- [ ] Deve ser possível o usuário obter seu histório de check-ins;
- [ ] Deve ser possível o usuário buscar academias próximas;
- [ ] Deve ser possível o usuário buscar academias pelo nome;
- [ ] Deve ser possível o usuário realizar check-in em uma academia;
- [ ] Deve ser possível validar o check-in de um usuário;
- [ ] Deve ser possível cadastrar uma academia;

## RNs (Regras de negócio)

- [ ] O usuário não deve poder se cadastrar com um e-mail duplicado;
- [ ] O usuário não pode fazer 2 check-ins no mesmo dia;
- [ ] O usuário não pode fazer check-in se não estiver perto (100m) da academia;
- [ ] O check-in só pode ser validado até 20 minutos após ser criado;
- [ ] O check-in só pode ser validado por administradores;
- [ ] A academia só pode ser cadastrada por administradores;

## RNFs (Requisitos não-funcionais)

- [ ] A senha do usuário precisa estar criptografada;
- [ ] Os dados da aplicação precisam estar persistidos em um banco PostgreSQL;
- [ ] Todas as listas de dados precisam estar paginadas com 20 itens por página;
- [ ] O usuário deve ser identificado por um JWT (JSON Web Token)