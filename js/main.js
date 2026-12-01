import { drawColors } from "./draw.js";
import { initHunt, renderHunt } from "./hunt.js";
import { cleanHash, hashToHunt, huntToHash } from "./link.js";
import { fillSetup, initSetup } from "./setup.js";

// Shown once under the title after drawing, so whoever drew remembers to send
// the link. People who just open the link never see it.
let notice = "";

// The page has three views. Which one is shown depends only on the URL:
// no hash -> setup, a valid hash -> the hunt, anything else -> broken link.
function route() {
  const raw = location.hash.slice(1);
  const hash = cleanHash(raw);
  if (hash !== raw) history.replaceState(null, "", `#${hash}`);

  if (!hash) {
    document.title = "Color Photo Hunt";
    showView("setup");
    return;
  }

  const hunt = hashToHunt(hash);
  if (hunt) {
    renderHunt(hunt, notice);
    showView("hunt");
  } else {
    document.title = "Color Photo Hunt";
    showView("broken");
  }
  notice = "";
}

let firstLoad = true;

function showView(id) {
  for (const view of document.querySelectorAll(".view")) {
    view.hidden = view.id !== id;
  }
  window.scrollTo(0, 0);

  // Tell screen readers that the page changed. Not on the first load,
  // where the browser already starts at the top.
  if (!firstLoad) document.querySelector(`#${id} h1`).focus({ preventScroll: true });
  firstLoad = false;
}

// Setting the hash adds a history entry, so the back button
// brings you from the drawn hunt back to the setup.
function draw(title, players, message) {
  const current = location.hash.slice(1);
  let hash;
  // Setting the same hash again does nothing, so make sure "Draw new colors" changes something
  do {
    hash = huntToHash({ title, players: drawColors(players) });
  } while (hash === current && players.some((player) => !player.color));

  notice = message;
  location.hash = hash;
}

initSetup((title, players) => {
  const edited = players.some((player) => player.color);
  draw(title, players, edited
    ? "Hunt updated. Send the new link to the group, the old one is out of date."
    : "Colors drawn. Now send the link to the group.");
});

initHunt({
  // Everyone gets a new color, so leave out the old ones
  onRedraw: (hunt) => {
    const players = hunt.players.map(({ name, level }) => ({ name, level }));
    draw(hunt.title, players, "New colors drawn. Send the new link to the group, the old one still has the old colors.");
  },
  // Players keep their color unless they are changed in the setup
  onEdit: (hunt) => {
    fillSetup(hunt.title, hunt.players);
    history.pushState(null, "", location.pathname + location.search);
    route();
  },
});

window.addEventListener("hashchange", route);
route();
