const { execFileSync } = require("node:child_process");
const { test } = require("node:test");
const assert = require("node:assert/strict");

test("test.js prints the expected greeting", () => {
  const output = execFileSync(process.execPath, ["test.js"], {
    cwd: __dirname,
    encoding: "utf8",
  });

  assert.equal(output.trim(), "Hello world!");
});
