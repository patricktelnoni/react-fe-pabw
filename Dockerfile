# syntax=docker/dockerfile:1

# ---- Build stage ----
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first to leverage layer caching
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Opsional: docker build --build-arg VITE_API_BASE_URL=https://... .
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

# ---- Runtime stage ----
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
# base Vite = /react-fe/, jadi build ditaruh di subfolder react-fe
COPY --from=build /app/dist /usr/share/nginx/html/react-fe

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1/react-fe/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
