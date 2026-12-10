# Mumbai Explorer

Treks, hill stations, beaches, adventure, city tours and cafes in and around Mumbai.
Installs on your phone's home screen and works offline.

## Files

| File | What it is |
|---|---|
| `data/experiences.json` | **The main list.** Edit this to add or change experiences. |
| `data/food.json` | Cafes & restaurants in Mumbai, Thane, Navi Mumbai, Mira-Bhayandar, Vasai-Virar (from OpenStreetMap). Refreshed automatically every month. |
| `index.html`, `app.js`, `styles.css` | The app. |
| `sw.js` | Offline support. Bump `VERSION` in it whenever you change the app files. |
| `scripts/fetch-food.mjs` | Downloads the food data. |
| `.github/workflows/refresh-food.yml` | Runs that script on the 1st of each month. |

## Publish on GitHub Pages

1. Create a new repository on github.com (e.g. `mumbai-explorer`), public.
2. Upload all these files, keeping the folders (`data/`, `icons/`, `scripts/`, `.github/`).
3. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. After a minute the site is at `https://<your-username>.github.io/mumbai-explorer/`.
5. For the monthly refresh: **Settings → Actions → General → Workflow permissions → Read and write**.

## Install on your phone

Open the site once while online, then:
- **Android (Chrome):** ⋮ → *Install app* / *Add to Home screen*
- **iPhone (Safari):** Share → *Add to Home Screen*

## Adding a new experience

- **Quick, on your phone:** tap ＋ in the app. It's saved on that phone.
- **Permanently, for everyone/every device:** open `data/experiences.json` on GitHub (the GitHub app works), tap edit, and add an entry before the final `]`:

```json
    { "name": "Sandhan Valley", "category": "adventure", "area": "Samrad, Bhandardara", "distanceKm": 180,
      "difficulty": "Moderate", "duration": "2 days", "season": "Oct-May", "tags": ["canyon"],
      "notes": null, "link": null, "getThere": "CR to Kasara, then jeep", "cost": "₹2,500-4,000", "fee": "paid" }
```

Remember the comma after the previous entry. Categories: `treks`, `hills`, `beaches`, `adventure`, `city`, `nature`, `cafes`.
Season format: `"Oct-Feb"`, `"Jun-Sep"`, `"All year"`.
Tip: in the app, **My list → Copy my added items as JSON** gives you ready-to-paste lines.

## Your personal data

Statuses, plans, ratings, notes, price corrections and items you add live in the browser on that phone.
Use **My list → Download backup** now and then; **Restore backup** brings it back on a new phone.

Food data © OpenStreetMap contributors, available under the Open Database License (ODbL).

Crafted by Vishal. © 2026 Vishal. All rights reserved.
