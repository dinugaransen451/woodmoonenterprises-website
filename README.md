# Woodmoon Enterprises website

A static 7-page website in English and Sinhala. It needs no build step: upload the whole folder to any web host (Netlify, Hostinger, cPanel, GitHub Pages) and open `index.html`.

## Files

| File | What it is |
|---|---|
| `index.html` | Home |
| `products.html` | Timber types, standard sizes, timber calculator |
| `services.html` | Sawing, treatment, kiln drying, delivery, process |
| `guide.html` | Timber guide, comparison table (SEO page) |
| `gallery.html` | Filterable photo gallery, lightbox, videos |
| `about.html` | Story, values, team, licences |
| `contact.html` | Quote form, contact cards, map, FAQ |
| `assets/js/config.js` | **Business details**: phone, WhatsApp, email, delivery areas, map, social links, videos, team |
| `assets/js/translations.js` | **All text** in English (`en`) and Sinhala (`si`) |
| `assets/js/main.js` | Header, footer, language switch, WhatsApp button, calculator, form, gallery |
| `assets/css/style.css` | All styles and colours |
| `assets/img/` | Photos (WebP) |

## How to change things

- **Text:** edit `assets/js/translations.js`. Each line has the same key in `en` and `si`. The site reads this file, so a change there updates the page in both languages.
- **Phone, WhatsApp, email, delivery areas:** edit `assets/js/config.js`.
- **Photos:** replace a file in `assets/img/` with your own photo using the same name (for example `sawing.webp`). JPG also works if you change the file name in the page.
- **Videos:** add YouTube video IDs in `config.js` under `videos`.
- **Team:** add names and photo paths in `config.js` under `team`.
- **Reviews:** replace `rev.1` to `rev.3` in `translations.js` with real reviews, then set `sampleReviews: false` in `config.js`.

## Still to confirm before going live

- WhatsApp number (currently the same as the phone: 077 779 3059).
- Opening hours (`hours.week`, `hours.sun`).
- Delivery areas.
- Full street address (`addr`) and the map search (`mapQuery`).
- Timber treatment time, whether customers can bring their own logs, payment methods (FAQ answers 2, 6 and 7).
- Licence and registration details (`lic.text`).
- The list of timber types and sizes you actually stock.
- The Sinhala text should be checked by a native speaker.
- All photos are free Unsplash sample photos. Replace them with real photos of your yard.

## Quote form

The form has no server, so it does not email anything. After a customer fills it in, the site shows a thank-you message and a "Send via WhatsApp" button that sends all the details to your WhatsApp. If you also want the form emailed to you, connect it to a form service such as Formspree or Netlify Forms.

## SEO

Each page has its own title and meta description, and every page carries LocalBusiness schema (address, phone, opening hours). If you change your hours or phone, update them in the `<script type="application/ld+json">` block at the top of each page too.
