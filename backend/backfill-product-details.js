const { connectToDatabase, getDb } = require('./db');

// Adds a photo gallery and spec attributes to any product that doesn't have
// them yet. Safe to re-run: only fills in products missing this data, so it
// never overwrites attributes an admin has since edited by hand.

const pick = (pool, i) => pool[i % pool.length];

const dimensionsFor = (base, i) => {
  const w = base.w + (i % 3) * 4;
  const d = base.d + (i % 3) * 2;
  const h = base.h + (i % 3) * 3;
  return `${w}" W x ${d}" D x ${h}" H`;
};

const categoryAttributeBuilders = {
  'Sofas': (i) => [
    { key: 'Material', value: pick(['Linen Fabric', 'Top-Grain Leather', 'Boucle Fabric', 'Velvet', 'Performance Fabric'], i) },
    { key: 'Seating Capacity', value: pick(['2 Seats', '3 Seats', '3 Seats (Sectional)'], i) },
    { key: 'Frame Material', value: pick(['Kiln-Dried Hardwood', 'Engineered Wood', 'Solid Pine'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 78, d: 34, h: 33 }, i) },
  ],
  'Tables': (i) => [
    { key: 'Material', value: pick(['Solid Oak', 'Marble & Brass', 'Walnut Veneer', 'Tempered Glass & Steel'], i) },
    { key: 'Shape', value: pick(['Rectangular', 'Round', 'Oval'], i) },
    { key: 'Seating Capacity', value: pick(['Seats 4', 'Seats 6', 'N/A'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 60, d: 34, h: 18 }, i) },
  ],
  'Chairs': (i) => [
    { key: 'Material', value: pick(['Upholstered Fabric', 'Genuine Leather', 'Velvet', 'Solid Wood'], i) },
    { key: 'Weight Capacity', value: pick(['250 lbs', '300 lbs', '275 lbs'], i) },
    { key: 'Assembly Required', value: pick(['Yes', 'No'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 28, d: 30, h: 34 }, i) },
  ],
  'Beds': (i) => [
    { key: 'Size', value: pick(['Queen', 'King', 'Full'], i) },
    { key: 'Frame Material', value: pick(['Solid Wood', 'Upholstered Frame', 'Metal Frame'], i) },
    { key: 'Mattress Included', value: 'No' },
    { key: 'Dimensions', value: dimensionsFor({ w: 64, d: 84, h: 45 }, i) },
  ],
  'Wardrobes': (i) => [
    { key: 'Material', value: pick(['Solid Pine', 'Engineered Wood', 'MDF with Veneer'], i) },
    { key: 'Number of Doors', value: pick(['2 Doors', '3 Doors', 'Sliding (2 Doors)'], i) },
    { key: 'Assembly Required', value: 'Yes' },
    { key: 'Dimensions', value: dimensionsFor({ w: 48, d: 22, h: 72 }, i) },
  ],
  'Bookshelves': (i) => [
    { key: 'Material', value: pick(['Natural Oak', 'Reclaimed Wood', 'Powder-Coated Steel & Wood', 'White Oak'], i) },
    { key: 'Number of Shelves', value: pick(['5', '4', '9 Cubes', '3'], i) },
    { key: 'Weight Capacity per Shelf', value: pick(['30 lbs', '40 lbs', '25 lbs'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 30, d: 12, h: 60 }, i) },
  ],
  'Office Desks': (i) => [
    { key: 'Material', value: pick(['Engineered Wood', 'Tempered Glass & Steel', 'Solid Wood', 'Laminate'], i) },
    { key: 'Cable Management', value: pick(['Built-in', 'None'], i) },
    { key: 'Weight Capacity', value: pick(['150 lbs', '200 lbs'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 48, d: 24, h: 30 }, i) },
  ],
  'TV Stands': (i) => [
    { key: 'Material', value: pick(['Walnut Veneer', 'Reclaimed Wood & Metal', 'Light Oak', 'MDF'], i) },
    { key: 'Max TV Size', value: pick(['55"', '65"', '75"'], i) },
    { key: 'Storage Type', value: pick(['Open Shelves', 'Sliding Doors', 'Drawers'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 55, d: 16, h: 20 }, i) },
  ],
  'Outdoor Furniture': (i) => [
    { key: 'Material', value: pick(['All-Weather Rattan', 'Solid Teak', 'Powder-Coated Aluminum'], i) },
    { key: 'Weather Resistance', value: 'Yes, UV & water resistant' },
    { key: 'Cushions Included', value: pick(['Yes', 'No'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 80, d: 32, h: 30 }, i) },
  ],
  'Rugs': (i) => [
    { key: 'Material', value: pick(['Wool Blend', 'Synthetic Shag', 'Natural Jute', 'Polypropylene'], i) },
    { key: 'Pile Height', value: pick(['Low Pile', 'Medium Pile', 'High Pile (Shag)'], i) },
    { key: 'Care Instructions', value: 'Spot clean, professional cleaning recommended' },
    { key: 'Size', value: pick(['5\' x 8\'', '6\' x 9\'', '4\' x 6\''], i) },
  ],
  'Lighting': (i) => [
    { key: 'Bulb Type', value: pick(['LED (included)', 'E26 (bulb not included)'], i) },
    { key: 'Dimmable', value: pick(['Yes', 'No'], i) },
    { key: 'Material', value: pick(['Metal & Marble', 'Brushed Brass', 'Ceramic & Linen', 'Iron'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 14, d: 14, h: 58 }, i) },
  ],
  'Mirrors': (i) => [
    { key: 'Frame Material', value: pick(['Solid Wood', 'Metal', 'Frameless'], i) },
    { key: 'Shape', value: pick(['Round', 'Rectangular', 'Sunburst', 'Oval'], i) },
    { key: 'Mounting Type', value: pick(['Wall-Mounted', 'Freestanding'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 24, d: 2, h: 32 }, i) },
  ],
  'Nightstands': (i) => [
    { key: 'Material', value: pick(['Solid Walnut', 'Marble & Brass', 'Woven Rattan', 'Engineered Wood'], i) },
    { key: 'Number of Drawers', value: pick(['1', '2', '0 (Open Shelf)'], i) },
    { key: 'Assembly Required', value: pick(['Yes', 'No'], i) },
    { key: 'Dimensions', value: dimensionsFor({ w: 20, d: 16, h: 24 }, i) },
  ],
  'Dressers': (i) => [
    { key: 'Material', value: pick(['Natural Oak', 'Mirrored Glass & Wood', 'Engineered Wood', 'Light Ash Wood'], i) },
    { key: 'Number of Drawers', value: pick(['6', '5', '4'], i) },
    { key: 'Assembly Required', value: 'Yes' },
    { key: 'Dimensions', value: dimensionsFor({ w: 58, d: 18, h: 32 }, i) },
  ],
};

const defaultAttributeBuilder = (i) => [
  { key: 'Material', value: pick(['Solid Wood', 'Engineered Wood', 'Metal & Wood'], i) },
  { key: 'Dimensions', value: dimensionsFor({ w: 30, d: 20, h: 30 }, i) },
];

const galleryFor = (name) => {
  const encoded = encodeURIComponent(name).replace(/%20/g, '+');
  return [
    `https://placehold.co/800x800/f5f5f5/1a1a2e?text=${encoded}+-+Front`,
    `https://placehold.co/800x800/e8e8f0/1a1a2e?text=${encoded}+-+Side`,
    `https://placehold.co/800x800/eef0e8/1a1a2e?text=${encoded}+-+Detail`,
  ];
};

const run = async () => {
  await connectToDatabase();
  const db = getDb();

  const products = await db.collection('products').find({}).sort({ category: 1, sortOrder: 1 }).toArray();
  const indexByCategory = {};
  let updated = 0;

  for (const product of products) {
    if (product.attributes && product.images) {
      continue;
    }

    const category = product.category || 'default';
    const i = indexByCategory[category] || 0;
    indexByCategory[category] = i + 1;

    const builder = categoryAttributeBuilders[category] || defaultAttributeBuilder;
    const update = {};
    if (!product.attributes) {
      update.attributes = builder(i);
    }
    if (!product.images) {
      update.images = galleryFor(product.name);
    }

    await db.collection('products').updateOne({ _id: product._id }, { $set: update });
    updated++;
  }

  console.log(`Backfilled details for ${updated} product(s).`);
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
