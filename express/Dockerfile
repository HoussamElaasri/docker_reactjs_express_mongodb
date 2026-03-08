FROM node:alpine3.23
WORKDIR microservicebackendexpress
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5001
CMD ["node","src/index.mjs"]