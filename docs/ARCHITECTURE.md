# Arquitectura

## Visão geral

- React + TypeScript + Vite: aplicação web mobile-first.
- Cloudflare Worker: API e regras de negócio no servidor.
- D1: dados relacionais SQLite.
- R2: object storage para imagens e vídeos.
- Wrangler: desenvolvimento e publicação.

## Limites de confiança

1. Visitantes só consultam conteúdos publicados.
2. Clientes terão acesso limitado a pedidos e pré-visualizações autorizadas.
3. Administradores terão permissões explícitas e operações auditadas.
4. Tokens de convites individuais serão aleatórios, revogáveis e não sequenciais.
5. Toda a autorização será validada no Worker; esconder botões no frontend não é segurança.

## Multi-evento

As tabelas operacionais incluem `event_id`. As consultas devem verificar a
pertença ao evento no servidor. As futuras APIs não devem confiar num `event_id`
enviado pelo cliente sem verificar a autorização do utilizador.

## Recursos externos

D1 e R2 são bindings de Worker. Os nomes e IDs reais só serão inseridos depois
da criação dos recursos novos na Cloudflare.
