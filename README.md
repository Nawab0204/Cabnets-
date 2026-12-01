# Devine Timberworks — Website Documentation

Bespoke carpentry, joinery, and interior timberwork web application for **Devine Timberworks** (Rory Devine), Galway, Ireland.

## Running Locally

```bash
npm install
npm run dev
```

The Express + Vite server listens on `http://localhost:3000`.

## Production Build & Deployment

```bash
npm run build
NODE_ENV=production npm start
```

### Environment Variables

See `.env.example` for optional configuration:

- `PORT`: Server port (defaults to `3000`).
- `APP_URL`: Public URL of the deployed site.
- `RESEND_API_KEY`: Optional Resend API key for forwarding enquiry notifications via email.
- `ENQUIRY_FROM_EMAIL`: Verified sender address for Resend (e.g. `enquiries@yourdomain.ie`).
- `ENQUIRY_TO_EMAIL`: Recipient email address (defaults to `Devine.timberworks@gmail.com`).

All quotation enquiries submitted through `/contact` are validated server-side and stored in `data/enquiries.json`, with optional uploaded reference photographs saved to `data/uploads/`.

## Updating Photographs, Projects & Business Details

1. **Business Contact Details & Service Copy**: Edit `src/data/siteData.ts` (`BUSINESS_INFO`, `SERVICES_DATA`, `WHY_CHOOSE_PILLARS`, `PROCESS_STEPS`).
2. **Portfolio & Instagram Gallery Photos**:
   - Place Rory's actual completed project photographs inside `public/uploads/portfolio/` (or `src/assets/images/`).
   - Update `PORTFOLIO_PROJECTS` and `INSTAGRAM_GALLERY_ITEMS` in `src/data/projects.ts`.
   - Set `isIllustrativeConcept: false` once replaced with real completed project photographs.
3. **Category Filters**: Active filters on `/work` (`Media Walls`, `Storage`, `Wall Panelling`, `Other Timberwork`) automatically activate when matching projects exist in `src/data/projects.ts`.
