const { checkCollision } = require("../check_collisions");
const { describe, it } = require("node:test");
const assert = require("node:assert");
const rectangle = { x: 15, y: 100, width: 30, height: 100 };

describe("Check Ball and Paddle collision ", () => {
  it("should retiurn true when it is direct hit", () => {
    assert.strictEqual(checkCollision({ x: 50, y: 150, radius: 10 }, rectangle), true);
  });
  it("should retiurn true when it touches the edge", () => {
    assert.strictEqual(checkCollision({ x: 55, y: 100, radius: 10 }, rectangle), true);
  });
  it("should retiurn false when it is not touched", () => {
    assert.strictEqual(checkCollision({ x: 60, y: 150, radius: 10 }, rectangle), false);
  });
  it("should retiurn false when it is above the paddle", () => {
    assert.strictEqual(checkCollision({ x: 50, y: 85, radius: 10 }, rectangle), false);
  });
  it("should retiurn false when it is below the paddle", () => {
    assert.strictEqual(checkCollision({ x: 50, y: 215, radius: 10 }, rectangle), false);
  });
});
