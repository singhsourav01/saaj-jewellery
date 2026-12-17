/* =====================================================================
   Products
   ---------------------------------------------------------------------
   IMPORTANT: every entry below is an ILLUSTRATIVE listing built from
   illustrative (AI-generated) imagery supplied with the previous site.
   They are NOT confirmed store inventory. Replace them with real pieces
   (see README → "Adding a product") and set `illustrative: false`.

   Never add prices, stock counts, metal purity or material claims here
   unless the store has confirmed them.

   Fields
     id           unique, URL-safe — used as product.html?id=<id>
     name         display name (name_mr optional Marathi name)
     collection   slug from collections.js
     occasions    slugs from SAAJ.data.occasions
     enquiry      which enquiry buttons to show: 'buy' and/or 'rent'
                  ('rent' only asks about availability — it never books)
     images       first = primary, second = shown on hover
     details      short, visual descriptions only
     reel         optional Instagram reel identifier
     featured     shown in "The Saaj Edit" on the homepage
   ===================================================================== */
window.SAAJ = window.SAAJ || {};
SAAJ.data = SAAJ.data || {};

SAAJ.data.products = [
  {
    id: 'peacock-jhumkas-01',
    name: 'Peacock Dome Jhumkas', name_mr: 'मोर नक्षी झुमके',
    collection: 'earrings',
    occasions: ['weddings', 'festivals', 'engagement'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/collections/jhumkas.webp', alt: 'Illustrative pair of peacock dome jhumkas with pearl-finish drops on burgundy velvet' },
      { src: 'assets/images/products/jhumkas-detail.webp', alt: 'Close-up of the floral stud and peacock-carved dome of the jhumka' }
    ],
    description: 'A floral stud top leads to a domed jhumka carved with facing peacocks, edged with a row of red stones and finished with pearl-finish drops.',
    details: ['Floral stud top', 'Peacock-carved dome', 'Pearl-finish drops'],
    reel: null, featured: true, illustrative: true
  },
  {
    id: 'rajwadi-elephant-bangles-01',
    name: 'Rajwadi Elephant Bangles', name_mr: 'राजवाडी हत्ती बांगड्या',
    collection: 'rajwadi-bangles',
    occasions: ['weddings', 'traditional-functions'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/collections/bangles.webp', alt: 'Illustrative pair of broad Rajwadi bangles with elephant motifs on ivory silk' },
      { src: 'assets/images/products/bangles-detail.webp', alt: 'Close-up of elephant and floral motifs on the Rajwadi bangle' }
    ],
    description: 'Broad Rajwadi bangles sculpted with elephants and floral medallions, set with red and green stones between beaded borders.',
    details: ['Elephant motifs', 'Floral medallions', 'Beaded borders'],
    reel: null, featured: true, illustrative: true
  },
  {
    id: 'matte-mangalsutra-01',
    name: 'Matte Mangalsutra with Floral Pendant', name_mr: 'फुलांच्या पेंडंटचे मॅट मंगळसूत्र',
    collection: 'matte-mangalsutras',
    occasions: ['everyday-wear', 'weddings'],
    enquiry: ['buy'],
    images: [
      { src: 'assets/images/collections/mangalsutra.webp', alt: 'Illustrative matte mangalsutra with black beads and a floral pendant on emerald satin' },
      { src: 'assets/images/products/mangalsutra-detail.webp', alt: 'Close-up of the floral pendant with a red centre stone and a ribbed drop' }
    ],
    description: 'Twin strands of black beads with matte gold-tone spacers, meeting at a floral pendant with a red centre stone and a ribbed drop.',
    details: ['Double black-bead strand', 'Floral pendant', 'Ribbed drop'],
    reel: 'DgwE9dfRvb7', featured: true, illustrative: true
  },
  {
    id: 'coral-temple-necklace-01',
    name: 'Coral Temple Necklace', name_mr: 'पोवळ्याचा टेम्पल नेकलेस',
    collection: 'coral-jewellery',
    occasions: ['festivals', 'traditional-functions', 'weddings'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/collections/coral-necklace.webp', alt: 'Illustrative temple necklace with coin medallions and coral-tone beads on rust velvet' },
      { src: 'assets/images/products/coral-necklace-detail.webp', alt: 'Close-up of the central deity medallion and coral-tone bead drops' }
    ],
    description: 'A sculpted collar of coin medallions and ribbed beads, punctuated with coral-tone drops around a central deity medallion.',
    details: ['Coin medallions', 'Coral-tone beads', 'Central temple medallion'],
    reel: 'Dg9Tzr3gIk6', featured: true, illustrative: true
  },
  {
    id: 'bridal-temple-necklace-01',
    name: 'Bridal Temple Necklace', name_mr: 'वधूसाठी टेम्पल नेकलेस',
    collection: 'heritage-jewellery',
    occasions: ['weddings', 'engagement'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/bridal/bridal-necklace.webp', alt: 'Illustrative temple necklace with peacock motifs, layered with a long coin necklace' },
      { src: 'assets/images/bridal/bridal-portrait.webp', alt: 'The temple necklace styled in a full bridal look' }
    ],
    description: 'A temple pendant flanked by peacocks, framed with red stones and bead drops — styled here with a long coin necklace for a layered bridal look.',
    details: ['Temple pendant', 'Peacock motifs', 'Layer with coin necklace'],
    reel: 'C3Am0_NolBD', featured: true, illustrative: true
  },
  {
    id: 'pearl-nath-01',
    name: 'Pearl Maharashtrian Nath', name_mr: 'मोत्यांची नथ',
    collection: 'bridal-jewellery',
    occasions: ['weddings', 'festivals'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/bridal/bridal-nath.webp', alt: 'Illustrative close-up of a pearl-finish Maharashtrian nath with a red stone' },
      { src: 'assets/images/bridal/bridal-portrait.webp', alt: 'The nath styled in a full bridal look' }
    ],
    description: 'The classic Maharashtrian nath — a curve of pearl-finish beads with a red stone accent.',
    details: ['Pearl-finish curve', 'Red stone accent', 'Traditional silhouette'],
    reel: 'C3Am0_NolBD', featured: true, illustrative: true
  },
  {
    id: 'temple-jhumkas-01',
    name: 'Temple Jhumkas with Pearl Drops', name_mr: 'मोत्यांच्या लटकनाचे टेम्पल झुमके',
    collection: 'earrings',
    occasions: ['weddings', 'engagement'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/bridal/bridal-jhumka.webp', alt: 'Illustrative temple jhumka with a round stud and pearl-finish drops' },
      { src: 'assets/images/bridal/bridal-portrait.webp', alt: 'The jhumkas styled in a full bridal look' }
    ],
    description: 'A round stone-set stud above a peacock-carved dome, finished with a fringe of pearl-finish drops.',
    details: ['Round stud', 'Peacock dome', 'Pearl-finish fringe'],
    reel: null, featured: true, illustrative: true
  },
  {
    id: 'antique-choker-01',
    name: 'Antique Stone Choker', name_mr: 'अँटिक खड्यांचा चोकर',
    collection: 'antique-necklaces',
    occasions: ['weddings', 'traditional-functions'],
    enquiry: ['buy', 'rent'],
    images: [
      { src: 'assets/images/bridal/bridal-choker.webp', alt: 'Illustrative antique-finish choker with rows of red stones and bead borders' },
      { src: 'assets/images/bridal/bridal-necklace.webp', alt: 'The choker layered with a temple necklace' }
    ],
    description: 'Rows of red stones between fine bead borders, sitting close to the neck — a choker made for layering.',
    details: ['Red stone rows', 'Fine bead borders', 'Made for layering'],
    reel: 'Dg9Tzr3gIk6', featured: true, illustrative: true
  }
];

/* =====================================================================
   Lookbook scenes
   ---------------------------------------------------------------------
   Hotspot x / y are percentages of the ORIGINAL image (not the crop
   shown on screen) — the site recalculates positions for any screen
   size. Only mark items that are genuinely visible in the photograph.
   `focus` sets the CSS object-position used when the image is cropped.
   ===================================================================== */
SAAJ.data.lookbook = [
  {
    id: 'bridal-look',
    title: 'The Bridal Look', title_mr: 'वधूचा लुक',
    image: 'assets/images/hero/hero-bridal-1774.webp', width: 1774, height: 887,
    alt: 'Illustrative bridal portrait in a maroon silk saree wearing a pearl nath, temple jhumkas, a stone choker and layered temple necklaces',
    focus: { x: 72, y: 35 },
    hotspots: [
      { x: 60.2, y: 33.8, label: 'Nath', product: 'pearl-nath-01' },
      { x: 79.9, y: 41.5, label: 'Jhumkas', product: 'temple-jhumkas-01' },
      { x: 78.6, y: 60.8, label: 'Choker', product: 'antique-choker-01' },
      { x: 76.9, y: 75.5, label: 'Temple necklace', product: 'bridal-temple-necklace-01' }
    ]
  },
  {
    id: 'jhumka-look', title: 'Peacock Jhumkas', title_mr: 'मोर झुमके',
    image: 'assets/images/collections/jhumkas.webp', width: 627, height: 627,
    alt: 'Illustrative pair of peacock dome jhumkas on burgundy velvet', focus: { x: 50, y: 50 },
    hotspots: [{ x: 30, y: 55, label: 'Jhumkas', product: 'peacock-jhumkas-01' }]
  },
  {
    id: 'bangles-look', title: 'Rajwadi Bangles', title_mr: 'राजवाडी बांगड्या',
    image: 'assets/images/collections/bangles.webp', width: 627, height: 627,
    alt: 'Illustrative Rajwadi bangles with elephant motifs on ivory silk', focus: { x: 50, y: 50 },
    hotspots: [{ x: 40, y: 58, label: 'Bangles', product: 'rajwadi-elephant-bangles-01' }]
  },
  {
    id: 'mangalsutra-look', title: 'Matte Mangalsutra', title_mr: 'मॅट मंगळसूत्र',
    image: 'assets/images/collections/mangalsutra.webp', width: 627, height: 627,
    alt: 'Illustrative matte mangalsutra on emerald satin', focus: { x: 50, y: 50 },
    hotspots: [{ x: 50, y: 61, label: 'Mangalsutra', product: 'matte-mangalsutra-01' }]
  },
  {
    id: 'coral-look', title: 'Coral Temple Necklace', title_mr: 'पोवळ्याचा नेकलेस',
    image: 'assets/images/collections/coral-necklace.webp', width: 627, height: 627,
    alt: 'Illustrative coral-tone temple necklace on rust velvet', focus: { x: 50, y: 50 },
    hotspots: [{ x: 50, y: 64, label: 'Necklace', product: 'coral-temple-necklace-01' }]
  }
];
