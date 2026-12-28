# Local setup and verification

[Quick start](../README.md#getting-started) · [Web client](../client/README.md) · [Expo client](../mobile/README.md) · [TCP walkthrough](recommendations.md)

Use sample data on your own computer. Docker Compose runs four services. Their default network and MongoDB volume are scoped to the Compose project. The published ports bind to IPv4 loopback.

## Environment

Generate `.env` from [the template](../.env.example) using the command in the [quick start](../README.md#environment-configuration). If you already have an `.env`, keep it and set a unique non-empty local `JWT_SECRET`. The file stays outside Git and Docker build contexts.

| Setting | Default | Purpose |
| --- | --- | --- |
| `WEB_PORT` | `3000` | React development server on the host |
| `API_PORT` | `5050` | Published Express port, mapped to port `5000` inside the container |
| `TCP_PORT` | `12345` | Python client connection to the recommendation server |
| `JWT_SECRET` | Required | Local signing key read by Express |

Compose supplies `MONGO_URI=mongodb://mongo:27017/food_delivery_demo` to Express on its internal network. MongoDB has no published host port. The [seeder](../src/seed.js) skips initialization if any restaurant exists. A new database starts with Burger House and Pizza Palace, each with two dishes. Screenshots also show examples created through the owner API.

## Start and stop

Run these commands from the repository root.

```sh
docker compose up --build -d --wait
docker compose ps
curl -fsS http://127.0.0.1:5050/api/test
```

Wait for the web development server to compile before opening [the app](http://127.0.0.1:3000). The first build downloads Ubuntu packages and npm dependencies. The default product and restaurant images load from Unsplash.

```sh
docker compose logs --tail 30 frontend backend
docker compose stop
```

Use `docker compose start` to resume the containers. MongoDB stores its data in a named volume. The C++ service uses a file in its own container.

## Verification

### Automated suites

Run these checks with Docker. The C++ tests use the build directory for their files. The frontend command runs inside the running web service.

```sh
docker build --target builder -t food-delivery-tests .
docker run --rm --network none food-delivery-tests ctest --test-dir build -V
docker compose exec -T frontend npm test -- --watchAll=false --runInBand
docker compose exec -T frontend npm run build
```

| Suite | Coverage |
| --- | --- |
| [Command parsing](../tests/parser_test.cpp) | 19 cases for parsing, invalid input, state-dependent responses and output capture |
| [File storage](../src/storage/TestStorage.cpp) | 13 cases for mutation, persistence, reloads and missing records |
| [Ranking](../src/RecommandCmake/recommender_test.cpp) | 7 cases including similarity, relevance, ranking and empty histories |
| [React](../client/src/App.test.js) | 2 cases for protected navigation and registration controls |

### Manual walkthrough

1. Open the web app, select **Sign up** and register a sample customer. Use a disposable password of at least eight characters containing a letter and a number. Log in with the new account.
2. Choose **View Menu**, change quantities and select **Complete Order**. Open **My Order History** and verify the receipt after refreshing the page.
3. Sign out and register a separate sample account with the restaurant manager option. Select the manager option again at login. In **Management Console**, add a restaurant and a dish. Check that they appear in the customer view.
4. Sign in to [Expo Web](../mobile/README.md) with the customer account and open **Orders**. Both clients read from the same database.
5. Use the [TCP example](recommendations.md#try-it-locally) to test the C++ service independently. The Python script is an interactive client.

To inspect the catalog directly with the [REST API](api.md), run the following commands.

```sh
curl -fsS 'http://127.0.0.1:5050/api/restaurants?latitude=32.084&longitude=34.8878'
curl -fsS 'http://127.0.0.1:5050/api/search/pizza'
```

## Troubleshooting

- **Port in use** — Change the corresponding host port in `.env` and run `docker compose up -d --wait` again. Compose passes the API address to React. Set `EXPO_PUBLIC_API_URL` separately for Expo and restart Metro.
- **API startup** — Check `docker compose ps` and `docker compose logs --tail 30 mongo backend`. Express starts listening after the database connection and seeding complete.
- **Separate demo** — To start with a new catalog while keeping existing data, stop the running stack and use a new Compose project name with `docker compose -p another-demo up --build -d --wait`. Use the same `-p` option for subsequent commands on that stack.
