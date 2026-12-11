const r = require("raylib");
const { reset } = require("./ball");

const create = () => {
  return {
    isGameOver: false,
    leftScore: 0,
    rightScore: 0,
  };
};

const getCenterValues = () => {
  const width = 10;
  const y = 0;
  const height = r.GetScreenHeight();
  const x = r.GetScreenWidth() / 2 - width / 2;
  const color = r.DARKGRAY;

  return { x, y, height, width, color };
};

const drawCenter = () => {
  const line = getCenterValues();
  r.DrawRectangleRec(line, line.color);
};

const drawScore = (game) => {
  r.DrawText(`${game.leftScore}`, 350, 20, 50, r.WHITE);
  r.DrawText(`${game.rightScore}`, 426, 20, 50, r.WHITE);
};

const drawGameOver = () => {
  const fontSize = 50;

  r.DrawText(
    `GAME OVER`,
    r.GetScreenWidth() * 0.5 - fontSize * 3,
    r.GetScreenHeight() * 0.5,
    fontSize,
    r.RED,
  );
};

const draw = (game) => {
  drawCenter();
  drawScore(game);
  if (game.isGameOver) {
    drawGameOver();
  }
};

const update = (game, ball) => {
  if (ball.x - ball.radius >= r.GetScreenWidth()) {
    game.leftScore++;
    reset(ball);
    r.WaitTime(0.5);
    return;
  }

  if (ball.x + ball.radius <= 0) {
    game.rightScore++;
    reset(ball);
    r.WaitTime(0.5);
    return;
  }
};

module.exports = {
  create,
  draw,
  update,
};
