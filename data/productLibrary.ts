// Product Library details, mirrored from the Admin Web (Cuidance_Admin shared/content/product-library.ts,
// Team 03, Nov 20, 2026). Same 33 product ids as data/products.ts. Each claim and ingredient comes from the
// brand page in url; descriptions are rewritten in Cuidance's voice. Change these in the admin first.
//
// howToUse, whyLove and shades are app fields the admin doesn't have yet (Dec 1 decision: Esme adds
// them). Until then they stay empty and their sections are hidden.

export type LibraryIngredient = { name: string; role: string; notes: string };
export type LibraryClaim = { text: string; source: string };
export type LibraryLink = { id: string; title: string; group: 'guide' | 'quiz' | 'edu' };
export type ShadeFamily = { family: string; shades: { name: string; undertone: string; isNew?: boolean }[] };
export type LibraryEntry = {
  description: string;
  url: string;
  ingredients: LibraryIngredient[];
  claims: LibraryClaim[];
  safety: string;
  links: LibraryLink[];
  howToUse?: string[];
  whyLove?: { title: string; body: string }[];
  shades?: ShadeFamily[];
};

export const productLibrary: Record<string, LibraryEntry> = {
  "elf-glow-reviver-lip-oil-stick": {
    "description": "A twist-up stick that's part lipstick, part lip oil. This shade gives buildable light pink color with gold shimmer and a soft shine.",
    "url": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick",
    "ingredients": [
      {
        "name": "Squalane",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Jojoba seed oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Mango seed butter",
        "role": "Emollient",
        "notes": "Confirmed in the brand's ingredient list."
      }
    ],
    "claims": [
      {
        "text": "Hydrates, smooths and softens lips",
        "source": "https://www.elfcosmetics.com/products/glow-reviver-lip-oil-stick"
      }
    ],
    "safety": "Contains fragrance.",
    "links": []
  },
  "essence-silky-blur-concealer": {
    "description": "A lightweight liquid concealer with buildable medium coverage and a soft matte finish. Its slanted, flat applicator is shaped for under the eyes.",
    "url": "https://essencemakeup.com/products/silky-blur-hydrating-longwear-concealer",
    "ingredients": [
      {
        "name": "Glycerin",
        "role": "Humectant",
        "notes": ""
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Squalane",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Sunflower seed oil",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Medium, buildable coverage",
        "source": "https://essencemakeup.com/products/silky-blur-hydrating-longwear-concealer"
      },
      {
        "text": "Waterproof and long-wearing",
        "source": "https://essencemakeup.com/products/silky-blur-hydrating-longwear-concealer"
      },
      {
        "text": "Vegan, paraben-free and silicone-free",
        "source": "https://essencemakeup.com/products/silky-blur-hydrating-longwear-concealer"
      }
    ],
    "safety": "Patch test first if your skin is sensitive. Shades vary.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "estee-lauder-double-wear": {
    "description": "A long-wear liquid foundation with buildable medium to full coverage and a natural matte finish. It's made to hold up to heat, humidity and sweat.",
    "url": "https://www.esteelauder.com/product/643/141225/product-catalog/makeup/face/foundation/double-wear/stay-in-place-longwear-matte-foundation",
    "ingredients": [
      {
        "name": "Niacinamide",
        "role": "Skin conditioning",
        "notes": ""
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Laminaria saccharina extract",
        "role": "Oil control",
        "notes": "Sugar kelp."
      },
      {
        "name": "Resveratrol",
        "role": "Antioxidant",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "36-hour wear that resists sweat, humidity and transfer",
        "source": "https://www.esteelauder.com/product/643/141225/product-catalog/makeup/face/foundation/double-wear/stay-in-place-longwear-matte-foundation"
      },
      {
        "text": "Oil-free, non-comedogenic and fragrance-free",
        "source": "https://www.esteelauder.com/product/643/141225/product-catalog/makeup/face/foundation/double-wear/stay-in-place-longwear-matte-foundation"
      },
      {
        "text": "70 shades",
        "source": "https://www.esteelauder.com/product/643/141225/product-catalog/makeup/face/foundation/double-wear/stay-in-place-longwear-matte-foundation"
      }
    ],
    "safety": "A foundation isn't enough sun protection by itself. Pair it with a sunscreen.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "hourglass-vanish-concealer": {
    "description": "A full-coverage liquid concealer with a natural finish for dark circles, redness and blemishes. The brand says it's waterproof and wears up to 16 hours.",
    "url": "https://www.hourglasscosmetics.com/products/vanish-airbrush-concealer",
    "ingredients": [
      {
        "name": "Licorice root, green tea (camellia) and rosemary extracts",
        "role": "Plant extracts",
        "notes": "Antioxidant extracts, confirmed in the brand's ingredient list."
      },
      {
        "name": "Squalane",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Centella asiatica extract",
        "role": "Soothing",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Waterproof and crease resistant",
        "source": "https://www.hourglasscosmetics.com/products/vanish-airbrush-concealer"
      },
      {
        "text": "Up to 16-hour wear",
        "source": "https://www.hourglasscosmetics.com/products/vanish-airbrush-concealer"
      }
    ],
    "safety": "Silicone-based formula with plant extracts, including chamomile and licorice. Patch test first if your skin is sensitive.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "loreal-infallible-setting-mist": {
    "description": "A setting spray misted over finished makeup to help it stay put and resist transfer, sweat and smudging.",
    "url": "https://www.lorealparisusa.com/products/makeup/face/makeup-primer/infallible-pro-spray-and-set-make-up-oil-free-setting-spray",
    "ingredients": [
      {
        "name": "VA/crotonates/vinyl neodecanoate copolymer",
        "role": "Film former",
        "notes": "Helps makeup hold."
      },
      {
        "name": "Alcohol denat.",
        "role": "Solvent",
        "notes": "First ingredient. Helps it dry fast."
      }
    ],
    "claims": [
      {
        "text": "Up to 36-hour transfer, sweat and smudge resistant wear",
        "source": "https://www.lorealparisusa.com/products/makeup/face/makeup-primer/infallible-pro-spray-and-set-make-up-oil-free-setting-spray"
      }
    ],
    "safety": "Contains alcohol and fragrance. Keep eyes and mouth closed and don't inhale the spray.",
    "links": []
  },
  "mac-studio-fix-fluid": {
    "description": "A long-wear liquid foundation with medium to full coverage, a soft matte finish and SPF 15. It's made to control oil and hold up to sweat and humidity.",
    "url": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control",
    "ingredients": [
      {
        "name": "Laminaria saccharina extract",
        "role": "Oil control",
        "notes": "Sugar kelp."
      },
      {
        "name": "Algae extract",
        "role": "Hydrating",
        "notes": "Red algae."
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Salicylic acid",
        "role": "Exfoliant (BHA)",
        "notes": "Small amount."
      }
    ],
    "claims": [
      {
        "text": "24-hour wear",
        "source": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control"
      },
      {
        "text": "Oil control",
        "source": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control"
      },
      {
        "text": "Non-comedogenic",
        "source": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control"
      },
      {
        "text": "SPF 15",
        "source": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control"
      }
    ],
    "safety": "SPF 15 in a foundation isn't enough sun protection by itself. Pair it with a sunscreen.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "milk-quick-sculpt-contour": {
    "description": "A creamy matte contour stick with no glitter. It's drawn under the cheekbones, along the jaw or nose, then blended in.",
    "url": "https://milkmakeup.com/products/quick-sculpt",
    "ingredients": [
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Ceramide NP",
        "role": "Barrier lipid",
        "notes": ""
      },
      {
        "name": "Jojoba seed oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Pomegranate flower extract",
        "role": "Plant extract",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Sculpts and hydrates",
        "source": "https://milkmakeup.com/products/quick-sculpt"
      },
      {
        "text": "Up to 8-hour wear",
        "source": "https://milkmakeup.com/products/quick-sculpt"
      }
    ],
    "safety": "No warnings listed. No added fragrance, per the brand.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "morphe-cheek-thrills-trio": {
    "description": "A compact with three blushes in matching tones: a satin cream, a luminous balm and a velvet powder. Wear one alone or layer them for a custom flush.",
    "url": "https://www.morphe.com/products/cheek-thrills-multi-finish-face-trio",
    "ingredients": [
      {
        "name": "Phytomucin (wild yam root extract)",
        "role": "Plant extract",
        "notes": "The brand says it's an antioxidant that brightens."
      },
      {
        "name": "Mango seed butter",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Jojoba oil",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Three blush finishes in one compact",
        "source": "https://www.morphe.com/products/cheek-thrills-multi-finish-face-trio"
      },
      {
        "text": "Talc-free and fragrance-free",
        "source": "https://www.morphe.com/products/cheek-thrills-multi-finish-face-trio"
      },
      {
        "text": "Leaping Bunny certified cruelty-free",
        "source": "https://www.morphe.com/products/cheek-thrills-multi-finish-face-trio"
      }
    ],
    "safety": "Some shades contain carmine, a red color made from insects. The powder contains hydrolyzed silk. Ingredients vary by shade.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      }
    ]
  },
  "rhode-pocket-blush": {
    "description": "A cream blush stick you tap onto cheeks or lips with a finger or brush. Buildable color with a satin finish.",
    "url": "https://www.rhodeskin.com/products/pocket-blush",
    "ingredients": [
      {
        "name": "Glycerin",
        "role": "Humectant",
        "notes": ""
      },
      {
        "name": "Tocopherol",
        "role": "Antioxidant",
        "notes": "Vitamin E."
      },
      {
        "name": "Calophyllum inophyllum seed oil",
        "role": "Emollient",
        "notes": "Tamanu oil."
      },
      {
        "name": "Palmitoyl tripeptide-1 and -5",
        "role": "Peptides",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Buildable, hydrating, satin finish",
        "source": "https://www.rhodeskin.com/products/pocket-blush"
      }
    ],
    "safety": "Keep away from the eye area, per the brand.",
    "links": [
      {
        "id": "g4",
        "title": "Choosing makeup coverage and shade family",
        "group": "guide"
      },
      {
        "id": "e2",
        "title": "What \"fragrance-free\" means on a label",
        "group": "edu"
      }
    ]
  },
  "beauty-of-joseon-day-dew-spf50": {
    "description": "A dewy chemical sunscreen with hydrating ingredients, used as the last step of a morning routine. The brand says it leaves no white cast.",
    "url": "https://beautyofjoseon.com/products/day-dew-sunscreen",
    "ingredients": [
      {
        "name": "Avobenzone, homosalate, octisalate, octocrylene",
        "role": "UV filters (active)",
        "notes": "Chemical sunscreen filters."
      },
      {
        "name": "Niacinamide",
        "role": "Skin conditioning",
        "notes": ""
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Panthenol",
        "role": "Skin conditioning",
        "notes": "Provitamin B5."
      }
    ],
    "claims": [
      {
        "text": "Broad spectrum SPF 50",
        "source": "https://beautyofjoseon.com/products/day-dew-sunscreen"
      },
      {
        "text": "Water resistant",
        "source": "https://beautyofjoseon.com/products/day-dew-sunscreen"
      },
      {
        "text": "No white cast",
        "source": "https://beautyofjoseon.com/products/day-dew-sunscreen"
      }
    ],
    "safety": "Reapply every 2 hours.",
    "links": [
      {
        "id": "e2",
        "title": "What \"fragrance-free\" means on a label",
        "group": "edu"
      }
    ]
  },
  "clinique-moisture-surge": {
    "description": "An oil-free gel-cream moisturizer with aloe bio-ferment and hyaluronic acid. It sinks in fast and keeps adding hydration through the day, per the brand.",
    "url": "https://www.clinique.com/products/moisture-surge-100h-auto-replenishing-hydrator",
    "ingredients": [
      {
        "name": "Aloe bioferment",
        "role": "Humectant",
        "notes": "Fermented aloe that helps skin hold moisture, per the brand."
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid in two molecular weights."
      },
      {
        "name": "Vitamins C and E",
        "role": "Antioxidants",
        "notes": "Magnesium ascorbyl phosphate and tocopheryl acetate."
      }
    ],
    "claims": [
      {
        "text": "100 hours of hydration after one use (brand clinical claim)",
        "source": "https://www.clinique.com/products/moisture-surge-100h-auto-replenishing-hydrator"
      },
      {
        "text": "Oil-free and non-acnegenic",
        "source": "https://www.clinique.com/products/moisture-surge-100h-auto-replenishing-hydrator"
      },
      {
        "text": "Fragrance-free, with no parabens or phthalates",
        "source": "https://www.clinique.com/products/moisture-surge-100h-auto-replenishing-hydrator"
      }
    ],
    "safety": "Contains no sunscreen. Pair it with SPF during the day.",
    "links": [
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "dr-althea-345-relief": {
    "description": "A lightweight gel-cream for skin that's calming down after breakouts. It goes on as the last step of a routine to add moisture and soothe.",
    "url": "https://doctoraltheaglobal.com/collections/best-sellers/products/345-relief-cream",
    "ingredients": [
      {
        "name": "Niacinamide",
        "role": "Skin conditioning",
        "notes": "Can cause temporary flushing for some people."
      },
      {
        "name": "Resveratrol",
        "role": "Antioxidant",
        "notes": ""
      },
      {
        "name": "Ceramide NP",
        "role": "Barrier lipid",
        "notes": ""
      },
      {
        "name": "Centella asiatica and madecassoside",
        "role": "Soothing",
        "notes": ""
      },
      {
        "name": "Tea tree leaf water",
        "role": "Soothing",
        "notes": "Second ingredient. Some sensitive skin reacts to tea tree."
      }
    ],
    "claims": [
      {
        "text": "Calms irritation and supports clearer-looking skin",
        "source": "https://doctoraltheaglobal.com/collections/best-sellers/products/345-relief-cream"
      },
      {
        "text": "Non-comedogenic tested",
        "source": "https://doctoraltheaglobal.com/collections/best-sellers/products/345-relief-cream"
      }
    ],
    "safety": "Contains tea tree and niacinamide, which some sensitive skin reacts to. Some reviewers report breakouts. Patch test first.",
    "links": [
      {
        "id": "g1",
        "title": "Understanding sensitive skin",
        "group": "guide"
      },
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "fab-oat-milk-essence": {
    "description": "A milky, alcohol-free toner with colloidal oatmeal and squalane. Swipe it on with a cotton pad or pat it in with fingers, then follow with serum or moisturizer.",
    "url": "https://www.firstaidbeauty.com/products/hydrating-toner-with-squalane-oats",
    "ingredients": [
      {
        "name": "Colloidal oatmeal",
        "role": "Soothing",
        "notes": ""
      },
      {
        "name": "Avena sativa (oat) kernel extract",
        "role": "Soothing",
        "notes": "Wild oats."
      },
      {
        "name": "Squalane",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      }
    ],
    "claims": [
      {
        "text": "Alcohol-free",
        "source": "https://www.firstaidbeauty.com/products/hydrating-toner-with-squalane-oats"
      },
      {
        "text": "Hydrates and soothes dry skin",
        "source": "https://www.firstaidbeauty.com/products/hydrating-toner-with-squalane-oats"
      },
      {
        "text": "Preps skin for serum or moisturizer",
        "source": "https://www.firstaidbeauty.com/products/hydrating-toner-with-squalane-oats"
      }
    ],
    "safety": "Contains honey and propolis, which some people react to. Patch test first.",
    "links": [
      {
        "id": "g1",
        "title": "Understanding sensitive skin",
        "group": "guide"
      },
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "medicube-zero-pore-pad": {
    "description": "Exfoliating toner pads with a textured side and a smooth side. Swiped over clean skin, they clear oil and may smooth the look of pores.",
    "url": "https://medicube.us/en-ch/products/zero-pore-pad-1",
    "ingredients": [
      {
        "name": "Lactic acid (4.5%)",
        "role": "Exfoliant (AHA)",
        "notes": "Can increase sun sensitivity."
      },
      {
        "name": "Salicylic acid (0.45%)",
        "role": "Exfoliant (BHA)",
        "notes": ""
      },
      {
        "name": "Centella asiatica extract",
        "role": "Soothing",
        "notes": ""
      },
      {
        "name": "Panthenol",
        "role": "Skin conditioning",
        "notes": "Provitamin B5."
      },
      {
        "name": "Citrus and herb oils",
        "role": "Fragrance compounds",
        "notes": "Orange, lemon, grapefruit, bergamot, rosemary, eucalyptus, lavender."
      }
    ],
    "claims": [
      {
        "text": "Minimizes the look of pores",
        "source": "https://medicube.us/en-ch/products/zero-pore-pad-1"
      },
      {
        "text": "Low-irritating (brand self-test)",
        "source": "https://medicube.us/en-ch/products/zero-pore-pad-1"
      }
    ],
    "safety": "Contains AHA and BHA, which can make skin more sensitive to the sun. Wear sunscreen while using and for a week after, per the brand. Contains citrus and other essential oils.",
    "links": []
  },
  "ordinary-glycolic-toner": {
    "description": "A water-based exfoliating toner with 7% glycolic acid. Used once a day, ideally at night, it smooths the look of texture and evens out tone.",
    "url": "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
    "ingredients": [
      {
        "name": "Glycolic acid (7%)",
        "role": "Exfoliant (AHA)",
        "notes": "Can increase sun sensitivity."
      },
      {
        "name": "Aloe leaf water",
        "role": "Soothing",
        "notes": ""
      },
      {
        "name": "Ginseng root extract",
        "role": "Plant extract",
        "notes": ""
      },
      {
        "name": "Tasmanian pepperberry extract",
        "role": "Soothing",
        "notes": "The brand says it helps calm irritation from exfoliation."
      }
    ],
    "claims": [
      {
        "text": "Smooths the look of skin texture",
        "source": "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html"
      },
      {
        "text": "Evens the look of skin tone",
        "source": "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html"
      },
      {
        "text": "Alcohol-free, oil-free, silicone-free and vegan",
        "source": "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html"
      }
    ],
    "safety": "Makes skin more sensitive to the sun, so wear sunscreen while using it and for a week after. Don't use on sensitive, peeling or broken skin, keep away from the eyes, and don't layer with other acids or strong retinoids, per the brand.",
    "links": [
      {
        "id": "e1",
        "title": "How to read an ingredient list",
        "group": "edu"
      }
    ]
  },
  "topicals-faded-eye-masks": {
    "description": "Cooling hydrogel patches for under the eyes. Worn for 15 minutes, 2 to 3 times a week, they're meant to brighten the look of dark circles and depuff.",
    "url": "https://mytopicals.com/products/faded-under-eye-masks",
    "ingredients": [
      {
        "name": "Caffeine",
        "role": "Depuffing",
        "notes": ""
      },
      {
        "name": "Kojic acid",
        "role": "Brightening",
        "notes": "Antioxidant that evens the look of tone."
      },
      {
        "name": "Arbutin and alpha-arbutin",
        "role": "Brightening",
        "notes": ""
      },
      {
        "name": "Tranexamic acid",
        "role": "Brightening",
        "notes": ""
      },
      {
        "name": "Niacinamide",
        "role": "Skin conditioning",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Fades the look of dark circles",
        "source": "https://mytopicals.com/products/faded-under-eye-masks"
      },
      {
        "text": "Depuffs and hydrates",
        "source": "https://mytopicals.com/products/faded-under-eye-masks"
      }
    ],
    "safety": "Contains kojic acid and arbutin. Patch test first and apply only under the eyes.",
    "links": [
      {
        "id": "e1",
        "title": "How to read an ingredient list",
        "group": "edu"
      }
    ]
  },
  "tower-28-sos-spray": {
    "description": "A hypochlorous acid mist for redness-prone and breakout-prone skin. It's sprayed on clean, dry skin morning and night and left to dry before moisturizer.",
    "url": "https://www.tower28beauty.com/collections/skincare/products/sos-daily-facial-rescue-spray",
    "ingredients": [
      {
        "name": "Hypochlorous acid",
        "role": "Active",
        "notes": "Brand says it calms inflammation and helps fight bacteria."
      },
      {
        "name": "Sodium chloride",
        "role": "Solution base",
        "notes": "Salt."
      }
    ],
    "claims": [
      {
        "text": "Reduces the look of redness and soothes irritation (third-party clinical test)",
        "source": "https://www.tower28beauty.com/collections/skincare/products/sos-daily-facial-rescue-spray"
      },
      {
        "text": "National Eczema Association Seal of Acceptance",
        "source": "https://www.tower28beauty.com/collections/skincare/products/sos-daily-facial-rescue-spray"
      }
    ],
    "safety": "Only three ingredients. For a rash, eczema or another skin condition, check with a doctor before relying on it.",
    "links": [
      {
        "id": "g1",
        "title": "Understanding sensitive skin",
        "group": "guide"
      },
      {
        "id": "e2",
        "title": "What \"fragrance-free\" means on a label",
        "group": "edu"
      }
    ]
  },
  "k18-leave-in-repair-mask": {
    "description": "A leave-in treatment for hair that's been bleached, colored, chemically treated or heat styled. It goes on damp, freshly shampooed hair for 4 minutes, with no rinse, before you style as usual.",
    "url": "https://www.k18hair.com/products/leave-in-molecular-repair-hair-mask-50-ml",
    "ingredients": [
      {
        "name": "sh-Oligopeptide-78 (K18Peptide)",
        "role": "Repair peptide",
        "notes": "Brand's patented peptide."
      },
      {
        "name": "Hydrolyzed wheat protein",
        "role": "Conditioning protein",
        "notes": "Contains wheat."
      },
      {
        "name": "Tocopherol",
        "role": "Antioxidant",
        "notes": "Vitamin E."
      }
    ],
    "claims": [
      {
        "text": "Repairs damage from bleach, color, chemical services and heat (brand clinical study)",
        "source": "https://www.k18hair.com/products/leave-in-molecular-repair-hair-mask-50-ml"
      }
    ],
    "safety": "Contains fragrance and wheat protein. Skip conditioner before applying, per the brand.",
    "links": [
      {
        "id": "g2",
        "title": "Finding a starting point for textured hair",
        "group": "guide"
      },
      {
        "id": "e1",
        "title": "How to read an ingredient list",
        "group": "edu"
      }
    ]
  },
  "kenra-platinum-blow-dry-spray": {
    "description": "A heat protectant sprayed onto damp hair before blow-drying. The brand says it cuts drying time by up to half and helps smooth frizz.",
    "url": "https://www.kenraprofessional.com/products/blow-dry-spray",
    "ingredients": [
      {
        "name": "Cyclopentasiloxane and dimethicone",
        "role": "Smoothing silicones",
        "notes": "Help protect and add slip."
      },
      {
        "name": "Argan oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Jojoba seed oil",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Heat protection up to 450°F",
        "source": "https://www.kenraprofessional.com/products/blow-dry-spray"
      },
      {
        "text": "Cuts blow-dry time by up to 50%",
        "source": "https://www.kenraprofessional.com/products/blow-dry-spray"
      },
      {
        "text": "Resists humidity for up to 72 hours",
        "source": "https://www.kenraprofessional.com/products/blow-dry-spray"
      }
    ],
    "safety": "Contains fragrance. Not an aerosol.",
    "links": []
  },
  "kerastase-8h-magic-night-serum": {
    "description": "An overnight leave-in serum for dry or frizz-prone hair. It goes on the lengths and ends before bed and stays in, so hair may feel softer and smoother by morning.",
    "url": "https://www.kerastase-usa.com/8h-magic-night-hair-serum.html",
    "ingredients": [
      {
        "name": "Niacinamide",
        "role": "Conditioning",
        "notes": "Brand says it supports hydration and strength."
      },
      {
        "name": "Hydrolyzed wheat, corn and soy proteins",
        "role": "Plant proteins",
        "notes": "Help hair hold moisture. Contains wheat and soy."
      },
      {
        "name": "Dimethicone",
        "role": "Smoothing silicone",
        "notes": "Adds slip and shine."
      },
      {
        "name": "Glycerin",
        "role": "Humectant",
        "notes": "Draws in water."
      }
    ],
    "claims": [
      {
        "text": "Hydrates, detangles and adds shine overnight",
        "source": "https://www.kerastase-usa.com/8h-magic-night-hair-serum.html"
      },
      {
        "text": "No rinse needed",
        "source": "https://www.kerastase-usa.com/8h-magic-night-hair-serum.html"
      }
    ],
    "safety": "Contains fragrance and wheat and soy proteins. The brand suggests using it up to 3 nights a week.",
    "links": [
      {
        "id": "g2",
        "title": "Finding a starting point for textured hair",
        "group": "guide"
      }
    ]
  },
  "living-proof-full-dry-volume-spray": {
    "description": "A dry styling spray that adds volume and grip to dry hair with a light, buildable hold. It also soaks up a little oil and adds heat protection, per the brand.",
    "url": "https://www.livingproof.com/full/dry-volume-blast/02020.html",
    "ingredients": [
      {
        "name": "Zeolite",
        "role": "Oil absorber",
        "notes": "Microporous mineral."
      },
      {
        "name": "Cyclodextrin",
        "role": "Oil absorber",
        "notes": "Modified starch."
      },
      {
        "name": "VP/VA copolymer",
        "role": "Hold",
        "notes": ""
      },
      {
        "name": "Calcium sodium borosilicate",
        "role": "Texturizer",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Heat protection up to 410°F",
        "source": "https://www.livingproof.com/full/dry-volume-blast/02020.html"
      },
      {
        "text": "Humidity-resistant hold",
        "source": "https://www.livingproof.com/full/dry-volume-blast/02020.html"
      }
    ],
    "safety": "Aerosol with alcohol and fragrance. Shake well and spray 6 to 10 inches from hair.",
    "links": []
  },
  "madison-reed-radiant-color-kit": {
    "description": "An at-home permanent cream hair color with gray coverage. The kit has the color, activator, barrier cream, gloves and a color-safe shampoo and conditioner.",
    "url": "https://www.madison-reed.com/product/tuscany-brown",
    "ingredients": [
      {
        "name": "Hydrogen peroxide",
        "role": "Developer",
        "notes": "In the activator. Lifts and sets color."
      },
      {
        "name": "Ethanolamine",
        "role": "Alkalizer",
        "notes": "Used in place of ammonia."
      },
      {
        "name": "Hydrolyzed keratin",
        "role": "Conditioning protein",
        "notes": ""
      },
      {
        "name": "Argan oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Ginseng root extract",
        "role": "Plant extract",
        "notes": ""
      },
      {
        "name": "Toluene-2,5-diamine sulfate",
        "role": "Hair dye",
        "notes": "Used in place of PPD. Can still cause reactions in people sensitive to PPD."
      }
    ],
    "claims": [
      {
        "text": "100% gray coverage",
        "source": "https://www.madison-reed.com/product/tuscany-brown"
      },
      {
        "text": "Multi-tonal results",
        "source": "https://www.madison-reed.com/product/tuscany-brown"
      }
    ],
    "safety": "Hair dye can cause allergic reactions. It's PPD-free but contains toluene-2,5-diamine sulfate, a related dye that can still react in people sensitive to PPD. Do the brand's skin test 48 hours before every use. Longer or thicker hair may need two kits.",
    "links": []
  },
  "pureology-hydrate-shampoo": {
    "description": "A creamy, sulfate-free shampoo for dry, color-treated hair that's normal to thick. It cleans gently while adding moisture.",
    "url": "https://www.pureology.com/hair-care/hydrate-shampoo-sulfate-free-hair-moisturizing.html",
    "ingredients": [
      {
        "name": "Sodium cocoyl isethionate",
        "role": "Mild cleanser",
        "notes": ""
      },
      {
        "name": "Sunflower seed extract",
        "role": "Color protection",
        "notes": "Part of the brand's Antifade Complex."
      },
      {
        "name": "Tocopherol",
        "role": "Antioxidant",
        "notes": "Vitamin E."
      }
    ],
    "claims": [
      {
        "text": "Sulfate-free",
        "source": "https://www.ulta.com/p/hydrate-shampoo-dry-hair-nourishment-moisture-pimprod2017791"
      },
      {
        "text": "Gentle on color-treated hair",
        "source": "https://www.ulta.com/p/hydrate-shampoo-dry-hair-nourishment-moisture-pimprod2017791"
      },
      {
        "text": "Vegan, with no parabens or mineral oil",
        "source": "https://www.ulta.com/p/hydrate-shampoo-dry-hair-nourishment-moisture-pimprod2017791"
      }
    ],
    "safety": "Contains fragrance, wheat and soy proteins, and methylisothiazolinone, a preservative some people react to. Rinse right away if it gets in the eyes.",
    "links": [
      {
        "id": "g2",
        "title": "Finding a starting point for textured hair",
        "group": "guide"
      }
    ]
  },
  "redken-all-soft-shampoo": {
    "description": "A moisturizing shampoo for dry, brittle hair. It lathers on wet hair and rinses out, and the brand pairs it with its All Soft conditioner.",
    "url": "https://www.redken.com/hair-care/all-soft-argan-oil-softening-shampoo.html",
    "ingredients": [
      {
        "name": "Argan oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Soy protein",
        "role": "Strengthening",
        "notes": ""
      },
      {
        "name": "Arginine",
        "role": "Conditioning",
        "notes": "An amino acid."
      },
      {
        "name": "Sepicap",
        "role": "Conditioning",
        "notes": "A conditioning blend named by the brand."
      }
    ],
    "claims": [
      {
        "text": "Moisturizes dry, brittle hair as it cleanses",
        "source": "https://www.redken.com/hair-care/all-soft-argan-oil-softening-shampoo.html"
      },
      {
        "text": "Vegan",
        "source": "https://www.redken.com/hair-care/all-soft-argan-oil-softening-shampoo.html"
      },
      {
        "text": "Bottle made from 100% recycled plastic, not counting the cap",
        "source": "https://www.redken.com/hair-care/all-soft-argan-oil-softening-shampoo.html"
      }
    ],
    "safety": "Contains fragrance and sulfates. Rinse right away if it gets in the eyes.",
    "links": [
      {
        "id": "g2",
        "title": "Finding a starting point for textured hair",
        "group": "guide"
      }
    ]
  },
  "ordinary-multi-peptide-hair-serum": {
    "description": "A lightweight, water-based scalp serum for people who want hair to look thicker and fuller. A few drops go on a clean, dry scalp once a day, often at night, and it stays in.",
    "url": "https://theordinary.com/en-us/multi-peptide-serum-for-hair-density-hair-scalp-treatment-100434.html",
    "ingredients": [
      {
        "name": "Caffeine",
        "role": "Scalp conditioning",
        "notes": ""
      },
      {
        "name": "Biotinoyl tripeptide-1",
        "role": "Peptide",
        "notes": ""
      },
      {
        "name": "Acetyl tetrapeptide-3",
        "role": "Peptide",
        "notes": ""
      },
      {
        "name": "Larix europaea wood extract",
        "role": "Plant extract",
        "notes": "Part of Redensyl, a blend the brand names as a key ingredient."
      },
      {
        "name": "Camellia sinensis leaf extract",
        "role": "Antioxidant",
        "notes": "Green tea."
      }
    ],
    "claims": [
      {
        "text": "Supports the look of thicker, denser, fuller hair",
        "source": "https://theordinary.com/en-us/multi-peptide-serum-for-hair-density-hair-scalp-treatment-100434.html"
      }
    ],
    "safety": "Growth claims come from the brand. Patch test on the scalp first.",
    "links": [
      {
        "id": "g2",
        "title": "Finding a starting point for textured hair",
        "group": "guide"
      }
    ]
  },
  "sol-de-janeiro-cheirosa-62": {
    "description": "A sweet pistachio and salted caramel scent in a light mist. It's sprayed on the body, hair and clothes.",
    "url": "https://soldejaneiro.com/products/cheirosa-62-hair-body-fragrance-mist",
    "ingredients": [
      {
        "name": "Alcohol denat.",
        "role": "Solvent",
        "notes": "First ingredient. Helps it dry fast."
      },
      {
        "name": "Fragrance",
        "role": "Scent",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Same scent as the brand's Bum Bum Cream",
        "source": "https://soldejaneiro.com/products/cheirosa-62-hair-body-fragrance-mist"
      },
      {
        "text": "Nut-free, per the brand",
        "source": "https://soldejaneiro.com/products/cheirosa-62-hair-body-fragrance-mist"
      }
    ],
    "safety": "Mostly alcohol and fragrance. Keep away from the eyes and broken skin. The brand says traces of tree nuts are possible, so patch test first.",
    "links": []
  },
  "cyklar-vanilla-verve-body-wash": {
    "description": "An oil-infused, sulfate-free body wash with a warm vanilla scent, made with dry skin in mind.",
    "url": "https://cyklar.com/products/vanilla-verve-sensorial-body-wash",
    "ingredients": [
      {
        "name": "Sodium PCA",
        "role": "Humectant",
        "notes": "Part of skin's natural moisturizing factor."
      },
      {
        "name": "Cocamidopropyl betaine",
        "role": "Mild cleanser",
        "notes": ""
      },
      {
        "name": "Jojoba, avocado, meadowfoam, grapeseed oils",
        "role": "Emollients",
        "notes": ""
      },
      {
        "name": "Squalane",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Cleanses and adds hydration",
        "source": "https://cyklar.com/products/vanilla-verve-sensorial-body-wash"
      },
      {
        "text": "Supports the moisture barrier",
        "source": "https://cyklar.com/products/vanilla-verve-sensorial-body-wash"
      }
    ],
    "safety": "Contains fragrance.",
    "links": [
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "dime-glaze-body-oil": {
    "description": "A blend of plant oils smoothed onto towel-dried skin after a shower, for dry patches.",
    "url": "https://dimebeautyco.com/products/the-glaze",
    "ingredients": [
      {
        "name": "Argan kernel oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Jojoba seed oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Meadowfoam seed oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Grapefruit, lime, cypress oils",
        "role": "Fragrance compounds",
        "notes": "Give it a light scent even with no added fragrance."
      }
    ],
    "claims": [
      {
        "text": "Hydrates and supports the skin barrier",
        "source": "https://dimebeautyco.com/products/the-glaze"
      }
    ],
    "safety": "No added fragrance, but citrus and cypress oils give it a scent and may bother sensitive skin. Contains almond oil.",
    "links": [
      {
        "id": "e2",
        "title": "What \"fragrance-free\" means on a label",
        "group": "edu"
      }
    ]
  },
  "loccitane-shea-hand-cream": {
    "description": "A rich hand cream with 20% shea butter for dry hands and cuticles.",
    "url": "https://www.loccitane.com/en-us/Shea-butter-hand-cream-01MA150K26.html",
    "ingredients": [
      {
        "name": "Shea butter (20%)",
        "role": "Emollient",
        "notes": "Brand says organic and fair-trade."
      },
      {
        "name": "Glycerin",
        "role": "Humectant",
        "notes": ""
      },
      {
        "name": "Argan kernel oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Coconut oil",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Moisturizes and protects dry hands",
        "source": "https://www.loccitane.com/en-us/Shea-butter-hand-cream-01MA150K26.html"
      }
    ],
    "safety": "Contains fragrance.",
    "links": []
  },
  "la-roche-posay-cicaplast-balm-b5": {
    "description": "A thick, fragrance-free repair balm for dry, rough or chafed skin on the face and body.",
    "url": "https://www.laroche-posay.us/face-and-body-skin-care/body-care/body-lotion/cicaplast-balm-b5-for-dry-skin-irritations-3606000437449.html",
    "ingredients": [
      {
        "name": "Tribioma",
        "role": "Prebiotic complex",
        "notes": "The brand's own blend. Helps restore the moisture barrier."
      },
      {
        "name": "Panthenol (5%)",
        "role": "Soothing",
        "notes": "Vitamin B5."
      },
      {
        "name": "Shea butter",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Glycerin",
        "role": "Humectant",
        "notes": ""
      },
      {
        "name": "Madecassoside and centella asiatica",
        "role": "Soothing",
        "notes": ""
      },
      {
        "name": "Zinc gluconate",
        "role": "Skin conditioning",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Soothes cracked, chafed skin",
        "source": "https://www.laroche-posay.us/face-and-body-skin-care/body-care/body-lotion/cicaplast-balm-b5-for-dry-skin-irritations-3606000437449.html"
      },
      {
        "text": "Helps protect against wind and cold",
        "source": "https://www.laroche-posay.us/face-and-body-skin-care/body-care/body-lotion/cicaplast-balm-b5-for-dry-skin-irritations-3606000437449.html"
      },
      {
        "text": "Accepted by the National Eczema Association",
        "source": "https://www.laroche-posay.us/face-and-body-skin-care/body-care/body-lotion/cicaplast-balm-b5-for-dry-skin-irritations-3606000437449.html"
      }
    ],
    "safety": "Avoid the eye area, per the brand. For broken, infected or very irritated skin, check with a doctor first.",
    "links": [
      {
        "id": "g1",
        "title": "Understanding sensitive skin",
        "group": "guide"
      },
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      },
      {
        "id": "e2",
        "title": "What \"fragrance-free\" means on a label",
        "group": "edu"
      }
    ]
  },
  "osea-undaria-algae-body-oil": {
    "description": "A seaweed-infused body oil massaged into dry or damp skin, morning and night. Its color can range from golden to green, and sediment is normal.",
    "url": "https://oseamalibu.com/products/undaria-algae-oil",
    "ingredients": [
      {
        "name": "Undaria pinnatifida (seaweed)",
        "role": "Moisturizing",
        "notes": ""
      },
      {
        "name": "Lupinus albus (white lupin) seed extract",
        "role": "Firming look",
        "notes": "Per the brand."
      },
      {
        "name": "Passion fruit, acai, babassu and rice bran oils",
        "role": "Emollients",
        "notes": ""
      },
      {
        "name": "Sunflower seed oil",
        "role": "Emollient",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Moisturizes and replenishes dry skin",
        "source": "https://oseamalibu.com/products/undaria-algae-oil"
      },
      {
        "text": "Firmer-looking, more elastic skin (brand clinical claim)",
        "source": "https://oseamalibu.com/products/undaria-algae-oil"
      },
      {
        "text": "Vegan and cruelty-free",
        "source": "https://oseamalibu.com/products/undaria-algae-oil"
      }
    ],
    "safety": "For the body only, not the face, per the brand. Contains grapefruit and other citrus oils.",
    "links": [
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "saltair-multi-lipid-body-butter": {
    "description": "A rich body butter with ceramides and plant oils for dry skin, massaged in until it absorbs.",
    "url": "https://saltair.com/products/golden-hour-body-butter",
    "ingredients": [
      {
        "name": "Ceramides NP, AS, NS, EOP, AP",
        "role": "Barrier lipids",
        "notes": ""
      },
      {
        "name": "Phytosterols and phospholipids",
        "role": "Barrier lipids",
        "notes": ""
      },
      {
        "name": "Sea buckthorn seed oil",
        "role": "Emollient",
        "notes": ""
      },
      {
        "name": "Coconut oil",
        "role": "Emollient",
        "notes": "Second ingredient."
      }
    ],
    "claims": [
      {
        "text": "Nourishes and restores dry skin",
        "source": "https://saltair.com/products/golden-hour-body-butter"
      },
      {
        "text": "Immediate hydration (brand survey)",
        "source": "https://saltair.com/products/golden-hour-body-butter"
      }
    ],
    "safety": "Contains fragrance and coconut oil. For external use only.",
    "links": [
      {
        "id": "g5",
        "title": "Caring for your skin barrier",
        "group": "guide"
      }
    ]
  },
  "truly-soft-serve-after-shave-oil": {
    "description": "A lightweight oil applied to clean, dry skin after shaving. It's made to soothe razor burn and help with ingrown hairs, with a strawberry vanilla scent.",
    "url": "https://www.trulybeauty.com/products/soft-serve-after-shave-oil",
    "ingredients": [
      {
        "name": "Peptides (hydrolyzed rice protein)",
        "role": "Skin conditioning",
        "notes": ""
      },
      {
        "name": "Sodium hyaluronate",
        "role": "Humectant",
        "notes": "Hyaluronic acid."
      },
      {
        "name": "Strawberry fruit extract",
        "role": "Antioxidant",
        "notes": ""
      },
      {
        "name": "Jojoba and coconut oils",
        "role": "Emollients",
        "notes": ""
      }
    ],
    "claims": [
      {
        "text": "Helps calm razor burn and shaving bumps",
        "source": "https://www.trulybeauty.com/products/soft-serve-after-shave-oil"
      },
      {
        "text": "Helps prevent ingrown hairs",
        "source": "https://www.trulybeauty.com/products/soft-serve-after-shave-oil"
      },
      {
        "text": "Hydrates skin",
        "source": "https://www.trulybeauty.com/products/soft-serve-after-shave-oil"
      }
    ],
    "safety": "Contains fragrance and lavender oil. Patch test first if your skin is sensitive.",
    "links": []
  }
};
