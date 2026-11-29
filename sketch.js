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
  FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, TITLE);
  r.SetTargetFPS(FPS);

  const { leftPaddle, rightPaddle } = paddle.create();
  const pongBall = ball.create();

  return { leftPaddle, rightPaddle, pongBall };
}

function update() {}

function draw(world) {
  const { leftPaddle, rightPaddle, pongBall } = world;

  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  game.draw();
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
