const r = require("raylib");
const b = require("./ball");

const create = function () {
  return {
    isGameOver: false,
    leftScore: 0,
    rightScore: 0,
  };
};

const getCenterValues = function () {
  const width = 10;
  const y = 0;
  const height = r.GetScreenHeight();
  const x = r.GetScreenWidth() / 2 - width / 2;
  const color = r.DARKGRAY;

  return { x, y, height, width, color };
};

const drawCenter = function () {
  const line = getCenterValues();
  r.DrawRectangleRec(line, line.color);
};

const drawScore = function (game) {
  r.DrawText(`${game.leftScore}`, 350, 20, 50, r.WHITE);
  r.DrawText(`${game.rightScore}`, 426, 20, 50, r.WHITE);
};

const drawGameOver = function () {
  const fontSize = 50;

  r.DrawText(
    `GAME OVER`,
    r.GetScreenWidth() * 0.5 - fontSize * 3,
    r.GetScreenHeight() * 0.5,
    fontSize,
    r.RED,
  );
};

const draw = function (game) {
  drawCenter();
  drawScore(game);
  if (game.isGameOver) {
    drawGameOver();
  }
};

const update = function (game, ball) {
  if (ball.x - ball.radius >= r.GetScreenWidth()) {
    game.leftScore++;
    b.reset(ball);
    return;
  }

  if (ball.x + ball.radius <= 0) {
    game.rightScore++;
    b.reset(ball);
    return;
  }
};

module.exports = {
  create,
  draw,
  update,
};
