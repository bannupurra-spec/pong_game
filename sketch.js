const r = require("raylib");
const {
  create: createPaddle,
  draw: drawPaddle,
  isInLowerBound,
  isInUpperBound,
  movePaddle,
} = require("./paddles");

const { create: createGame, draw: drawGame, update: updateGame } = require("./game");

const {
  create: createBall,
  draw: drawBall,
  update: updateBall,
  isBallOutOfWindow,
} = require("./ball");

const running = () => !r.WindowShouldClose();

const setup = () => {
  HEIGHT = 450;
  WIDTH = 800;
  TITLE = "Pong Game";
  FPS = 50;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, TITLE);
  r.SetTargetFPS(FPS);

  const game = createGame();
  const leftPaddle = createPaddle("left");
  const rightPaddle = createPaddle("right");
  const ball = createBall();

  return { leftPaddle, rightPaddle, ball, game };
};

const update = (world) => {
  const { leftPaddle, rightPaddle, ball, game } = world;

  if (isBallOutOfWindow(ball)) {
    updateGame(game, ball);
    return;
  }

  if (game.playerOneScore >= game.maxScore || game.playerTwoScore >= game.maxScore) {
    game.isGameOver = true;
    return;
  }

  if (r.IsKeyDown(r.KEY_W) && isInUpperBound(leftPaddle)) {
    movePaddle(leftPaddle, -1);
  }

  if (r.IsKeyDown(r.KEY_S) && isInLowerBound(leftPaddle)) {
    movePaddle(leftPaddle, 1);
  }

  if (r.IsKeyDown(r.KEY_UP) && isInUpperBound(rightPaddle)) {
    movePaddle(rightPaddle, -1);
  }

  if (r.IsKeyDown(r.KEY_DOWN) && isInLowerBound(rightPaddle)) {
    movePaddle(rightPaddle, 1);
  }

  updateBall(ball, leftPaddle, rightPaddle);
};

const draw = (world) => {
  const { leftPaddle, rightPaddle, ball, game } = world;

  r.BeginDrawing();
  r.ClearBackground(r.GRAY);

  drawGame(game);
  drawPaddle(leftPaddle, rightPaddle);
  drawBall(ball);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
