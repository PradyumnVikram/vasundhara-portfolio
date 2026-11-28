/* ==========================================================================
   DESI DOORS: the print project, in the order it is shown on the page.
   Images live in assets/img/doors/.
   ========================================================================== */
window.DOORS = {
  // colour story from the inspiration board
  palette: ['#f0935b', '#a9b7a0', '#967059', '#b95b36', '#5f4329', '#608690', '#074a7f', '#094075'],

  // street doors photographed for the project; `tag` is the label shown on the photo
  desi: [
    { img: 'door-grill',   ar: 237 / 402, alt: 'Weathered street door with an iron grill and a patterned curtain behind it' },
    { img: 'door-blue',    ar: 306 / 280, alt: 'Cobalt blue iron grill of interlocking flowers', tag: 'Botanical geometry' },
    { img: 'door-peacock', ar: 271 / 334, alt: 'Rusted iron gate with a line-drawn peacock worked into the bars' },
    { img: 'door-carved',  ar: 254 / 338, alt: 'Carved metal door panel of scrolling leaves and vines', tag: 'Curvilinear flow' },
    { img: 'door-brown',   ar: 281 / 436, alt: 'Brown iron grill door with a small painted poster tied to it' },
    { img: 'door-teal',    ar: 321 / 327, alt: 'Teal doors behind an iron gate of repeating diamonds', tag: 'Repetitiveness and continuity' },
  ],

  // Art Nouveau references (Hector Guimard)
  nouveau: [
    { img: 'nouveau-vase',     ar: 118 / 468, alt: 'Tall Art Nouveau bronze vase with flowing, whiplash handles' },
    { img: 'nouveau-railing',  ar: 352 / 304, alt: 'Green cast-iron Art Nouveau railing by Hector Guimard', tag: 'Whiplash curves' },
    { img: 'nouveau-symmetry', ar: 206 / 266, alt: 'Symmetrical green cast-iron Art Nouveau ornament', tag: 'Symmetry' },
    { img: 'nouveau-facade',   ar: 354 / 364, alt: 'Art Nouveau stone façade with a carved arched doorway', tag: 'Architectural rhythm' },
  ],

  composition: { src: 'assets/img/doors/composition.webp', alt: 'Final composition: a hand-painted watercolour collage of desi doors, grills, tiles and wooden panels in blue, pink, ochre and brown' },

  variations: [
    { n: 1, alt: 'Colour variation in rose pink, orange and walnut brown' },
    { n: 2, alt: 'Colour variation in rose pink and cornflower blue with orange wood' },
    { n: 3, alt: 'Colour variation in sage, olive, lilac and terracotta' },
    { n: 4, alt: 'Digital colour variation in olive, orange, magenta and pink' },
    { n: 5, alt: 'Digital colour variation in pink, orange, ochre and brown' },
  ],

  mainPrint: { src: 'assets/img/doors/main-print.webp', alt: 'Main print: the desi doors composition repeated as a seamless half-drop pattern' },

  stripes: [
    'Vertical stripe in sky blue, orange and chocolate brown',
    'Brown and white gingham check',
    'Orange and lilac pinstripe',
    'Brown plaid with sky blue and orange overchecks',
    'Orange stripe fading into fine blue lines',
    'Brown tartan with orange blocks and blue lines',
    'Large orange and sky blue buffalo check',
    'Fine multicolour pinstripe on brown',
    'Open windowpane check in lilac and sky blue on white',
    'Orange and white gingham check',
    'Soft brown and sand plaid with blue lines',
    'Orange, blue and brown stripe crossed with dark bands',
  ],
};
