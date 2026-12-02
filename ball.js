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
  };
};

const draw = function (ball) {
  const { x, y, radius, color } = ball;
  r.DrawCircle(x, y, radius, color);
};

const checkCollisionHappend = function (ball, leftPaddle, rightPaddle) {
  if (g.checkCollision(ball, leftPaddle)) {
    ball.velocity.x = Math.abs(ball.velocity.x);
  }

  if (g.checkCollision(ball, rightPaddle)) {
    ball.velocity.x = -Math.abs(ball.velocity.x);
  }

  if (g.checkWallCollision(ball)) {
    ball.velocity.y = -ball.velocity.y;
  }
};

const moveBall = function (ball) {
  ball.x += ball.velocity.x;
  ball.y += ball.velocity.y;
};

const update = function (ball, leftPaddle, rightPaddle) {
  checkCollisionHappend(ball, leftPaddle, rightPaddle);
  moveBall(ball);
  if (g.isOutOfBounds(ball)) {
    ball.x = ball.start.x;
    ball.y = ball.start.y;
  }
};

const isBallOutOfWindow = function (ball) {
  return ball.x + ball.radius <= 0 || ball.x - ball.radius >= r.GetScreenWidth();
};

module.exports = {
  create,
  draw,
  update,
  isBallOutOfWindow,
};
