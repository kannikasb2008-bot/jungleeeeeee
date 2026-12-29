export function createEnvironment(canvasWidth, canvasHeight) {
  const paths = [
    // Main horizontal dirt road
    { x: 0, y: 290, width: canvasWidth, height: 64 },
    // North-west spur to Old Manor
    { x: 215, y: 210, width: 46, height: 90 },
    // North-east spur to Clockmaker Shop
    { x: 495, y: 245, width: 46, height: 60 },
    // South-east spur to Harbor Cabin
    { x: 715, y: 340, width: 46, height: 70 },
    // South-west spur to Chapel
    { x: 185, y: 340, width: 46, height: 110 },
  ];

  const trees = [
    { x: 58, y: 92, radius: 24, trunkRadius: 10 },
    { x: 385, y: 82, radius: 28, trunkRadius: 11 },
    { x: 875, y: 110, radius: 26, trunkRadius: 10 },
    { x: 895, y: 515, radius: 30, trunkRadius: 12 },
    { x: 75, y: 555, radius: 26, trunkRadius: 10 },
    { x: 430, y: 565, radius: 28, trunkRadius: 11 },
    { x: 600, y: 95, radius: 22, trunkRadius: 9 },
  ];

  const fences = [
    // Broken fence near Old Manor
    { x: 95, y: 225, width: 70, height: 10, broken: false },
    { x: 175, y: 228, width: 28, height: 10, broken: true },
    // Broken fence near Clockmaker
    { x: 615, y: 245, width: 85, height: 10, broken: false },
    { x: 712, y: 248, width: 32, height: 10, broken: true },
    // South graveyard/chapel fence
    { x: 310, y: 455, width: 90, height: 10, broken: false },
    { x: 415, y: 458, width: 40, height: 10, broken: true },
  ];

  const lamps = [
    { x: 145, y: 280, phase: 0.4 },
    { x: 455, y: 280, phase: 1.9 },
    { x: 765, y: 280, phase: 3.1 },
    { x: 320, y: 365, phase: 4.5 },
  ];

  const well = { x: 465, y: 395, radius: 22 };

  const fogParticles = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 97) % canvasWidth,
    y: (i * 61) % canvasHeight,
    radius: 55 + (i % 4) * 22,
    speedX: 8 + (i % 3) * 4,
    alpha: 0.04 + (i % 3) * 0.015,
  }));

  let time = 0;

  // Static collision boxes for solid props (tree trunks, intact fences, well)
  const colliders = [
    ...trees.map((t) => ({
      x: t.x - t.trunkRadius,
      y: t.y - t.trunkRadius,
      width: t.trunkRadius * 2,
      height: t.trunkRadius * 2,
    })),
    ...fences.map((f) => ({
      x: f.x,
      y: f.y,
      width: f.width,
      height: f.height,
    })),
    {
      x: well.x - well.radius,
      y: well.y - well.radius,
      width: well.radius * 2,
      height: well.radius * 2,
    },
  ];

  return {
    colliders,

    update(dt) {
      time += dt;
      for (const fog of fogParticles) {
        fog.x += fog.speedX * dt;
        if (fog.x - fog.radius > canvasWidth) {
          fog.x = -fog.radius;
        }
      }
    },

    renderGround(ctx) {
      // Desaturated dark earth/grass base
      ctx.fillStyle = '#0f1419';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Subtle ground patches
      ctx.fillStyle = '#141b22';
      ctx.fillRect(40, 60, 260, 180);
      ctx.fillRect(580, 360, 300, 210);

      // Dirt pathways
      for (const path of paths) {
        ctx.fillStyle = '#231f1e';
        ctx.fillRect(path.x, path.y, path.width, path.height);

        ctx.strokeStyle = '#171413';
        ctx.lineWidth = 2;
        ctx.strokeRect(path.x, path.y, path.width, path.height);
      }

      // Cobblestone / cracked stone accents on main road
      ctx.fillStyle = '#2f2927';
      for (let x = 24; x < canvasWidth; x += 48) {
        ctx.fillRect(x, 308, 18, 10);
        ctx.fillRect(x + 20, 326, 14, 9);
      }
    },

    renderProps(ctx) {
      // Dried stone well
      ctx.save();
      ctx.fillStyle = '#383d42';
      ctx.beginPath();
      ctx.arc(well.x, well.y, well.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#090b0e';
      ctx.beginPath();
      ctx.arc(well.x, well.y, well.radius - 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1f2328';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Broken fences
      for (const fence of fences) {
        ctx.save();
        if (fence.broken) {
          ctx.translate(fence.x + fence.width / 2, fence.y + fence.height / 2);
          ctx.rotate(0.18);
          ctx.fillStyle = '#3b2c22';
          ctx.fillRect(-fence.width / 2, -fence.height / 2, fence.width, fence.height);
        } else {
          ctx.fillStyle = '#473427';
          ctx.fillRect(fence.x, fence.y, fence.width, fence.height);
          // Fence posts
          ctx.fillStyle = '#2e2017';
          for (let px = fence.x; px <= fence.x + fence.width; px += 22) {
            ctx.fillRect(px - 2, fence.y - 4, 5, fence.height + 8);
          }
        }
        ctx.restore();
      }

      // Gnarled dead trees
      for (const tree of trees) {
        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(tree.x + 6, tree.y + 8, tree.radius * 0.9, tree.radius * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();

        // Trunk
        ctx.fillStyle = '#2b211b';
        ctx.beginPath();
        ctx.arc(tree.x, tree.y, tree.trunkRadius, 0, Math.PI * 2);
        ctx.fill();

        // Dark canopy / twisted branches
        ctx.fillStyle = '#16201c';
        ctx.beginPath();
        ctx.arc(tree.x, tree.y - 4, tree.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0d1411';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Streetlamps
      for (const lamp of lamps) {
        ctx.fillStyle = '#252a30';
        ctx.fillRect(lamp.x - 3, lamp.y - 16, 6, 18);

        const flicker = 0.75 + 0.25 * Math.sin(time * 7 + lamp.phase) * Math.cos(time * 13 + lamp.phase);
        ctx.fillStyle = `rgba(255, 196, 107, ${flicker})`;
        ctx.beginPath();
        ctx.arc(lamp.x, lamp.y - 18, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    },

    renderAtmosphere(ctx, player) {
      // Drifting fog
      for (const fog of fogParticles) {
        const grad = ctx.createRadialGradient(fog.x, fog.y, 4, fog.x, fog.y, fog.radius);
        grad.addColorStop(0, `rgba(170, 185, 200, ${fog.alpha})`);
        grad.addColorStop(1, 'rgba(170, 185, 200, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fog.x, fog.y, fog.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flickering lantern light pools
      for (const lamp of lamps) {
        const flicker = 0.85 + 0.15 * Math.sin(time * 6 + lamp.phase);
        const radius = 85 * flicker;
        const grad = ctx.createRadialGradient(lamp.x, lamp.y - 12, 4, lamp.x, lamp.y - 12, radius);
        grad.addColorStop(0, 'rgba(255, 180, 90, 0.16)');
        grad.addColorStop(1, 'rgba(255, 180, 90, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(lamp.x, lamp.y - 12, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle player flashlight/lantern aura
      const px = player.x + player.width / 2;
      const py = player.y + player.height / 2;
      const playerGlow = ctx.createRadialGradient(px, py, 10, px, py, 130);
      playerGlow.addColorStop(0, 'rgba(160, 200, 255, 0.10)');
      playerGlow.addColorStop(1, 'rgba(160, 200, 255, 0)');
      ctx.fillStyle = playerGlow;
      ctx.beginPath();
      ctx.arc(px, py, 130, 0, Math.PI * 2);
      ctx.fill();

      // Horror vignette
      const vignette = ctx.createRadialGradient(
        canvasWidth / 2,
        canvasHeight / 2,
        canvasHeight * 0.28,
        canvasWidth / 2,
        canvasHeight / 2,
        canvasWidth * 0.65
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.68)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    },
  };
}
