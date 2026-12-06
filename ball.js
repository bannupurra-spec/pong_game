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
  if (g.checkCollision(ball, leftPaddle) && ball.velocity.x < 0) {
    const paddleCenter = leftPaddle.y + leftPaddle.height / 2;
    const hitPosition = (ball.y - paddleCenter) / (leftPaddle.height / 2);
    ball.velocity.x = Math.abs(ball.velocity.x);
    ball.velocity.y = hitPosition * Math.abs(ball.velocity.x);
  }

  if (g.checkCollision(ball, rightPaddle) && ball.velocity.x > 0) {
    const paddleCenter = rightPaddle.y + rightPaddle.height / 2;
    const hitPosition = (ball.y - paddleCenter) / (rightPaddle.height / 2);
    ball.velocity.x = -Math.abs(ball.velocity.x);
    ball.velocity.y = hitPosition * Math.abs(ball.velocity.x);
  }

  if (g.checkWallCollision(ball)) {
    ball.velocity.y = -ball.velocity.y;
    return;
  }
};

const moveBall = function (ball) {
  ball.x += ball.velocity.x;
  ball.y += ball.velocity.y;
};

const reset = function (ball) {
  ball.x = ball.start.x;
  ball.y = ball.start.y;
};

const update = function (ball, leftPaddle, rightPaddle) {
  checkCollisionHappend(ball, leftPaddle, rightPaddle);
  moveBall(ball);
};

const isBallOutOfWindow = function (ball) {
  return ball.x + ball.radius <= 0 || ball.x - ball.radius >= r.GetScreenWidth();
};

module.exports = {
  create,
  draw,
  update,
  isBallOutOfWindow,
  reset,
};
