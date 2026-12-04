const { timingSafeEqual } = require("node:crypto");

function getBearerToken(authorization) {
  if (typeof authorization !== "string") return null;

  const match = /^Bearer\s+(\S+)$/i.exec(authorization);
  return match ? match[1] : null;
}

function isAuthorized(authorization, expectedToken) {
  if (typeof expectedToken !== "string" || expectedToken.length === 0) {
    return false;
  }

  const suppliedToken = getBearerToken(authorization);
  if (!suppliedToken) return false;

  const supplied = Buffer.from(suppliedToken);
  const expected = Buffer.from(expectedToken);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

module.exports = { getBearerToken, isAuthorized };
