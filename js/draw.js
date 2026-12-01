import { colorsForLevel } from "./colors.js";

// Gives every player a color of their level.
//
// Players who already have a color (after "Edit players") keep it, as long as
// it fits their level. Everyone else gets one of the colors used least so far
// in their level, so a color only repeats once every other color of that level
// is taken. Easy and Medium share colors, so the levels with fewer colors pick
// first. Otherwise Medium players could use up the Easy colors and leave the
// Easy players with doubles.
export function drawColors(players) {
  const timesUsed = new Map();
  const count = (color) => timesUsed.get(color.id) ?? 0;
  const use = (color) => timesUsed.set(color.id, count(color) + 1);

  const todo = [];
  const drawn = players.map((player, index) => {
    const pool = colorsForLevel(player.level);
    const kept = pool.find((color) => color.id === player.color);
    if (kept) {
      use(kept);
    } else {
      todo.push({ index, pool });
    }
    return { name: player.name, level: player.level, color: kept?.id };
  });

  todo.sort((a, b) => a.pool.length - b.pool.length);

  for (const { index, pool } of todo) {
    const fewest = Math.min(...pool.map(count));
    const options = pool.filter((color) => count(color) === fewest);
    const color = options[Math.floor(Math.random() * options.length)];
    use(color);
    drawn[index].color = color.id;
  }

  return drawn;
}
