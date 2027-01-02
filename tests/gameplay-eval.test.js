"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "src", "game.js"), "utf8");
const sandbox = {};
vm.runInNewContext(source, sandbox);
const game = sandbox.PongCore;

for (const winner of ["player", "computer"]) {
  test(`a mixed match pauses between points and ends when ${winner} scores five`, () => {
    const state = game.createState();
    const other = winner === "player" ? "computer" : "player";
    const scores = [winner, other, winner, other, winner, winner, winner];
    let playerScore = 0;
    let computerScore = 0;

    for (const scorer of scores) {
      const serveDirection = state.serveDirection;
      game.startRound(state);
      assert.equal(state.status, "playing");
      assert.equal(Math.sign(state.ballVX), serveDirection);
      state.ballX = scorer === "player" ? game.WIDTH + game.BALL_RADIUS : -game.BALL_RADIUS;
      state.ballVX = scorer === "player" ? 200 : -200;
      game.update(state, 0.01, 0);

      if (scorer === "player") playerScore += 1;
      else computerScore += 1;
      assert.equal(state.playerScore, playerScore);
      assert.equal(state.computerScore, computerScore);
      assert.equal(state.status, state[`${winner}Score`] === 5 ? "complete" : "point");
      assert.equal(state.ballX, game.WIDTH / 2);
      assert.equal(state.ballY, game.HEIGHT / 2);
      assert.equal(state.ballVX, 0);
      assert.equal(state.ballVY, 0);
      assert.equal(state.serveDirection, scorer === "player" ? 1 : -1);

      const playerY = state.playerY;
      game.update(state, 0.05, 1);
      assert.equal(state.playerScore, playerScore);
      assert.equal(state.computerScore, computerScore);
      assert.equal(state.ballX, game.WIDTH / 2);
      assert.equal(state.playerY, playerY);
    }

    game.startRound(state);
    assert.equal(state.status, "complete");
    assert.equal(state.ballVX, 0);
  });
}
