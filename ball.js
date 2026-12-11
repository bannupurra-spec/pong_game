const r = require("raylib");
const { checkCollision, checkWallCollision } = require("./check_collisions");

const create = () => {
  const x = r.GetScreenWidth() / 2;
  const y = r.GetScreenHeight() / 2;
  return {
    x,
    y,
    radius: 8,
    color: r.WHITE,
    velocity: { x: 5, y: 3 },
    start: { x, y },
    acceleration: 1.05,
    maxSpeed: 10,
  };
};

const draw = (ball) => {
  const { x, y, radius, color } = ball;
  r.DrawCircle(x, y, radius, color);
};

const checkCollisionHappend = (ball, leftPaddle, rightPaddle) => {
  if (checkCollision(ball, leftPaddle) && ball.velocity.x < 0) {
    const paddleCenter = leftPaddle.y + leftPaddle.height / 2;
    const hitPosition = (ball.y - paddleCenter) / (leftPaddle.height / 2);
    const angle = hitPosition * (Math.PI / 4);
    const speed = Math.sqrt(ball.velocity.x ** 2 + ball.velocity.y ** 2) * ball.acceleration;

    ball.velocity.x = Math.min(speed, ball.maxSpeed) * Math.cos(angle);
    ball.velocity.y = Math.min(speed, ball.maxSpeed) * Math.sin(angle);
  }

  if (checkCollision(ball, rightPaddle) && ball.velocity.x > 0) {
    const paddleCenter = rightPaddle.y + rightPaddle.height / 2;
    const hitPosition = (ball.y - paddleCenter) / (rightPaddle.height / 2);
    const angle = hitPosition * (Math.PI / 4);
    const speed = Math.sqrt(ball.velocity.x ** 2 + ball.velocity.y ** 2) * ball.acceleration;

    ball.velocity.x = -Math.min(speed, ball.maxSpeed) * Math.cos(angle);
    ball.velocity.y = Math.min(speed, ball.maxSpeed) * Math.sin(angle);
  }

  if (checkWallCollision(ball)) {
    ball.velocity.y = -ball.velocity.y;
    return;
  }
};

const moveBall = (ball) => {
  ball.x += ball.velocity.x;
  ball.y += ball.velocity.y;
};

const reset = (ball) => {
  ball.x = ball.start.x;
  ball.y = ball.start.y;
  ball.velocity.x = -ball.velocity.x;
  ball.velocity.y = -ball.velocity.y;
};

const update = (ball, leftPaddle, rightPaddle) => {
  checkCollisionHappend(ball, leftPaddle, rightPaddle);
  moveBall(ball);
};

const isBallOutOfWindow = (ball) =>
  ball.x + ball.radius <= 0 || ball.x - ball.radius >= r.GetScreenWidth();

module.exports = {
  create,
  draw,
  update,
  isBallOutOfWindow,
  reset,
};
