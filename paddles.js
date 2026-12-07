const r = require("raylib");

const create = (side) => {
  const initialX = 10;
  const y = 100;
  const width = 10;
  const height = 80;
  const x = side === "right" ? r.GetScreenWidth() - (initialX + width) : initialX;

  return {
    x,
    y,
    width,
    height,
    color: r.WHITE,
    velocity: { x: 0, y: 7 },
    start: 0,
    end: r.GetScreenHeight(),
    maxVelocity: { x: 0, y: 12 },
  };
};

const isInLowerBound = (paddle) => paddle.y + paddle.height < paddle.end;
const isInUpperBound = (paddle) => paddle.y > paddle.start;
const drawPaddle = (paddle) => r.DrawRectangleRec(paddle, paddle.color);

const draw = (leftPaddle, rightPaddle) => {
  drawPaddle(rightPaddle);
  drawPaddle(leftPaddle);
};

module.exports = {
  create,
  draw,
  isInLowerBound,
  isInUpperBound,
};
