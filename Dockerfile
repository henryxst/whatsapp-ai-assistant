
# ============================================
# Dockerfile - NEXA AI Backend
# ============================================

FROM node:24-alpine

WORKDIR /app

# Dependências necessárias para compilar o SQLite
RUN apk add --no-cache python3 make g++ sqlite

# Copia os arquivos de dependências do backend
COPY backend/package*.json ./

# Instala as dependências, permitindo scripts nativos
RUN npm ci --omit=dev

# Copia o backend
COPY backend/ ./

# Cria diretórios necessários
RUN mkdir -p data session

# Configurações
ENV PORT=3001
ENV NODE_ENV=production
ENV WHATSAPP_SESSION_DIR=/app/session
ENV DATABASE_PATH=/app/data/nexa-ai.db

# Inicializa o banco e inicia o servidor
CMD ["sh", "-c", "node scripts/init-db.js && node server.js"]
