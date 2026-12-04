const http = require("node:http");
const { isAuthorized } = require("./auth");
const { demoUser } = require("./users");

function sendJson(response, statusCode, body, headers = {}) {
  response.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    ...headers,
  });
  response.end(JSON.stringify(body));
}

function createServer({ token = process.env.DEMO_API_TOKEN } = {}) {
  return http.createServer((request, response) => {
    if (request.method === "GET" && request.url === "/health") {
      return sendJson(response, 200, { status: "ok" });
    }

    if (request.method === "GET" && request.url === "/api/me") {
      if (!isAuthorized(request.headers.authorization, token)) {
        return sendJson(
          response,
          401,
          { error: "unauthorized" },
          { "www-authenticate": 'Bearer realm="demo-api"' },
        );
      }

      return sendJson(response, 200, { user: demoUser });
    }

    return sendJson(response, 404, { error: "not_found" });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const server = createServer();

  server.listen(port, () => {
    console.log(`Demo API listening on http://localhost:${port}`);
  });
}

module.exports = { createServer };
