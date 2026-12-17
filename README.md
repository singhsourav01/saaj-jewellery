# SAAJ Jewellery — static website

A responsive, animated static website for **SAAJ Jewellery, Wagholi, Pune 412207**: fashion, imitation and bridal jewellery to buy or rent.

The site uses plain HTML, CSS and JavaScript. It has no backend, no build step, no API keys and no Instagram credentials. All libraries are stored inside the project.

| | |
|---|---|
| Pages | `index` · `collections` · `collection` · `product` · `bridal` · `rentals` · `lookbook` · `reels` · `about` · `contact` · `wishlist` · `faq` · `privacy` · `404` |
| Libraries (local, pinned) | GSAP 3.15.1 + ScrollTrigger · Lenis 1.3.31 · Swiper 11.2.10 |
| Fonts (local) | Cormorant Garamond · Manrope · Noto Serif Devanagari (SIL Open Font License) |
| Languages | English and Marathi (switch in the header; the choice is remembered) |
| Enquiries | Every enquiry opens WhatsApp with a pre-filled message to **+91 95886 99059**. Nothing is sent until the customer presses Send in WhatsApp. |

---

## 1. Run it locally

The pages load their scripts with relative paths, so any static server works. Opening the files directly with `file://` mostly works too, but a local server is more reliable.

- **VS Code:** install the *Live Server* extension, right-click `index.html`, then choose **Open with Live Server**.
- **Python:** `cd saaj-jewellery` then `python -m http.server 8080`, and open <http://localhost:8080>.
- **Node:** `npx serve saaj-jewellery`

## 2. Deploy

Upload the **contents** of `saaj-jewellery/` (where `index.html` sits) as the site root.

| Host | Steps |
|---|---|
| **Netlify** | Drag the folder onto app.netlify.com/drop, or connect a Git repository. Build command: none. Publish directory: `.` Netlify serves `404.html` automatically. |
| **Vercel** | `vercel` in the folder, framework "Other". No build command, output directory `.` |
| **Cloudflare Pages** | Create a project, upload the folder directly (no build). `404.html` is used automatically. |
| **GitHub Pages** | Push the folder contents to a repository, then go to Settings → Pages → deploy from branch, root. `404.html` is used automatically. |
| **Apache / cPanel** | Upload to `public_html/`. The included `.htaccess` sets `ErrorDocument 404 /404.html`. If the site lives in a sub-folder, change that path. |

### Before going live: set the domain

Search all files for `YOUR-DOMAIN` and replace it with the real domain, for example `www.saajjewellery.in`. It appears in:

- every page's `<link rel="canonical">` and `og:url`
- `sitemap.xml` and the `Sitemap:` line in `robots.txt`

Also:

- Set `siteUrl` in `assets/data/business.js` to the same domain.
- For the best social previews, change each page's `og:image` to an absolute URL (`https://YOUR-DOMAIN/assets/images/branding/og-image.jpg`).

---

## 3. Editing content

All business data lives in **`assets/data/`**, as plain JavaScript files you can edit in any text editor.

### Business details — `assets/data/business.js`

This file holds the phone and WhatsApp number, address lines, Google Maps link, Instagram handle and default WhatsApp greeting. Pages read these values when they load: links and text marked `data-biz-href` or `data-biz-text` are filled in automatically, so a change here updates the whole site.

Fields intentionally left **empty or `null`** until the business confirms them:

- `streetAddress`: only "Wagholi, Pune 412207" is shown today.
- `email`: no email address is published.
- `openingHours`: the site says "please call or message to confirm the store is open".
- `established`
- `mapsEmbedUrl`: the contact page shows a styled card with a **Get Directions** button instead of an embedded map. To embed the real map, paste the *Embed a map* `src` URL from Google Maps here.
- `logo`: the site uses a typographic "SAAJ" wordmark. Once the original logo is available, save it as `assets/images/branding/saaj-logo.svg` (or `.png`) and set `logo: 'assets/images/branding/saaj-logo.svg'`.

`showIllustrativeNotice: true` keeps the "Illustrative" labels on the current images. Set it to `false` only once **all** images are real store photos.

### Collections — `assets/data/collections.js`

Each collection has:

- `slug`
- `name` and `name_mr`
- `blurb` and `blurb_mr`
- `cover` (an image path, or `null` for an ornamental placeholder)
- `tone`
- an optional `reel` (an Instagram reel ID)
- `confirmed`

**Confirmed collections** come from the shop's own Instagram highlights and reel themes. They appear in the menus, the home page, the collections page and the sitemap.

**Proposed categories** (`confirmed: false`) are hidden. To show them, set `showProposedCategories: true` in `business.js`. To publish just one of them, change its `confirmed` to `true` once the shop confirms it stocks that category.

Occasions live in `SAAJ.data.occasions` in the same file. An occasion with `visible: false` is hidden until it has content.

### Products — `assets/data/products.js`

Copy an existing entry and change it:

```js
{
  id: 'kolhapuri-saaj-01',            // unique, lower-case, no spaces → product.html?id=kolhapuri-saaj-01
  name: 'Kolhapuri Saaj', name_mr: 'कोल्हापुरी साज',
  collection: 'antique-necklaces',    // a collection slug
  occasions: ['weddings', 'festivals'],
  enquiry: ['buy', 'rent'],           // which WhatsApp buttons to show
  images: [{ src: 'assets/images/products/kolhapuri-saaj-1.webp', alt: 'Kolhapuri saaj necklace on maroon velvet' }],
  description: '…', description_mr: '…',
  details: ['…'],
  reel: null,                          // optional Instagram reel ID
  featured: true,                      // show on the home page "Saaj Edit"
  illustrative: false                  // false = a real photo of real stock
}
```

Prices are never shown. Every product says **"Enquire for Price"**, and the structured data has no price.

**The 8 current products are illustrative examples** made from AI imagery. They do not represent confirmed store stock. Before launch, replace them with real pieces or delete them.

### Images

| Folder | Use |
|---|---|
| `assets/images/hero/` | Home hero. `hero-bridal-1774/1200/800.webp` plus `-mobile.webp` (portrait crop). |
| `assets/images/collections/` | Collection covers, at 627 px and 400 px. |
| `assets/images/products/` | Product photos. Square or 4:5, about 1200 px, WebP preferred. |
| `assets/images/bridal/` | Bridal page detail crops. |
| `assets/images/lookbook/` | Lookbook scenes. |
| `assets/images/store/` | Store photos for About and Contact; none have been supplied yet. |
| `assets/images/thumbnails/` | Optional reel poster images. |
| `assets/images/branding/` | Logo and `og-image.jpg` (1200×630 social preview). |

Tips: export WebP at quality 80–85, and write `alt` text that describes the jewellery itself.

### Lookbook hotspots — `SAAJ.data.lookbook` in `products.js`

Each scene has an `image` and a `focus` (the CSS `object-position`, such as `{ x: 72, y: 35 }`). It also has `hotspots`, each with an `x` and `y` given as **percentages of the original image** plus a `product` ID or a `label`.

Hotspots are re-positioned in JavaScript for the cropped (`object-fit: cover`) view, so they stay on the item at every screen size. To place one, open the original image in any editor, read the item's pixel position, and divide by the image width or height.

**Every hotspot must sit on a piece that is actually visible in that photo.**

### Instagram reels — `assets/data/reels-data.js`

- `SAAJ.data.reelIds` holds all **374** reel IDs taken from the original `dist/app.js`, in the same order. Three long IDs are kept exactly as they were.
  - To add a reel, paste its ID (the part after `/reel/` in the Instagram URL) into the list.
  - Keep the first four in place: they are the featured reels.
- `SAAJ.data.reelMeta` gives a reel a title, a category and `featured: true`. Reels without metadata are listed as "From the archive".
- `SAAJ.data.reelCategories` holds the filter chips.

How the gallery behaves:

- It shows 12 reels, then **Load more** or page numbers.
- **Go to reel No.** jumps to any reel.
- Instagram is contacted **only when a reel is opened**: no embed loads before a click.
- Only one player is open at a time. Closing it removes the embed.
- Each reel has **Ask on WhatsApp**, **Open on Instagram** and **Share** (Web Share, with copy-link as a fallback).

Reels are Instagram links that play in Instagram's own embed player. They are **not** downloaded video files. Instagram may ask some visitors to sign in, and "Open on Instagram" is always offered.

**Mode A: local video files.** If the shop provides MP4 files, put them in `assets/videos/reels/` and add the reel ID to `reelMeta`:

```js
'C3Am0_NolBD': { title: 'The Bridal Edit', category: 'bridal', featured: true,
  video: 'assets/videos/reels/bridal-edit.mp4', poster: 'assets/images/thumbnails/bridal-edit.webp',
  captions: 'assets/videos/reels/bridal-edit.vtt' }
```

That reel then plays from the site's own `<video>` player, with captions if supplied, instead of the Instagram embed. Use posters that show the actual jewellery in that video.

### FAQ — `assets/data/faq-data.js`

The FAQ is grouped into Buying, Rentals, Visiting the store and This website, with Marathi text in `q_mr` / `a_mr`. The answers deliberately contain **no invented policies**. Rental charges, deposits, returns and delivery are all "discussed directly with the store".

### Translations — `assets/data/translations.js`

All interface text is stored in `en` and `mr` key–value pairs. Any key missing from Marathi falls back to English.

**The Marathi text should be reviewed by a native speaker before launch.**

### Editing page HTML

Pages are plain static HTML, so edit them directly. The header, footer, mobile menu, mega menu and search are built by `assets/js/components.js`, so a change there applies to every page.

---

## 4. How it works (for developers)

```
assets/
  css/  variables · reset · global · components · home · collections · product · rentals (inner pages) · animations · responsive
  js/   language · components · whatsapp · wishlist · navigation · search · smooth-scroll · animations · sliders · lightbox · collections · product · rentals · reels · main
  data/ business · collections · products · reels-data · faq-data · translations
  vendor/ gsap · lenis · swiper   (pinned, local)
```

- **Scripts:** classic deferred `<script>` files share one namespace, `window.SAAJ`. There are no ES modules, so the site works on any static host.
- **Boot order:** `main.js` boots each module separately inside `try/catch`, so one failure cannot break the page.
- **Progressive enhancement:**
  - Content is visible without JavaScript; a `<noscript>` navigation is provided.
  - Hidden "before animation" states apply only under `html.anim-ready`, which is added after GSAP has loaded. If a script fails, nothing stays invisible.
  - If Swiper is missing, the sliders become scrollable rows.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the site skips the intro, Lenis smooth scrolling, page curtains, the parallax, pinned and scroll-scrubbed effects, and the custom cursor. Everything is shown in place.
- **Intro:** the preloader plays once per browser session on the home page only. It can be skipped with Escape or the Skip button, and has a 4.5-second failsafe.
- **Wishlist:** stored in `localStorage` (`saaj-wishlist`) on the visitor's device only. The wishlist page can send the whole list to WhatsApp.
- **WhatsApp messages:** all text is built with `encodeURIComponent`. Form data is never stored or sent anywhere else.
- **Rental form:**
  - checks the name, a valid Indian mobile number, the event date (past dates are blocked both with `min` and in validation) and the occasion
  - shows errors next to each field with `aria-invalid`
  - opens WhatsApp only once all fields are valid
- **SEO:**
  - each page has its own title, description, canonical URL, Open Graph and Twitter tags
  - JSON-LD: `JewelryStore` (name, phone, locality, postcode, Maps link, Instagram), `BreadcrumbList`, `FAQPage` and `Product` without any price or rating
  - `sitemap.xml`, `robots.txt` (the wishlist is excluded), `site.webmanifest` and favicons
  - JSON-LD deliberately has **no** opening hours, coordinates, reviews, ratings, prices, founding date or email

## 5. Testing performed

The site was tested in desktop Chrome (driven by Playwright) at 1440×900 and at a 390×844 mobile size with touch.

Page checks:

- All 14 pages, plus the collection and product pages with valid, empty and invalid IDs, load with **0 console errors**, **0 failed local requests** and **0 horizontal overflow** at both sizes.
- Each page has exactly one `<h1>`.

Functional checks:

| Area | Result |
|---|---|
| Rental form | Blocks an empty submission (4 field errors). Rejects past dates and invalid mobile numbers. The date `min` is today. A valid submission opens `https://wa.me/919588699059?text=…` with every field, and special characters (`& ? ;`) are correctly encoded. |
| Contact form | Validates; the mobile number is optional; the WhatsApp message is correct. |
| Links | All 19 WhatsApp links on the home page are well-formed. Phone, Instagram and Maps links are correct. |
| Wishlist | Products and collections can be saved. The header count updates. Items persist after a reload. The wishlist page lists them and builds the WhatsApp message. |
| Search | Live results. Escape closes it; `/` opens it. |
| Quick view | Opens and closes (Escape or backdrop). |
| Menus | The mega menu opens on hover. The mobile menu opens and Escape closes it. |
| Reels | **No Instagram request before a click.** 12 reels at first, then load more (24) and pagination (page 3 shows 25–36). The player opens the right embed. Next and previous work. Jumping to No. 374 shows the last ID. The WhatsApp link includes the reel URL. Closing removes the embed. The Featured filter shows 4. |
| Lookbook | 8 hotspots are rendered, and selecting one opens its piece. |
| FAQ | The accordion expands; the `FAQPage` JSON-LD is present. |
| Marathi | The switch applies the language, it persists across pages, and there is no overflow. |
| Reduced motion | No intro, no smooth scrolling, no hidden content. |
| Preloader | Plays on the first visit, then hides, and does not repeat in the same session. |

A bug found and fixed during testing: after using next, previous or jump in the reel player, keyboard focus was lost, so Escape no longer closed the player.

### Not verified, or only partly verified

- **Instagram embeds actually playing.** External requests were blocked during testing. Embeds depend on Instagram and may require some visitors to sign in.
- **WhatsApp itself.** URLs were captured and checked but not opened in WhatsApp.
- **Real browsers other than Chromium** (Safari/iOS, Firefox, Samsung Internet) and real phones. Touch swiping, the iOS date picker and Safari's Web Share sheet were not tested on devices.
- **Screen readers.** ARIA roles, focus traps, labels and keyboard paths were built in and partly checked, but not tested with NVDA or VoiceOver.
- **Animation timing.** Pinned and scroll-scrubbed sections, page curtains and the custom cursor were checked with screenshots only, not watched frame by frame.
- **Lighthouse or performance scores** were not measured.
- **Marathi translation quality** was not reviewed by a native speaker.

---

## 6. Missing business assets: please supply

The website works today, but these items are placeholders or omitted. **Nothing below has been invented.**

1. **The logo file** (SVG or high-resolution PNG). A typographic wordmark is used for now.
2. **Real product photos.** All current images are AI illustrations, labelled "Illustrative", and the 8 products are examples.
3. **Store photos**, inside and outside, for About and Contact.
4. **Opening hours.**
5. **Full street address** and, if wanted, a Google Maps embed URL.
6. **Email address**, if the shop wants one published.
7. **Reel titles and categories.** Only 4 of the 374 reels are described; the rest are listed as "From the archive". Real posters, or MP4 files for Mode A, are optional.
8. **Hero and bridal videos.** `assets/videos/` is empty, and "Watch Film" opens a real Instagram reel instead.
9. **Rental terms**: charges, deposit, duration and return arrangements. The site currently says these are discussed with the store.
10. **Customer reviews.** The "customer experiences" section was deliberately **left out** because no genuine reviews were supplied. If the shop shares real reviews with permission, they can be added as a simple section. Do not add review or rating structured data unless the reviews are collected on this site.
11. **Domain name**, for canonical URLs, the sitemap and social previews (see section 2).
12. **A Marathi review** of `translations.js`, `collections.js` and `faq-data.js`.
13. **Legal review** of `privacy.html`, which is a plain-language summary and not legal advice.

## 7. Licences

- **GSAP 3.15.1 and ScrollTrigger:** GSAP Standard "no charge" licence (free for commercial use since 2024; see gsap.com/standard-license). The licence file could not be downloaded alongside the library, so check the terms at that URL.
- **Lenis:** MIT (`assets/vendor/lenis/LICENSE`)
- **Swiper:** MIT (`assets/vendor/swiper/LICENSE`)
- **Fonts:** SIL Open Font License 1.1 (`assets/fonts/OFL-LICENSE.txt`)
- **Images:** derived from the illustrative images in the original project (`dist/bridal.webp`, `dist/edit.webp`). Replace them with the shop's own photography.
