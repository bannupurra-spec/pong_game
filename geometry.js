const r = require("raylib");
const checkCollision = (ball, paddle) => {
  return (
    ball.x + ball.radius >= paddle.x &&
    ball.x - ball.radius <= paddle.x + paddle.width &&
    ball.y - ball.radius <= paddle.y + paddle.height &&
    ball.y + ball.radius >= paddle.y
  );
};

const checkWallCollision = (ball) => {
  return ball.y + ball.radius >= r.GetScreenHeight() || ball.y - ball.radius <= 0;
};

const isOutOfBounds = (ball) => {
  return ball.x + ball.radius < 0 || ball.x - ball.radius > r.GetScreenWidth();
};

module.exports = {
  checkCollision,
  checkWallCollision,
  isOutOfBounds,
};
