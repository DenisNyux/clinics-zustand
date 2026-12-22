FROM node:24-alpine
WORKDIR /app
RUN yarn add express@5.2.1
COPY index.mjs ./
COPY js ./js
COPY json ./json
CMD ["node", "index.mjs"]
