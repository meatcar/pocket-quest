// World data for pocket-quest. Plain data only, no logic.
//
// Shape:
//   world = {
//     start: roomId,                       // where the player begins
//     rooms: {
//       [roomId]: {
//         name: string,                    // shown as the room title
//         description: string,             // shown when the player enters or looks
//         exits: { [direction]: roomId },  // e.g. { north: 'garden' }
//         items: [itemId, ...]             // items lying in this room
//       }
//     },
//     items: {
//       [itemId]: {
//         name: string,                    // shown in lists, e.g. "a brass lantern"
//         aliases: [string, ...],          // other words the player can type
//         description: string              // shown when the player examines it
//       }
//     }
//   }
//
// Exits are written in both directions so the engine can trust them.

export const world = {
  start: 'gate',

  rooms: {
    gate: {
      name: 'The Gate',
      description: 'A low stone archway with moss in the cracks. A path leads north into a garden, and a heavy door stands to the east.',
      exits: { north: 'garden', east: 'hall' },
      items: [],
    },
    garden: {
      name: 'Overgrown Garden',
      description: 'Roses have swallowed the paths. Something glints under a bench to the far side. An old orchard gate stands to the west.',
      exits: { south: 'gate', west: 'orchard' },
      items: ['lantern'],
    },
    orchard: {
      name: 'Abandoned Orchard',
      description: 'Crooked apple trees, most of them bare. Windfalls rot in the grass, and one pear still hangs low on a branch. An open journal lies half-hidden among the windfalls.',
      exits: { east: 'garden' },
      items: ['pear', 'journal'],
    },
    hall: {
      name: 'Dusty Hall',
      description: 'A long hall of cold air and tall, empty shelves. The gate lies back to the west, and a narrow stair climbs north.',
      exits: { west: 'gate', north: 'library' },
      items: [],
    },
    library: {
      name: 'Forgotten Library',
      description: 'Dust hangs in the lantern light. Most of the books have crumbled. On the reading desk, a ring of old wax surrounds a candle stub that is still soft enough to bend.',
      exits: { south: 'hall' },
      items: ['candle'],
    },
  },

  items: {
    lantern: {
      name: 'a brass lantern',
      aliases: ['lantern', 'lamp', 'light'],
      description: 'A small brass lantern, still warm. Its glass is clean, as if someone just polished it.',
    },
    candle: {
      name: 'a candle stub',
      aliases: ['candle', 'stub', 'wax'],
      description: 'A short candle, the wick black from some old fire. It smells faintly of honey.',
    },
    pear: {
      name: 'a ripe pear',
      aliases: ['pear', 'fruit'],
      description: 'Heavy, sweet-smelling, and still cool from the night. Someone must have hung it there on purpose.',
    },
    journal: {
      name: 'an open journal',
      aliases: ['journal', 'book', 'diary'],
      description: 'The last entry is dated long ago. It reads: "The gate was never meant to be opened from the inside."',
    },
  },
};
