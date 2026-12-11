# EVENTOS STUDIO MÁRIO

Plataforma independente para criação e gestão de convites digitais e eventos.
Mercado inicial: Angola. Idioma: português. Moeda inicial: AOA/Kz.

## Estado desta entrega

Esta é a **fundação técnica da Fase 2**, não a plataforma comercial concluída.
Inclui:
- aplicação React + TypeScript + Vite;
- Worker Cloudflare com API inicial de saúde;
- configuração Wrangler com associações D1 e R2 em espaços reservados;
- primeira migração SQL;
- identidade visual Luxury Premium inicial;
- demonstração interactiva mobile-first de convite de casamento: abertura por selo, contagem decrescente, programa, localização, dress code e formulário RSVP demonstrativo;
- testes unitários da contagem decrescente;
- documentação e testes básicos.

Ainda não inclui autenticação de produção, editor visual completo, gestão de clientes,
RSVP persistente na base de dados, pagamentos, QR/check-in nem publicação de convites.
O formulário RSVP actualmente serve apenas para demonstrar a interface e não transmite
nem guarda respostas. Essas funcionalidades
serão implementadas nas fases seguintes e só serão consideradas concluídas
depois de testes reais.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm 10+
- Conta Cloudflare apenas quando chegar a fase de criação dos recursos remotos.

## Executar localmente

1. Descompacte o ZIP.
2. Abra a pasta `eventos-studio-mario` num terminal.
3. Execute:

   ```bash
   npm install
   npm run dev
   ```

4. Abra o endereço indicado pelo Vite (normalmente http://localhost:5173).

O website inicial funciona sem D1, R2 ou tokens Cloudflare.

## Verificações

```bash
npm run typecheck
npm run build
npm test
```

## Worker local

A API está preparada em `apps/worker/src/index.ts`. Para executar o Worker
isoladamente, depois de configurar os bindings locais:

```bash
npm run dev:worker
```

A configuração de produção requer IDs reais de D1 e o nome real do bucket R2.
Não substitua os espaços reservados por IDs de projectos antigos.

## Cloudflare — configuração actual

A base D1 indicada pelo utilizador está registada em `wrangler.jsonc`:
- nome: `eventos-mario`;
- ID: `68db8a98-20a2-4acc-9b28-e429f4a87879`;
- binding do Worker: `DB`.

O utilizador confirmou que o nome e o ID correspondem ao mesmo recurso. Esta
confirmação não equivale a uma ligação técnica: ainda não foi executado qualquer
comando remoto nem aplicada uma migração. O bucket R2 continua por configurar
(`CONFIGURAR_NOVO_BUCKET`).

Para rever as migrações antes de as aplicar:

```bash
npm run db:local
```

Para aplicar a migração na D1 remota, depois de autenticar o Wrangler na conta
Cloudflare correcta e confirmar que pretende alterar a base remota:

```bash
npm run db:remote
```

O comando remoto aplica as migrações pendentes à base `eventos-mario`. Não o
execute em ambiente de produção sem rever primeiro `migrations/`. A publicação
do Worker permanece bloqueada até configurar também o bucket R2 e validar os
bindings necessários.

## Segurança

- Não guardar passwords, tokens ou chaves no frontend.
- Não colocar `.dev.vars` ou `.env` com segredos no Git.
- Configurar segredos com `wrangler secret put NOME_DO_SEGREDO`.
- O endpoint inicial de saúde não expõe dados de clientes.
- O esquema SQL é uma base inicial; as políticas de acesso serão implementadas
  nas fases de autenticação e funcionalidades.

## Estrutura

- `apps/web`: interface React.
- `apps/worker`: API Cloudflare Worker.
- `migrations`: migrações SQL versionadas.
- `docs`: arquitectura, dados, segurança e publicação.

## Independência

Este repositório não contém IDs, tokens, nomes de buckets ou referências a
infraestrutura anterior. Criar recursos novos antes de qualquer deploy.
