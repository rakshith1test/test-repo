const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../src/server");

async function withServer(run) {
  const server = createServer({ token: "test-only-secret" });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();

  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("health check is public", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok" });
  });
});

test("profile endpoint requires a valid bearer token", async () => {
  await withServer(async (baseUrl) => {
    const denied = await fetch(`${baseUrl}/api/me`);
    assert.equal(denied.status, 401);
    assert.equal(denied.headers.get("www-authenticate"), 'Bearer realm="demo-api"');

    const allowed = await fetch(`${baseUrl}/api/me`, {
      headers: { authorization: "Bearer test-only-secret" },
    });
    assert.equal(allowed.status, 200);
    assert.equal((await allowed.json()).user.id, "user_demo_001");
  });
});
