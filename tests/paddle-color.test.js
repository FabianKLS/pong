"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

test("paddle color previews and remains locked until the match ends", () => {
  const listeners = {};
  const elements = {};
  const fills = [];
  let frame;
  const context = {
    clearRect() {},
    fillRect(x) { fills.push({ x, color: this.fillStyle }); },
    setLineDash() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    arc() {},
    fill() {}
  };
  for (const id of ["court", "player-score", "computer-score", "game-status", "game-button", "paddle-color"]) {
    elements[id] = {
      addEventListener(type, handler) { listeners[`${id}:${type}`] = handler; }
    };
  }
  elements.court.getContext = () => context;
  elements["paddle-color"].value = "#a7f3d0";

  const sandbox = {
    document: { getElementById: (id) => elements[id] },
    window: {
      addEventListener(type, handler) { listeners[`window:${type}`] = handler; },
      requestAnimationFrame(callback) { frame = callback; }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "src", "game.js"), "utf8"), sandbox);
  sandbox.window.PongCore = sandbox.PongCore;
  let state;
  const createState = sandbox.PongCore.createState;
  sandbox.PongCore.createState = () => (state = createState());
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "src", "main.js"), "utf8"), sandbox);

  const color = elements["paddle-color"];
  assert.equal(color.disabled, false);
  color.value = "#ff0000";
  frame(1);
  assert.equal(fills.findLast((fill) => fill.x === 36).color, "#ff0000");

  listeners["game-button:click"]();
  assert.equal(color.disabled, true);
  state.status = "point";
  frame(2);
  assert.equal(color.disabled, true);
  listeners["game-button:click"]();
  assert.equal(color.disabled, true);
  state.status = "complete";
  frame(3);
  assert.equal(color.disabled, false);

  color.value = "#0000ff";
  frame(4);
  assert.equal(fills.findLast((fill) => fill.x === 36).color, "#0000ff");
  listeners["game-button:click"]();
  assert.equal(color.disabled, true);
  assert.equal(state.status, "playing");
  frame(5);
  assert.equal(fills.findLast((fill) => fill.x === 36).color, "#0000ff");
});
