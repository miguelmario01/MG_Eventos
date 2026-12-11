# Publicação e recursos Cloudflare

## Estado actual

- D1: nome `eventos-mario`, ID `68db8a98-20a2-4acc-9b28-e429f4a87879`, binding `DB`. O utilizador confirmou que nome e ID correspondem.
- R2: ainda por criar/configurar; o nome permanece como placeholder em `wrangler.jsonc`.
- Worker: ainda não publicado.
- Migrações remotas: ainda não aplicadas.

## Preparação local

1. Instalar dependências com `npm install`.
2. Rever `migrations/0001_initial_schema.sql`.
3. Aplicar em D1 local com `npm run db:local`.
4. Executar `npm run typecheck`, `npm test` e `npm run build`.

## Aplicação remota

Depois de autenticar o Wrangler na conta Cloudflare correcta e obter autorização
explícita para alterar a base remota, executar `npm run db:remote`. O script usa
o nome `eventos-mario` definido no `wrangler.jsonc`.

Não publicar o Worker enquanto o bucket R2 e todos os bindings de produção não
estiverem configurados e verificados. Nunca colocar tokens ou credenciais no
repositório ou nesta conversa.
