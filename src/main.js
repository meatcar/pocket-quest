// Page wiring: send each typed command to the engine and show the result.
import { handleCommand } from './engine.js';
import { loadGame, saveGame } from './save.js';

const log = document.getElementById('log');
const form = document.getElementById('command-form');
const input = document.getElementById('command');

let state = loadGame(localStorage);

function addLine(className, text) {
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}

function run(command) {
  addLine('echo', `> ${command}`);
  const result = handleCommand(command, state);
  state = result.state;
  saveGame(localStorage, state);
  addLine('reply', result.text);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const command = input.value.trim();
  if (!command) return;
  run(command);
  input.value = '';
});

addLine('reply', handleCommand('look', state).text);
