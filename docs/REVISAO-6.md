# MG Eventos — Revisão 6

## Incluído
- Migração `0004_security_automation.sql` para auditoria, controlo de tentativas de login, lembretes e notificações internas.
- Limitação de autenticação: 8 tentativas falhadas em 15 minutos por combinação de email/IP.
- Alteração de palavra-passe pelo administrador, com invalidação de sessões activas.
- Registo das principais acções administrativas.
- Agendamento de lembretes por evento, cancelamento e caixa de notificações internas.
- Cron Trigger do Worker a cada 5 minutos.

## Limites conhecidos
- Os lembretes são notificações internas do painel. Não enviam WhatsApp, SMS ou email.
- Não existe recuperação de palavra-passe por email sem integração com um fornecedor de email.
- O build integral não foi confirmado nesta execução porque `npm install` excedeu o tempo limite. A sintaxe TS/TSX e as migrações SQLite foram verificadas separadamente.

## Actualização segura
- Fazer cópia de segurança da D1.
- Aplicar as migrações pendentes em ordem (`0001` a `0004`). As migrações não apagam nem recriam a tabela `events` existente.
- Publicar o Worker com o Cron Trigger configurado.
