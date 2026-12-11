# MG Eventos — Revisão 7

## Gestão de convidados e confirmações
- Edição dos dados do convidado (nome, telefone, email e limite de acompanhantes).
- Eliminação de convidado, com confirmação no painel e registo de auditoria. Por integridade referencial, a eliminação também remove RSVP, check-in e atribuição de lugar associados.
- Listagem de convidados passa a mostrar estado de RSVP, número de acompanhantes e se já realizou check-in.
- Listagem de RSVP passa a incluir nome, telefone e email do convidado.
- Exportação CSV separada para lista de convidados e confirmações.
- Não foi criada migração nova; são reutilizadas as tabelas existentes.

## Verificações e limites
- Validar sintaxe TypeScript/TSX e executar testes de migrações localmente antes de publicar.
- A importação em massa de convidados e o envio automático de mensagens continuam fora desta revisão.
