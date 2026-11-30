# Construir desde la raíz del repo: docker build -f apps/web/Dockerfile .
# Objetivos:
#   runtime  (por defecto) -> sirve la app con `next start`
#   migrator               -> aplica migraciones + crea el admin inicial (packages/db db:deploy)
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile

FROM build AS migrator
CMD ["pnpm", "--filter", "@octopus/db", "run", "db:deploy"]

FROM build AS webbuild
# build:app = solo `next build` (sin tocar la base de datos); las migraciones
# las aplica el servicio "migrate" de docker-compose antes de levantar la web.
# output: "standalone" (next.config.ts) deja todo lo necesario en .next/standalone,
# incluidas las dependencias nativas externas (postgres, ioredis) que Turbopack
# necesita empaquetar aparte; .next/static y public/ hay que copiarlos a mano.
RUN pnpm --filter @octopus/web run build:app

FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=webbuild /repo/apps/web/.next/standalone ./
COPY --from=webbuild /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=webbuild /repo/apps/web/public ./apps/web/public
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
