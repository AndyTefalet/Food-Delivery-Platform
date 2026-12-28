# React web client

The [root setup](../README.md#getting-started) starts this application and its dependencies with Docker Compose. Open [the web app](http://127.0.0.1:3000) and select **Sign up** to create a sample account.

## Local development

To run the frontend directly with Node.js and npm, configure the root `.env` first. Leave host port 3000 free by starting only the backend and its dependencies from the repository root.

```sh
docker compose up -d --build --wait backend
cd client
npm ci --no-audit
npm start
```

The client defaults to `http://127.0.0.1:5050`. If you changed the API port, set `REACT_APP_API_URL` before running `npm start`. Restart the development server after changing this value.

## Checks

```sh
npm test -- --watchAll=false --runInBand
npm run build
```

[Client architecture](../docs/clients.md) · [API reference](../docs/api.md)
