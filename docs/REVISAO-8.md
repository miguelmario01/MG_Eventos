# Revisão 8 — consolidação funcional

Esta revisão parte da revisão 7 e preserva edição/remoção de convidados, RSVP enriquecido e exportações CSV.

## Acrescentado
- Gestão comercial de clientes e pedidos de serviço, incluindo formulário público e histórico de estados.
- Grupos de convidados.
- Livro de mensagens público com aprovação/rejeição no painel.
- Gestão de sessões e inscrições de conferências, presença e certificados verificáveis com saída para impressão/PDF.
- Tarefas pós-evento e avaliações.
- Mais secções configuráveis no convite: envelope opcional, história, padrinhos, FAQ, agradecimento e contagem decrescente real.
- Transferência de ficheiros R2 apenas com sessão administrativa autenticada.
- Páginas de política de privacidade e termos.

## Exclusões respeitadas
- Não há pagamentos automáticos nem integração de cobrança.
- Não há galerias públicas de fotografia/vídeo. Os ficheiros permanecem no arquivo privado R2.

## Validação
- Migrações SQL 0001 a 0005 executadas com sucesso em SQLite temporário.
- Teste de integração SQL para clientes/pedidos, grupos, conferências, certificados e livro de mensagens passou.
- Transpilação/sintaxe TypeScript/TSX dos ficheiros da aplicação passou.
- `npm install` excedeu o tempo limite e não foi possível executar typecheck, Vitest ou build de produção neste ambiente. É obrigatória a validação com `npm install && npm run typecheck && npm run test && npm run build` antes do deploy.
- Não foi possível validar a D1/R2 remotas nem o deploy real sem acesso operacional à conta Cloudflare do utilizador.
