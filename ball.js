const r = require("raylib");

const create = function () {
  return {
    x: r.GetScreenWidth() / 2,
    y: r.GetScreenHeight() / 2,
    radius: 8,
    color: r.WHITE,
  };
};

const draw = function (circle) {
  const { x, y, radius, color } = circle;
  r.DrawCircle(x, y, radius, color);
};

const update = function () {};

module.exports = {
  create,
  draw,
};
