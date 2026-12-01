// Explore copy, from the clickable prototype screens 08 to 13 where it has words.
// Lines marked "New" aren't in the prototype (approved by Alyssa, Nov 17).

export const exploreCopy = {
  title: 'Explore',
  intro: 'Products, ingredients, and guides, explained.',
  eyebrow: 'Hair care · Skin care · Makeup · Body care',
  notifications: 'Notifications',
  forYouEyebrow: 'For you',
  forYouPrompt: 'Take the quiz to explore guidance that starts from what you selected.',
  // Dec 1 blend: Sephora's Shop tab rows
  continueTitle: 'Continue exploring',
  featuredTitle: 'Featured',
  featured: {
    quiz: 'Take the guidance quiz',
    ingredients: 'Ingredient lookup',
    scan: 'Scan a product',
    label: 'How to read a product label',
    shades: 'Finding your shade',
    fragranceFree: 'Fragrance-free picks',
  },
  searchLabel: 'Search',
  searchPlaceholder: 'Search products, ingredients, topics',
  shortcuts: { guidance: 'Guidance', products: 'Products', ingredients: 'Ingredients', education: 'Education' },
  guidanceTitle: 'Start from your guidance',
  guidanceBody: 'Browse products and topics filtered by your guidance.',
  usingDetails: 'Using your details:',
  startExploring: 'Start exploring',
  // New: for people who haven't taken the quiz yet
  noGuidance: 'Take the quiz so Explore can start from what you selected.',
  takeQuiz: 'Take the quiz',
  scan: 'Scan a product',
  // New: the short label on the button beside search
  scanShort: 'Scan',
  // From the Sephora app reference
  allCategories: 'All categories',
  // New
  searchResults: (count: number, query: string) => `${count} ${count === 1 ? 'result' : 'results'} for “${query}”`,
  noResults: 'Nothing matches that yet. Try a product type, a brand or an ingredient.',
  productsHeading: 'Products',
  ingredientsHeading: 'Ingredients',
  articlesHeading: 'Education',
};

// Search page (Dec 1 blend: Sephora's and Ulta's search screens)
export const searchCopy = {
  label: 'Search Cuidance',
  placeholder: 'Search Cuidance',
  cancel: 'Cancel',
  scanTitle: 'Scan a product',
  scanBody: 'See ingredient notes and how it may fit you',
  viewedTitle: 'Recently viewed',
  recentTitle: 'Recent searches',
  clearAll: 'Clear all',
  remove: (q: string) => `Remove ${q}`,
  trendingTitle: 'Trending in Cuidance',
  // Topics people explore often in the beta's guides and products, each tagged with where it lives
  trending: [
    { term: 'Lip oil', area: 'Makeup' },
    { term: 'Shampoo', area: 'Hair care' },
    { term: 'Glycerin', area: 'Ingredients' },
    { term: 'Sunscreen', area: 'Skin care' },
  ],
};

export const productsCopy = {
  title: 'Products',
  forYou: 'For you',
  all: 'All',
  // New: the prototype says "products that match your quiz answers"; this matches care areas only, so it says that
  forYouNote: 'Products in the care areas you picked.',
  forYouEmpty: 'Take the quiz to see products for the care areas you pick.',
  categoryEmpty: 'No products in this category yet.',
  viewProduct: 'View product',
  // Dec 1 blend: Ulta's filter row and grid
  myAreas: 'My care areas',
  fragranceFree: 'Fragrance-free',
  count: (n: number) => (n === 1 ? '1 product' : `${n} products`),
  sortLabel: 'Sort:',
  sorts: { relevant: 'Relevant', fit: 'Best fit', all: 'All' },
  sortMenu: 'Sort products',
  shades: 'Has shades',
};

export const productCopy = {
  notFoundTitle: 'Product not found',
  notFoundBody: 'This product is not in Cuidance yet.',
  searchInstead: 'Search instead',
  // New
  sizeLabel: 'Size',
  typeLabel: 'Type',
  keyTitle: 'Ingredients with notes',
  keyHelper: 'Ingredients on this label that Cuidance has a reviewed note for.',
  allTitle: 'Full ingredient list',
  show: 'Show full list',
  hide: 'Hide full list',
  mayContain: 'May contain, depending on shade:',
  listNote: 'As listed by the retailer. Ingredient lists can change, so check the package too.',
  // From docs/quiz-outcomes/10-every-skin-tone.md, ST-03
  shadeNote: 'Every depth has a range of undertones, from pink or red to golden, neutral and olive. Compare depth first, then color direction.',
  // New
  shadePick: 'Choose your own shade at the store. This link opens the product, not a shade.',
  whereTitle: 'Where to buy',
  // New
  whereNote: 'Cuidance doesn’t sell products or earn from these links. Stock and prices change, so check the store.',
  viewAt: (store: string) => `View at ${store}`,
  searchAt: (store: string) => `Search at ${store}`,
  // From the clickable prototype, screen 11
  infoOnly: 'Informational only. Not medical advice. Talk to a professional about skin concerns.',
  // Dec 1 blend (Sephora, Ulta and Morphe product pages). Field names follow the Admin Web Product Library
  screenTitle: 'Product information',
  sections: ['Top', 'Highlights', 'Ingredients', 'Fit', 'Similar'],
  fitTitle: 'Why it may fit you',
  fitIntro: 'Based on the care areas you picked and what the label says.',
  fitEdit: 'Update what you shared',
  highlightsTitle: 'Highlights',
  highlightsSource: 'From the brand’s website',
  aboutTitle: 'About the product',
  whatItIs: 'What it is:',
  detailsTitle: 'Details',
  shadesTitle: 'Shades',
  shadeCount: (n: number) => `${n} shades`,
  shadeTap: 'Tap a shade to see its name and undertone.',
  shadeSwatchNote: 'Swatch colors are approximate and show depth only. Try shades on in person, in daylight if you can.',
  shadeSource: 'Shade list from the brand’s website',
  detailsIntro: 'Shade names and undertones, so you can narrow down before you try one on.',
  whyLoveTitle: 'Why you’ll love it',
  seeIngredients: 'See all ingredients',
  keyIngredientsTitle: 'Key ingredients',
  howToTitle: 'How to apply',
  safetyTitle: 'Safety note',
  relatedTitle: 'Related guidance',
  noteRow: 'Ingredient notes',
  noteCount: (n: number) => (n === 1 ? '1 to know' : `${n} to know`),
  similarTitle: 'Similar items for you',
  trust: [
    { icon: 'check', title: 'Brand-checked', body: 'Details come from the brand’s own website.' },
    { icon: 'flask', title: 'Ingredient notes', body: 'What to know before you buy, in plain words.' },
    { icon: 'shield', title: 'Not sponsored', body: 'Guidance here isn’t paid for by brands.' },
  ] as const,
  brandLink: (brand: string) => `${brand}, opens the brand’s website`,
};

export const ingredientsCopy = {
  title: 'Ingredient lookup',
  heading: 'What’s in it?',
  intro: 'Look up an ingredient to see what it does and how it relates to your guidance.',
  inputLabel: 'Ingredient name',
  inputPlaceholder: 'Try glycerin or dimethicone',
  disclaimer: 'Ingredient information is for learning only and is not medical advice.',
  // New
  withNotes: 'Ingredients with reviewed notes',
  allLetters: 'All',
  resultTitle: 'Ingredient results',
  commonlyUsed: 'Commonly used for',
  noNote: 'Cuidance doesn’t have a reviewed note for this ingredient yet.',
  foundIn: (count: number) => `Found in ${count} ${count === 1 ? 'product' : 'products'}`,
  notFoundTitle: 'Ingredient not found',
  notFoundBody: 'No product in Cuidance lists this ingredient yet.',
  infoOnly: 'Informational only. Not medical advice. Talk to a professional about skin concerns.',
};

export const educationCopy = {
  fromAdminNote: 'This is a summary. The full article is still being written and reviewed.',
  byLine: (source: string) => `From ${source}`,
  featured: 'Featured',
  title: 'Education',
  intro: 'Search articles, how-to guides, and explainers',
  searchPlaceholder: 'Try labels or shades',
  all: 'All',
  kinds: ['All', 'Articles', 'How-to guides', 'Explainers'],
  readTime: (minutes?: number) => (minutes ? `${minutes} min read` : 'Short summary'),
  sourcesTitle: 'Sources',
  notFoundTitle: 'Article not found',
  notFoundBody: 'This article may have moved.',
  backToEducation: 'Back to Education',
};

// Tile art for the Explore grid. Alyssa's arch set covers the care areas; her ChatGPT scenes
// (Nov 17) cover fragrance, tools, ingredients and education
export const exploreArt: Record<string, number> = {
  makeup: require('@/assets/art-library/area-makeup.png'),
  skin: require('@/assets/art-library/area-skin.png'),
  hair: require('@/assets/art-library/area-hair.png'),
  fragrance: require('@/assets/art-library/type-fragrance.webp'),
  body: require('@/assets/art-library/area-body.png'),
  tools: require('@/assets/art-library/explore-tools.webp'),
  ingredients: require('@/assets/art-library/explore-ingredients.webp'),
  education: require('@/assets/art-library/explore-education.webp'),
};

// Scan, from the clickable prototype screens 08B and 08C. lines marked "New" aren't in the prototype
export const scanCopy = {
  resultTitle: 'Scan result',
  foundEyebrow: 'Found it',
  title: 'Scan a product',
  aim: 'Point at barcode',
  intro: 'Scan while you shop or at home to look up ingredient and product notes.',
  // New
  permissionTitle: 'Camera access',
  permissionBody: 'Cuidance uses the camera only to read barcodes. Nothing is recorded or saved.',
  allowCamera: 'Allow camera',
  deniedBody: 'Camera access is turned off. You can turn it on in your phone’s settings, or type the barcode instead.',
  orType: 'Or type the barcode',
  barcodeLabel: 'Barcode number',
  barcodeHelper: 'The 8 to 14 digits under the barcode.',
  barcodeError: 'Enter the 8 to 14 digits under the barcode.',
  lookUp: 'Look up',
  looking: 'Looking up that barcode',
  // From prototype screen 08C
  notFoundTitle: 'Product not found',
  notFoundBody: 'This product is not in Cuidance yet.',
  searchInstead: 'Search instead',
  scanAgain: 'Scan again',
  addManually: 'Add manually',
  // From prototype screen 08C
  notFoundAddBody: 'You can add it manually so it can be reviewed before appearing in the app.',
  enterManually: 'Enter product manually',
  notFoundArt: require('@/assets/art-library/explore-not-found.webp'),
  // New: for products found in Open Beauty Facts but not in Cuidance
  openTitle: 'Found in Open Beauty Facts',
  openBody: 'This product isn’t in Cuidance yet, so these details come from Open Beauty Facts, a free product database anyone can edit. Check the package too.',
  // Add a product, from prototype screen 08D
  addTitle: 'Add a product manually',
  addIntro: 'Tell us what it is and Cuidance will look for ingredient and product notes.',
  nameLabel: 'Product name',
  brandLabel: 'Brand',
  // New: the prototype says "Ingredient list or photo (optional)"; photo upload isn't built yet
  ingredientsLabel: 'Ingredient list (optional)',
  ingredientsHelper: 'Copy it from the package if you have it.',
  reviewNote: 'Manual product entries go to admin review before they appear publicly.',
  addButton: 'Add product',
  // From the prototype's toast after adding
  added: 'Product added. Cuidance will look for notes.',
  // New
  nameRequired: 'Enter the product name.',
  brandRequired: 'Enter the brand.',
  barcodeNote: (code: string) => `Barcode ${code}`,
  openCredit: 'Product data: Open Beauty Facts, Open Database License',
  openCreditUrl: 'https://world.openbeautyfacts.org',
  noIngredients: 'No ingredient list on file for this product.',
  ingredientsTitle: 'Ingredients',
  sizeLabel: 'Size',
};

// New: a department's landing page (Nov 17), modeled on Ulta's and Sephora's category pages
export const departmentCopy = {
  // Dec 1 blend: Ulta's drill-down list
  exploreBy: 'Explore by',
  ingredientLookup: 'Ingredient lookup',
  heroCount: (n: number) => (n === 1 ? '1 product, with notes on what may fit you' : `${n} products, with notes on what may fit you`),
  // Dec 1: "See all", not "Shop all": Cuidance isn't a store
  shopAll: (department: string) => `See all ${department.toLowerCase()}`,
  seeAll: 'See all',
  seeAllIn: (category: string) => `See all ${category.toLowerCase()}`,
  more: 'More',
  count: (n: number) => (n === 1 ? '1 product' : `${n} products`),
  notFoundTitle: 'Category not found',
  notFoundBody: 'This category may have moved.',
  backToExplore: 'Back to Explore',
};
