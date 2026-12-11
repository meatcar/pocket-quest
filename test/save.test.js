import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGameState, handleCommand } from '../src/engine.js';
import { loadGame, saveGame } from '../src/save.js';

function memoryStorage() {
  const data = new Map();
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test('a saved game resumes in the same room with the same items', () => {
  const storage = memoryStorage();
  let state = createGameState();
  for (const command of ['go north', 'take lantern', 'go south']) {
    state = handleCommand(command, state).state;
  }
  saveGame(storage, state);

  const resumed = loadGame(storage);
  assert.equal(resumed.room, 'gate');
  assert.deepEqual(resumed.inventory, ['lantern']);
  assert.match(handleCommand('go east', resumed).text, /^The lantern lights the way into the hall\./);
});

test('nothing usable saved starts a new game', () => {
  assert.deepEqual(loadGame(memoryStorage()), createGameState());
  assert.deepEqual(loadGame({ getItem: () => '{not json' }), createGameState());
});

test('a save from a room that no longer exists starts a new game', () => {
  const storage = memoryStorage();
  saveGame(storage, { ...createGameState(), room: 'vault' });
  assert.deepEqual(loadGame(storage), createGameState());
});
