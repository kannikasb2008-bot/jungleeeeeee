export function createInvestigationSystem() {
  return {
    activeTarget: null,
    interactRange: 36,

    update(player, houses) {
      this.activeTarget = null;
      const px = player.x + player.width / 2;
      const py = player.y + player.height / 2;

      for (const house of houses) {
        const closestX = Math.max(house.x, Math.min(px, house.x + house.width));
        const closestY = Math.max(house.y, Math.min(py, house.y + house.height));
        const dist = Math.hypot(px - closestX, py - closestY);

        if (dist <= this.interactRange) {
          this.activeTarget = house;
          break;
        }
      }
    },

    tryInvestigate(gameState) {
      if (this.activeTarget && !this.activeTarget.investigated) {
        this.activeTarget.investigated = true;
        gameState.cluesFound += 1;
        return this.activeTarget;
      }
      return null;
    },
  };
}
