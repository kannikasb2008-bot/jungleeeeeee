export function checkAABB(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function resolvePlayerCollisions(player, obstacles, canvasWidth, canvasHeight) {
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.width > canvasWidth) player.x = canvasWidth - player.width;
  if (player.y + player.height > canvasHeight) player.y = canvasHeight - player.height;

  for (const obstacle of obstacles) {
    if (!checkAABB(player, obstacle)) continue;

    const overlapLeft = player.x + player.width - obstacle.x;
    const overlapRight = obstacle.x + obstacle.width - player.x;
    const overlapTop = player.y + player.height - obstacle.y;
    const overlapBottom = obstacle.y + obstacle.height - player.y;

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapLeft) player.x = obstacle.x - player.width;
    else if (minOverlap === overlapRight) player.x = obstacle.x + obstacle.width;
    else if (minOverlap === overlapTop) player.y = obstacle.y - player.height;
    else if (minOverlap === overlapBottom) player.y = obstacle.y + obstacle.height;
  }
}
