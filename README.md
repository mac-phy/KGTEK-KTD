# KG TEK LTD – Corporate Printing Solutions Website

React + TypeScript + Tailwind CSS (Vite). Routes are statically pre-rendered at build time and hydrated in the browser. No backend or paid APIs.

## Run
    npm install
    npm run dev       # development
    npm run build     # production build and pre-render pages in /dist
Deploy `dist/` to Netlify / Vercel / another static host. The homepage is `/`, the catalogue is `/products`, and product details are `/products/<slug>`. Routes are generated as clean-URL HTML files (for example, `products.html`, `about.html` and `products/<slug>.html`), with a static `404.html`. Vercel is configured to serve these files without `.html` suffixes.

## Production SEO URLs
Set `VITE_SITE_URL` to the exact production origin before building, for example in `.env.production`:

    VITE_SITE_URL=<the HTTPS origin assigned to your deployment>

The value must be an absolute production `http(s)` origin without a path. When it is configured, the build adds route-specific canonical URLs, absolute Open Graph URLs, a sitemap, and its location to `robots.txt`. If it is unset, the build still pre-renders route-specific metadata and structured data, but intentionally omits canonical URLs and the sitemap until the real domain is known. Localhost is rejected.

## Edit products
All nine printers live in `src/data/products.ts` (specs, features, image URL, official source URLs).
Company contact details: `src/lib/company.ts`. WhatsApp message wording: `src/lib/whatsapp.ts`.

## Items for manual completion (not verifiable from official Kyocera pages)
1. **Product photos – ECOSYS M3040idn and ECOSYS M3145idn**: local photos are currently stored in `public/image1.jpg` and `public/image2.jpg`, but their model attribution has not been verified from an official source. Confirm the M3145idn photo before changing its alt text or source attribution.
2. **Hot-linked images**: the other seven photos load directly from Kyocera's servers (URLs in `products.ts`).
   For production, download them from the `imageSourceUrl` pages and host them in `public/images/` for speed and reliability.
3. Specs omitted because the pages consulted did not publish them are listed per product in the `omitted` field.
4. Catalogue note: some Kyocera regional pages list model variants for other markets; confirm final configurations with Kyocera/your supplier.

## Contact form
No email backend: the form opens WhatsApp or the user's email app with the enquiry pre-written, and tells the visitor
it has NOT been delivered until they press Send.
