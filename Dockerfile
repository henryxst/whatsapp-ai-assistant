# ============================================
# Dockerfile - NEXA AI Backend (WhatsApp não oficial via Baileys)
# Roda no Render/Railway sem você instalar Node localmente
# ============================================

FROM node:24-alpine

WORKDIR /app

# Dependências do sistema (sqlite, etc.)
RUN apk add --no-cache python3 make g++ sqlite

# Copia package.json e instala dependências do backend
COPY backend/package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copia o backend inteiro
COPY backend/ ./

# Cria diretórios necessários
RUN mkdir -p data session

# Porta do backend (Render injeta PORT, mas 3001 é default)
ENV PORT=3001
ENV NODE_ENV=production
ENV WHATSAPP_SESSION_DIR=/app/session
ENV DATABASE_PATH=/app/data/nexa-ai.db

# Inicializa banco e inicia o servidor
CMD ["sh", "-c", "node scripts/init-db.js && node server.js"]