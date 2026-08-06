FROM node:22-alpine

WORKDIR /app

COPY package*.json .

RUN npm install

COPY . .

ENV DATABASE_URL=postgresql://postgres:secretpassword@localhost:5432/postgres

RUN npx prisma generate

RUN npm run build

EXPOSE 8080

CMD ["npm", "run", "start"]