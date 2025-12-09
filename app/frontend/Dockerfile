# frontend/Dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run 

FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
# lightweight healthcheck
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O- http://localhost || exit 1
