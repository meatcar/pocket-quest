import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGameState, handleCommand } from '../src/engine.js';

function play(commands) {
  let state = createGameState();
  let text = '';
  for (const command of commands) {
    ({ state, text } = handleCommand(command, state));
  }
  return { state, text };
}

test('the hall stays locked until the lantern is carried', () => {
  const { state, text } = play(['go east']);
  assert.match(text, /^The hall is too dark to enter safely/);
  assert.equal(state.room, 'gate');
});

test('taking the lantern at the gate does not unlock the hall', () => {
  const { state, text } = play(['take lantern', 'go east']);
  assert.equal(text, "The hall is too dark to enter safely. Find a light first.");
  assert.equal(state.room, 'gate');
  assert.deepEqual(state.inventory, []);
});

test('the hall opens once the lantern is carried back from the garden', () => {
  const { state, text } = play(['go north', 'take lantern', 'go south', 'go east']);
  assert.match(text, /The lantern lights the way into the hall\./);
  assert.equal(state.room, 'hall');
  assert.ok(state.inventory.includes('lantern'));
});
