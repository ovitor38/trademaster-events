#!/bin/sh
# Executa as migrations Prisma antes de iniciar o app
npx prisma db push

npm run seed:prereq
# Inicia a aplicação em modo produção
exec npm run start:prod
