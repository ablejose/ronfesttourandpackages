# RONFEST Tour & Packages — Travel with Roni

Static Next.js 14 site (App Router, Tailwind, `output: "export"`) for a group-tour operator in Adoor, Kerala.

- `data/packages.ts` — every package: itinerary, menus, inclusions, places. Edit here; pages regenerate.
- `data/site.ts` — phone, WhatsApp number, address, Instagram.
- `lib/whatsapp.ts` — builds the pre-filled WhatsApp booking messages.
- `public/images/` — destination photos from Wikimedia Commons; licences in `data/photo-credits.json` (shown at `/credits`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```
