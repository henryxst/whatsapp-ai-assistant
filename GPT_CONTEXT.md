# 📋 Contexto do Projeto NEXA AI

## 🎯 Objetivo e Descrição

Sistema de atendimento inteligente no WhatsApp com IA, construído como uma plataforma full-stack para automação de conversas, gestão de clientes e integração com inteligência artificial. O sistema permite administradores criarem agentes de IA personalizáveis para interagirem automaticamente com clientes via WhatsApp.

## 🛠 Tecnologias Utilizadas

### Backend
- **Node.js** (runtime)
- **Express.js** (framework web)
- **PostgreSQL** (banco de dados, Neon em produção)
- **Socket.IO** (comunicação em tempo real)
- **JWT + bcrypt** (autenticação)
- **Baileys** (API não oficial do WhatsApp)
- **Groq AI** (serviço de IA - Llama 3.3)
- **Docker** (containerização)

### Frontend
- **Next.js 16** (framework React)
- **React 19** (biblioteca UI)
- **TypeScript** (tipagem estática)
- **Tailwind CSS** (estilização)
- **Radix UI** (componentes acessíveis)
- **Lucide React** (ícones)
- **Socket.IO Client** (comunicação em tempo real)

### Infraestrutura
- **Render** (deploy em produção)
- **Neon** (banco de dados PostgreSQL serverless)
- **Docker Compose** (desenvolvimento local)
- **Cloudflare Tunnel** (exposição local opcional)

## 🏗 Arquitetura Atual

```
├── backend/
│   ├── server.js          # Servidor Express + Socket.IO
│   ├── scripts/           # Scripts de inicialização
│   ├── session/           # Sessões WhatsApp
│   ├── data/              # Dados locais (SQLite para backup)
│   └── .env               # Configurações sensíveis
├── frontend/
│   ├── src/
│   │   ├── app/           # Rotas Next.js 13+ (app router)
│   │   ├── components/    # Componentes reutilizáveis
│   │   └── lib/           # Funções utilitárias
│   └── .env.local        # Variáveis frontend
├── docker-compose.yml     # Orquestração local
├── render.yaml           # Configuração Render
└── Dockerfile            # Containerização
```

## 📁 Estrutura de Pastas

### Backend (`backend/`)
- `server.js` - Servidor principal com rotas API e Socket.IO
- `scripts/init-db.js` - Inicialização do banco PostgreSQL
- `session/` - Armazenamento de sessões WhatsApp (não apagar)
- `data/` - Dados SQLite (fallback local)
- `.env` - Configurações (não versionar)

### Frontend (`frontend/`)
- `src/app/` - Rotas e páginas (Next.js App Router)
  - `login/` - Página de autenticação
  - `dashboard/` - Área principal com 5 sub-páginas
- `src/components/ui/` - Componentes base (botões, cards, etc.)
- `src/lib/` - API client e utilitários

## ✅ Funcionalidades Implementadas

### Autenticação & Segurança
- Login JWT com bcrypt
- Criação automática de admin no primeiro acesso
- Middleware de autenticação em todas as rotas protegidas
- Logout funcional (limpa token e redireciona)

### Dashboard Principal
- Estatísticas em tempo real (conversas ativas, mensagens hoje, IA ativa, atendimento humano)
- Tabela de conversas recentes com status
- Indicador visual de sistema online

### WhatsApp Integration
- Conexão via QR code
- Recebimento automático de mensagens
- Envio de mensagens programadas
- Gerenciamento de sessões (evita reescaneio)

### IA Agents
- Configuração de modelo (Groq Llama 3.3)
- Ajuste de temperatura e max tokens
- Template de prompts personalizável
- Ativação/desativação por agente

### Conversas & Mensagens
- Listagem de conversas por usuário
- Visualização de histórico em tabela
- Envio e recebimento em tempo real via Socket.IO
- Status de IA vs atendimento humano

### Configurações
- Persistência de configurações de IA no banco
- Logs detalhados (configuráveis: error, warn, info, http, debug)
- Exportação de histórico (CSV pendente)

## 🔄 Funcionalidades Pendentes

- [ ] Exportação de histórico em CSV
- [ ] Notificações push (VAPID keys configuradas mas não implementadas)
- [ ] Envio de emails (Resend configurado mas não integrado)
- [ ] Multi-tenancy (vários administradores)
- [ ] Webhooks personalizados
- [ ] Dashboard mobile otimizado
- [ ] Análises avançadas e relatórios
- [ ] Integração com outros canais (Telegram, etc.)

## 🧠 Decisões Técnicas Tomadas

1. **PostgreSQL em vez de SQLite** - Escalabilidade para produção, suporte a concorrência
2. **JWT em vez de sessões** - Stateless, ideal para arquitetura distribuída
3. **Socket.IO autenticado** - Comunicação segura em tempo real
4. **Next.js App Router** - Rotas baseadas em arquivo, melhor performance
5. **Design system com Tailwind + Radix** - Consistência e acessibilidade
6. **Backend-first approach** - API REST completa antes do frontend
7. **Docker para desenvolvimento** - Ambiente isolado e reproduzível

## ⚠️ Problemas Conhecidos

1. **Overlay mobile no Dashboard** (corrigido em 03/12/2026) - Overlay de menu estava aparecendo em desktop
2. **Cold start no Render** - Backend pode demorar 30-60s para responder após inativo
3. **QR Code expira** - Sessão WhatsApp requer novo QR a cada 24h ou desconexão
4. **Sem persistência de sessões** - Reiniciar servidor perde conexão WhatsApp
5. **Logs verbosos** - Socket.IO e Baileys geram muito log em modo debug

## 📍 Último Ponto de Desenvolvimento

**Data:** 03/12/2026  
**Última alteração:** Correção do overlay escuro no Dashboard  
**Status:** Funcional em ambiente local e parcialmente no Render  

- Dashboard principal operacional
- Login e autenticação funcionando
- Integração WhatsApp em fase de testes
- Configurações de IA implementadas
- Build de produção compilando com sucesso

## 🎯 Próxima Etapa Recomendada

1. **Configurar Neon real** - Substituir placeholder DATABASE_URL por connection string real
2. **Testar fluxo completo** - Login → Conectar WhatsApp → Enviar/receber mensagens → Configurar IA
3. **Otimizar logs** - Reduzir verbosidade em produção
4. **Implementar exportação CSV** - Funcionalidade crítica para histórico
5. **Adicionar health checks** - Monitorar status do backend e banco
6. **Documentar API** - Criar documentação OpenAPI/Swagger para endpoints

## 🔐 Credenciais (Nunca Registrar)

Todas as chaves, senhas e tokens devem ser mantidos em:
- `backend/.env` (não versionado)
- Variáveis de ambiente no Render
- Documentação separada e segura

---

🔄 *Este documento deve ser atualizado a cada milestone ou alteração significativa na arquitetura.*