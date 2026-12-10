/** Parse a player's command into a lowercase verb and optional target. */
export function parseCommand(input) {
  const words = String(input ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  return {
    verb: words[0],
    target: words.slice(1).join(' '),
  };
}
