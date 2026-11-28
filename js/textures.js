/* ==========================================================================
   HAND MADE TEXTURES: one entry per piece in the collage.
   • n:   image number → assets/img/textures/texture-NN.webp (+ -sm for the collage)
   • ar:  width / height of the photo
   • x, y, w: position & width on the desktop collage, in % of the board
   • r:   resting tilt in degrees
   To add a piece: drop texture-12.webp and texture-12-sm.webp in the folder
   and add a line here.
   ========================================================================== */
window.TEXTURES = [
  { n: 1,  ar: 0.695, x: 1,  y: 1,  w: 22, r: -4,  alt: 'Pleated white paper strips gathered into flowing ribbons with fanned ends' },
  { n: 2,  ar: 0.707, x: 25, y: 5,  w: 21, r: 3,   alt: 'Red and yellow paper cut-out of a moon, swirling clouds and waves' },
  { n: 3,  ar: 0.697, x: 48, y: 0,  w: 22, r: -2,  alt: 'Lime mesh layered over red threads, with gold cord running through it' },
  { n: 4,  ar: 0.729, x: 73, y: 4,  w: 24, r: 4,   alt: 'Violet sprayed fabric with cream brushstroke swirls and black floral cut-outs' },
  { n: 5,  ar: 0.756, x: 0,  y: 35, w: 24, r: 3,   alt: 'Blue cord and yellow yarn coiled into a spiral over a painted orange ground' },
  { n: 6,  ar: 0.770, x: 26, y: 31, w: 23, r: -3,  alt: 'Green leaf shapes under crumpled foil and clear glue lines on pink paper' },
  { n: 7,  ar: 0.775, x: 51, y: 37, w: 23, r: 2,   alt: 'Burgundy and red fabric petals ringed by loops of white rope on black' },
  { n: 8,  ar: 0.714, x: 76, y: 33, w: 22, r: -4,  alt: 'Pink printed bud shapes between bands of gold-brown dry brush strokes' },
  { n: 9,  ar: 0.708, x: 9,  y: 67, w: 22, r: -2,  alt: 'White textured paint marks on a dark green ground' },
  { n: 10, ar: 0.706, x: 37, y: 65, w: 22, r: 3,   alt: 'Red fabric circles and crumpled foil with a strand of blue thread on black' },
  { n: 11, ar: 0.691, x: 65, y: 68, w: 22, r: -3,  alt: 'Black twisted rope coiled into a wave above pleated maroon fabric' },
];
