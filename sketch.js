const r = require("raylib");
const paddle = require("./paddles");
const game = require("./game");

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

  return { leftPaddle, rightPaddle };
}

function update() {}

function draw(world) {
  const { leftPaddle, rightPaddle } = world;

  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  game.draw();
  paddle.draw(leftPaddle, rightPaddle);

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
