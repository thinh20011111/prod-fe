ARG NODE_VERSION=14.21.3
FROM node:${NODE_VERSION}-bullseye AS builder

WORKDIR /app

COPY package.json package-lock.json* .npmrc* ./ 
RUN npm ci --no-audit --no-fund
COPY . .

# ---------- Build options ----------
# APP_ENV: lab | test | staging | production (khớp với script trong package.json)
# ENV_FILE: .env.lab | .env.test | .env.staging | .env.production
ARG APP_ENV=test
ARG ENV_FILE=.env.test
ARG MAX_OLD_SPACE=1024
RUN npx env-cmd -f ${ENV_FILE} npx react-scripts build

FROM nginx:1.27-alpine AS runtime
COPY --from=builder /app/build /usr/share/nginx/html
RUN <<'EOF' cat > /etc/nginx/conf.d/default.conf
server {
  listen 80;
  server_name _;
  root /usr/share/nginx/html;
  index index.html;
  gzip on;
  gzip_types text/plain text/css application/javascript application/json image/svg+xml;
  gzip_min_length 1024;
  location ~* \.(?:js|css|png|jpg|jpeg|gif|svg|ico|woff2?)$ {
    expires 30d;
    access_log off;
    try_files $uri =404;
  }
  location / {
    try_files $uri /index.html;
  }
}
EOF

HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
