# Segurança — requisitos de implementação

- Passwords: Argon2id ou alternativa auditada compatível com Workers.
- Sessões: cookies Secure, HttpOnly, SameSite e rotação de sessão.
- CSRF: protecção em operações autenticadas com cookies.
- SQL: prepared statements; nunca interpolar entradas em SQL.
- XSS: escapar conteúdo e sanitizar HTML permitido.
- Rate limiting: login, RSVP, formulários públicos e endpoints sensíveis.
- Uploads: validar MIME real, tamanho, extensão e autorização; nomes gerados.
- R2: objectos privados por defeito; URLs temporárias quando necessário.
- Convites: tokens de alta entropia, armazenar hash quando aplicável, revogar.
- Auditoria: registar actor, acção, entidade, instante e resultado sem segredos.
- Pagamentos: validar notificações assinadas no servidor; nunca confiar no browser.

A fundação actual não deve ser publicada como painel administrativo de produção
antes da implementação de autenticação e autorização.
