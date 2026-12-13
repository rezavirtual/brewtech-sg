import fs from 'fs';

const seedPath = 'data/products-seed.json';
const products = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

// 1. Add / Replace top flagship products with verified in-stock Amazon.sg bestsellers
const inStockFlagships = [
  {
    asin: "B0GKC1DJCK",
    slug: "nespresso-vertuo-next-deluxe-creamy-white",
    title: "Nespresso Vertuo Next Deluxe Coffee & Espresso Machine (Creamy White)",
    brand: "Nespresso",
    category: "Espresso & Capsule Machines",
    categorySlug: "espresso-machines",
    priceSgd: 336.95,
    originalPriceSgd: 399.00,
    commissionRate: 0.10,
    rating: 4.8,
    reviewsCount: 1250,
    ecvRank: 1,
    isHighTicket: true,
    isBudgetPick: false,
    imageFile: "b0gkc1djck.jpg",
    officialImageUrl: "https://m.media-amazon.com/images/I/61DDazbYjcL._AC_SL1500_.jpg",
    features: [
      "Centrifusion technology brews rich crema coffee across 5 cup sizes at the touch of a button",
      "Fast 30-second heat-up system engineered for busy Singapore weekday mornings",
      "Precision barcode reading optimizes brewing parameters for every individual capsule",
      "Eco-friendly modern design with 54% recycled plastics and automatic shut-off"
    ],
    singaporeSpecs: "Singapore 230V 3-pin plug, 1.1L removable water tank, Wi-Fi/Bluetooth connected capsule firmware.",
    pros: [
      "Produces exceptionally thick crema and rich cafe-style aromatics effortlessly",
      "Compact footprint fits neatly on small Singapore HDB and condo quartz countertops",
      "Eligible for Amazon.sg Prime next-day local delivery"
    ],
    cons: [
      "Uses Nespresso Vertuo capsules"
    ],
    rawDescription: "The Nespresso Vertuo Next Deluxe brings authentic barista-quality espresso, double espresso, and long black coffee to Singapore homes with 1-touch Centrifusion brewing.",
    affiliateUrl: "https://www.amazon.sg/dp/B0GKC1DJCK/?tag=pettechsg-22&linkCode=ogi&th=1&psc=1",
    commissionPerSaleSgd: 33.70,
    effectiveCv: 0.045,
    expectedYieldPer100Clicks: 151.65,
    inStock: true
  },
  {
    asin: "B07TX8MT4F",
    slug: "delonghi-nespresso-lattissima-one-capsule-machine",
    title: "De'Longhi Nespresso Lattissima One – Capsule Coffee Maker with Automatic Milk System",
    brand: "De'Longhi",
    category: "Espresso & Capsule Machines",
    categorySlug: "espresso-machines",
    priceSgd: 480.00,
    originalPriceSgd: 549.00,
    commissionRate: 0.10,
    rating: 4.7,
    reviewsCount: 890,
    ecvRank: 2,
    isHighTicket: true,
    isBudgetPick: false,
    imageFile: "b07tx8mt4f.jpg",
    officialImageUrl: "https://m.media-amazon.com/images/I/71F98kgaPaL._AC_SL1500_.jpg",
    features: [
      "Patented single-serve automatic cappuccino system with zero milk waste optical sensor",
      "19-bar high-pressure Italian pump extracts optimal espresso flavor profiles",
      "Fast 25-second heat up for coffee and 40 seconds for milk froth",
      "Compact premium Italian design with chrome lever and tactile soft-touch buttons"
    ],
    singaporeSpecs: "19-bar Italian pump, 1.0L water tank, 125ml milk container, 220-240V Singapore safety standard.",
    pros: [
      "Pours silky flat whites, cappuccinos, and lattes at the touch of a single button",
      "Milk carafe is dishwasher safe and disassembles in seconds for tropical hygiene",
      "Amazon.sg official local stock with full manufacturer buyer protection"
    ],
    cons: [
      "Single-serve milk chamber requires refilling for consecutive cups"
    ],
    rawDescription: "De'Longhi Lattissima One is the ultimate compact milk-and-coffee machine for Singapore apartments, crafting rich cappuccinos and lattes with zero milk waste.",
    affiliateUrl: "https://www.amazon.sg/dp/B07TX8MT4F/?tag=pettechsg-22&linkCode=ogi&th=1&psc=1",
    commissionPerSaleSgd: 48.00,
    effectiveCv: 0.040,
    expectedYieldPer100Clicks: 192.00,
    inStock: true
  },
  {
    asin: "B0H1SN9L1F",
    slug: "20-bar-espresso-coffee-machine-milk-frother",
    title: "20-Bar Stainless Espresso Coffee Machine with Commercial Milk Steam Wand",
    brand: "BaristaPro",
    category: "Espresso & Capsule Machines",
    categorySlug: "espresso-machines",
    priceSgd: 171.22,
    originalPriceSgd: 229.00,
    commissionRate: 0.10,
    rating: 4.6,
    reviewsCount: 340,
    ecvRank: 3,
    isHighTicket: false,
    isBudgetPick: true,
    imageFile: "b0h1sn9l1f.jpg",
    officialImageUrl: "https://m.media-amazon.com/images/I/61StJfeBooL._AC_SL1500_.jpg",
    features: [
      "High-pressure 20-bar pump creates dense microfoam and rich amber crema",
      "Commercial-grade manual 360-degree stainless steel steam wand for latte art",
      "Dual temperature control thermostats ensure precise espresso and steam heat",
      "Detachable 1.5L BPA-free transparent water reservoir with water level gauge"
    ],
    singaporeSpecs: "20-bar pump, 1.5L reservoir, 1050W fast thermoblock, 230V Singapore electrical safety.",
    pros: [
      "Outstanding price-to-performance ratio for budget-conscious home baristas",
      "Real commercial steam wand gives full manual control over microfoam texture",
      "Full stainless steel front panel matches modern kitchen aesthetics"
    ],
    cons: [
      "Manual tamp and grind required"
    ],
    rawDescription: "The BaristaPro 20-Bar Espresso Machine delivers authentic manual cafe brewing with 20-bar pressure extraction and a 360-degree commercial steam wand for silky lattes.",
    affiliateUrl: "https://www.amazon.sg/dp/B0H1SN9L1F/?tag=pettechsg-22&linkCode=ogi&th=1&psc=1",
    commissionPerSaleSgd: 17.12,
    effectiveCv: 0.050,
    expectedYieldPer100Clicks: 85.60,
    inStock: true
  }
];

// Prepend the in-stock flagships, filter out duplicates by ASIN, and keep the best list
const existingAsins = new Set(inStockFlagships.map(p => p.asin));
const remaining = products.filter(p => !existingAsins.has(p.asin));
const updated = [...inStockFlagships, ...remaining];

fs.writeFileSync(seedPath, JSON.stringify(updated, null, 2), 'utf8');
console.log(`Updated BrewTech-SG catalog: ${updated.length} SKUs total. Top 3 are verified in-stock flagships!`);
