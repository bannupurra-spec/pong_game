const g = require("./geometry");
const test = function (circle, rectangle, message, expectedOutput) {
  const result = g.checkCollision(circle, rectangle);
  const actualOutput = result === expectedOutput;

  if (actualOutput) {
    console.log(`✅ : ${message}`);
  } else {
    console.log(
      `❌ : ${message} result : ${result} actual output :[${expectedOutput}]`,
    );
  }
};

const rectangle = { x: 15, y: 100, width: 30, height: 100 };

test({ x: 50, y: 150, radius: 10 }, rectangle, "Direct hit", true);
test({ x: 55, y: 100, radius: 10 }, rectangle, "Edge touch", true);

test({ x: 60, y: 150, radius: 10 }, rectangle, "Not touched", false);
test({ x: 50, y: 85, radius: 10 }, rectangle, "Above Paddle", false);
test({ x: 50, y: 215, radius: 10 }, rectangle, "Below Paddle", false);
test({ x: 50, y: 215, radius: 10 }, rectangle, "Below Paddle", false);

test({ x: 0, y: 150, radius: 10 }, rectangle, "Backside of Paddle", false);
