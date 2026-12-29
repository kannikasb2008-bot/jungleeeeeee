import { createGameState, GAME_STATES } from './modules/gameState.js';
import { createPlayer } from './modules/player.js';
import { createHouses } from './modules/houses.js';
import { resolvePlayerCollisions } from './modules/collision.js';
import { createInvestigationSystem } from './modules/investigation.js';
import { createHUD } from './modules/hud.js';

const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 640;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const input = new Set();
const gameState = createGameState();
const player = createPlayer();
const houses = createHouses();
const investigation = createInvestigationSystem();
const hud = createHUD();

window.addEventListener('keydown', (e) => {
  input.add(e.code);

  if (e.code === 'KeyP') {
    gameState.togglePause();
  }

  if (e.code === 'KeyE' && gameState.current === GAME_STATES.PLAYING) {
    investigation.tryInvestigate(gameState);
  }
});

window.addEventListener('keyup', (e) => {
  input.delete(e.code);
});

function update(dt) {
  if (gameState.current !== GAME_STATES.PLAYING) return;

  gameState.elapsedTime += dt;
  player.update(dt, input);
  resolvePlayerCollisions(player, houses.list, CANVAS_WIDTH, CANVAS_HEIGHT);
  investigation.update(player, houses.list);
}

function render() {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Ground background
  ctx.fillStyle = '#1b222c';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  houses.render(ctx);
  player.render(ctx);
  hud.render(ctx, gameState, investigation, CANVAS_WIDTH, CANVAS_HEIGHT);
}

let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
