// Copied from the Admin Web's shared content (guidance-content.ts and partner-highlights.ts) on Dec 1, 2026,
// so the app shows what the admin manages (Alyssa, Dec 1). Regenerate when the admin changes; don't edit by hand.
// The app shows guidance marked Published and partner highlights marked Approved. Everything else waits in the admin.

export type AdminGuidance = { id: string; title: string; summary: string; longSummary: string; careArea: string; type: 'Educational article' | 'How-to guide' | 'Explainer'; status: string; source: string };
export type AdminHighlight = { id: string; title: string; label: 'Partner content' | 'Sponsored'; partner: string; placement: string; disclosureType: string; status: string; preview: { title: string; text: string } | null; sourceApproval: string };

export const adminGuidance: AdminGuidance[] = [
  {
    "id": "g1",
    "title": "Understanding sensitive skin",
    "summary": "What sensitive skin can look and feel like, common triggers, and ways to care for it.",
    "longSummary": "This article explains what sensitive skin can look and feel like, common factors that may contribute to sensitivity, and practical ways to care for sensitive skin, including ingredient and product considerations.",
    "careArea": "Skin",
    "type": "Educational article",
    "status": "Published",
    "source": "Cuidance editorial team"
  },
  {
    "id": "g2",
    "title": "Finding a starting point for textured hair",
    "summary": "Gentle ways to build a hair care routine that works for your texture and goals.",
    "longSummary": "",
    "careArea": "Hair",
    "type": "How-to guide",
    "status": "In review",
    "source": ""
  },
  {
    "id": "g3",
    "title": "How ingredient notes support better choices",
    "summary": "A guide to common ingredient notes and what they can (and can't) tell you.",
    "longSummary": "",
    "careArea": "Ingredients",
    "type": "Explainer",
    "status": "Published",
    "source": ""
  },
  {
    "id": "g4",
    "title": "Choosing makeup coverage and shade family",
    "summary": "Key things to consider when selecting coverage and finding a shade family.",
    "longSummary": "",
    "careArea": "Makeup",
    "type": "Educational article",
    "status": "Draft",
    "source": ""
  },
  {
    "id": "g5",
    "title": "Caring for your skin barrier",
    "summary": "What the skin barrier is and everyday habits that can help support it.",
    "longSummary": "",
    "careArea": "Skin",
    "type": "Explainer",
    "status": "Published",
    "source": ""
  },
  {
    "id": "g6",
    "title": "Build a simple, consistent routine",
    "summary": "How to create a manageable routine that fits your needs and lifestyle.",
    "longSummary": "",
    "careArea": "General care",
    "type": "How-to guide",
    "status": "Draft",
    "source": ""
  },
  {
    "id": "g7",
    "title": "Understanding hair porosity",
    "summary": "What hair porosity means and how it can inform your product and care choices.",
    "longSummary": "",
    "careArea": "Hair",
    "type": "Explainer",
    "status": "In review",
    "source": ""
  },
  {
    "id": "g8",
    "title": "Reading product labels with confidence",
    "summary": "Tips for spotting key information on product labels.",
    "longSummary": "",
    "careArea": "Ingredients",
    "type": "How-to guide",
    "status": "Published",
    "source": ""
  }
];

export const adminHighlights: AdminHighlight[] = [
  {
    "id": "ph1",
    "title": "Ingredient education spotlight",
    "label": "Partner content",
    "partner": "Partner A",
    "placement": "Article in guidance library",
    "disclosureType": "Educational partnership",
    "status": "Approved",
    "preview": {
      "title": "A closer look at bakuchiol",
      "text": "Learn what bakuchiol is, how it's used in skincare, and what to know as you consider whether it may be right for you."
    },
    "sourceApproval": "Content provided by partner and reviewed by Cuidance content team."
  },
  {
    "id": "ph2",
    "title": "Care category partner highlight",
    "label": "Sponsored",
    "partner": "Partner B",
    "placement": "Topic hub module",
    "disclosureType": "Sponsored content",
    "status": "In review",
    "preview": null,
    "sourceApproval": ""
  },
  {
    "id": "ph3",
    "title": "Product information feature",
    "label": "Partner content",
    "partner": "Partner C",
    "placement": "Related content module",
    "disclosureType": "Product information",
    "status": "Approved",
    "preview": null,
    "sourceApproval": ""
  },
  {
    "id": "ph4",
    "title": "Seasonal care partner spotlight",
    "label": "Sponsored",
    "partner": "Partner D",
    "placement": "Homepage highlight",
    "disclosureType": "Sponsored content",
    "status": "Draft",
    "preview": null,
    "sourceApproval": ""
  },
  {
    "id": "ph5",
    "title": "Care routine education series",
    "label": "Partner content",
    "partner": "Partner A",
    "placement": "Guidance collection",
    "disclosureType": "Educational partnership",
    "status": "Approved",
    "preview": null,
    "sourceApproval": ""
  }
];
