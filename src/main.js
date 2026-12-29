import { createGameState, GAME_STATES } from './modules/gameState.js';
import { createPlayer } from './modules/player.js';
import { createHouses } from './modules/houses.js';
import { createEnvironment } from './modules/environment.js';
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
const environment = createEnvironment(CANVAS_WIDTH, CANVAS_HEIGHT);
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
  environment.update(dt);
  player.update(dt, input);
  resolvePlayerCollisions(
    player,
    [...houses.list, ...environment.colliders],
    CANVAS_WIDTH,
    CANVAS_HEIGHT
  );
  investigation.update(player, houses.list);
}

function render() {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  environment.renderGround(ctx);
  environment.renderProps(ctx);
  houses.render(ctx);
  player.render(ctx);
  environment.renderAtmosphere(ctx, player);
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
