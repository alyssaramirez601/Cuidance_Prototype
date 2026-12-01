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

## Added later on Dec 1: content the app now reads from the admin

The app now copies two admin files into `data/adminContent.ts`: `guidance-content.ts` and `partner-highlights.ts`.
- **Guidance:** Education shows only the guidance marked **Published** (g1, g3, g5 and g8 right now). Each one shows its summary and a note that the full article is still being written. To show g2, g4, g6 or g7, publish it in the admin and let Alyssa know so the copy can be refreshed.
- **Product "Related guidance":** each row opens that guidance page. Rows that point to unpublished guidance are hidden. The two educational links point to the app's own articles: e1 to "Ingredient lists, in plain language" and e2 to "How to read a product label."
- **Partner Highlights on Home:** shows only the items marked **Approved** (ph1, ph3 and ph5). The chips filter by the admin's two labels.

**Please add to the admin:**
1. The app's 6 written Education articles, so the admin has every guidance item: "How to read a product label," "Ingredient lists, in plain language," "Trying a new product," "Shades for every skin tone," "Hair dye and heat smoothing safety" and "Testing a new body product." They're in `data/education.ts`, with their sources.
2. A body text field for guidance, so the app can show full articles instead of summaries.
3. Partner workshops, offers and collections. The Partners tab still uses the app's sample file `data/partnerContent.ts`, because the admin doesn't have these yet.
