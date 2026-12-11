# EVENTOS STUDIO MÁRIO

Plataforma web mobile-first para apresentação de serviços, convites digitais e operação de eventos. Mercado inicial: Angola; idioma: português; moeda de referência: AOA/Kz.

## Infraestrutura configurada

- Cloudflare Worker: `eventos-studio-mario`
- D1: `eventos-mario` — ID `68db8a98-20a2-4acc-9b28-e429f4a87879` — binding `DB`
- R2: `eventomg` — binding `MEDIA`
- Assets: `./apps/web/dist`
- Cron Trigger: a cada 5 minutos, para lembretes internos.

## Website público

- Página inicial, apresentação, serviços, categorias, demonstração de convite, FAQ e contactos.
- Formulário para solicitar convite/serviço, com gravação do pedido e do cliente na D1.
- Páginas `/politica-de-privacidade` e `/termos`.
- Contactos rápidos por WhatsApp e SMS para `+244 955 610 518`.

## Painel administrativo

- `/admin`: configuração inicial da conta de administrador, autenticação e gestão de eventos.
- `/admin/operacoes`: clientes e pedidos de serviço, com actualização de estado e histórico.
- Editor por evento: modelos, tipografia, cores, capa, envelope opcional, anfitriões, história, dress code, padrinhos, FAQ, agradecimento, música, programação e secções activáveis/reordenáveis.
- Convidados: grupos, acompanhantes, convites individuais, RSVP, edição, remoção e exportação CSV.
- QR Code individual, leitura pela câmara em browsers compatíveis e check-in manual, com bloqueio de reutilização.
- Mesas e lugares: capacidade e atribuição de convidados.
- Bilhetes: catálogo/tipos e quantidades.
- Presentes e registos financeiros manuais.
- Comunicação: registo de mensagens e links directos para WhatsApp.
- Ficheiros privados por evento no R2, com transferência protegida por sessão administrativa.
- Relatórios e exportação CSV.
- Lembretes internos, notificações, registo de actividade e alteração de palavra-passe.
- Conferências: sessões, inscrições, presença e emissão de certificados verificáveis. `/certificado/CODIGO` abre a versão pronta para imprimir/guardar em PDF.
- Pós-evento: tarefas, avaliações e livro de mensagens moderado antes de aparecer no convite.

## Convite público

- Rota `/evento/:slug`, apenas para eventos publicados.
- Envelope opcional, anfitriões, história, contagem decrescente, data/local, Maps, calendário `.ics`, programa, dress code, padrinhos, FAQ, RSVP individual, livro de mensagens, presentes, agradecimento e música opcional.
- A página `/rsvp/:token` regista a resposta individual e o número de acompanhantes.

## Exclusões deliberadas

- **Não há pagamentos automáticos** nem processamento de cartões/cobranças. O registo financeiro disponível é manual.
- **Não há galerias públicas de fotografias ou vídeos.** Os ficheiros carregados são mantidos no arquivo privado R2 e só podem ser transferidos por um administrador autenticado.

## Instalação e validação

Na raiz do repositório, num terminal com Node.js e Wrangler autenticado:

```bash
npm install
npm run typecheck
npm run test
npm run build
```

A instalação npm não terminou no ambiente de preparação por timeout/indisponibilidade do registo npm. Por isso, a sintaxe TypeScript/TSX e as migrações SQL foram verificadas, mas o typecheck, os testes Vitest e o build Vite completos continuam por executar num ambiente com dependências instaladas.

## Migrações D1

Verifique o estado antes de aplicar:

```bash
npx wrangler d1 migrations list eventos-mario --remote
npx wrangler d1 migrations apply eventos-mario --remote
```

Execute estes comandos no terminal do repositório (por exemplo, GitHub Codespaces), **nunca** no campo SQL/Console do D1. O projecto contém as migrações `0001` a `0005`; a `0005_clients_conferences_post_event.sql` acrescenta grupos de convidados, livro de mensagens, conferências, certificados e tarefas pós-evento. Não apague nem recrie a D1 existente.

Depois do build e das migrações:

```bash
npx wrangler deploy
```

Valide `/api/health`, abra `/admin`, crie a primeira conta e faça um evento de teste. O deploy real, a aplicação das migrações na D1 remota e a leitura/escrita R2 ainda precisam de confirmação na conta Cloudflare do proprietário.

## Configuração

O contacto está configurado em `VITE_CONTACT_PHONE` no `.env.example`. Ajuste-o apenas se o número oficial mudar. Não coloque palavras-passe ou tokens em `vars`, no código ou no GitHub. A primeira conta administrativa é criada no ecrã inicial de `/admin` e exige palavra-passe com pelo menos 12 caracteres.
