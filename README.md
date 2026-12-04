# A Git(Hub) Test Repository

This repository is a small playground for Git and GitHub experiments. It now
also contains a dependency-free Node.js example API that demonstrates a simple
Bearer-token check.

## Demo API

Requirements: Node.js 18 or newer (for the built-in test runner and `fetch`).

```sh
# Set a local token (PowerShell)
$env:DEMO_API_TOKEN = "local-demo-token"

npm start
```

The server listens on port 3000 by default. Set `PORT` to change it.

- `GET /health` is a public health check.
- `GET /api/me` requires
  `Authorization: Bearer local-demo-token`.

Run the tests with:

```sh
npm test
```

See [docs/auth-flow.md](docs/auth-flow.md) for the request flow and limitations.
Use `.env.example` as a configuration reference; it is not loaded automatically.
Never commit a real token. This is a learning example, not a production auth
system.

## Repository experiments

The original `test.js` prints a greeting, and `test.test.js` checks its output.
The other files are retained for GitHub and Git experiments. This repository is
intended for safe, small examples; keep credentials and personal data out of it.
