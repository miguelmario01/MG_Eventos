# Auditoria consolidada de funcionalidades

## Website público
- [x] Página inicial, apresentação, serviços, categorias e demonstração.
- [x] Formulário público de pedido integrado com D1.
- [x] FAQ, contactos WhatsApp/SMS, privacidade e termos.

## Convites digitais
- [x] Convite por slug, publicação e editor por evento.
- [x] Envelope opcional, anfitriões, história, data e contagem decrescente.
- [x] Localização/Maps, programa, dress code, padrinhos, FAQ e agradecimento.
- [x] RSVP individual, livro de mensagens moderado, presentes, música opcional e calendário ICS.
- [x] Sem galeria pública de fotografias/vídeos.

## Operação administrativa
- [x] Conta inicial, login/logout, sessão HttpOnly, limitação de tentativas, auditoria e alteração de palavra-passe.
- [x] Eventos: criar, editar, publicar, duplicar e eliminar.
- [x] Clientes e pedidos: registo, estados e histórico.
- [x] Convidados: grupos, acompanhantes, edição/remoção e CSV.
- [x] RSVP, QR Code, check-in por câmara compatível ou manual.
- [x] Mesas, capacidade e atribuição de lugares.
- [x] Tipos de bilhete, presentes e registos financeiros manuais.
- [x] Comunicação preparada e links directos; não existe envio automático por fornecedor.
- [x] Ficheiros privados R2 com download autenticado.
- [x] Relatórios e exportação CSV.
- [x] Conferências, sessões, inscrições, presença e certificados verificáveis/imprimíveis.
- [x] Pós-evento: tarefas, avaliações e livro de mensagens.
- [x] Lembretes internos via Cron e notificações administrativas.

## Exclusões confirmadas
- [x] Sem pagamentos automáticos ou processamento de cobranças.
- [x] Sem galerias públicas de fotografia ou vídeo.

## Infraestrutura e validação
- [x] Monorepo React/TypeScript + Worker.
- [x] Configuração D1 `eventos-mario` e R2 `eventomg`.
- [x] Migrações 0001 a 0005 executadas em SQLite temporário.
- [x] Testes SQL de integração para os novos módulos.
- [x] Transpilação sintáctica dos ficheiros TS/TSX.
- [ ] `npm install`, typecheck, Vitest e build de produção: não executados porque a instalação npm excedeu o tempo limite neste ambiente.
- [ ] Aplicação das migrações na D1 remota, teste de R2 e deploy Cloudflare: precisam ser confirmados na conta do proprietário.
- [ ] Teste final em browsers reais, câmara QR e dispositivos móveis.

**Nota:** uma funcionalidade marcada como implementada no código não significa que já esteja publicada ou testada na conta Cloudflare. As três validações finais acima continuam necessárias.
