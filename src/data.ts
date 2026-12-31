export const chapters = [
  ["06:30", "Awakening", "morning"],
  ["08:00", "Breakfast", "morning"],
  ["10:30", "On the Lake", "day"],
  ["13:00", "Lunch", "day"],
  ["15:30", "By the Pool", "day"],
  ["18:30", "Aperitivo", "gold"],
  ["20:30", "Dinner", "evening"],
  ["23:00", "After Dark", "dark"],
  ["00:00", "Midnight", "dark"],
];
export const rooms = [
  {
    name: "Classic Garden Room",
    size: 32,
    max: 2,
    rate: 540,
    bed: "King bed",
    features: "Garden views · Writing desk",
    copy: "Rose branches brush the shutters of these quiet rooms above the garden paths.",
    photos: ["garden", "roses"],
  },
  {
    name: "Lake View Room",
    size: 42,
    max: 2,
    rate: 790,
    bed: "King bed",
    features: "Lake views · Private balcony",
    copy: "Breakfast for two fits neatly on the balcony. From the pillows you can watch the first ferry cross the lake.",
    photos: ["lake", "balcony", "sleep"],
  },
  {
    name: "Terrace Junior Suite",
    size: 65,
    max: 3,
    rate: 1150,
    bed: "King bed & daybed",
    features: "Private terrace · Separate sitting area",
    copy: "Take a book from the library upstairs. A pair of armchairs and a shaded terrace invite a long afternoon.",
    photos: ["junior", "gold"],
  },
  {
    name: "Grand Bellora Suite",
    size: 110,
    max: 4,
    rate: 2400,
    bed: "King bed & two singles",
    features: "Panoramic lake views · Private dining area · Expansive terrace",
    copy: "The original family apartment opens onto a broad terrace. Dine under the painted ceiling or out beneath the stars.",
    photos: ["grand", "night"],
  },
];
export const euro = (value: number) => "€" + value.toLocaleString("en-GB");
export const experiences = [
  [
    "Private boat excursion",
    "boat",
    "2 hours",
    "380",
    "Slip away from our dock in a varnished wooden launch. Your skipper knows a little cove for a swim.",
  ],
  [
    "A morning in Bellagio",
    "bellagio",
    "3 hours",
    "145",
    "Follow a local guide up the stone steps to silk shops and a family pasticceria.",
  ],
  [
    "Villa del Balbianello",
    "balbianello",
    "3 hours",
    "195",
    "Arrive by water, then wander the loggia and terraced gardens with a guide.",
  ],
  [
    "The villa gardens",
    "roses",
    "45 minutes",
    "35",
    "Walk among heirloom roses with the gardener who tends them.",
  ],
  [
    "Pasta by hand",
    "cook",
    "2 hours",
    "120",
    "Roll sheets of golden dough with our chef and sit down together for lunch.",
  ],
  [
    "Lakeside villages",
    "walk",
    "90 minutes",
    "65",
    "Trace the old paths between fishing villages, stopping for gelato along the way.",
  ],
];
export const treatments = [
  [
    "Lakeside massage",
    "Slow strokes with warm olive oil and rosemary.",
    "60 min · €165",
  ],
  [
    "Garden facial",
    "A rosewater compress and a gentle botanical massage.",
    "45 min · €130",
  ],
  [
    "Private sauna",
    "The cedar sauna for two, followed by mint tea in the garden.",
    "50 min · €85",
  ],
];
export const drinks = [
  [
    "Bellora Spritz",
    "Bitter orange, Franciacorta and a splash of soda.",
    "€19",
  ],
  [
    "Negroni del Lago",
    "Gin, Campari and vermouth with a curl of lemon.",
    "€21",
  ],
  ["Limoncello Royale", "House limoncello, sparkling wine and thyme.", "€18"],
  [
    "Giardino Verde",
    "Cucumber, basil and white peach with tonic. Alcohol-free.",
    "€15",
  ],
];
export const menus = {
  Breakfast: [
    [
      "Cornetti della casa",
      "Still warm, filled with apricot jam or pistachio cream",
      "€8",
    ],
    [
      "Frutta di stagione",
      "Summer fruit, buffalo yoghurt and chestnut honey",
      "€14",
    ],
    [
      "Uova al tegamino",
      "Farm eggs, garden herbs and toasted sourdough",
      "€18",
    ],
    ["Caffè e spremuta", "Espresso and freshly squeezed orange juice", "€10"],
  ],
  Lunch: [
    ["Burrata pugliese", "Heirloom tomatoes, basil and Garda olive oil", "€24"],
    [
      "Tagliatelle al pomodoro",
      "Hand-cut egg pasta, sweet datterini and marjoram",
      "€29",
    ],
    [
      "Lavarello alla griglia",
      "Grilled whitefish, garden courgettes and lemon",
      "€36",
    ],
    ["Pesche al vino", "Poached peaches and almond gelato", "€15"],
  ],
  Dinner: [
    ["Fiori di zucca", "Courgette blossoms, ricotta and mint", "€26"],
    ["Risotto al persico", "Carnaroli rice, lake perch and sage butter", "€38"],
    ["Vitello arrosto", "Roast veal, chanterelles and Marsala jus", "€54"],
    ["Torta di nocciole", "Hazelnut cake and zabaglione", "€18"],
  ],
  Tasting: [
    ["Lago e terra", "Five courses per guest", "€145"],
    ["I · Trota", "Cured trout, fennel and lemon", ""],
    ["II · Ravioli", "Nettle, ricotta and brown butter", ""],
    ["III · Lucioperca", "Pike-perch and white asparagus", ""],
    ["IV · Agnello", "Lamb loin and rosemary potatoes", ""],
    ["V · Limone", "Lemon semifreddo and toasted meringue", ""],
  ],
  Wine: [
    ["Franciacorta Brut", "Lombardy · Chardonnay · Glass", "€19"],
    ["Lugana Superiore", "Lake Garda · Turbiana · Bottle", "€68"],
    ["Valtellina Superiore", "Lombardy · Nebbiolo · Bottle", "€92"],
    ["Moscato d’Asti", "Piedmont · Muscat · Glass", "€14"],
  ],
};
export const descriptions: Record<string, string> = {
  dawn: "Sunrise on Villa Bellora and its wooden launch beneath the cypresses",
  night: "The same villa at midnight, windows reflected in the lake",
  lake: "Sunlight across a linen bed facing open balcony doors",
  balcony: "Geraniums on the stone balcony",
  breakfast: "Breakfast on the lakeside terrace",
  espresso: "Espresso and a flaky cornetto",
  boat: "A mahogany launch leaves a white wake on Lake Como",
  bellagio: "A stepped lane in Bellagio",
  walk: "A lakeside village promenade",
  cook: "Fresh pasta in the making",
  balbianello: "Villa del Balbianello from the water",
  lunch: "Tables in dappled shade at La Terrazza",
  pasta: "Handmade tagliatelle with tomatoes and basil",
  pool: "Striped parasols at the turquoise lakeside pool",
  loungers: "Sunbeds beside the water",
  spa: "Travertine spa treatment room",
  roses: "Garden path among roses and cypresses",
  gold: "Golden light on the villa terrace",
  drink: "An aperitivo with olives beside the lake",
  dinner: "La Terrazza by candlelight",
  restaurant: "The dining room at dusk",
  library: "Lamplight on walnut bookshelves",
  hall: "Arched hallway after dark",
  bar: "Bar Bellora late at night",
  sleep: "Lake View Room at night",
  garden: "Classic Garden Room",
  junior: "Terrace Junior Suite sitting area",
  grand: "Grand Bellora Suite with painted ceiling",
};

// Annual maintenance blocks in the fictional room inventory, month and day.
const closures = [
  ["11-04", "11-05"],
  ["11-11", "11-12"],
  ["11-18", "11-19"],
  ["11-25", "11-26"],
];
export function available(index: number, start: number, end: number) {
  if (!start || !end) return true;
  if (end - start > 366) return false;
  for (let night = start; night < end; night++) {
    if (
      closures[index].includes(
        new Date(night * 86400000).toISOString().slice(5),
      )
    )
      return false;
  }
  return true;
}
