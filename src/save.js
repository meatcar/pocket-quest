// Saved progress: keep the game state in browser storage so a reload resumes it.
import { createGameState } from './engine.js';
import { world } from './world.js';

const KEY = 'pocket-quest.save';

/** Return the saved game, or a new game when nothing usable is saved. */
export function loadGame(storage) {
  try {
    const saved = JSON.parse(storage.getItem(KEY));
    if (saved && world.rooms[saved.room] && Array.isArray(saved.inventory)) return saved;
  } catch {
    // Unreadable save: start over.
  }
  return createGameState();
}

/** Save the game state so the next visit resumes it. */
export function saveGame(storage, state) {
  storage.setItem(KEY, JSON.stringify(state));
}
