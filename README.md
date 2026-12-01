<p align="center">
  <img src="assets/favicon.svg" width="80" alt="">
</p>

<h1 align="center">Color Photo Hunt</h1>

<p align="center">
  <b>Everyone gets a color. Go out and find it.</b><br>
  A tiny photo game for a walk through the city with friends.
</p>

<p align="center">
  <a href="https://juliankaroliny.github.io/color-photo-hunt/"><b>▶ Play it here: juliankaroliny.github.io/color-photo-hunt</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/cookies-none-2e9e4f" alt="No cookies">
  <img src="https://img.shields.io/badge/tracking-none-2e9e4f" alt="No tracking">
  <img src="https://img.shields.io/badge/dependencies-0-2f6fde" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/license-MIT-7b3fa0" alt="MIT license">
</p>

<p align="center">
  <img src=".github/screenshots/phone-setup.png" width="260" alt="Setting up a hunt on a phone">
  &nbsp;
  <img src=".github/screenshots/phone-hunt.png" width="260" alt="The drawn colors on a phone">
</p>

A color hunt is simple: everyone gets a color, you head out for an hour or two and photograph everything you can find in it. Then you meet up and compare. I wanted a really simple website for that. No app to install, no account, nothing that collects data. Just a page that draws the colors and gives me a link to send to the group.

So this is it: a single static page, open source, where **all data stays with you**. The colors are drawn in your browser and the whole hunt (title, names, colors) is packed into the link itself. There is no database behind it. If the link is lost, the hunt is gone, because it was never saved anywhere else. Nobody has a copy, not even me.

## How to play

1. Open the page and give your hunt a name if you like, e.g. *Sunday in the old town*.
2. Add everyone who plays and pick a difficulty (Easy, Medium or Hard), for the whole group or per person.
3. Hit **Draw colors**. Every player gets their own color.
4. Send the link to the group: copy it, or share it straight to WhatsApp, Telegram, email or any app on your phone.
5. Agree on a time limit and on how many photos everyone brings back, then go out and photograph everything in your color.
6. Meet up at the end and look through each other's finds.

Each color comes with a few ideas of where to look. Tap a color to fill the whole screen with it, then hold your phone next to a find to compare the shade.

Made a typo or someone joins late? **Edit players** keeps everyone's color and only draws for new players or players whose level changed. **Draw new colors** starts over for everyone. Both make a new link, so send it to the group again.

<img src=".github/screenshots/desktop.png" alt="A drawn hunt on a desktop screen">

## Difficulties

### Easy

Five colors you can't get wrong.

<img src=".github/palette-easy.svg" alt="Easy colors: Red, Orange, Yellow, Green, Blue">

### Medium

The five Easy colors plus four everyday colors with fuzzier edges. Is that brown or dark orange? Pink or purple? Light blue or just blue?

<img src=".github/palette-medium.svg" alt="Medium colors: Red, Orange, Yellow, Green, Blue, Light Blue, Purple, Pink, Brown">

### Hard

Specific shades instead of the basics, none of the Easy or Medium colors. Teal is not just "some blue" and mustard is not just "some yellow", so you have to look a lot closer.

<img src=".github/palette-hard.svg" alt="Hard colors: Teal, Turquoise, Mint, Sage, Olive, Lime, Mustard, Terracotta, Coral, Peach, Burgundy, Magenta, Lavender, Navy, Cobalt">

You can mix levels in one hunt, e.g. first-timers play Easy and the regulars Hard.

**No duplicates (until there have to be):** a color is only handed out a second time once every other color of that level is taken. Everyone gets a different color as long as there are enough: at most 5 players on Easy, at most 9 on Easy and Medium together, and at most 15 on Hard.

Black, white and grey are left out on purpose: in a city they are simply everywhere.

More: [How the link keeps your data private](PRIVACY.md) · [Add your own colors](CONTRIBUTING.md#add-your-own-colors) · [Run it yourself](CONTRIBUTING.md#run-it-locally)

## License

[MIT](LICENSE). Use it, change it, run your own hunts.
