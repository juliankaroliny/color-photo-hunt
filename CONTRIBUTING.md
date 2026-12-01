# Contributing

## Add your own colors

All colors live in [`js/colors.js`](js/colors.js). Adding one is copying an entry:

```js
{
  id: "gold",
  name: "Gold",
  hex: "#d4af37",
  level: "hard",
  ideas: ["Door handles", "Church domes", "Shop lettering", "Brass plaques"],
},
```

- `id` ends up in the shared links, so keep it short and **don't rename or remove an id** once people use it. Old links would no longer find that color.
- `level` is the easiest level the color shows up in: `"easy"` (also part of Medium), `"medium"` or `"hard"`.
- `ideas` are shown as "Look for" on the player's card.

That's it, the color is part of the draw from now on.

## Run it locally

There's no build step. Because the JavaScript uses ES modules, the page needs to be served over http (opening `index.html` directly from disk won't work):

```sh
git clone https://github.com/juliankaroliny/color-photo-hunt.git
cd color-photo-hunt
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Host your own copy

Fork the repo, then go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`. A minute later your copy is live at `https://<your-name>.github.io/color-photo-hunt/`.

## Project structure

```
color-photo-hunt/
├── index.html        all three views (setup, hunt, broken link) and the templates
├── css/
│   └── style.css     layout, light and dark theme
├── js/
│   ├── main.js       decides which view to show based on the URL
│   ├── colors.js     the color dictionary, add new colors here
│   ├── draw.js       hands out the colors
│   ├── link.js       turns a hunt into a link and back
│   ├── setup.js      the "new hunt" form
│   ├── hunt.js       the page everyone sees when opening the link
│   ├── share.js      copy, share sheet, WhatsApp, Telegram, email
│   └── dom.js        two tiny DOM helpers
└── assets/           icons
```
