# Segurança e limites conhecidos

## Controlos implementados
- Palavra-passe administrativa armazenada como hash PBKDF2-HMAC-SHA256 com salt individual e 210 000 iterações.
- Sessões persistidas como hash de token e cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Login limitado a 8 tentativas falhadas por email/IP em 15 minutos.
- Alteração de palavra-passe invalida as sessões existentes.
- Rotas `/api/admin/*` exigem sessão válida.
- Consultas D1 usam prepared statements.
- Acções administrativas principais ficam registadas em `admin_audit_logs`.
- Ficheiros R2 não têm rota pública; a transferência exige sessão administrativa.
- Mensagens do livro de convidados só aparecem publicamente após aprovação.

## Limites que exigem atenção antes de produção comercial
- Não existe MFA nem recuperação de palavra-passe por email.
- Formulários públicos e RSVP ainda precisam de rate limiting/anti-spam dedicado.
- Upload valida tamanho e guarda objectos com chaves geradas; a validação de MIME real/antimalware deve ser reforçada.
- O fluxo de primeira criação de administrador deve ser concluído antes de anunciar o domínio publicamente.
- Deve configurar backups D1, monitorização e política de retenção.
- O módulo financeiro é apenas registo manual; não existe processamento de pagamentos.

## Auditoria
A tabela `admin_audit_logs` regista eventos de segurança e acções operacionais seleccionadas. Não armazene palavras-passe, tokens de sessão ou dados secretos nos campos de auditoria.
