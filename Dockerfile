# syntax=docker/dockerfile:1

FROM node:24-bookworm-slim AS deps
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS build
WORKDIR /app
COPY . .
RUN npx prisma generate && npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN groupadd --system --gid 1001 nodejs \
 && useradd --system --uid 1001 --gid nodejs nextjs
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]

# One-shot utilities: `docker compose run --rm migrate` and `... seed`
FROM build AS tools
ENV NODE_ENV=production
# db push cannot express raw SQL, so the receipt numbering sequence is created separately.
CMD ["sh", "-c", "npx prisma db push --skip-generate && echo 'CREATE SEQUENCE IF NOT EXISTS receipt_seq START WITH 1 INCREMENT BY 1;' | npx prisma db execute --stdin --schema prisma/schema.prisma"]
