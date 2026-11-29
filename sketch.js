const r = require("raylib");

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
}

function update() {}

function draw() {
  r.BeginDrawing();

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
