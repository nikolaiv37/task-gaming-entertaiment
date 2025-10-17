# ====== STAGE 1: Build dashboard ======
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# We no longer copy from /user-card-dist here
RUN npm run build


# ====== STAGE 2: Runtime container ======
FROM nginx:alpine

# Copy built dashboard
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy remoteEntry.js from shared volume *at runtime* before Nginx starts
CMD /bin/sh -c "cp /user-card-dist/* /usr/share/nginx/html/ && nginx -g 'daemon off;'"

EXPOSE 80
