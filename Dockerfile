# Production-ready Next.js Dockerfile (standalone output)
FROM node:18-alpine AS builder
WORKDIR /app
# Install dependencies (use lockfile if present)
COPY --chown=node:node package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
# Build the app
COPY --chown=node:node . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# -- Runtime image --
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
# Copy the standalone server and static assets
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
# Switch to non-root user for security
USER node
# Expose port
EXPOSE 3000
# Start standalone server
CMD ["node", "server.js"]
