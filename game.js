const r = require("raylib");

const create = function () {
  return {
    isGameOver: false,
    score: { left: 0, right: 0 },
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

const drawGameOver = function (game) {
  const fontSize = 30;
  if (game.isGameOver) {
    r.DrawText(
      `GAME OVER`,
      r.GetScreenWidth() * 0.5 - fontSize * 2,
      r.GetScreenHeight() * 0.5,
      fontSize,
      r.RED,
    );
  }
};

const draw = function (game) {
  drawCenter();
  drawGameOver(game);
};

const update = function (game) {
  game.isGameOver = true;
};

module.exports = {
  create,
  draw,
  update,
};
