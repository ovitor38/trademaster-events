# Multi-stage build para otimizar tamanho da imagem
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar apenas arquivos de dependências primeiro (cache layer)
COPY package*.json ./
COPY prisma ./prisma/

# Instalar todas as dependências (incluindo dev dependencies para build)
RUN npm ci && npm cache clean --force

# Gerar Prisma Client
RUN npx prisma generate

# Copiar código fonte
COPY . .

# Build da aplicação
RUN npm run build

# Remover devDependencies
RUN npm prune --production

# Stage final - imagem de produção
FROM node:22-alpine AS production

# Criar usuário não-root para segurança
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

WORKDIR /app

# Copiar arquivos necessários do builder
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/static ./static
COPY --from=builder --chown=nestjs:nodejs /app/prisma ./prisma
COPY --chown=nestjs:nodejs package*.json ./

# Instalar dumb-init para proper signal handling
RUN apk add --no-cache dumb-init

USER nestjs

EXPOSE 5958

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5958/health || exit 1

# Usar dumb-init como entrypoint
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/main"]
