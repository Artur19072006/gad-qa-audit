FROM node:24.16.0-bookworm-slim
WORKDIR /app
RUN chown 1000:1000 /app
COPY --chown=1000:1000 . .
USER 1000:1000
EXPOSE 3000
CMD ["sh", "-c", "npm ci --include=dev --no-audit --no-fund && exec npm run start"]
