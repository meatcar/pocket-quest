import { puzzles } from './puzzles.js';
import { world } from './world.js';

/** Parse a player's command into a lowercase verb and optional target. */
export function parseCommand(input) {
  const words = String(input ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  return {
    verb: words[0],
    target: words.slice(1).join(' '),
  };
}

/** Create fresh mutable game state from the shared world data. */
export function createGameState() {
  return {
    room: world.start,
    inventory: [],
    roomItems: Object.fromEntries(
      Object.entries(world.rooms).map(([id, room]) => [id, [...room.items]]),
    ),
  };
}

function findItem(target, ids) {
  const normalize = name => name.replace(/^(?:a|an|the)\s+/, '');
  const normalizedTarget = normalize(target);

  return ids.find(id => {
    const item = world.items[id];
    return id === target
      || item?.aliases.some(alias => normalize(alias) === normalizedTarget)
      || normalize(item?.name.toLowerCase() ?? '') === normalizedTarget;
  });
}

/** Handle a command and return updated state plus the text to show the player. */
export function handleCommand(input, state = createGameState()) {
  const command = parseCommand(input);
  if (!command) return { state, text: 'Type a command to begin.' };

  const room = world.rooms[state.room];
  if (command.verb === 'look') {
    if (command.target) {
      const target = command.target.replace(/^at\s+/, '');
      const itemId = findItem(target, [
        ...(state.roomItems[state.room] ?? []),
        ...state.inventory,
      ]);
      if (!itemId) return { state, text: "You don't see that here." };
      return { state, text: world.items[itemId].description };
    }

    const visibleItems = (state.roomItems[state.room] ?? []).map(id => world.items[id]?.name ?? id);
    const itemText = visibleItems.length ? `\nYou see ${visibleItems.join(', ')}.` : '';
    return { state, text: `${room.name}\n${room.description}${itemText}` };
  }

  if (command.verb === 'examine' || command.verb === 'inspect') {
    const itemId = findItem(command.target, [
      ...(state.roomItems[state.room] ?? []),
      ...state.inventory,
    ]);
    if (!itemId) return { state, text: "You don't see that here." };
    return { state, text: world.items[itemId].description };
  }

  if (command.verb === 'inventory' || command.verb === 'i') {
    const items = state.inventory.map(id => world.items[id]?.name ?? id);
    return { state, text: items.length ? `You are carrying ${items.join(', ')}.` : 'Your inventory is empty.' };
  }

  if (command.verb === 'take' || command.verb === 'get') {
    const itemId = findItem(command.target, state.roomItems[state.room] ?? []);
    if (!itemId) return { state, text: "You don't see that here." };

    return {
      state: {
        ...state,
        inventory: [...state.inventory, itemId],
        roomItems: { ...state.roomItems, [state.room]: state.roomItems[state.room].filter(id => id !== itemId) },
      },
      text: `You take ${world.items[itemId].name}.`,
    };
  }

  if (command.verb === 'drop' || command.verb === 'discard') {
    const itemId = findItem(command.target, state.inventory);
    if (!itemId) return { state, text: "You aren't carrying that." };

    return {
      state: {
        ...state,
        inventory: state.inventory.filter(id => id !== itemId),
        roomItems: {
          ...state.roomItems,
          [state.room]: [...(state.roomItems[state.room] ?? []), itemId],
        },
      },
      text: `You drop ${world.items[itemId].name}.`,
    };
  }

  if (command.verb === 'go') {
    const destination = room.exits[command.target];
    if (!destination) return { state, text: "You can't go that way." };

    const puzzle = puzzles.exits[`${state.room}:${command.target}`];
    if (puzzle?.requiredItem && !state.inventory.includes(puzzle.requiredItem)) {
      return { state, text: puzzle.lockedText };
    }

    const nextState = { ...state, room: destination };
    const roomText = `${world.rooms[destination].name}\n${world.rooms[destination].description}`;
    return { state: nextState, text: puzzle?.unlockedText ? `${puzzle.unlockedText}\n${roomText}` : roomText };
  }

  return { state, text: "I don't understand that command." };
}
