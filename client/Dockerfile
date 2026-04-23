FROM node:20-alpine AS builder

WORKDIR /app

# Optimize build environment
ENV NODE_ENV=production

COPY package*.json ./
# ✅ npm ci is faster & deterministic (requires package-lock.json)
RUN npm install

COPY . .
RUN npm run build

FROM nginx:stable-alpine

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html
# ✅ Use custom config for SPA routing & caching
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]