export function createPlayer(x = 120, y = 300) {
  return {
    x,
    y,
    width: 28,
    height: 28,
    speed: 220,
    color: '#58a6ff',

    update(dt, input) {
      let dx = 0;
      let dy = 0;

      if (input.has('ArrowUp') || input.has('KeyW')) dy -= 1;
      if (input.has('ArrowDown') || input.has('KeyS')) dy += 1;
      if (input.has('ArrowLeft') || input.has('KeyA')) dx -= 1;
      if (input.has('ArrowRight') || input.has('KeyD')) dx += 1;

      if (dx !== 0 && dy !== 0) {
        const inv = 1 / Math.SQRT2;
        dx *= inv;
        dy *= inv;
      }

      this.x += dx * this.speed * dt;
      this.y += dy * this.speed * dt;
    },

    render(ctx) {
      ctx.fillStyle = this.color;
      ctx.fillRect(this.x, this.y, this.width, this.height);

      ctx.strokeStyle = '#c9d1d9';
      ctx.lineWidth = 2;
      ctx.strokeRect(this.x, this.y, this.width, this.height);
    },
  };
}
