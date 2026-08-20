const { connectToDatabase, getDb } = require('./db');

// Adds new categories and products without touching existing data.
// Safe to re-run: skips any category/product that already exists by name.

const categoryProducts = {
  'Wardrobes': [
    { name: 'Nordic 3-Door Wardrobe', description: 'Solid pine 3-door wardrobe with hanging rail and shelves.', price: 649.99 },
    { name: 'Sliding Door Wardrobe', description: 'Space-saving wardrobe with two soft-close sliding doors.', price: 799.99 },
    { name: 'Compact 2-Door Wardrobe', description: 'Slim 2-door wardrobe, ideal for smaller bedrooms.', price: 399.99 },
    { name: 'Walk-In Wardrobe System', description: 'Modular walk-in wardrobe system with shelves and drawers.', price: 1499.99 },
    { name: 'Mirrored Wardrobe', description: '3-door wardrobe with a full-length mirrored center panel.', price: 899.99 },
  ],
  'Bookshelves': [
    { name: '5-Tier Ladder Bookshelf', description: 'Leaning ladder-style bookshelf in natural oak finish.', price: 179.99 },
    { name: 'Industrial Pipe Bookshelf', description: 'Reclaimed wood shelves on a black iron pipe frame.', price: 229.99 },
    { name: 'Corner Bookshelf', description: '4-tier corner bookshelf that fits neatly into any nook.', price: 149.99 },
    { name: 'Modular Cube Bookshelf', description: '9-cube modular storage bookshelf in white oak.', price: 259.99 },
    { name: 'Wall-Mounted Floating Shelves (Set of 3)', description: 'Set of three floating shelves in walnut veneer.', price: 89.99 },
  ],
  'Office Desks': [
    { name: 'Executive L-Shaped Desk', description: 'Spacious L-shaped desk with built-in storage drawers.', price: 549.99 },
    { name: 'Standing Desk (Electric)', description: 'Height-adjustable electric standing desk with memory presets.', price: 429.99 },
    { name: 'Compact Writing Desk', description: 'Minimalist writing desk, perfect for small home offices.', price: 189.99 },
    { name: 'Glass-Top Office Desk', description: 'Tempered glass-top desk with a brushed steel frame.', price: 349.99 },
    { name: 'Minimalist Corner Desk', description: 'Space-efficient corner desk in matte white finish.', price: 259.99 },
  ],
  'TV Stands': [
    { name: 'Walnut Media Console', description: 'Low-profile media console with cable management, walnut finish.', price: 329.99 },
    { name: 'Floating TV Unit', description: 'Wall-mounted floating TV unit with hidden storage.', price: 249.99 },
    { name: 'Industrial TV Stand', description: 'Metal-frame TV stand with reclaimed wood shelves.', price: 299.99 },
    { name: 'Scandinavian TV Console', description: 'Light oak TV console with sliding doors, fits up to 65" TVs.', price: 379.99 },
    { name: 'Compact TV Cabinet', description: 'Two-shelf TV cabinet suited for apartments and small rooms.', price: 199.99 },
  ],
  'Outdoor Furniture': [
    { name: 'Rattan Patio Sofa Set', description: '4-piece all-weather rattan sofa set with cushions.', price: 899.99 },
    { name: 'Teak Outdoor Dining Table', description: 'Weather-resistant solid teak dining table, seats six.', price: 649.99 },
    { name: 'Folding Garden Chairs (Set of 2)', description: 'Lightweight folding chairs for patios and balconies.', price: 129.99 },
    { name: 'Outdoor Sectional Sofa', description: 'L-shaped outdoor sectional with weatherproof cushions.', price: 1199.99 },
    { name: 'Hammock with Stand', description: 'Cotton rope hammock with a sturdy steel stand.', price: 199.99 },
  ],
  'Rugs': [
    { name: 'Persian-Style Area Rug', description: 'Machine-woven area rug with a classic Persian pattern.', price: 249.99 },
    { name: 'Shag Rug (5x8)', description: 'Soft plush shag rug, 5x8 ft, in cream.', price: 149.99 },
    { name: 'Jute Natural Fiber Rug', description: 'Eco-friendly woven jute rug with a textured finish.', price: 119.99 },
    { name: 'Modern Geometric Rug', description: 'Bold geometric-print rug for contemporary interiors.', price: 179.99 },
    { name: 'Outdoor Braided Rug', description: 'Durable braided rug rated for indoor or outdoor use.', price: 99.99 },
  ],
  'Lighting': [
    { name: 'Arc Floor Lamp', description: 'Overarching floor lamp with a marble base.', price: 159.99 },
    { name: 'Modern Pendant Light', description: 'Single-bulb pendant light with a matte black shade.', price: 129.99 },
    { name: 'Crystal Chandelier', description: '6-light crystal chandelier for dining rooms and entryways.', price: 499.99 },
    { name: 'Table Lamp Set (Pair)', description: 'Set of two ceramic table lamps with linen shades.', price: 89.99 },
    { name: 'LED Wall Sconce', description: 'Dimmable LED wall sconce with a brushed brass finish.', price: 69.99 },
  ],
  'Mirrors': [
    { name: 'Round Wall Mirror', description: 'Frameless round wall mirror, 32" diameter.', price: 119.99 },
    { name: 'Full-Length Standing Mirror', description: 'Freestanding full-length mirror with a wood frame.', price: 189.99 },
    { name: 'Sunburst Decorative Mirror', description: 'Metal sunburst mirror, a statement piece for any wall.', price: 149.99 },
    { name: 'Vanity Mirror with Lights', description: 'LED-lit vanity mirror with adjustable brightness.', price: 99.99 },
    { name: 'Rectangular Wall Mirror', description: 'Slim-framed rectangular mirror for hallways and bedrooms.', price: 79.99 },
  ],
  'Nightstands': [
    { name: 'Walnut Nightstand with Drawer', description: 'Single-drawer nightstand in solid walnut.', price: 129.99 },
    { name: 'Marble-Top Nightstand', description: 'Nightstand with a marble top and brass legs.', price: 179.99 },
    { name: 'Rattan Nightstand', description: 'Woven rattan nightstand with an open shelf.', price: 99.99 },
    { name: 'Modern 2-Drawer Nightstand', description: 'Two-drawer nightstand in matte white finish.', price: 149.99 },
    { name: 'Floating Nightstand', description: 'Wall-mounted floating nightstand, saves floor space.', price: 89.99 },
  ],
  'Dressers': [
    { name: '6-Drawer Dresser', description: 'Spacious 6-drawer dresser in natural oak.', price: 449.99 },
    { name: 'Mid-Century Dresser', description: 'Mid-century modern dresser with tapered wooden legs.', price: 529.99 },
    { name: 'Compact 4-Drawer Dresser', description: '4-drawer dresser suited for smaller bedrooms.', price: 299.99 },
    { name: 'Mirrored Dresser', description: '5-drawer dresser with a mirrored front finish.', price: 599.99 },
    { name: 'Scandinavian Dresser', description: 'Light wood dresser with minimalist brass handles.', price: 479.99 },
  ],
};

const imageUrlFor = (name) => `https://placehold.co/600x400?text=${encodeURIComponent(name).replace(/%20/g, '+')}`;

const run = async () => {
  await connectToDatabase();
  const db = getDb();

  let categoriesAdded = 0;
  let productsAdded = 0;

  for (const [categoryName, products] of Object.entries(categoryProducts)) {
    const existingCategory = await db.collection('categories').findOne({ name: categoryName });
    if (!existingCategory) {
      await db.collection('categories').insertOne({ name: categoryName });
      categoriesAdded++;
    }

    for (const product of products) {
      const existingProduct = await db.collection('products').findOne({ name: product.name, category: categoryName });
      if (existingProduct) {
        continue;
      }
      await db.collection('products').insertOne({
        ...product,
        imageUrl: imageUrlFor(product.name),
        category: categoryName,
      });
      productsAdded++;
    }
  }

  console.log(`Added ${categoriesAdded} new categories and ${productsAdded} new products.`);
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
