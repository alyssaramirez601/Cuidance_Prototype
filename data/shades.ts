// Shade lists for complexion products, copied from each brand's own site on Dec 1, 2026 (Alyssa asked for
// shades on complexion products). The Admin Web's Product Library doesn't hold shades yet, so they live
// here until Esme adds a shades field (see docs/handoff/2026-12-01-admin-additions.md).
// MAC and essence (Alyssa sent the pages, Dec 1) list shades lightest to deepest, so depth comes from each
// shade's place in the brand's list. MAC's letters: C golden, NC neutral golden, N neutral, NW neutral rosy.
// "depth" is 1 to 10 on the Monk Skin Tone Scale and only picks the swatch dot, which is approximate.
// Lists run from the deepest family to the lightest, so light skin is never the default (CLAUDE.md, Every skin tone).

export type Shade = { name: string; undertone: string; depth: number };
export type ShadeList = { source: string; families: { family: string; shades: Shade[] }[] };

export const productShades: Record<string, ShadeList> = {
  "estee-lauder-double-wear": {
    "source": "https://www.esteelauder.com/product/643/141225/product-catalog/makeup/face/foundation/double-wear/stay-in-place-longwear-matte-foundation",
    "families": [
      {
        "family": "Deep to rich",
        "shades": [
          {
            "name": "9N1 Ebony",
            "undertone": "Neutral",
            "depth": 10
          },
          {
            "name": "9C1 Fudge",
            "undertone": "Cool",
            "depth": 10
          },
          {
            "name": "8W1 Warm Espresso",
            "undertone": "Warm",
            "depth": 9
          },
          {
            "name": "8N1 Espresso",
            "undertone": "Neutral",
            "depth": 9
          },
          {
            "name": "8C1 Rich Java",
            "undertone": "Cool",
            "depth": 9
          },
          {
            "name": "7W1 Deep Spice",
            "undertone": "Warm",
            "depth": 8
          },
          {
            "name": "7N1 Deep Amber",
            "undertone": "Neutral",
            "depth": 8
          },
          {
            "name": "7C2 Sienna",
            "undertone": "Cool",
            "depth": 8
          },
          {
            "name": "7C1 Rich Mahogany",
            "undertone": "Cool",
            "depth": 8
          },
          {
            "name": "6W2 Nutmeg",
            "undertone": "Warm",
            "depth": 7
          },
          {
            "name": "6W1 Sandalwood",
            "undertone": "Warm",
            "depth": 7
          },
          {
            "name": "6N2 Truffle",
            "undertone": "Neutral",
            "depth": 7
          },
          {
            "name": "6N1 Mocha",
            "undertone": "Neutral",
            "depth": 7
          },
          {
            "name": "6C2 Pecan",
            "undertone": "Cool",
            "depth": 7
          },
          {
            "name": "6C1 Rich Cocoa",
            "undertone": "Cool",
            "depth": 7
          }
        ]
      },
      {
        "family": "Medium to tan",
        "shades": [
          {
            "name": "5W2 Rich Caramel",
            "undertone": "Warm",
            "depth": 6
          },
          {
            "name": "5W1.5 Cinnamon",
            "undertone": "Warm",
            "depth": 6
          },
          {
            "name": "5W1 Bronze",
            "undertone": "Warm",
            "depth": 6
          },
          {
            "name": "5N3 Spiced Amber",
            "undertone": "Neutral",
            "depth": 6
          },
          {
            "name": "5N2 Amber Honey",
            "undertone": "Neutral",
            "depth": 6
          },
          {
            "name": "5N1.5 Maple",
            "undertone": "Neutral",
            "depth": 6
          },
          {
            "name": "5N1 Rich Ginger",
            "undertone": "Neutral",
            "depth": 6
          },
          {
            "name": "5C2 Sepia",
            "undertone": "Cool",
            "depth": 6
          },
          {
            "name": "5C1 Rich Chestnut",
            "undertone": "Cool",
            "depth": 6
          },
          {
            "name": "4W4 Hazel",
            "undertone": "Warm",
            "depth": 5
          },
          {
            "name": "4W3 Henna",
            "undertone": "Warm",
            "depth": 5
          },
          {
            "name": "4W2 Toasty Toffee",
            "undertone": "Warm",
            "depth": 5
          },
          {
            "name": "4W1.5 Medium Spice",
            "undertone": "Warm",
            "depth": 5
          },
          {
            "name": "4W1 Honey Bronze",
            "undertone": "Warm",
            "depth": 5
          },
          {
            "name": "4N3 Maple Sugar",
            "undertone": "Neutral",
            "depth": 5
          },
          {
            "name": "4N2 Spiced Sand",
            "undertone": "Neutral",
            "depth": 5
          },
          {
            "name": "4N1 Shell Beige",
            "undertone": "Neutral",
            "depth": 5
          },
          {
            "name": "4C3 Softan",
            "undertone": "Cool",
            "depth": 5
          },
          {
            "name": "4C2 Auburn",
            "undertone": "Cool",
            "depth": 5
          },
          {
            "name": "4C1 Outdoor Beige",
            "undertone": "Cool",
            "depth": 5
          }
        ]
      },
      {
        "family": "Light to medium",
        "shades": [
          {
            "name": "3W2 Cashew",
            "undertone": "Warm",
            "depth": 4
          },
          {
            "name": "3W1.5 Fawn",
            "undertone": "Warm",
            "depth": 4
          },
          {
            "name": "3W1 Tawny",
            "undertone": "Warm",
            "depth": 4
          },
          {
            "name": "3W0 Warm Creme",
            "undertone": "Warm",
            "depth": 4
          },
          {
            "name": "3N2 Wheat",
            "undertone": "Neutral",
            "depth": 4
          },
          {
            "name": "3N1 Ivory Beige",
            "undertone": "Neutral",
            "depth": 4
          },
          {
            "name": "3C3 Sandbar",
            "undertone": "Cool",
            "depth": 4
          },
          {
            "name": "3C2 Pebble",
            "undertone": "Cool",
            "depth": 4
          },
          {
            "name": "3C1 Dusk",
            "undertone": "Cool",
            "depth": 4
          },
          {
            "name": "3C0 Cool Creme",
            "undertone": "Cool",
            "depth": 4
          },
          {
            "name": "2W2 Rattan",
            "undertone": "Warm",
            "depth": 3
          },
          {
            "name": "2W1.5 Natural Suede",
            "undertone": "Warm",
            "depth": 3
          },
          {
            "name": "2W1 Dawn",
            "undertone": "Warm",
            "depth": 3
          },
          {
            "name": "2W0 Warm Vanilla",
            "undertone": "Warm",
            "depth": 3
          },
          {
            "name": "2N3 Dolce",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "2N2 Buff",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "2N1 Desert Beige",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "2C4 Ivory Rose",
            "undertone": "Cool",
            "depth": 3
          },
          {
            "name": "2C3 Fresco",
            "undertone": "Cool",
            "depth": 3
          },
          {
            "name": "2C2 Pale Almond",
            "undertone": "Cool",
            "depth": 3
          },
          {
            "name": "2C1 Pure Beige",
            "undertone": "Cool",
            "depth": 3
          },
          {
            "name": "2C0 Cool Vanilla",
            "undertone": "Cool",
            "depth": 3
          }
        ]
      },
      {
        "family": "Fair to light",
        "shades": [
          {
            "name": "1W2.5 Golden Sand",
            "undertone": "Warm",
            "depth": 2
          },
          {
            "name": "1W2 Sand",
            "undertone": "Warm",
            "depth": 2
          },
          {
            "name": "1W1 Bone",
            "undertone": "Warm",
            "depth": 2
          },
          {
            "name": "1W0 Warm Porcelain",
            "undertone": "Warm",
            "depth": 2
          },
          {
            "name": "1N2 Ecru",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "1N1 Ivory Nude",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "1N0 Porcelain",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "1C2 Petal",
            "undertone": "Cool",
            "depth": 2
          },
          {
            "name": "1C1 Cool Bone",
            "undertone": "Cool",
            "depth": 2
          },
          {
            "name": "1C0 Shell",
            "undertone": "Cool",
            "depth": 2
          },
          {
            "name": "0W1 Warm Ivory",
            "undertone": "Warm",
            "depth": 1
          },
          {
            "name": "0N1 Alabaster",
            "undertone": "Neutral",
            "depth": 1
          },
          {
            "name": "0C1 Cool Sand",
            "undertone": "Cool",
            "depth": 1
          }
        ]
      }
    ]
  },
  "hourglass-vanish-concealer": {
    "source": "https://www.hourglasscosmetics.com/products/vanish-airbrush-concealer",
    "families": [
      {
        "family": "Rich deep",
        "shades": [
          {
            "name": "Clove 11.4",
            "undertone": "Neutral",
            "depth": 9
          }
        ]
      },
      {
        "family": "Deep",
        "shades": [
          {
            "name": "Anise 11.5",
            "undertone": "Neutral Rosy",
            "depth": 8
          },
          {
            "name": "Mocha 11",
            "undertone": "Warm Olive",
            "depth": 8
          },
          {
            "name": "Velvet 10.5",
            "undertone": "Cool Rosy",
            "depth": 8
          }
        ]
      },
      {
        "family": "Medium deep",
        "shades": [
          {
            "name": "Brandy 10",
            "undertone": "Cool Pink",
            "depth": 7
          },
          {
            "name": "Teak 9.5",
            "undertone": "Neutral",
            "depth": 7
          },
          {
            "name": "Umber 9",
            "undertone": "Warm Peach",
            "depth": 7
          },
          {
            "name": "Maple 8.5",
            "undertone": "Warm Peach",
            "depth": 7
          },
          {
            "name": "Valley 8.25",
            "undertone": "Warm Golden",
            "depth": 7
          }
        ]
      },
      {
        "family": "Medium",
        "shades": [
          {
            "name": "Flax 8",
            "undertone": "Warm Olive",
            "depth": 5
          },
          {
            "name": "Dune 7.5",
            "undertone": "Warm Golden",
            "depth": 5
          },
          {
            "name": "Topaz 7",
            "undertone": "Warm Peach",
            "depth": 5
          },
          {
            "name": "Suede 6.6",
            "undertone": "Neutral",
            "depth": 5
          },
          {
            "name": "Sienna 6.5",
            "undertone": "Cool Rosy",
            "depth": 5
          },
          {
            "name": "Khaki 6.25",
            "undertone": "Warm Peach",
            "depth": 5
          },
          {
            "name": "Beech 6",
            "undertone": "Warm Golden",
            "depth": 5
          },
          {
            "name": "Apricot 5.5",
            "undertone": "Warm Rosy",
            "depth": 5
          }
        ]
      },
      {
        "family": "Light medium",
        "shades": [
          {
            "name": "Sepia 5",
            "undertone": "Warm Neutral",
            "depth": 4
          },
          {
            "name": "Fawn 4.5",
            "undertone": "Warm Golden",
            "depth": 4
          },
          {
            "name": "Pearl 4",
            "undertone": "Warm Rosy",
            "depth": 4
          }
        ]
      },
      {
        "family": "Light",
        "shades": [
          {
            "name": "Drift 3.8",
            "undertone": "Warm Peach",
            "depth": 3
          },
          {
            "name": "Cedar 3.5",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "Ecru 3.3",
            "undertone": "Cool Rosy",
            "depth": 3
          },
          {
            "name": "Oat 3",
            "undertone": "Warm Olive",
            "depth": 3
          },
          {
            "name": "Silk 2.5",
            "undertone": "Cool Pink",
            "depth": 3
          }
        ]
      },
      {
        "family": "Fair",
        "shades": [
          {
            "name": "Willow 2.3",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "Cotton 2",
            "undertone": "Warm Golden",
            "depth": 2
          },
          {
            "name": "Bisque 1.8",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "Creme 1.5",
            "undertone": "Cool Pink",
            "depth": 2
          },
          {
            "name": "Sand 1.45",
            "undertone": "Neutral",
            "depth": 2
          }
        ]
      },
      {
        "family": "Very fair",
        "shades": [
          {
            "name": "Stone 1.3",
            "undertone": "Cool Pink",
            "depth": 1
          },
          {
            "name": "Birch 1",
            "undertone": "Neutral",
            "depth": 1
          }
        ]
      }
    ]
  },
  "milk-quick-sculpt-contour": {
    "source": "https://milkmakeup.com/products/quick-sculpt",
    "families": [
      {
        "family": "Every depth",
        "shades": [
          {
            "name": "Sizzle",
            "undertone": "Cool (for very deep skin)",
            "depth": 10
          },
          {
            "name": "Simmer",
            "undertone": "Cool (for deep skin)",
            "depth": 9
          },
          {
            "name": "Flicker",
            "undertone": "Cool (for tan skin)",
            "depth": 7
          },
          {
            "name": "Stoked",
            "undertone": "Cool (for medium skin)",
            "depth": 6
          },
          {
            "name": "Toasted",
            "undertone": "Cool (for light skin)",
            "depth": 4
          },
          {
            "name": "Smolder",
            "undertone": "Cool (for fair skin)",
            "depth": 3
          }
        ]
      }
    ]
  },
  "mac-studio-fix-fluid": {
    "source": "https://www.maccosmetics.com/products/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control",
    "families": [
      {
        "family": "Deep to rich",
        "shades": [
          {
            "name": "NW65",
            "undertone": "Neutral rosy",
            "depth": 10
          },
          {
            "name": "NC65",
            "undertone": "Neutral golden",
            "depth": 10
          },
          {
            "name": "NC63",
            "undertone": "Neutral golden",
            "depth": 10
          },
          {
            "name": "NW60",
            "undertone": "Neutral rosy",
            "depth": 10
          },
          {
            "name": "NW58",
            "undertone": "Neutral rosy",
            "depth": 10
          },
          {
            "name": "NW57",
            "undertone": "Neutral rosy",
            "depth": 10
          },
          {
            "name": "NW55",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NW53",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NW50",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NC60",
            "undertone": "Neutral golden",
            "depth": 9
          },
          {
            "name": "NW48",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NW47",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NW46",
            "undertone": "Neutral rosy",
            "depth": 9
          },
          {
            "name": "NW45",
            "undertone": "Neutral rosy",
            "depth": 8
          },
          {
            "name": "NW44",
            "undertone": "Neutral rosy",
            "depth": 8
          },
          {
            "name": "NC58",
            "undertone": "Neutral golden",
            "depth": 8
          }
        ]
      },
      {
        "family": "Medium to tan",
        "shades": [
          {
            "name": "NC55",
            "undertone": "Neutral golden",
            "depth": 8
          },
          {
            "name": "C55",
            "undertone": "Golden",
            "depth": 8
          },
          {
            "name": "NC50",
            "undertone": "Neutral golden",
            "depth": 8
          },
          {
            "name": "NW43",
            "undertone": "Neutral rosy",
            "depth": 8
          },
          {
            "name": "NC47",
            "undertone": "Neutral golden",
            "depth": 7
          },
          {
            "name": "NC46",
            "undertone": "Neutral golden",
            "depth": 7
          },
          {
            "name": "NC45.5",
            "undertone": "Neutral golden",
            "depth": 7
          },
          {
            "name": "C8",
            "undertone": "Golden",
            "depth": 7
          },
          {
            "name": "NC45",
            "undertone": "Neutral golden",
            "depth": 7
          },
          {
            "name": "NC44",
            "undertone": "Neutral golden",
            "depth": 7
          },
          {
            "name": "NW40",
            "undertone": "Neutral rosy",
            "depth": 6
          },
          {
            "name": "NW35",
            "undertone": "Neutral rosy",
            "depth": 6
          },
          {
            "name": "NW33",
            "undertone": "Neutral rosy",
            "depth": 6
          },
          {
            "name": "NW30",
            "undertone": "Neutral rosy",
            "depth": 6
          },
          {
            "name": "NC42",
            "undertone": "Neutral golden",
            "depth": 6
          },
          {
            "name": "NC40",
            "undertone": "Neutral golden",
            "depth": 6
          },
          {
            "name": "C5",
            "undertone": "Golden",
            "depth": 6
          }
        ]
      },
      {
        "family": "Light to medium",
        "shades": [
          {
            "name": "NC38",
            "undertone": "Neutral golden",
            "depth": 5
          },
          {
            "name": "NC35",
            "undertone": "Neutral golden",
            "depth": 5
          },
          {
            "name": "NC37",
            "undertone": "Neutral golden",
            "depth": 5
          },
          {
            "name": "NW25",
            "undertone": "Neutral rosy",
            "depth": 5
          },
          {
            "name": "C45",
            "undertone": "Golden",
            "depth": 5
          },
          {
            "name": "NC30",
            "undertone": "Neutral golden",
            "depth": 5
          },
          {
            "name": "NC27",
            "undertone": "Neutral golden",
            "depth": 5
          },
          {
            "name": "C4.5",
            "undertone": "Golden",
            "depth": 4
          },
          {
            "name": "C3.5",
            "undertone": "Golden",
            "depth": 4
          },
          {
            "name": "NW22",
            "undertone": "Neutral rosy",
            "depth": 4
          },
          {
            "name": "NC25",
            "undertone": "Neutral golden",
            "depth": 4
          },
          {
            "name": "NW18",
            "undertone": "Neutral rosy",
            "depth": 4
          },
          {
            "name": "C4",
            "undertone": "Golden",
            "depth": 4
          },
          {
            "name": "NW20",
            "undertone": "Neutral rosy",
            "depth": 3
          },
          {
            "name": "N6.5",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "C40",
            "undertone": "Golden",
            "depth": 3
          },
          {
            "name": "NC20",
            "undertone": "Neutral golden",
            "depth": 3
          }
        ]
      },
      {
        "family": "Fair to light",
        "shades": [
          {
            "name": "NW15",
            "undertone": "Neutral rosy",
            "depth": 3
          },
          {
            "name": "NC18",
            "undertone": "Neutral golden",
            "depth": 3
          },
          {
            "name": "N6",
            "undertone": "Neutral",
            "depth": 3
          },
          {
            "name": "N5",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "NC17",
            "undertone": "Neutral golden",
            "depth": 2
          },
          {
            "name": "NC16",
            "undertone": "Neutral golden",
            "depth": 2
          },
          {
            "name": "N4.75",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "NC15",
            "undertone": "Neutral golden",
            "depth": 2
          },
          {
            "name": "N4.5",
            "undertone": "Neutral",
            "depth": 2
          },
          {
            "name": "NW13",
            "undertone": "Neutral rosy",
            "depth": 2
          },
          {
            "name": "NC13",
            "undertone": "Neutral golden",
            "depth": 1
          },
          {
            "name": "N4",
            "undertone": "Neutral",
            "depth": 1
          },
          {
            "name": "NC12",
            "undertone": "Neutral golden",
            "depth": 1
          },
          {
            "name": "NW10",
            "undertone": "Neutral rosy",
            "depth": 1
          },
          {
            "name": "NC5",
            "undertone": "Neutral golden",
            "depth": 1
          },
          {
            "name": "NC10",
            "undertone": "Neutral golden",
            "depth": 1
          },
          {
            "name": "NW5",
            "undertone": "Neutral rosy",
            "depth": 1
          }
        ]
      }
    ]
  },
  "essence-silky-blur-concealer": {
    "source": "https://essencemakeup.com/products/silky-blur-hydrating-longwear-concealer",
    "families": [
      {
        "family": "Deep to rich",
        "shades": [
          {
            "name": "340",
            "undertone": "Undertone not listed by the brand",
            "depth": 10
          },
          {
            "name": "310",
            "undertone": "Undertone not listed by the brand",
            "depth": 10
          },
          {
            "name": "280",
            "undertone": "Undertone not listed by the brand",
            "depth": 9
          },
          {
            "name": "240",
            "undertone": "Undertone not listed by the brand",
            "depth": 9
          },
          {
            "name": "230",
            "undertone": "Undertone not listed by the brand",
            "depth": 8
          }
        ]
      },
      {
        "family": "Medium to tan",
        "shades": [
          {
            "name": "210",
            "undertone": "Undertone not listed by the brand",
            "depth": 8
          },
          {
            "name": "200",
            "undertone": "Cool rosy",
            "depth": 7
          },
          {
            "name": "190",
            "undertone": "Rosy peach",
            "depth": 7
          },
          {
            "name": "180",
            "undertone": "Neutral",
            "depth": 6
          },
          {
            "name": "170",
            "undertone": "Rosy peach",
            "depth": 6
          }
        ]
      },
      {
        "family": "Light to medium",
        "shades": [
          {
            "name": "160",
            "undertone": "Undertone not listed by the brand",
            "depth": 5
          },
          {
            "name": "150",
            "undertone": "Undertone not listed by the brand",
            "depth": 5
          },
          {
            "name": "130",
            "undertone": "Undertone not listed by the brand",
            "depth": 4
          },
          {
            "name": "120",
            "undertone": "Undertone not listed by the brand",
            "depth": 4
          },
          {
            "name": "100",
            "undertone": "Cool, neutral",
            "depth": 3
          }
        ]
      },
      {
        "family": "Fair to light",
        "shades": [
          {
            "name": "090",
            "undertone": "Undertone not listed by the brand",
            "depth": 3
          },
          {
            "name": "080",
            "undertone": "Undertone not listed by the brand",
            "depth": 2
          },
          {
            "name": "070",
            "undertone": "Undertone not listed by the brand",
            "depth": 2
          },
          {
            "name": "050",
            "undertone": "Neutral",
            "depth": 1
          },
          {
            "name": "020",
            "undertone": "Undertone not listed by the brand",
            "depth": 1
          }
        ]
      }
    ]
  }
};
