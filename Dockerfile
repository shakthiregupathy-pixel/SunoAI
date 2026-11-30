# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Public env vars (VITE_*) are baked in at build time; all are optional.
ARG VITE_API_URL=""
ARG VITE_AI_API_KEY=""
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_AI_API_KEY=$VITE_AI_API_KEY

RUN npm run build

# ---- runtime stage ----
FROM nginx:1.27-alpine AS runtime

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/suno.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 3000

# Start the real SUNO AI interface (static build served by nginx, SPA fallback)
CMD ["nginx", "-g", "daemon off;"]
