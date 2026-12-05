const r = require("raylib");
const paddle = require("./paddles");
const game = require("./game");
const ball = require("./ball");

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  HEIGHT = 450;
  WIDTH = 800;
  TITLE = "Pong Game";
  FPS = 40;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, TITLE);
  r.SetTargetFPS(FPS);

  const gam = game.create();
  const leftPaddle = paddle.create("left");
  const rightPaddle = paddle.create("right");
  const pongBall = ball.create();

  return { leftPaddle, rightPaddle, pongBall, gam };
}

function update(world) {
  const { leftPaddle, rightPaddle, pongBall, gam } = world;

  if (ball.isBallOutOfWindow(pongBall)) {
    game.update(gam, pongBall);
    return;
  }

  if (gam.leftScore >= 5 || gam.rightScore >= 5) {
    gam.isGameOver = true;
    return;
  }

  if (r.IsKeyDown(r.KEY_W) && paddle.isInUpperBound(leftPaddle)) {
    leftPaddle.y -= leftPaddle.velocity.y;
  }
  if (r.IsKeyDown(r.KEY_S) && paddle.isInLowerBound(leftPaddle)) {
    leftPaddle.y += leftPaddle.velocity.y;
  }
  if (r.IsKeyDown(r.KEY_UP) && paddle.isInUpperBound(rightPaddle)) {
    rightPaddle.y -= rightPaddle.velocity.y;
  }
  if (r.IsKeyDown(r.KEY_DOWN) && paddle.isInLowerBound(rightPaddle)) {
    rightPaddle.y += rightPaddle.velocity.y;
  }

  ball.update(pongBall, leftPaddle, rightPaddle);
}

function draw(world) {
  const { leftPaddle, rightPaddle, pongBall, gam } = world;

  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  game.draw(gam);
  paddle.draw(leftPaddle, rightPaddle);
  ball.draw(pongBall);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
