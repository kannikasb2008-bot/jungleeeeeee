export function checkAABB(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function resolvePlayerCollisions(player, houses, canvasWidth, canvasHeight) {
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.width > canvasWidth) player.x = canvasWidth - player.width;
  if (player.y + player.height > canvasHeight) player.y = canvasHeight - player.height;

  for (const house of houses) {
    if (!checkAABB(player, house)) continue;

    const overlapLeft = player.x + player.width - house.x;
    const overlapRight = house.x + house.width - player.x;
    const overlapTop = player.y + player.height - house.y;
    const overlapBottom = house.y + house.height - player.y;

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapLeft) player.x = house.x - player.width;
    else if (minOverlap === overlapRight) player.x = house.x + house.width;
    else if (minOverlap === overlapTop) player.y = house.y - player.height;
    else if (minOverlap === overlapBottom) player.y = house.y + house.height;
  }
}
