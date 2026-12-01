// All colors that can be drawn.
//
// To add a color, copy one entry and change it. The `id` ends up in shared
// links, so keep it short and never rename it once the color is in use,
// otherwise old links can't find it anymore.
//
// level: the easiest level a color shows up in.
//   "easy"   five colors you can't get wrong, also part of Medium
//   "medium" everyday colors with fuzzier edges, like brown or pink
//   "hard"   specific shades. Hard only has these, no easy or medium colors.

export const COLORS = [
  // Easy
  {
    id: "red",
    name: "Red",
    hex: "#d7263d",
    level: "easy",
    ideas: ["Stop signs and traffic lights", "Tomatoes and strawberries at the market", "Fire hydrants and extinguishers", "Café awnings", "Tail lights at dusk"],
  },
  {
    id: "orange",
    name: "Orange",
    hex: "#f28c28",
    level: "easy",
    ideas: ["Traffic cones and road barriers", "Hi-vis vests", "Fruit stands", "Street sweepers and garbage trucks", "Life rings by the water"],
  },
  {
    id: "yellow",
    name: "Yellow",
    hex: "#f6c915",
    level: "easy",
    ideas: ["Rain jackets", "Post boxes and mail vans", "Diggers at building sites", "Warning signs", "Lemons at the market"],
  },
  {
    id: "green",
    name: "Green",
    hex: "#2e9e4f",
    level: "easy",
    ideas: ["Emergency exit signs", "Pharmacy crosses", "Ivy on old walls", "Park benches", "Recycling bins"],
  },
  {
    id: "blue",
    name: "Blue",
    hex: "#2f6fde",
    level: "easy",
    ideas: ["Street name signs", "Parking signs", "Police cars and vans", "Denim jackets", "Shop shutters"],
  },

  // Medium
  {
    id: "lightblue",
    name: "Light Blue",
    hex: "#8ccbf0",
    level: "medium",
    ideas: ["The sky reflected in a puddle", "Faded window shutters", "Bike frames", "Office shirts", "Glass façades"],
  },
  {
    id: "purple",
    name: "Purple",
    hex: "#7b3fa0",
    level: "medium",
    ideas: ["Flowers in window boxes", "Neon signs at night", "Street art", "Red cabbage and red onions at the market", "Chocolate wrappers"],
  },
  {
    id: "pink",
    name: "Pink",
    hex: "#f27bb0",
    level: "medium",
    ideas: ["Blossoms in spring", "Ice cream parlours", "Hair salons", "Pastel house fronts", "Sweets in shop windows"],
  },
  {
    id: "brown",
    name: "Brown",
    hex: "#8b5a2b",
    level: "medium",
    ideas: ["Wooden doors", "Bread at the bakery", "Leather bags and shoes", "Tree bark", "Dogs on a walk"],
  },

  // Hard
  {
    id: "teal",
    name: "Teal",
    hex: "#127c7c",
    level: "hard",
    ideas: ["Painted railings and gates", "Tram and bus seats", "Vintage bikes", "Café chairs", "Tiles in old entrances"],
  },
  {
    id: "turquoise",
    name: "Turquoise",
    hex: "#2ec4b6",
    level: "hard",
    ideas: ["Sports shirts and water bottles", "Jewellery shop windows", "Painted window frames", "Swimming pool signs", "Bike helmets and backpacks"],
  },
  {
    id: "mint",
    name: "Mint",
    hex: "#a8e6cf",
    level: "hard",
    ideas: ["Vespas and retro scooters", "Mint chocolate chip ice cream", "Copper roofs and statues gone green", "Bakery boxes", "Old fridges in shop windows"],
  },
  {
    id: "sage",
    name: "Sage",
    hex: "#9caf88",
    level: "hard",
    ideas: ["Wooden shutters", "Café interiors", "Sage and rosemary at the herb stall", "Eucalyptus at the florist", "Faded park benches"],
  },
  {
    id: "olive",
    name: "Olive",
    hex: "#6b7b2c",
    level: "hard",
    ideas: ["Field jackets", "Olives at the deli", "Moss on old walls and statues", "Canvas backpacks", "Hedges in the shade"],
  },
  {
    id: "lime",
    name: "Lime",
    hex: "#a8d12e",
    level: "hard",
    ideas: ["Cycling jackets", "Tennis balls", "Running shoes", "Fresh spring leaves", "Rental e-scooters"],
  },
  {
    id: "mustard",
    name: "Mustard",
    hex: "#d9a520",
    level: "hard",
    ideas: ["Knitted scarves and beanies", "Corduroy jackets", "Mustard jars at the deli", "Old tiles", "Plane tree leaves in autumn"],
  },
  {
    id: "terracotta",
    name: "Terracotta",
    hex: "#c8553d",
    level: "hard",
    ideas: ["Roof tiles", "Flower pots", "Brick pavements", "Pizzeria walls", "Clay tennis courts and running tracks"],
  },
  {
    id: "coral",
    name: "Coral",
    hex: "#ff7f66",
    level: "hard",
    ideas: ["Summer dresses", "Salmon at the fish counter", "Painted shop fronts", "Geraniums on balconies", "Sunset light on windows"],
  },
  {
    id: "peach",
    name: "Peach",
    hex: "#ffc8a2",
    level: "hard",
    ideas: ["Roses at the florist", "Apricots and peaches", "Pastry shop windows", "Faded posters", "Evening light on walls"],
  },
  {
    id: "burgundy",
    name: "Burgundy",
    hex: "#7d1d3f",
    level: "hard",
    ideas: ["Wine bars", "Velvet curtains", "Dark cherries at the market", "Theatre seats", "Wild vine on house walls in autumn"],
  },
  {
    id: "magenta",
    name: "Magenta",
    hex: "#c8187f",
    level: "hard",
    ideas: ["Fuchsias in window boxes", "Nail polish in shop windows", "Phone shop logos", "Sports jerseys", "Event posters"],
  },
  {
    id: "lavender",
    name: "Lavender",
    hex: "#b7a4e0",
    level: "hard",
    ideas: ["Lavender in front gardens", "Soap and candle shops", "Wisteria and lilac in spring", "Macarons", "Spring crocuses"],
  },
  {
    id: "navy",
    name: "Navy",
    hex: "#1d2d5a",
    level: "hard",
    ideas: ["Business suits", "Police uniforms", "Striped sailor shirts", "Old enamel signs", "Car doors"],
  },
  {
    id: "cobalt",
    name: "Cobalt",
    hex: "#0047ab",
    level: "hard",
    ideas: ["Ceramic tiles", "Stained glass in church windows", "Painted doors", "Shared bikes", "Work overalls"],
  },
];

export const LEVELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

// Medium builds on Easy, Hard is a set of its own.
const POOLS = {
  easy: ["easy"],
  medium: ["easy", "medium"],
  hard: ["hard"],
};

export function findColor(id) {
  return COLORS.find((color) => color.id === id);
}

export function colorsForLevel(level) {
  return COLORS.filter((color) => POOLS[level].includes(color.level));
}

// Picks dark or white text, whichever is easier to read on the color.
// Uses the contrast formula from the WCAG guidelines.
export function textColorFor(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  const contrastWithWhite = 1.05 / (luminance + 0.05);
  const contrastWithDark = (luminance + 0.05) / 0.0612; // 0.0612 = luminance of #1b1b1f + 0.05
  return contrastWithDark > contrastWithWhite ? "#1b1b1f" : "#ffffff";
}
