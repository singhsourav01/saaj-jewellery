/* =====================================================================
   SAAJ Jewellery — central business information
   ---------------------------------------------------------------------
   Edit this file to change contact details, links and site settings.
   Only verified information belongs here. Leave a value as null (or '')
   when it is not confirmed; the website hides anything left empty.
   ===================================================================== */
window.SAAJ = window.SAAJ || {};
SAAJ.data = SAAJ.data || {};

SAAJ.data.business = {
  brandName: 'SAAJ Jewellery',
  businessName: 'SAAJ Fashion Jewellery',
  instagramDisplayName: 'Saaj Jewellery Wagholi',

  /* Public website address, e.g. 'https://www.saajjewellery.in/'.
     Leave empty until the domain is confirmed (see README → SEO). */
  siteUrl: '',

  /* Path to the original logo file once supplied, e.g.
     'assets/images/branding/saaj-logo.svg'. While empty, the site uses
     the typographic SAAJ wordmark and SJ monogram. */
  logo: '',

  phoneDisplay: '+91 95886 99059',
  phoneE164: '+919588699059',
  whatsappNumber: '919588699059',
  whatsappBase: 'https://wa.me/919588699059',

  /* Unconfirmed — leave null until the business supplies them. */
  email: null,
  openingHours: null,
  established: null,

  address: {
    locality: 'Wagholi',
    city: 'Pune',
    region: 'Maharashtra',
    postalCode: '412207',
    country: 'India',
    countryCode: 'IN',
    streetAddress: null /* exact street address not yet confirmed */
  },

  mapsUrl: 'https://maps.app.goo.gl/wdjDbPddnttB25297?g_st=ic',
  /* A verified Google Maps embed URL (Share → Embed a map → src="...").
     While empty, a designed location card with a directions button is shown. */
  mapsEmbedUrl: '',

  instagram: {
    username: 'saaj_fashion_jewellery_wagholi',
    profile: 'https://www.instagram.com/saaj_fashion_jewellery_wagholi/',
    reels: 'https://www.instagram.com/saaj_fashion_jewellery_wagholi/reels/'
  },

  /* Illustrative imagery notice. Set to false once every image on the
     site is an original, authorised photograph of real store inventory. */
  showIllustrativeNotice: true,

  /* Proposed categories (Nath, Jhumkas, Chokers …) stay hidden until the
     store confirms stock. Flip to true to show them everywhere. */
  showProposedCategories: false
};
