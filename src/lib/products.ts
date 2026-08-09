import type { CollectionInfo, Product } from "./types";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/*
  Every product image below was visually verified: photos with a legible brand
  label are only ever used for that exact product; unbranded/illegible bottle
  photography is reserved for products we have no accurate photo of (Arabian
  houses, attars, samplers) so an image never contradicts its product name.
*/
export const IMAGES = {
  heroMain: u("photo-1615634260167-c8cdede054de", 2000), // vintage flacon collection
  dubaiSkyline: u("photo-1512453979798-5ea266f8880c", 2000),
  burjNight: u("photo-1518684079-3c830dcef090", 1600),
  souk: u("photo-1596040033229-a9821ebd058d", 1600),
  goldAbstract: u("photo-1622618991746-fe6004db3a47", 1600), // unbranded gold flatlay
  atelier: u("photo-1458538977777-0549b2370168", 1600), // Miss Dior display (ambience)
  mist: u("photo-1588405748880-12d1d2a59f75", 1600), // unbranded gold flacon
  flatlay: u("photo-1622618991746-fe6004db3a47", 1600),
  desertSunset: u("photo-1470252649378-9c29740c9fa8", 2000),
  boutique: u("photo-1615634260167-c8cdede054de", 1600),
};

export const collections: CollectionInfo[] = [
  {
    slug: "chanel-wardrobe",
    name: "The Chanel Wardrobe",
    tagline: "Five icons, one house",
    description:
      "N°5, Coco Mademoiselle, Coco Noir, Bleu and Gabrielle — the essential Chanel shelf, every bottle authentic and priced below boutique retail.",
    image: u("photo-1541643600914-78b084683601", 1400), // Chanel N°5
  },
  {
    slug: "designer-classics",
    name: "Designer Classics",
    tagline: "Icons of the great houses",
    description:
      "Dior, Armani, Versace, YSL, Lancôme and more — the fragrances the world actually wears, at prices the mall can't touch.",
    image: u("photo-1613521140785-e85e427f8002", 1400), // La Vie Est Belle
  },
  {
    slug: "arabian-oud",
    name: "Arabian & Oud",
    tagline: "The Gulf's best-kept secrets",
    description:
      "Lattafa, Swiss Arabian, Ajmal — traditional attars and modern Arabian perfumery, delivering astonishing quality for the money.",
    image: u("photo-1608571423902-eed4a5ad8108", 1400), // unbranded attar bottle
  },
  {
    slug: "niche-rare",
    name: "Niche & Rare Finds",
    tagline: "The connoisseur's corner",
    description:
      "Small-batch legends, discontinued treasures and our discovery sets — for noses that have already smelled everything at the counter.",
    image: u("photo-1602928321679-560bb453f190", 1400), // unbranded sample vials
  },
];

export const products: Product[] = [
  // ─── The Chanel Wardrobe ───
  {
    id: "dg-001",
    slug: "chanel-no5",
    name: "N°5 Eau de Parfum",
    brand: "Chanel",
    house: "designer",
    category: "Floral",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "The most famous fragrance in the world — aldehydes, rose and jasmine in perfect abstraction, unchanged in spirit since 1921.",
    story:
      "Ernest Beaux presented Gabrielle Chanel with a series of numbered samples; she chose the fifth. A century later N°5 remains the reference point every perfume is measured against.",
    notes: {
      top: ["Aldehydes", "Neroli", "Ylang-Ylang"],
      heart: ["May Rose", "Jasmine", "Iris"],
      base: ["Sandalwood", "Vanilla", "Vetiver", "Musk"],
    },
    sizes: [
      { ml: 50, price: 108, compareAt: 135 },
      { ml: 100, price: 146, compareAt: 182 },
    ],
    image: u("photo-1541643600914-78b084683601"),
    hoverImage: u("photo-1541643600914-78b084683601"),
    rating: 4.8,
    reviewCount: 486,
    stock: 42,
    featured: true,
    collection: "chanel-wardrobe",
  },
  {
    id: "dg-002",
    slug: "chanel-coco-mademoiselle",
    name: "Coco Mademoiselle",
    brand: "Chanel",
    house: "designer",
    category: "Floral",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "Irrepressibly chic — sparkling orange, rose and patchouli. The Parisian icon, forever young.",
    story:
      "Jacques Polge's tribute to the free spirit of Gabrielle Chanel remains the most gifted women's fragrance in the world two decades after its debut.",
    notes: {
      top: ["Orange", "Mandarin", "Bergamot"],
      heart: ["Turkish Rose", "Jasmine", "Litchi"],
      base: ["Patchouli", "White Musk", "Vanilla", "Vetiver"],
    },
    sizes: [
      { ml: 50, price: 115, compareAt: 135 },
      { ml: 100, price: 152, compareAt: 180 },
    ],
    image: u("photo-1592945403244-b3fbafd7f539"),
    hoverImage: u("photo-1592914610354-fd354ea45e48"),
    rating: 4.8,
    reviewCount: 512,
    stock: 46,
    featured: true,
    badge: "Bestseller",
    collection: "chanel-wardrobe",
  },
  {
    id: "dg-003",
    slug: "chanel-coco-noir",
    name: "Coco Noir",
    brand: "Chanel",
    house: "designer",
    category: "Oriental",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "Coco after dark — grapefruit and rose deepened by patchouli and sandalwood in a lacquered black flacon.",
    story:
      "Inspired by Gabrielle Chanel's love of baroque Venice at night, Coco Noir wraps the house's signature rose in shadow and polished wood.",
    notes: {
      top: ["Grapefruit", "Bergamot"],
      heart: ["Rose", "Geranium", "Narcissus"],
      base: ["Patchouli", "Sandalwood", "Tonka", "White Musk"],
    },
    sizes: [
      { ml: 50, price: 112, compareAt: 132 },
      { ml: 100, price: 148, compareAt: 178 },
    ],
    image: u("photo-1594035910387-fea47794261f"),
    hoverImage: u("photo-1592842232655-e5d345cbc2d0"),
    rating: 4.7,
    reviewCount: 268,
    stock: 31,
    collection: "chanel-wardrobe",
  },
  {
    id: "dg-004",
    slug: "chanel-bleu-parfum",
    name: "Bleu de Chanel Parfum",
    brand: "Chanel",
    house: "designer",
    category: "Woody",
    gender: "Men",
    concentration: "Parfum",
    description:
      "The definitive modern gentleman — citrus over New Caledonian sandalwood, in its deepest form.",
    story:
      "The Parfum concentration reveals what the eau de toilette only suggested: a monumental sandalwood drydown polished to Chanel perfection.",
    notes: {
      top: ["Citrus Accord", "Lavender"],
      heart: ["Geranium", "Green Notes"],
      base: ["Sandalwood", "Cedar", "Tonka"],
    },
    sizes: [
      { ml: 50, price: 108, compareAt: 135 },
      { ml: 100, price: 139, compareAt: 172 },
    ],
    image: u("photo-1523293182086-7651a899d37f"),
    hoverImage: u("photo-1523293182086-7651a899d37f"),
    rating: 4.8,
    reviewCount: 445,
    stock: 51,
    featured: true,
    badge: "Bestseller",
    collection: "chanel-wardrobe",
  },
  {
    id: "dg-005",
    slug: "chanel-gabrielle-essence",
    name: "Gabrielle Essence",
    brand: "Chanel",
    house: "designer",
    category: "Floral",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "Four white flowers — jasmine, ylang-ylang, orange blossom and tuberose — turned up to golden intensity.",
    story:
      "Named for the woman before the legend, Gabrielle Essence is Chanel's solar bouquet: radiant, honeyed and unmistakably modern.",
    notes: {
      top: ["Mandarin", "Blackcurrant"],
      heart: ["Jasmine", "Ylang-Ylang", "Orange Blossom", "Tuberose"],
      base: ["Sandalwood", "Musk", "Vanilla"],
    },
    sizes: [
      { ml: 50, price: 105, compareAt: 130 },
      { ml: 100, price: 138, compareAt: 170 },
    ],
    image: u("photo-1563170351-be82bc888aa4"),
    hoverImage: u("photo-1563170351-be82bc888aa4"),
    rating: 4.6,
    reviewCount: 194,
    stock: 27,
    collection: "chanel-wardrobe",
  },

  // ─── Designer Classics ───
  {
    id: "dg-101",
    slug: "versace-eros",
    name: "Eros",
    brand: "Versace",
    house: "designer",
    category: "Fresh",
    gender: "Men",
    concentration: "Eau de Toilette",
    description:
      "Mint, green apple and vanilla in Versace's turquoise icon — young, bold and impossible to ignore.",
    story:
      "Named for the god of love, Eros weaponises freshness: an icy mint opening that melts into tonka warmth. A modern club classic.",
    notes: {
      top: ["Mint", "Green Apple", "Lemon"],
      heart: ["Tonka", "Geranium", "Ambroxan"],
      base: ["Vanilla", "Vetiver", "Oakmoss", "Cedar"],
    },
    sizes: [
      { ml: 100, price: 59, compareAt: 96 },
      { ml: 200, price: 89, compareAt: 132 },
    ],
    image: u("photo-1587017539504-67cfbddac569"),
    hoverImage: u("photo-1587017539504-67cfbddac569"),
    rating: 4.6,
    reviewCount: 441,
    stock: 67,
    featured: true,
    badge: "Bestseller",
    collection: "designer-classics",
  },
  {
    id: "dg-102",
    slug: "miss-dior-edp",
    name: "Miss Dior Eau de Parfum",
    brand: "Dior",
    house: "designer",
    category: "Floral",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "A couture rose wrapped in lily-of-the-valley and warm woods — Dior's love letter in a bow-topped flacon.",
    story:
      "Christian Dior created Miss Dior alongside his very first collection in 1947. Today's centifolia-rose composition keeps that spirit of youthful, tailored romance.",
    notes: {
      top: ["Iris", "Peony", "Bergamot"],
      heart: ["Centifolia Rose", "Lily-of-the-Valley", "Apricot"],
      base: ["Musk", "Vanilla", "Tonka", "Sandalwood"],
    },
    sizes: [
      { ml: 50, price: 99, compareAt: 125 },
      { ml: 100, price: 132, compareAt: 168 },
    ],
    image: u("photo-1458538977777-0549b2370168"),
    hoverImage: u("photo-1458538977777-0549b2370168"),
    rating: 4.7,
    reviewCount: 358,
    stock: 38,
    featured: true,
    collection: "designer-classics",
  },
  {
    id: "dg-103",
    slug: "dg-the-one",
    name: "The One",
    brand: "Dolce & Gabbana",
    house: "designer",
    category: "Oriental",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "A golden oriental floral — peach, lily and vanilla with Mediterranean warmth. Glamour you can wear daily.",
    story:
      "Built around the idea of a screen goddess off-duty, The One pairs luminous fruit with a plush amber base — Italian glamour, bottled.",
    notes: {
      top: ["Bergamot", "Mandarin", "Peach", "Litchi"],
      heart: ["Madonna Lily", "Muguet", "Jasmine"],
      base: ["Vanilla", "Amber", "Vetiver", "Musk"],
    },
    sizes: [{ ml: 75, price: 88, compareAt: 125 }],
    image: u("photo-1616949755610-8c9bbc08f138"),
    hoverImage: u("photo-1616949755610-8c9bbc08f138"),
    rating: 4.6,
    reviewCount: 231,
    stock: 33,
    collection: "designer-classics",
  },
  {
    id: "dg-104",
    slug: "armani-acqua-di-gio",
    name: "Acqua di Giò Pour Homme",
    brand: "Giorgio Armani",
    house: "designer",
    category: "Fresh",
    gender: "Men",
    concentration: "Eau de Toilette",
    description:
      "The aquatic that changed men's perfumery — sea breeze, citrus and mineral woods, timeless since 1996.",
    story:
      "Inspired by a holiday on Pantelleria, Acqua di Giò captured the Mediterranean so perfectly it became the best-selling men's fragrance in the world for years running.",
    notes: {
      top: ["Bergamot", "Neroli", "Green Tangerine"],
      heart: ["Marine Notes", "Jasmine", "Rosemary"],
      base: ["White Musk", "Cedar", "Patchouli"],
    },
    sizes: [
      { ml: 75, price: 68, compareAt: 95 },
      { ml: 125, price: 92, compareAt: 125 },
    ],
    image: u("photo-1619994403073-2cec844b8e63"),
    hoverImage: u("photo-1619994403073-2cec844b8e63"),
    rating: 4.7,
    reviewCount: 389,
    stock: 58,
    featured: true,
    collection: "designer-classics",
  },
  {
    id: "dg-105",
    slug: "ysl-black-opium",
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    house: "designer",
    category: "Gourmand",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "The coffee-and-vanilla shot of adrenaline in a glittering black flacon — YSL's modern rock icon.",
    story:
      "Black Opium reimagined the legendary Opium for a new generation: a jolt of black coffee over white flowers and vanilla, made for the night.",
    notes: {
      top: ["Pink Pepper", "Orange Blossom", "Pear"],
      heart: ["Coffee", "Jasmine"],
      base: ["Vanilla", "Patchouli", "Cedar"],
    },
    sizes: [
      { ml: 50, price: 92, compareAt: 118 },
      { ml: 90, price: 118, compareAt: 150 },
    ],
    image: u("photo-1600612253971-422e7f7faeb6"),
    hoverImage: u("photo-1600612253971-422e7f7faeb6"),
    rating: 4.7,
    reviewCount: 412,
    stock: 44,
    collection: "designer-classics",
  },
  {
    id: "dg-106",
    slug: "lancome-la-vie-est-belle",
    name: "La Vie Est Belle",
    brand: "Lancôme",
    house: "designer",
    category: "Gourmand",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "The iris gourmand that taught the world to smile — praline, iris and blooming jasmine.",
    story:
      "Three of France's greatest noses spent three years perfecting this declaration of joy. It remains one of the most worn fragrances on earth.",
    notes: {
      top: ["Blackcurrant", "Pear"],
      heart: ["Iris", "Jasmine", "Orange Blossom"],
      base: ["Praline", "Vanilla", "Patchouli", "Tonka"],
    },
    sizes: [
      { ml: 50, price: 88, compareAt: 108 },
      { ml: 100, price: 112, compareAt: 135 },
    ],
    image: u("photo-1613521140785-e85e427f8002"),
    hoverImage: u("photo-1613521140785-e85e427f8002"),
    rating: 4.7,
    reviewCount: 486,
    stock: 4,
    featured: true,
    collection: "designer-classics",
  },
  {
    id: "dg-107",
    slug: "armani-sun-di-gioia",
    name: "Sun di Gioia",
    brand: "Giorgio Armani",
    house: "designer",
    category: "Floral",
    gender: "Women",
    concentration: "Eau de Parfum",
    description:
      "Armani's discontinued solar gem — ylang, jasmine and warm vanilla like skin after a day at the beach. While our stock lasts.",
    story:
      "Part of the di Gioia trilogy celebrating the Mediterranean, Sun di Gioia was quietly discontinued — making remaining bottles a genuine collector's find.",
    notes: {
      top: ["Bergamot", "Sea Breeze Accord"],
      heart: ["Ylang-Ylang", "Jasmine Sambac"],
      base: ["Vanilla", "Benzoin", "Musk"],
    },
    sizes: [{ ml: 100, price: 119, compareAt: 150 }],
    image: u("photo-1547887537-6158d64c35b3"),
    hoverImage: u("photo-1547887537-6158d64c35b3"),
    rating: 4.6,
    reviewCount: 87,
    stock: 6,
    badge: "Limited",
    collection: "niche-rare",
  },
  {
    id: "dg-108",
    slug: "prada-lhomme-intense",
    name: "L'Homme Intense",
    brand: "Prada",
    house: "designer",
    category: "Oriental",
    gender: "Men",
    concentration: "Eau de Parfum",
    description:
      "Prada's iris and amber signature, deepened — tonka, leather and patchouli in a jet-black flacon.",
    story:
      "L'Homme Intense takes the house's tailored iris and lines it in leather and amber — quiet luxury with real presence after dark.",
    notes: {
      top: ["Iris", "Neroli"],
      heart: ["Amber", "Tonka Bean"],
      base: ["Leather", "Patchouli", "Sandalwood"],
    },
    sizes: [{ ml: 100, price: 105, compareAt: 136 }],
    image: u("photo-1610461888750-10bfc601b874"),
    hoverImage: u("photo-1610461888750-10bfc601b874"),
    rating: 4.6,
    reviewCount: 176,
    stock: 29,
    collection: "designer-classics",
  },
  {
    id: "dg-109",
    slug: "miu-miu-leau-rosee",
    name: "L'Eau Rosée",
    brand: "Miu Miu",
    house: "designer",
    category: "Fresh",
    gender: "Women",
    concentration: "Eau de Toilette",
    description:
      "Lily-of-the-valley and blackcurrant in the matelassé bottle — a fresh floral with genuine charm.",
    story:
      "Miu Miu's rosy flanker trades the original's green bite for a dewy, musky softness — spring in the quilted flacon collectors adore.",
    notes: {
      top: ["Blackcurrant", "Cassis Buds"],
      heart: ["Lily-of-the-Valley", "Rose"],
      base: ["White Musk", "Akigalawood"],
    },
    sizes: [{ ml: 100, price: 98, compareAt: 130 }],
    image: u("photo-1557170334-a9632e77c6e4"),
    hoverImage: u("photo-1557170334-a9632e77c6e4"),
    rating: 4.5,
    reviewCount: 143,
    stock: 22,
    badge: "New Arrival",
    collection: "designer-classics",
  },

  // ─── Arabian & Oud (unbranded photography — no label contradictions) ───
  {
    id: "dg-201",
    slug: "lattafa-khamrah",
    name: "Khamrah",
    brand: "Lattafa",
    house: "arabian",
    category: "Gourmand",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    description:
      "The Arabian gourmand phenomenon — cinnamon, dates and praline in a rich golden pour.",
    story:
      "Proof that greatness need not cost a fortune, Khamrah has taken the fragrance world by storm with its boozy date-and-praline warmth — an ode to Arabian hospitality.",
    notes: {
      top: ["Cinnamon", "Nutmeg", "Bergamot"],
      heart: ["Dates", "Praline", "Tuberose"],
      base: ["Vanilla", "Tonka", "Benzoin", "Myrrh"],
    },
    sizes: [{ ml: 100, price: 34, compareAt: 45 }],
    image: u("photo-1588405748880-12d1d2a59f75"),
    hoverImage: u("photo-1588405748880-12d1d2a59f75"),
    rating: 4.6,
    reviewCount: 467,
    stock: 88,
    featured: true,
    badge: "Bestseller",
    collection: "arabian-oud",
  },
  {
    id: "dg-202",
    slug: "ajmal-dahn-al-oudh",
    name: "Dahn Al Oudh Attar",
    brand: "Ajmal",
    house: "arabian",
    category: "Oud",
    gender: "Unisex",
    concentration: "Attar Oil",
    description:
      "Pure oud oil in the old tradition — alcohol-free, applied by the drop, alive on skin for a full day.",
    story:
      "Ajmal has distilled agarwood for over seven decades. Dahn Al Oudh is the house's traditional attar: dense, smoky and meditative, worn on the wrist as it has been for centuries.",
    notes: {
      top: ["Agarwood Smoke"],
      heart: ["Aged Oud", "Leather"],
      base: ["Amber", "Animalic Musk"],
    },
    sizes: [
      { ml: 3, price: 79, compareAt: 95 },
      { ml: 6, price: 139, compareAt: 168 },
    ],
    image: u("photo-1608571423902-eed4a5ad8108"),
    hoverImage: u("photo-1608571423902-eed4a5ad8108"),
    rating: 4.8,
    reviewCount: 156,
    stock: 19,
    featured: true,
    badge: "Exclusive",
    collection: "arabian-oud",
  },
  {
    id: "dg-203",
    slug: "swiss-arabian-shaghaf-oud",
    name: "Shaghaf Oud",
    brand: "Swiss Arabian",
    house: "arabian",
    category: "Oud",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    description:
      "Sweet saffron cream over genuine oud — the beloved classic from Dubai's oldest perfume house.",
    story:
      "From the first perfume house registered in the UAE, Shaghaf Oud ('passion for oud') bridges heritage and gourmand modernity with remarkable grace.",
    notes: {
      top: ["Saffron", "Caramel"],
      heart: ["Oud", "Rose"],
      base: ["Amber", "Musk", "Sandalwood"],
    },
    sizes: [{ ml: 75, price: 55, compareAt: 70 }],
    image: u("photo-1622618991746-fe6004db3a47"),
    hoverImage: u("photo-1622618991746-fe6004db3a47"),
    rating: 4.5,
    reviewCount: 203,
    stock: 64,
    collection: "arabian-oud",
  },

  // ─── Niche & Rare Finds ───
  {
    id: "dg-301",
    slug: "mfk-baccarat-rouge-540",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    house: "niche",
    category: "Oriental",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    description:
      "Saffron, jasmine and ambergris fused into the most recognisable scent trail of the modern era.",
    story:
      "Born from a collaboration with Baccarat crystal for its 250th anniversary, this luminous amber has become a phenomenon — a scent people stop strangers on the street to ask about.",
    notes: {
      top: ["Saffron", "Jasmine"],
      heart: ["Amberwood", "Ambergris"],
      base: ["Fir Resin", "Cedar"],
    },
    sizes: [
      { ml: 70, price: 299, compareAt: 325 },
      { ml: 200, price: 585, compareAt: 625 },
    ],
    image: u("photo-1590736704728-f4730bb30770"),
    hoverImage: u("photo-1590736704728-f4730bb30770"),
    rating: 4.9,
    reviewCount: 523,
    stock: 22,
    featured: true,
    badge: "Bestseller",
    collection: "niche-rare",
  },
  {
    id: "dg-302",
    slug: "discovery-sample-set",
    name: "The Vault Discovery Set",
    brand: "Dubai Gallery Curated",
    house: "niche",
    category: "Oriental",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    description:
      "Eight hand-decanted 2 ml sprays of our current best sellers — find your signature before committing to a full bottle.",
    story:
      "Every set is decanted in-store from the same authentic bottles on our shelves, labeled by hand, and updated each season. Includes a $10 credit toward any full bottle.",
    notes: {
      top: ["Eight 2 ml sprays"],
      heart: ["Designer, niche & Arabian picks"],
      base: ["$10 full-bottle credit included"],
    },
    sizes: [{ ml: 16, price: 35 }],
    image: u("photo-1602928321679-560bb453f190"),
    hoverImage: u("photo-1602928321679-560bb453f190"),
    rating: 4.8,
    reviewCount: 214,
    stock: 120,
    featured: true,
    badge: "Exclusive",
    collection: "niche-rare",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelated(product: Product, count = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.collection === product.collection)
    )
    .slice(0, count);
}

export function getCollection(slug: string): CollectionInfo | undefined {
  return collections.find((c) => c.slug === slug);
}

export const categories = [
  "Oud",
  "Floral",
  "Fresh",
  "Oriental",
  "Woody",
  "Musk",
  "Citrus",
  "Gourmand",
] as const;

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
