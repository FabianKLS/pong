(function () {
  "use strict";

  const core = window.PongCore;
  const canvas = document.getElementById("court");
  const context = canvas.getContext("2d");
  const playerScore = document.getElementById("player-score");
  const computerScore = document.getElementById("computer-score");
  const gameStatus = document.getElementById("game-status");
  const gameButton = document.getElementById("game-button");
  const paddleColor = document.getElementById("paddle-color");
  const keysDown = new Set();
  let state = core.createState();
  let previousTime = 0;
  let displayedStatus = "";
  let displayedScore = "";

  function statusMessage() {
    if (state.status === "playing") return "Match in progress.";
    if (state.status === "point") return "Point scored. Ready for the next one?";
    if (state.status === "complete") {
      return state.playerScore > state.computerScore ? "You win!" : "Computer wins.";
    }
    return "Ready when you are.";
  }

  function syncControls() {
    if (state.status !== displayedStatus) {
      gameStatus.textContent = statusMessage();
      displayedStatus = state.status;
    }

    const score = state.playerScore + ":" + state.computerScore;
    if (score !== displayedScore) {
      playerScore.textContent = String(state.playerScore);
      computerScore.textContent = String(state.computerScore);
      displayedScore = score;
    }

    gameButton.disabled = state.status === "playing";
    paddleColor.disabled = state.status === "playing" || state.status === "point";
    if (state.status === "point") {
      gameButton.textContent = "Next point";
    } else if (state.status === "complete") {
      gameButton.textContent = "Play again";
    } else if (state.status === "playing") {
      gameButton.textContent = "Playing…";
    } else {
      gameButton.textContent = "Start match";
    }
  }

  function draw() {
    const width = core.WIDTH;
    const height = core.HEIGHT;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#0c111d";
    context.fillRect(0, 0, width, height);

    context.setLineDash([8, 12]);
    context.strokeStyle = "#293246";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(width / 2, 24);
    context.lineTo(width / 2, height - 24);
    context.stroke();
    context.setLineDash([]);

    context.fillStyle = paddleColor.value;
    context.fillRect(36, state.playerY, core.PADDLE_WIDTH, core.PADDLE_HEIGHT);
    context.fillStyle = "#9da8ba";
    context.fillRect(
      width - 36 - core.PADDLE_WIDTH,
      state.computerY,
      core.PADDLE_WIDTH,
      core.PADDLE_HEIGHT
    );

    context.fillStyle = "#f3f5f8";
    context.beginPath();
    context.arc(state.ballX, state.ballY, core.BALL_RADIUS, 0, Math.PI * 2);
    context.fill();
  }

  function frame(time) {
    const delta = previousTime === 0 ? 0 : (time - previousTime) / 1000;
    previousTime = time;

    let direction = 0;
    if (keysDown.has("arrowup") || keysDown.has("w")) direction -= 1;
    if (keysDown.has("arrowdown") || keysDown.has("s")) direction += 1;

    core.update(state, delta, direction);
    syncControls();
    draw();
    window.requestAnimationFrame(frame);
  }

  function movePaddleFromPointer(event) {
    if (state.status !== "playing") return;
    const bounds = canvas.getBoundingClientRect();
    const courtY = ((event.clientY - bounds.top) / bounds.height) * core.HEIGHT;
    core.setPlayerCenter(state, courtY);
  }

  gameButton.addEventListener("click", function () {
    if (state.status === "complete") state = core.createState();
    core.startRound(state);
    syncControls();
  });

  window.addEventListener("keydown", function (event) {
    if (event.target === paddleColor) return;
    const key = event.key.toLowerCase();
    if (["arrowup", "arrowdown", "w", "s"].includes(key)) {
      event.preventDefault();
      keysDown.add(key);
    }
  });

  window.addEventListener("keyup", function (event) {
    keysDown.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", function () {
    keysDown.clear();
  });

  canvas.addEventListener("pointermove", movePaddleFromPointer);

  syncControls();
  window.requestAnimationFrame(frame);
})();
