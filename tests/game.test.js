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

test("player paddle stays inside the court", () => {
  const state = game.createState();
  game.setPlayerCenter(state, -100);
  assert.equal(state.playerY, 0);

  game.setPlayerCenter(state, game.HEIGHT + 100);
  assert.equal(state.playerY, game.HEIGHT - game.PADDLE_HEIGHT);
});

test("round starts moving and keyboard input moves the player paddle", () => {
  const state = game.createState();
  const initialY = state.playerY;
  game.startRound(state);
  game.update(state, 0.05, 1);

  assert.equal(state.status, "playing");
  assert.ok(state.ballX > game.WIDTH / 2);
  assert.ok(state.playerY > initialY);
});

test("ball bounces off the top of the court", () => {
  const state = game.createState();
  game.startRound(state);
  state.ballY = game.BALL_RADIUS + 1;
  state.ballVY = -100;
  game.update(state, 0.05, 0);

  assert.equal(state.ballY, game.BALL_RADIUS);
  assert.ok(state.ballVY > 0);
});

test("a missed ball awards a point and stops for the next serve", () => {
  const state = game.createState();
  game.startRound(state);
  state.ballX = -game.BALL_RADIUS;
  state.ballVX = -200;
  game.update(state, 0.01, 0);

  assert.equal(state.computerScore, 1);
  assert.equal(state.status, "point");
  assert.equal(state.ballVX, 0);
});

test("first to five ends the match and cannot start another round", () => {
  const state = game.createState();
  state.playerScore = game.WINNING_SCORE - 1;
  game.startRound(state);
  state.ballX = game.WIDTH + game.BALL_RADIUS;
  state.ballVX = 200;
  game.update(state, 0.01, 0);

  assert.equal(state.playerScore, game.WINNING_SCORE);
  assert.equal(state.status, "complete");
  game.startRound(state);
  assert.equal(state.status, "complete");
});
