FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# The dist folder will be shared via volume
CMD ["echo", "Build complete"]