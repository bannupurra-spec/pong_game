const r = require("raylib");
const checkCollision = function (ball, paddle) {
  return (
    ball.x - ball.radius <= paddle.x + paddle.width &&
    ball.y - ball.radius <= paddle.y + paddle.height &&
    ball.y + ball.radius >= paddle.y &&
    ball.x + ball.radius >= paddle.x
  );
};

module.exports = {
  checkCollision,
};
