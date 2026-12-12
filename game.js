const r = require("raylib");
const { reset } = require("./ball");

const create = () => {
  return {
    isGameOver: false,
    playerOneScore: 0,
    playerTwoScore: 0,
    maxScore: 5,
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
  r.DrawText(`${game.playerOneScore}`, 350, 20, 50, r.WHITE);
  r.DrawText(`${game.playerTwoScore}`, 426, 20, 50, r.WHITE);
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

const checkAnyPlayerIsWon = (game) => {
  const isPlayerOneWon = game.playerOneScore >= game.maxScore;
  const isPlayerTwoWon = game.playerTwoScore >= game.maxScore;

  if (isPlayerOneWon || isPlayerTwoWon) {
    game.isGameOver = true;
  }
};

const update = (game, ball) => {
  const isPlayerOneGotPoint = ball.x - ball.radius >= r.GetScreenWidth();
  const isPlayerTwoGotPoint = ball.x + ball.radius <= 0;

  if (isPlayerOneGotPoint) {
    game.playerOneScore++;
  }

  if (isPlayerTwoGotPoint) {
    game.playerTwoScore++;
  }

  reset(ball);
  r.WaitTime(0.5);

  checkAnyPlayerIsWon(game);
};

module.exports = {
  create,
  draw,
  update,
};
