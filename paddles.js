const r = require("raylib");

const createLeftPaddle = function () {
  return { x: 15, y: 20, width: 30, height: 100, color: r.WHITE };
};

const createRightPaddle = function (leftPaddle) {
  const { x, y, width, height, color } = leftPaddle;
  const rightPaddleX = r.GetScreenWidth() - (x + width);
  return {
    x: rightPaddleX,
    y,
    width,
    height,
    color,
  };
};

const create = function () {
  const leftPaddle = createLeftPaddle();
  const rightPaddle = createRightPaddle(leftPaddle);

  return { leftPaddle, rightPaddle };
};

const drawPaddle = function (paddle) {
  r.DrawRectangleRec(paddle, paddle.color);
};

const draw = function (leftPaddle, rightPaddle) {
  drawPaddle(rightPaddle);
  drawPaddle(leftPaddle);
};

module.exports = {
  create,
  draw,
};
