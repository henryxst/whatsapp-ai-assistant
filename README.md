# NEXA AI - Atendimento Inteligente (WhatsApp não oficial)

## 📌 Visão Geral
Sistema web 100% gratuito para:
- Conectar seu WhatsApp comercial (não oficial) via QR Code
- Atender clientes com IA (FreeLLMAPI)
- Painel web hospedado na Cloudflare Pages
- Banco de dados SQLite (D1)
- Arquitetura embutida no seu computador Windows

## 🛠️ Pré-requisitos
- [ ] Conta na [Cloudflare](https://dash.cloudflare.com) (gratuita)
- [ ] Node.js 18+ instalado (https://nodejs.org/)
- [ ] Cadastro no [Groq](https://console.groq.com) (API de IA gratuita)
- [ ] Cadastro no [Resend](https://resend.com) (email grátis)
- [ ] Cadastro no [Google Cloud Console](https://console.cloud.google.com/) para OAuth (Google/GitHub)

## 🚀 Como executar localmente

### 1. Frontend (Next.js)
```bash
cd frontend
npm create vite@latest . -- --template react-ts
npm install
npm run dev
```

### 2. Backend (Node.js + Baileys)
```bash
cd backend
npm init -y
npm install express baileys socket.io dotenv zod
```

### 3. Configurar Cloudflare
1. Crie um projeto no Cloudflare Pages (usando este repositório)
2. Crie Workers para:
   - `/api/auth` (login)
   - `/api/conversas` (mensagens)
   - `/api/ia` (IA)
   - `/api/webhooks/resend` (email)
   - `/api/push` (notificações)
3. Configure D1 database (SQLite) com as migrações

## 📂 Estrutura do Projeto

### Frontend (Next.js)
- `/src/app` - Rotas principais (login, dashboard, chat)
- `/src/components` - Componentes reutilizáveis (ChatList, MessageBubble)
- `/src/lib` - Integrações (D1, Socket, Auth)
- `/src/hooks` - Custom hooks (useAuth, useConversations)

### Backend (Node.js)
- `/src/whatsapp` - Conexão com WhatsApp (Baileys)
- `/src/routes` - Endpoints REST/WS
- `/src/services` - Lógica de negócios (IA, email, push)
- `/src/data` - Migrações e seeds do SQLite

## 📱 Funcionalidades MVP
1. **Dashboard** - Lista de conversas e atendimentos ativos
2. **Conectar WhatsApp** - QR Code para vincular conta comercial
3. **Conversas** - Receber/enviar mensagens em tempo real
4. **IA atendente** - Respostas automáticas com FreeLLMAPI
5. **Atendimento humano** - Pausar IA e assumir manualmente
6. **Configuração IA** - Modelos, prompts e comportamento
7. **Histórico** - Registro completo de conversas

## ⚠️ Regra fundamental
Quando você assumir uma conversa manualmente, a IA deve parar de responder. Ela só volta a responder quando você devolver para modo automático.

## 🔐 Segurança
- Todas as chaves (Groq, Resend, OAuth) devem ser armazenadas em variáveis de ambiente
- Nunca exponha chaves no frontend
- Use HTTPS em todos os endpoints
- Valide todas as entradas com Zod

## 📝 Próximos passos
1. Crie as contas necessárias (Cloudflare, Groq, Resend)
2. Configure o OAuth (Google/GitHub)
3. Instale o Baileys no backend
4. Comece pelo frontend (Next.js)
5. Depois, implemente o backend com Baileys