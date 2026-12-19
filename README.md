# Users API with Docker Compose

The [Compose file](docker-compose.yaml) runs a database and an Express backend. Start with a disposable local database. The start script applies Prisma migrations automatically.

Copy `.env.example` to `.env` and configure the database settings for the Compose network. Then run:

```sh
docker compose up --build
```

From another terminal, use host port **9000**. Express listens on **8080** inside the container.

```sh
curl http://localhost:9000/
curl -H 'Content-Type: application/json' -d '{"name":"Ada","email":"ada@example.test"}' http://localhost:9000/users
curl http://localhost:9000/users
```

The root route checks HTTP connectivity. Listing users also tests database access. Repeat the POST to check duplicate handling. Look for `User already exists` in the JSON body because the [handler](src/index.ts) sends errors without changing the HTTP status.

Stop the services with `docker compose down`.
