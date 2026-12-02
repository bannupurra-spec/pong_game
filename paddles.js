const r = require("raylib");

const create = function (side) {
  const initialX = 10;
  const y = 100;
  const width = 30;
  const height = 100;
  const x = side === "right" ? r.GetScreenWidth() - (initialX + width) : initialX;

  return {
    x,
    y,
    width,
    height,
    color: r.WHITE,
    velocity: { x: 0, y: 5 },
    start: 0,
    end: r.GetScreenHeight(),
  };
};

const drawPaddle = function (paddle) {
  r.DrawRectangleRec(paddle, paddle.color);
};

const draw = function (leftPaddle, rightPaddle) {
  drawPaddle(rightPaddle);
  drawPaddle(leftPaddle);
};

function isInLowerBound(paddle) {
  return paddle.y + paddle.height < paddle.end;
}

function isInUpperBound(paddle) {
  return paddle.y > paddle.start;
}

module.exports = {
  create,
  draw,
  isInLowerBound,
  isInUpperBound,
};
