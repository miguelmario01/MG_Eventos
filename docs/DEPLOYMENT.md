# Publicação Cloudflare

1. Confirme `wrangler.jsonc`: Worker `eventos-studio-mario`, D1 `eventos-mario`, R2 `eventomg`.
2. Na raiz do repositório, num terminal com Wrangler autenticado, consulte as migrações pendentes:

```bash
npx wrangler d1 migrations list eventos-mario --remote
```

3. Faça backup da D1 e aplique apenas as migrações pendentes:

```bash
npx wrangler d1 migrations apply eventos-mario --remote
```

4. Instale dependências e valide:

```bash
npm install
npm run typecheck
npm run test
npm run build
```

5. Publique:

```bash
npx wrangler deploy
```

6. Verifique `/api/health`, abra `/admin` e crie a primeira conta de administrador.

**Importante:** os comandos `npx wrangler` são para o terminal do projecto (por exemplo, GitHub Codespaces), nunca para o campo SQL/Console do D1. Não apague nem recrie a D1 existente.

## Migrações

- `0001_initial_schema.sql`: esquema inicial e tabela de eventos (usa `CREATE TABLE IF NOT EXISTS` para preservar a tabela existente).
- `0002_platform_modules.sql`: painel, convidados, RSVP, mesas, bilhetes, registos manuais, presentes, mensagens, media e check-ins.
- `0003_event_designs.sql`: configuração visual por evento.
- `0004_security_automation.sql`: auditoria, tentativas de login, lembretes e notificações.
- `0005_clients_conferences_post_event.sql`: grupos, livro de mensagens, conferências, inscrições, certificados e tarefas pós-evento.

O Cron Trigger `*/5 * * * *` cria notificações internas para lembretes vencidos; não envia WhatsApp, SMS ou email.
