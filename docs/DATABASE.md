# Base de dados

A migração `0001_initial_schema.sql` cria o núcleo de identidade, clientes,
pedidos, eventos, temas, convites, convidados, RSVP, entradas, mesas, bilhetes,
media, mensagens e auditoria.

## Convenções

- IDs: TEXT gerados pela aplicação com UUID aleatório.
- Datas: ISO 8601 UTC em TEXT, salvo campos de data civil.
- Dinheiro: valores inteiros em unidades mínimas da moeda, com moeda explícita.
- Chaves estrangeiras: activadas por ligação.
- Eliminação: preferir estados/arquivamento a apagar histórico comercial.
- Isolamento: filtrar e validar `event_id` em todas as operações de evento.

Esta migração é o ponto de partida e poderá ser estendida com novas migrações
numeradas, sem reescrever migrações já aplicadas.
