import { findColor, LEVELS } from "./colors.js";

// The whole hunt lives in the part of the URL after the "#".
// Browsers never send that part to the server, so GitHub only ever
// sees a request for index.html and nothing about the hunt itself.
//
// Format: #v1.<base64url of a small JSON object>
//   { "t": "Title", "p": [["Anna", "teal", "hard"], ["Ben", "red", "medium"]] }
//
// The level is stored too, because Easy colors are also part of Medium:
// red alone doesn't tell if Ben plays Easy or Medium.

const VERSION = "v1";

export const MAX_TITLE = 60;
export const MAX_NAME = 24;
export const MAX_PLAYERS = 40;

export function huntToHash(hunt) {
  const data = {
    t: hunt.title,
    p: hunt.players.map((player) => [player.name, player.color, player.level]),
  };
  return `${VERSION}.${toBase64Url(JSON.stringify(data))}`;
}

// Chat apps sometimes glue a ")" or "." to the end of a link, e.g. when it was
// written in brackets. Base64url never contains those, so cut off anything
// after the hunt.
export function cleanHash(hash) {
  return hash.match(/^[^.]+\.[\w-]+/)?.[0] ?? hash;
}

// Returns null if the hash is not a hunt we can read.
export function hashToHunt(hash) {
  const [version, payload] = hash.split(".");
  if (version !== VERSION || !payload) return null;

  let data;
  try {
    data = JSON.parse(fromBase64Url(payload));
  } catch {
    return null;
  }
  if (!Array.isArray(data?.p) || data.p.length === 0) return null;

  // Links can be edited by hand, so only keep what looks right.
  const players = data.p
    .filter((entry) => Array.isArray(entry) && typeof entry[0] === "string" && typeof entry[1] === "string")
    .slice(0, MAX_PLAYERS)
    .map(([name, color, level]) => ({ name: cut(name.trim(), MAX_NAME), color, level: checkLevel(level, color) }))
    .filter((player) => player.name);

  if (players.length === 0) return null;

  const title = typeof data.t === "string" ? cut(data.t, MAX_TITLE) : "";
  return { title, players };
}

// A missing or unknown level falls back to the color's own level.
function checkLevel(level, color) {
  if (Object.hasOwn(LEVELS, level)) return level;
  return findColor(color)?.level ?? "medium";
}

// Cuts by characters, so an emoji is never split in half.
function cut(text, length) {
  return Array.from(text).slice(0, length).join("");
}

// btoa only handles Latin-1, so names like "Zoë" or "Łukasz" go through
// TextEncoder first. Then "+" and "/" are swapped so the link survives chat apps.
function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text) {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
