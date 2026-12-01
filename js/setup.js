import { COLORS, LEVELS, colorsForLevel } from "./colors.js";
import { $, fromTemplate } from "./dom.js";
import { MAX_NAME, MAX_PLAYERS, MAX_TITLE } from "./link.js";

// Only kept in memory. Reloading the page starts from scratch.
const state = {
  title: "",
  level: "medium", // used for new players and set by the "everyone" switch
  players: [], // { name, level }, plus color and drawnAs (its level) after "Edit players"
};

export function initSetup(onDraw) {
  $("#title").maxLength = MAX_TITLE;
  $("#player-name").maxLength = MAX_NAME;

  $("#title").addEventListener("input", (event) => {
    state.title = event.target.value;
  });

  $("#add-player-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (addTypedPlayer()) render();
    // Keep the keyboard open on phones so the next name can be typed right away
    $("#player-name").focus();
  });

  $("#player-name").addEventListener("input", updateDrawButton);

  for (const radio of document.querySelectorAll('input[name="level"]')) {
    radio.addEventListener("change", () => {
      state.level = radio.value;
      for (const player of state.players) player.level = radio.value;
      render();
    });
  }

  $("#players").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const index = Number(button.closest(".player").dataset.index);

    if (button.matches(".remove")) {
      state.players.splice(index, 1);
      render();
      // Rows are rebuilt on render, so hand the focus to the next row (or the form)
      const next = $("#players").children[Math.min(index, state.players.length - 1)];
      (next?.querySelector(".remove") ?? $("#add-player-form button")).focus();
    } else {
      // Easy -> Medium -> Hard -> Easy
      const player = state.players[index];
      const levels = Object.keys(LEVELS);
      player.level = levels[(levels.indexOf(player.level) + 1) % levels.length];
      render();
      $("#players").children[index].querySelector(".level-toggle").focus();
    }
  });

  $("#draw").addEventListener("click", () => {
    // A name that was typed but not added yet still plays
    addTypedPlayer();
    // Players whose level changed get a new color
    const players = state.players.map(({ name, level, color, drawnAs }) => ({
      name,
      level,
      color: level === drawnAs ? color : undefined,
    }));
    onDraw(state.title.trim(), players);
  });

  render();
}

// Used by "Edit players" to start again from an existing hunt.
export function fillSetup(title, players) {
  state.title = title;
  state.players = players.map(({ name, level, color }) => ({ name, level, color, drawnAs: level }));

  $("#title").value = title;
  render();
}

// Returns false if there was nothing to add.
function addTypedPlayer() {
  const input = $("#player-name");
  const name = input.value.trim();
  if (!name || state.players.length >= MAX_PLAYERS) return false;

  state.players.push({ name, level: state.level });
  input.value = "";
  return true;
}

function updateDrawButton() {
  $("#draw").disabled = state.players.length === 0 && !$("#player-name").value.trim();
}

function render() {
  const { players } = state;
  const full = players.length >= MAX_PLAYERS;

  const rows = players.map((player, index) => {
    const row = fromTemplate("player-row");
    row.dataset.index = index;
    row.querySelector(".player-name").textContent = player.name;

    const toggle = row.querySelector(".level-toggle");
    toggle.textContent = LEVELS[player.level];
    toggle.dataset.level = player.level;
    toggle.setAttribute("aria-label", `Level for ${player.name}: ${LEVELS[player.level]}`);

    row.querySelector(".remove").setAttribute("aria-label", `Remove ${player.name}`);
    return row;
  });
  $("#players").replaceChildren(...rows);

  $("#player-count").textContent = players.length ? `(${players.length})` : "";
  $("#players-empty").hidden = players.length > 0;
  $("#players-hint").hidden = players.length === 0;
  $("#keep-hint").hidden = !players.some((player) => player.color);
  $("#player-name").disabled = full;
  $("#player-name").placeholder = full ? `That's ${MAX_PLAYERS}, the maximum` : "Name";
  $("#add-player-form button").disabled = full;
  updateDrawButton();

  renderLevelPicker();
}

// The "everyone" switch only shows a level when all players share it.
function renderLevelPicker() {
  const levels = new Set(state.players.map((player) => player.level));
  const mixed = levels.size > 1;
  if (levels.size === 1) state.level = [...levels][0];

  for (const radio of document.querySelectorAll('input[name="level"]')) {
    radio.checked = !mixed && radio.value === state.level;
  }

  // Only the colors that can actually be drawn
  const used = mixed ? [...levels] : [state.level];
  const pool = COLORS.filter((color) => used.some((level) => colorsForLevel(level).includes(color)));
  const swatches = pool.map((color) => {
    const dot = document.createElement("span");
    dot.className = "palette-dot";
    dot.title = color.name;
    dot.style.setProperty("--dot", color.hex);
    return dot;
  });
  $("#palette").replaceChildren(...swatches);

  const hints = {
    easy: `${pool.length} colors you can't get wrong.`,
    medium: `${pool.length} everyday colors, with trickier ones like brown and pink.`,
    hard: `${pool.length} specific shades like teal, mustard and coral.`,
  };
  $("#level-hint").textContent = mixed ? "Mixed: every player draws from their own level." : hints[state.level];
}
