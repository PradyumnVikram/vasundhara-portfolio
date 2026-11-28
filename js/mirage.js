/* ==========================================================================
   MIRAGE IN BLOOM: the floral print project, in the order it is shown.
   Images live in assets/img/mirage/.
   ========================================================================== */
window.MIRAGE = {
  // moodboard pieces; `tag` is the label shown on the photo, `span` widens a tile
  inspiration: [
    { img: 'gloriosa',         ar: 364 / 344, alt: 'Curling crimson and yellow gloriosa lily' },
    { img: 'orchid',           ar: 404 / 484, alt: 'Spotted crimson and white orchid', tag: 'Flora fauna' },
    { img: 'cloche',           ar: 288 / 444, alt: 'Tiny sculpted plant creature under a glass cloche', tag: 'Detailed' },
    { img: 'exotic-lily',      ar: 374 / 504, alt: 'Speckled pink lily with ruffled petals', tag: 'Exotic' },
    { img: 'exotic-leaf',      ar: 456 / 472, alt: 'Close-up of a striped, spotted exotic leaf in sage and maroon' },
    { img: 'dreamy',           ar: 890 / 804, alt: 'Surreal twisting sea-green blooms beside a hand-painted floral screen', tag: 'Dreamy', span: 2 },
    { img: 'large-botanicals', ar: 698 / 660, alt: 'Ivy, monstera and fern leaves growing densely together', tag: 'Large botanicals' },
    { img: 'wildflowers',      ar: 844 / 578, alt: 'Purple and yellow pansies, pink ragged robin and white dogwood', tag: 'Small wildflowers' },
  ],

  story: 'Mirage in Bloom embraces maximalism through an immersive world of enlarged and detailed florals. Blending surrealism with playful elements, this exotic design weaves together vibrant, dreamlike motifs and intricate botanical textures. The result is a captivating, whimsical garden which you can only find in your most confusing dreams and nature is reimagined into an extraordinary, otherworldly experience.',

  // named colour palette from the moodboard
  palette: [
    ['Healing Yellow (S)', '#f7da96'], ['Carambola (A)', '#f8ba29'], ['Wet Sand (A)', '#9b7a4d'],
    ['Nurturing Pink (LT)', '#e9cec5'], ['Luminous Blue (A*)', '#21358b'], ['Cerulean Blue (A)', '#068bc4'],
    ['Ocean Teal (S)', '#025b83'], ['Energy Orange (A*)', '#f4673a'], ['Clay (A*)', '#c88a7f'],
    ['Black (LT)', '#2e2d32'], ['Ultra Pink (S)', '#d12c71'], ['Periwinkle (S)', '#af85b7'],
    ['Lilac Grey (S)', '#c3bfce'], ['Meadowland Green (A*)', '#a19e57'], ['Grounding Green (LT)', '#495436'],
    ['Ginger Biscuit (A)', '#9d512f'], ['Mauve (S)', '#936973'],
  ],

  // hand-painted concept sheets
  concepts: [
    { ar: 0.75,  alt: 'Gouache concept: olive leaves, navy star flowers and golden fern sprays' },
    { ar: 0.75,  alt: 'Gouache concept: a golden palm frond with pink fern sprigs and olive tufts' },
    { ar: 1.333, alt: 'Gouache concept: spotted pink lilies, an olive fern frond and blue forget-me-nots' },
    { ar: 0.75,  alt: 'Gouache concept: an olive leaf with white scrollwork, crimson leaves and a pink lily' },
    { ar: 0.75,  alt: 'Gouache concept: a golden bud among olive and brown leaves with white veining' },
    { ar: 0.75,  alt: 'Gouache concept: blue scroll-veined leaves with gridded golden pods' },
    { ar: 0.75,  alt: 'Gouache concept: a crimson gloriosa bloom with olive leaves and trailing stems' },
  ],

  composition: { alt: 'Main composition: pink and orange florals, crimson fronds and olive leaves placed on a sand ground' },

  variations: [
    { alt: 'Colour variation: magenta and orange-red florals on a blush pink ground' },
    { alt: 'Colour variation: rust and lime florals with green fronds on a pale sage ground' },
    { alt: 'Colour variation: magenta and red florals on a cream ground' },
    { alt: 'Colour variation: magenta and brown florals with olive leaves on a pale lime ground' },
  ],

  mainPrint: { alt: 'Main print: the Mirage in Bloom florals in pink, orange and olive repeated on a sand ground' },

  // coordinates that sit alongside the main print
  coordinates: [
    { ar: 0.938, alt: 'Coordinate check: grounding green and yellow stripes crossed with mauve and pink bands' },
    { ar: 1.263, alt: 'Coordinate check: olive and yellow crossed with ultra pink and clay' },
    { ar: 1.411, alt: 'Coordinate plaid: soft pink, sand and sage' },
    { ar: 0.691, alt: 'Coordinate print: a trailing olive and crimson leaf sprig in vertical rows on sand' },
    { ar: 0.691, alt: 'Coordinate print: paired orange gloriosa blooms and leaf sprigs on sand' },
  ],
};
