const r = require("raylib");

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

const draw = function () {
  drawCenter();
};

module.exports = {
  draw,
};
