/* =====================================================================
   Collections & occasions
   ---------------------------------------------------------------------
   confirmed: true  → theme observed on the SAAJ Instagram profile.
   confirmed: false → proposed category; hidden unless
                      SAAJ.data.business.showProposedCategories is true.
   cover: image shown on cards. When null, an ornamental typographic
          tile is drawn in the given `tone` (burgundy | wine | emerald |
          ivory | maroon) — no stock photo is substituted.
   reel:  Instagram reel identifier from reels-data.js (optional).
   ===================================================================== */
window.SAAJ = window.SAAJ || {};
SAAJ.data = SAAJ.data || {};

SAAJ.data.collections = [
  {
    slug: 'bridal-jewellery', confirmed: true, featured: true,
    name: 'Bridal Jewellery', name_mr: 'वधू दागिने',
    short: 'Layered looks for the wedding day.',
    short_mr: 'लग्नाच्या दिवसासाठी खास साज.',
    description: 'Statement necklaces, jhumkas and finishing details styled for Maharashtrian brides — to own or to rent for the celebration.',
    cover: { src: 'assets/images/bridal/bridal-portrait.webp', alt: 'Illustrative bridal portrait with layered gold-tone temple necklaces, jhumkas and a pearl nath' },
    tone: 'burgundy', reel: 'C3Am0_NolBD'
  },
  {
    slug: 'earrings', confirmed: true, featured: true,
    name: 'Earrings', name_mr: 'कानातले',
    short: 'Jhumkas, studs and drops.',
    short_mr: 'झुमके, टॉप्स आणि लटकन.',
    description: 'From domed jhumkas to delicate drops — earrings that frame the face for festivals, functions and every day.',
    cover: { src: 'assets/images/collections/jhumkas.webp', alt: 'Illustrative pair of gold-tone peacock jhumkas with pearl-finish drops on burgundy velvet' },
    tone: 'wine', reel: null
  },
  {
    slug: 'rajwadi-bangles', confirmed: true, featured: true,
    name: 'Rajwadi Bangles', name_mr: 'राजवाडी बांगड्या',
    short: 'Royal, sculpted and stacked.',
    short_mr: 'राजेशाही नक्षीकामाच्या बांगड्या.',
    description: 'Broad Rajwadi bangles with sculpted motifs and coloured stones, made to be stacked and celebrated.',
    cover: { src: 'assets/images/collections/bangles.webp', alt: 'Illustrative pair of gold-tone Rajwadi bangles with elephant motifs on ivory silk' },
    tone: 'ivory', reel: null
  },
  {
    slug: 'rajwadi-moti-sets', confirmed: true,
    name: 'Rajwadi Moti Sets', name_mr: 'राजवाडी मोती सेट',
    short: 'Pearl-finish heritage sets.',
    short_mr: 'मोत्यांच्या नक्षीचे पारंपरिक सेट.',
    description: 'Rajwadi sets finished with moti detailing — a graceful companion to Paithani and nauvari drapes.',
    cover: null, tone: 'emerald', reel: null
  },
  {
    slug: 'heritage-jewellery', confirmed: true, featured: true,
    name: 'Heritage Jewellery', name_mr: 'पारंपरिक दागिने',
    short: 'Temple motifs and coin layers.',
    short_mr: 'मंदिर नक्षी आणि नाण्यांचे थर.',
    description: 'Temple pendants, peacock motifs and coin layers inspired by heirloom jewellery.',
    cover: { src: 'assets/images/bridal/bridal-necklace.webp', alt: 'Illustrative close-up of a gold-tone temple necklace with peacock motifs and coin layers' },
    tone: 'maroon', reel: null
  },
  {
    slug: 'rajwadi-vati', confirmed: true,
    name: 'Rajwadi Vati', name_mr: 'राजवाडी वाटी',
    short: 'The vati, royally detailed.',
    short_mr: 'राजेशाही वाटी डिझाइन.',
    description: 'Vati designs with Rajwadi detailing — a Maharashtrian signature, styled for today.',
    cover: null, tone: 'burgundy', reel: null
  },
  {
    slug: 'ad-vati', confirmed: true,
    name: 'AD Vati', name_mr: 'एडी वाटी',
    short: 'Vati with American-diamond sparkle.',
    short_mr: 'अमेरिकन डायमंड चमक असलेली वाटी.',
    description: 'Vati designs finished with AD stones for a brighter, celebratory look.',
    cover: null, tone: 'wine', reel: null
  },
  {
    slug: 'victorian-vati', confirmed: true, featured: true,
    name: 'Victorian Vati', name_mr: 'व्हिक्टोरियन वाटी',
    short: 'Antique-toned vati designs.',
    short_mr: 'अँटिक रंगछटेतील वाटी.',
    description: 'Victorian-finish vati designs with a darker, antique tone. Watch the reel to see current pieces.',
    cover: null, tone: 'emerald', reel: 'DhCMQi8xi1L'
  },
  {
    slug: 'antique-necklaces', confirmed: true, featured: true,
    name: 'Antique Necklaces', name_mr: 'अँटिक नेकलेस',
    short: 'Chokers and statement collars.',
    short_mr: 'चोकर आणि भरदार नेकलेस.',
    description: 'Antique-finish necklaces and chokers with stone settings and fine bead borders.',
    cover: { src: 'assets/images/bridal/bridal-choker.webp', alt: 'Illustrative close-up of an antique-finish choker with red stones and bead borders' },
    tone: 'maroon', reel: 'Dg9Tzr3gIk6'
  },
  {
    slug: 'coral-jewellery', confirmed: true, featured: true,
    name: 'Coral Jewellery', name_mr: 'पोवळ्याचे दागिने',
    short: 'Warm coral-tone accents.',
    short_mr: 'पोवळ्याच्या रंगाची शोभा.',
    description: 'Coral-tone beads paired with antique gold-tone work — warm, traditional and festive.',
    cover: { src: 'assets/images/collections/coral-necklace.webp', alt: 'Illustrative gold-tone temple necklace with coral-tone beads on rust velvet' },
    tone: 'wine', reel: 'Dg9Tzr3gIk6'
  },
  {
    slug: 'ashta-palu-necklaces', confirmed: true,
    name: 'Ashta Palu Necklaces', name_mr: 'अष्टपैलू नेकलेस',
    short: 'Eight-sided traditional forms.',
    short_mr: 'पारंपरिक अष्टपैलू घडण.',
    description: 'Ashta Palu necklaces with their distinctive faceted form. See the coral and Ashta Palu reel for current designs.',
    cover: null, tone: 'ivory', reel: 'Dg9Tzr3gIk6'
  },
  {
    slug: 'matte-mangalsutras', confirmed: true, featured: true,
    name: 'Matte Mangalsutras', name_mr: 'मॅट मंगळसूत्र',
    short: 'Black beads, matte gold-tone.',
    short_mr: 'काळे मणी, मॅट सोनेरी झळाळी.',
    description: 'Mangalsutras with a soft matte finish — refined enough for every day, special enough for functions.',
    cover: { src: 'assets/images/collections/mangalsutra.webp', alt: 'Illustrative matte gold-tone mangalsutra with black beads and a red-stone pendant on emerald satin' },
    tone: 'emerald', reel: 'DgwE9dfRvb7'
  },

  /* ---- Proposed categories: subject to confirmed stock ---- */
  { slug: 'maharashtrian-nath', confirmed: false, name: 'Maharashtrian Nath', name_mr: 'नथ', short: 'The signature nose ornament.', description: 'Pearl-finish naths in the Maharashtrian style.', cover: { src: 'assets/images/bridal/bridal-nath.webp', alt: 'Illustrative close-up of a pearl-finish Maharashtrian nath' }, tone: 'burgundy', reel: null },
  { slug: 'jhumkas', confirmed: false, name: 'Jhumkas', name_mr: 'झुमके', short: 'Domed, belled, beloved.', description: 'Classic jhumkas for festivals and functions.', cover: { src: 'assets/images/bridal/bridal-jhumka.webp', alt: 'Illustrative temple jhumka with pearl-finish drops' }, tone: 'wine', reel: null },
  { slug: 'chokers', confirmed: false, name: 'Chokers', name_mr: 'चोकर', short: 'Close to the neck.', description: 'Chokers for layered bridal looks.', cover: null, tone: 'maroon', reel: null },
  { slug: 'temple-jewellery', confirmed: false, name: 'Temple Jewellery', name_mr: 'टेम्पल ज्वेलरी', short: 'Deity and temple motifs.', description: 'Temple-inspired motifs and pendants.', cover: null, tone: 'burgundy', reel: null },
  { slug: 'kundan-jewellery', confirmed: false, name: 'Kundan Jewellery', name_mr: 'कुंदन', short: 'Set-stone brilliance.', description: 'Kundan-style designs.', cover: null, tone: 'emerald', reel: null },
  { slug: 'pearl-jewellery', confirmed: false, name: 'Pearl Jewellery', name_mr: 'मोत्यांचे दागिने', short: 'Soft lustre.', description: 'Pearl-finish designs.', cover: null, tone: 'ivory', reel: null },
  { slug: 'rings', confirmed: false, name: 'Rings', name_mr: 'अंगठ्या', short: 'Finishing touches.', description: 'Statement and everyday rings.', cover: null, tone: 'wine', reel: null },
  { slug: 'jewellery-sets', confirmed: false, name: 'Traditional Jewellery Sets', name_mr: 'पारंपरिक सेट', short: 'Complete looks.', description: 'Coordinated traditional sets.', cover: null, tone: 'maroon', reel: null },
  { slug: 'contemporary-jewellery', confirmed: false, name: 'Contemporary Jewellery', name_mr: 'आधुनिक दागिने', short: 'Modern silhouettes.', description: 'Contemporary designs for everyday styling.', cover: null, tone: 'ivory', reel: null }
];

/* Occasions. `visible: false` hides an occasion until there is content
   to show for it (the brief asks to show only occasions with content). */
SAAJ.data.occasions = [
  { slug: 'weddings', name: 'Weddings', name_mr: 'लग्न', visible: true, image: 'assets/images/bridal/bridal-portrait.webp', alt: 'Illustrative bridal look with layered necklaces' },
  { slug: 'festivals', name: 'Festivals', name_mr: 'सण-उत्सव', visible: true, image: 'assets/images/collections/coral-necklace.webp', alt: 'Illustrative coral-tone temple necklace' },
  { slug: 'traditional-functions', name: 'Traditional Functions', name_mr: 'पारंपरिक कार्यक्रम', visible: true, image: 'assets/images/collections/bangles.webp', alt: 'Illustrative Rajwadi bangles on ivory silk' },
  { slug: 'engagement', name: 'Engagement', name_mr: 'साखरपुडा', visible: true, image: 'assets/images/collections/jhumkas.webp', alt: 'Illustrative peacock jhumkas on burgundy velvet' },
  { slug: 'everyday-wear', name: 'Everyday Wear', name_mr: 'रोजच्या वापरासाठी', visible: true, image: 'assets/images/collections/mangalsutra.webp', alt: 'Illustrative matte mangalsutra on emerald satin' },
  { slug: 'haldi', name: 'Haldi', name_mr: 'हळद', visible: false, image: null },
  { slug: 'mehendi', name: 'Mehendi', name_mr: 'मेहंदी', visible: false, image: null },
  { slug: 'sangeet', name: 'Sangeet', name_mr: 'संगीत', visible: false, image: null },
  { slug: 'reception', name: 'Reception', name_mr: 'स्वागत समारंभ', visible: false, image: null }
];
