FROM node:lts-alpine AS base

RUN npm install -g pnpm@latest

WORKDIR /usr/src/app

RUN chown -R node:node /usr/src/app

USER node

FROM base AS dependencies

WORKDIR /usr/src/app

COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml* ./

RUN pnpm install --frozen-lockfile

FROM base AS builder

WORKDIR /usr/src/app

COPY --chown=node:node . .
COPY --chown=node:node --from=dependencies /usr/src/app/node_modules ./node_modules

RUN pnpm prisma generate
RUN pnpm build

FROM node:lts-alpine AS production

RUN npm install -g pnpm@latest

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
COPY --chown=node:node prisma ./prisma

RUN pnpm install --frozen-lockfile --prod && \
    pnpm store prune

COPY --chown=node:node --from=builder /usr/src/app/dist ./dist
COPY --chown=node:node --from=builder /usr/src/app/node_modules/.pnpm/@prisma+client@*/node_modules/.prisma ./node_modules/.prisma
COPY --chown=node:node --from=builder /usr/src/app/node_modules/.pnpm/@prisma+client@*/node_modules/@prisma/client ./node_modules/@prisma/client

USER node

EXPOSE 8000

CMD [ "node", "dist/main" ]
