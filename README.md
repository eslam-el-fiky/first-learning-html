# First Learning HTML

This learning project keeps its original standalone pages and portfolio and
adds a small full-stack Watch Store demo. The product page loads its catalog
from an API; the contact form submits messages that are saved in MongoDB.

## Run locally

Install Node.js 20.19 or newer and MongoDB, then install the project dependencies:

```powershell
npm install
Copy-Item .env.example .env
```

Set `MONGODB_URI` in your local `.env` to a MongoDB database you can access.
Start MongoDB, then run:

```powershell
npm run dev
```

Open the Vite URL printed in the terminal (normally
<http://localhost:5173>). Vite proxies `/api` requests to the Express API on
port `3000`. The API requires `MONGODB_URI`; `PORT` can change its listening
port. If the API uses a different port, set `API_PROXY_TARGET` to its URL.
`CORS_ORIGIN` is optional and can restrict API access to a frontend origin; its
default is `*` for this public demo API.

## API

- `GET /api/products` returns the watch catalog.
- `POST /api/contact` accepts JSON with `name`, `email`, and `message`, validates
  the fields, and stores the message in MongoDB.

The API tests use an in-memory test store and do not require MongoDB credentials:

```powershell
npm test
```

## Static deployment

Build the static site with `npm run build`; all original pages, including the
portfolio, are included in `dist`. On a static host such as Vercel, set
`VITE_API_URL` to the base URL of a separately hosted Express API before
building (for example, `https://your-api.example.com`). The frontend sends
requests to that URL plus `/api/...`. Set the API's `CORS_ORIGIN` to the
deployed frontend origin. Keep `MONGODB_URI` on the API host only; never add
database credentials to the static frontend or commit a real `.env` file.

## Render API deployment

Create a Render Blueprint from `render.yaml` to deploy only the Express API;
the frontend remains a separate Vercel site. Render prompts for `MONGODB_URI`;
configure its value in Render, not in the file. The API health check is
available at `/health`.

The original HTML pages can still be opened directly for learning purposes;
the API-backed product and contact pages require the Vite dev server or a
production build.
