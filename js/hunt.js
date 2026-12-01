import { findColor, LEVELS, textColorFor } from "./colors.js";
import { $, fromTemplate } from "./dom.js";
import { canShareNatively, copyToClipboard, shareNatively, shareTargets } from "./share.js";

// Shown if a link contains a color id this version doesn't know.
const UNKNOWN_COLOR = { name: "Unknown color", hex: "#9a9a9a", ideas: [] };

let current = null;

// The link to share. Leaves out any "?..." part, e.g. tracking ids
// that some apps attach when a link is opened from them.
function shareUrl() {
  return location.origin + location.pathname + location.hash;
}

export function initHunt({ onRedraw, onEdit }) {
  // Anyone with the link sees this button, so make sure it's meant
  $("#redraw").addEventListener("click", () => {
    if (confirm("Draw new colors for everyone? This makes a new link, so everyone needs the new one.")) {
      onRedraw(current);
    }
  });
  $("#edit").addEventListener("click", () => onEdit(current));

  $("#to-share").addEventListener("click", () => {
    $("#share").scrollIntoView({ block: "center" });
    $("#copy-link").focus({ preventScroll: true });
  });

  $("#copy-link").addEventListener("click", async () => {
    const copied = await copyToClipboard(shareUrl(), $("#share-url"));
    showStatus(copied ? "Link copied. Paste it into your group chat." : "Couldn't copy, please copy the link by hand.");
  });

  $("#share-native").hidden = !canShareNatively();
  $("#share-native").addEventListener("click", () => {
    shareNatively(shareUrl(), current.title).catch(() => showStatus("Sharing didn't work, copy the link instead."));
  });

  // Tap anywhere to close the full screen color
  $("#sample").addEventListener("click", () => $("#sample").close());
}

export function renderHunt(hunt, notice = "") {
  current = hunt;

  $("#hunt-title").textContent = hunt.title || "Find your color";
  $("#hunt-meta").textContent = describe(hunt.players);
  $("#notice-text").textContent = notice;
  $("#notice").hidden = !notice;
  document.title = hunt.title ? `${hunt.title} · Color Photo Hunt` : "Color Photo Hunt";

  const url = shareUrl();
  const targets = shareTargets(url, hunt.title);
  $("#share-url").value = url;
  $("#share-whatsapp").href = targets.whatsapp;
  $("#share-telegram").href = targets.telegram;
  $("#share-email").href = targets.email;
  showStatus("");

  $("#chips").replaceChildren(...hunt.players.map(renderChip));
}

function renderChip(player, index) {
  const color = findColor(player.color) ?? UNKNOWN_COLOR;
  const chip = fromTemplate("chip");

  chip.style.setProperty("--i", index);
  chip.style.setProperty("--swatch", color.hex);
  chip.style.setProperty("--on-swatch", textColorFor(color.hex));

  chip.querySelector(".chip-player").textContent = player.name;
  chip.querySelector(".chip-name").textContent = color.name;
  chip.querySelector(".chip-hex").textContent = color.hex.toUpperCase();

  const level = chip.querySelector(".chip-level");
  level.textContent = LEVELS[player.level];
  level.dataset.level = player.level;

  const sample = chip.querySelector(".chip-sample");
  sample.setAttribute("aria-label", `Show ${color.name} full screen`);
  sample.addEventListener("click", () => showSample(color));

  const ideas = color.ideas.map((idea) => {
    const item = document.createElement("li");
    item.textContent = idea;
    return item;
  });
  chip.querySelector(".chip-ideas").replaceChildren(...ideas);
  chip.querySelector(".chip-label").hidden = ideas.length === 0;

  return chip;
}

// Fills the screen with the color, to hold the phone next to a find.
function showSample(color) {
  const sample = $("#sample");
  sample.style.setProperty("--swatch", color.hex);
  sample.style.setProperty("--on-swatch", textColorFor(color.hex));
  sample.querySelector(".sample-name").textContent = color.name;
  sample.showModal();
}

// "3 players · Easy" or "6 players · Easy, Medium & Hard"
function describe(players) {
  const used = new Set(players.map((player) => player.level));
  const count = players.length === 1 ? "1 player" : `${players.length} players`;
  const names = Object.keys(LEVELS).filter((level) => used.has(level)).map((level) => LEVELS[level]);
  const last = names.pop();
  return `${count} · ${names.length ? `${names.join(", ")} & ${last}` : last}`;
}

let statusTimer;
function showStatus(text) {
  clearTimeout(statusTimer);
  $("#copy-status").textContent = text;
  if (text) {
    statusTimer = setTimeout(() => showStatus(""), 4000);
  }
}
