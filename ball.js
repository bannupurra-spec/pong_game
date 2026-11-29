const r = require("raylib");
const g = require("./geometry");

const create = function () {
  const x = r.GetScreenWidth() / 2;
  const y = r.GetScreenHeight() / 2;
  return {
    x,
    y,
    radius: 8,
    color: r.WHITE,
    velocity: { x: 4, y: 2 },
    start: { x, y },
    end: { x, y },
  };
};

const draw = function (ball) {
  const { x, y, radius, color } = ball;
  r.DrawCircle(x, y, radius, color);
};

const update = function (ball, leftPaddle, rightPaddle) {
  const checkOutOfBounds =
    ball.y + ball.radius >= r.GetScreenHeight() || ball.y - ball.radius <= 0;

  if (checkOutOfBounds) {
    ball.velocity.y = -ball.velocity.y;
  }

  if (g.checkCollision(ball, leftPaddle)) {
    ball.velocity.x = -ball.velocity.x;
  }

  if (g.checkCollision(ball, rightPaddle)) {
    ball.velocity.x = -ball.velocity.x;
  }

  ball.x += ball.velocity.x;
  ball.y += ball.velocity.y;
};

const isBallOutOfWindow = function (ball) {
  return (
    ball.x + ball.radius <= 0 || ball.x - ball.radius >= r.GetScreenWidth()
  );
};

module.exports = {
  create,
  draw,
  update,
  isBallOutOfWindow,
};
