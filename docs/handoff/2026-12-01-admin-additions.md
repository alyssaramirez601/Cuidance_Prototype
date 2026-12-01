# Admin Web additions for the Dec 1 app blend

The app now follows a Sephora and Ulta style layout (Alyssa, Dec 1). These pieces are in the app but have nowhere to live in the Admin Web yet. Alyssa's decision: keep them in the app, and Esme adds them to the admin.

## 1. Product Library: new fields

The app's product page reads `data/productLibrary.ts`, a copy of the admin's `shared/content/product-library.ts`. It shows these extra sections only when a product has the data:

| App field | What it shows | Suggested admin field |
| --- | --- | --- |
| `shades` | Details: shade names grouped by family (Light, Medium, Deep), each with its undertone and an optional NEW tag | Shade list: family, name, undertone, new (yes/no) |
| `whyLove` | "Why you'll love it": up to 3 short cards (title and one line) | Short benefit cards, each with a source |
| `howToUse` | "How to apply": 2 to 4 short steps | How-to steps, with the brand page as the source |

Also useful for the fit features (the "May fit you" tag, the "My care areas" filter, "Why it may fit you" and the "Best fit" sort): attributes per product, like the skin types or hair types it's made for, and whether it's vegan. Today the app only knows the care area, and works out "fragrance-free" from the ingredient list and the safety note.

## 2. Partner content: Offers and Workshops

The Partners tab (was Shop) has Offers (discount codes, samples) and Workshops (live and recorded). The admin's partner types are educational partnership, sponsored content and product information. Please add Offer and Workshop types, each with the Partner content or Sponsored label, a partner, dates, and for offers a code. Keep the tone calm: Partners is a partnership space, not a storefront.

## 3. Products added from Scan go to Review Tasks

The app tells people that products they add by hand are reviewed before they appear. They're saved to the `product_submissions` table with a status (pending, approved, declined). Please show them in Review Tasks so the team can approve or decline them.

## 4. Board notes

Each board in Saved now has an optional note (up to 500 characters, `boards.note`). This is the admin scope's "Saved Routine Notes". It's private to the person, so nothing is needed in the admin unless the team wants it for support.

## 5. Already matched in the app

- Article types now match Guidance Content: Article, How-to guide, Explainer.
- Category pages read the shared category tree, so the app and the admin list the same categories.
- Every partner item shows Partner content or Sponsored.
- Help and support answers the Account Support request types (can't access account, privacy question, update details, guest preview). Sending a request to the team isn't connected yet.
