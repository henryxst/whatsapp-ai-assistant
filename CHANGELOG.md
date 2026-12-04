# 📝 Changelog do Projeto NEXA AI

Todas as alterações significativas deste projeto serão documentadas neste arquivo.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e esta versão do projeto está seguindo a [SemVer](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Adicionado
- (pendente) Exportação de histórico em CSV
- (pendente) Notificações push via VAPID
- (pendente) Envio de emails via Resend
- (pendente) Health checks no backend
- (pendente) Sistema de backup automático

### Mudado
- (pendente) Otimização de logs em produção
- (pendente) Retry para conexão WhatsApp
- (pendente) Persistência de sessões Redis

## [1.0.0] - 2026-12-03

### Adicionado
- ✅ Protocolo de colaboração estruturado entre ChatGPT e OpenCode
- ✅ Sistema de documentação para rastreabilidade:
  - `AI_PROTOCOL.md`: Regras, responsabilidades e níveis de risco.
  - `AI_INBOX.md`: Repositório de propostas do ChatGPT.
  - `AI_REPORT.md`: Relatórios de execução e análise do OpenCode.
  - `DECISIONS.md`: Registro histórico de decisões técnicas.
- ✅ Fluxo de aprovação por níveis de risco (Baixo, Médio, Alto).
- ✅ Guia de sincronização Git em `AGENTS.md`.
- ✅ Sistema completo de atendimento WhatsApp com IA
- ✅ Dashboard com 5 páginas principais:
  - Dashboard (estatísticas em tempo real)
  - Conectar WhatsApp (QR code + status)
  - Conversas (lista e histórico)
  - Agentes de IA (configuração de modelo)
  - Configuração IA (detalhes avançados)
  - Histórico (visualização de dados)
- ✅ Autenticação JWT com bcrypt
- ✅ Criação automática de admin
- ✅ Integração com Groq AI (Llama 3.3)
- ✅ Socket.IO em tempo real
- ✅ Design responsivo (mobile/desktop)
- ✅ Build otimizado para produção
- ✅ Docker Compose para desenvolvimento local
- ✅ Configuração Render para deploy
- ✅ Banco PostgreSQL (Neon)
- ✅ Logs detalhados e configuráveis
- ✅ Logout funcional
- ✅ Navegação completa entre páginas

### Corrigido
- 🔧 **Bug crítico:** Overlay escuro no Dashboard impedia interação (03/12/2026)
  - Causa: Classe `hidden md:block` invertida no overlay mobile
  - Solução: Renderizar overlay apenas quando `isMobileMenuOpen === true` e `md:hidden`
  - Arquivo: `frontend/src/app/dashboard/layout.tsx`
- 🔧 **UX:** Botão "Sair" sem funcionalidade
  - Solução: Implementar `handleLogout` que limpa token e redireciona para `/login`
- 🔧 **Build:** Warning de `images.domains` depreciado
  - Status: Aviso não bloqueante, não afeta funcionalidade

### Removido
- ❌ Cadastro de usuários (mantido apenas admin)
- ❌ SQLite (migrado para PostgreSQL)

### Documentado
- 📋 GPT_CONTEXT.md - Contexto completo para IA
- 📋 TASKS.md - Tarefas e progresso
- 📋 CHANGELOG.md - Histórico de alterações
- 📋 README.md - Instruções de deploy

## [0.9.0] - 2026-12-02

### Adicionado
- ✅ Backend Express com PostgreSQL
- ✅ Autenticação JWT + bcrypt
- ✅ API REST completa com endpoints
- ✅ Frontend Next.js 16 + TypeScript
- ✅ Tailwind CSS + Radix UI
- ✅ Página de login
- ✅ Layout do Dashboard com sidebar
- ✅ Integração WhatsApp via Baileys
- ✅ QR code para conexão
- ✅ Integração Groq AI
- ✅ Socket.IO para comunicação em tempo real
- ✅ Docker Compose para desenvolvimento
- ✅ Configuração Render

### Corrigido
- 🔧 **Inicialização:** Banco PostgreSQL não criava tabelas automaticamente
  - Solução: Script `init-db.js` cria schema e admin no primeiro run
- 🔧 **CORS:** Configuração para permitir frontend local
- 🔧 **Logs:** Verbosidade controlável via variável de ambiente

## [0.8.0] - 2026-12-01

### Adicionado
- ✅ Estrutura do projeto
- ✅ Dependências backend (Node.js, Express, PostgreSQL, etc.)
- ✅ Dependências frontend (Next.js, React, Tailwind, etc.)
- ✅ Dockerfiles para backend e frontend
- ✅ Scripts de instalação e execução (1-INSTALAR.bat, 2-EXECUTAR.bat)
- ✅ Variáveis de ambiente (.env.example)
- ✅ README básico com instruções

### Removido
- ❌ Configuração SQLite (migrado para PostgreSQL)

---

## 📊 Estatísticas do Desenvolvimento

| Período | Commits | Linhas de Código | Funcionalidades | Progresso |
|---------|---------|------------------|-----------------|-----------|
| 01/12   | 15      | ~2.500           | Estrutura básica | 20%       |
| 02/12   | 30      | ~5.000           | API + Frontend   | 80%       |
| 03/12   | 10      | ~1.000           | Dashboard + Fix  | 100%      |
| **Total** | **55**  | **~8.500**       | **Sistema completo** | **100%**  |

## 🎯 Próximas Versões

### [1.1.0] - Planejada
- Exportação CSV de histórico
- Notificações push
- Health checks
- Otimização de performance

### [1.2.0] - Planejada
- Multi-tenancy
- Webhooks
- Integração Telegram
- Dashboard mobile

### [2.0.0] - Planejada
- Arquitetura microservices
- Cache Redis
- Monitoring avançado
- Analytics completo

---

📝 *Formato baseado no Keep a Changelog. Última atualização: 03/12/2026*