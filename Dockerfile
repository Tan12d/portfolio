# Production image for the portfolio (Next.js standalone server). Vercel doesn't use this file.
#   docker compose up --build          (reads secrets from .env at runtime; see docs/DEPLOYMENT.md)
# NEXT_PUBLIC_* values are baked into the browser bundle at build time, so they are build args.
# Server secrets (GROQ_API_KEY, SLACK_WEBHOOK_URL, ...) are passed only when the container runs,
# never copied into the image (.dockerignore excludes every .env file).

# ---- 1. Dependencies (cached until package*.json changes) ----
FROM node:22-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# The lockfile is written by npm 11; Node 22's bundled npm 10 rejects it (stricter optional-peer
# check on @typescript/native), so use the same npm major as development.
# HUSKY=0: there is no .git in the image, so skip installing git hooks.
RUN npm install -g npm@11.12.1 --no-audit --no-fund && HUSKY=0 npm ci --no-audit --no-fund

# ---- 2. Build ----
FROM node:22-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_SITE_URL=https://tanmoydas.runs-on.dev
ARG NEXT_PUBLIC_UMAMI_WEBSITE_ID=
ARG NEXT_PUBLIC_UMAMI_SRC=
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
ARG NEXT_PUBLIC_BING_SITE_VERIFICATION=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_UMAMI_WEBSITE_ID=$NEXT_PUBLIC_UMAMI_WEBSITE_ID \
    NEXT_PUBLIC_UMAMI_SRC=$NEXT_PUBLIC_UMAMI_SRC \
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=$NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION \
    NEXT_PUBLIC_BING_SITE_VERIFICATION=$NEXT_PUBLIC_BING_SITE_VERIFICATION \
    NEXT_TELEMETRY_DISABLED=1 \
    DOCKER_BUILD=1
# Runs the translation check (prebuild) first, then next build with output: "standalone".
RUN npm run build

# ---- 3. Runtime: only the standalone server, static files and public/ ----
FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "server.js"]
