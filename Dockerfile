# ============================================
# Dockerfile - NEXA AI Backend
# ============================================

FROM node:24-alpine

WORKDIR /app

# Dependências necessárias para compilar o pg
RUN apk add --no-cache python3 make g++

# Copia os arquivos de dependências do backend
COPY backend/package*.json ./

# Instala as dependências
RUN npm ci --omit=dev

# Copia o backend
COPY backend/ ./

# Cria diretórios necessários
RUN mkdir -p data session

# Configurações
ENV PORT=3001
ENV NODE_ENV=production

# Inicializa o banco e inicia o servidor
CMD ["sh", "-c", "node scripts/init-db.js && node server.js"]