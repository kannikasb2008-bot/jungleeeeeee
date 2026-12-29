import { GAME_STATES } from './gameState.js';

export function createHUD() {
  return {
    render(ctx, gameState, investigation, canvasWidth, canvasHeight) {
      ctx.save();

      // Top bar background
      ctx.fillStyle = 'rgba(13, 17, 23, 0.78)';
      ctx.fillRect(0, 0, canvasWidth, 40);

      ctx.fillStyle = '#e6edf3';
      ctx.font = '14px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`State: ${gameState.current}`, 16, 25);
      ctx.fillText(`Clues: ${gameState.cluesFound} / ${gameState.totalClues}`, 180, 25);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#8b949e';
      ctx.fillText('Move: WASD / Arrows | Investigate: E | Pause: P', canvasWidth - 16, 25);

      if (investigation.activeTarget && gameState.current === GAME_STATES.PLAYING) {
        const target = investigation.activeTarget;
        const prompt = target.investigated
          ? `${target.name} (Investigated)`
          : `Press E to investigate ${target.name}`;

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(13, 17, 23, 0.85)';
        ctx.fillRect(canvasWidth / 2 - 150, canvasHeight - 54, 300, 34);
        ctx.strokeStyle = '#30363d';
        ctx.strokeRect(canvasWidth / 2 - 150, canvasHeight - 54, 300, 34);

        ctx.fillStyle = target.investigated ? '#3fb950' : '#f0f6fc';
        ctx.fillText(prompt, canvasWidth / 2, canvasHeight - 32);
      }

      if (gameState.current === GAME_STATES.PAUSED) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = '#f0f6fc';
        ctx.font = 'bold 28px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSED', canvasWidth / 2, canvasHeight / 2);
      }

      ctx.restore();
    },
  };
}
