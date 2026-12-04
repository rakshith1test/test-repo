const test = require("node:test");
const assert = require("node:assert/strict");
const { getBearerToken, isAuthorized } = require("../src/auth");

test("extracts a bearer token", () => {
  assert.equal(getBearerToken("Bearer abc123"), "abc123");
  assert.equal(getBearerToken("bearer abc123"), "abc123");
});

test("rejects missing or malformed authorization headers", () => {
  assert.equal(getBearerToken(undefined), null);
  assert.equal(getBearerToken("Basic abc123"), null);
  assert.equal(getBearerToken("Bearer "), null);
});

test("accepts only the configured token", () => {
  assert.equal(isAuthorized("Bearer correct-token", "correct-token"), true);
  assert.equal(isAuthorized("Bearer wrong-token", "correct-token"), false);
  assert.equal(isAuthorized("Bearer correct-token", undefined), false);
});
