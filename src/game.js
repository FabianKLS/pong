(function (global) {
  "use strict";

  const WIDTH = 900;
  const HEIGHT = 560;
  const PADDLE_WIDTH = 12;
  const PADDLE_HEIGHT = 96;
  const BALL_RADIUS = 9;
  const WINNING_SCORE = 5;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createState() {
    return {
      playerY: (HEIGHT - PADDLE_HEIGHT) / 2,
      computerY: (HEIGHT - PADDLE_HEIGHT) / 2,
      ballX: WIDTH / 2,
      ballY: HEIGHT / 2,
      ballVX: 0,
      ballVY: 0,
      playerScore: 0,
      computerScore: 0,
      serveDirection: 1,
      status: "ready"
    };
  }

  function setPlayerCenter(state, centerY) {
    state.playerY = clamp(centerY - PADDLE_HEIGHT / 2, 0, HEIGHT - PADDLE_HEIGHT);
  }

  function startRound(state) {
    if (state.status === "complete") return;
    state.status = "playing";
    state.ballX = WIDTH / 2;
    state.ballY = HEIGHT / 2;
    state.ballVX = 340 * state.serveDirection;
    state.ballVY = -110;
  }

  function awardPoint(state, scorer) {
    if (scorer === "player") {
      state.playerScore += 1;
      state.serveDirection = 1;
    } else {
      state.computerScore += 1;
      state.serveDirection = -1;
    }

    state.ballX = WIDTH / 2;
    state.ballY = HEIGHT / 2;
    state.ballVX = 0;
    state.ballVY = 0;
    state.status =
      state.playerScore >= WINNING_SCORE || state.computerScore >= WINNING_SCORE
        ? "complete"
        : "point";
  }

  function update(state, deltaSeconds, playerDirection) {
    if (state.status !== "playing") return;

    const dt = clamp(deltaSeconds, 0, 0.05);
    state.playerY = clamp(
      state.playerY + playerDirection * 440 * dt,
      0,
      HEIGHT - PADDLE_HEIGHT
    );

    const computerCenter = state.computerY + PADDLE_HEIGHT / 2;
    const computerStep = clamp(
      state.ballY - computerCenter,
      -300 * dt,
      300 * dt
    );
    state.computerY = clamp(
      state.computerY + computerStep,
      0,
      HEIGHT - PADDLE_HEIGHT
    );

    state.ballX += state.ballVX * dt;
    state.ballY += state.ballVY * dt;

    if (state.ballY - BALL_RADIUS <= 0) {
      state.ballY = BALL_RADIUS;
      state.ballVY = Math.abs(state.ballVY);
    } else if (state.ballY + BALL_RADIUS >= HEIGHT) {
      state.ballY = HEIGHT - BALL_RADIUS;
      state.ballVY = -Math.abs(state.ballVY);
    }

    const playerX = 36;
    const computerX = WIDTH - 36 - PADDLE_WIDTH;
    if (
      state.ballVX < 0 &&
      state.ballX - BALL_RADIUS <= playerX + PADDLE_WIDTH &&
      state.ballX + BALL_RADIUS >= playerX &&
      state.ballY + BALL_RADIUS >= state.playerY &&
      state.ballY - BALL_RADIUS <= state.playerY + PADDLE_HEIGHT
    ) {
      state.ballX = playerX + PADDLE_WIDTH + BALL_RADIUS;
      state.ballVX = Math.abs(state.ballVX) * 1.04;
      state.ballVY =
        ((state.ballY - (state.playerY + PADDLE_HEIGHT / 2)) /
          (PADDLE_HEIGHT / 2)) *
        380;
    } else if (
      state.ballVX > 0 &&
      state.ballX + BALL_RADIUS >= computerX &&
      state.ballX - BALL_RADIUS <= computerX + PADDLE_WIDTH &&
      state.ballY + BALL_RADIUS >= state.computerY &&
      state.ballY - BALL_RADIUS <= state.computerY + PADDLE_HEIGHT
    ) {
      state.ballX = computerX - BALL_RADIUS;
      state.ballVX = -Math.abs(state.ballVX) * 1.04;
      state.ballVY =
        ((state.ballY - (state.computerY + PADDLE_HEIGHT / 2)) /
          (PADDLE_HEIGHT / 2)) *
        380;
    }

    if (state.ballX + BALL_RADIUS < 0) {
      awardPoint(state, "computer");
    } else if (state.ballX - BALL_RADIUS > WIDTH) {
      awardPoint(state, "player");
    }
  }

  global.PongCore = {
    WIDTH,
    HEIGHT,
    PADDLE_WIDTH,
    PADDLE_HEIGHT,
    BALL_RADIUS,
    WINNING_SCORE,
    createState,
    setPlayerCenter,
    startRound,
    update
  };
})(globalThis);
