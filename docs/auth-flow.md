# Authentication flow

This demo uses one shared bearer token supplied through the `DEMO_API_TOKEN`
environment variable.

1. Start the server. It reads the expected token from the environment.
2. A client calls `GET /api/me` and sends
   `Authorization: Bearer <token>`.
3. The server extracts the bearer value and compares it with the configured
   token. A missing configured token always denies access.
4. A match returns the fictional demo user. A missing or invalid token returns
   `401` and a `WWW-Authenticate: Bearer` challenge.

`GET /health` is public. The demo has no users database, login endpoint,
password handling, token issuance, expiration, revocation, or per-user scopes.
The configured token is a shared secret; do not put it in source control or
send it over an unencrypted connection. This is learning/demo code, not a
complete production identity system.
