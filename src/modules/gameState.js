export const GAME_STATES = {
  MENU: 'MENU',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAME_OVER: 'GAME_OVER',
};

export function createGameState() {
  return {
    current: GAME_STATES.PLAYING,
    cluesFound: 0,
    totalClues: 4,
    elapsedTime: 0,

    setState(nextState) {
      if (Object.values(GAME_STATES).includes(nextState)) {
        this.current = nextState;
      }
    },

    togglePause() {
      if (this.current === GAME_STATES.PLAYING) {
        this.current = GAME_STATES.PAUSED;
      } else if (this.current === GAME_STATES.PAUSED) {
        this.current = GAME_STATES.PLAYING;
      }
    },

    reset() {
      this.current = GAME_STATES.PLAYING;
      this.cluesFound = 0;
      this.elapsedTime = 0;
    },
  };
}
