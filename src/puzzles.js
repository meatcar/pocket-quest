// Puzzle data consumed by the engine. Keys identify an exit as room + direction.
// A required item must be in the player's inventory to pass.
export const puzzles = {
  exits: {
    'gate:east': {
      requiredItem: 'lantern',
      lockedText: 'The hall is too dark to enter safely. Find a light first.',
      unlockedText: 'The lantern lights the way into the hall.',
    },
  },
};
