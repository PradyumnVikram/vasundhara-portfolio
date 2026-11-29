/* ==========================================================================
   SURFACE DESIGN: images live in assets/img/surface/.
   ========================================================================== */
window.SURFACE = {
  main: 'Block printing table: wooden blocks, dye trays and a cloth printed in blue fleur motifs and a red floral border',
  transfer: [
    'Transfer painting on paper: grey leaves and maroon wave lines',
    'A transfer print on cloth in pink and blue beside its painted original',
    'Transfer print on cloth: blue leaves rising from pink wave lines',
  ],
  block: [
    'Block print on cloth: an oval of red star flowers and blue fans around a red motif',
    'Block print on cloth: a medallion of red star flowers and blue fans, beside the wooden blocks used',
  ],
  screen: [
    'Screen print on cloth: a blue wolf face',
  ],
};

/* WEAVE PROJECTS: weave-0 is the centre image, the rest scatter around it.
   x, y: position on the desktop board (% of its width/height); r: tilt */
window.WEAVE = {
  main: 'Pinboard of woven samples: mauve and sage plaids, a sunset stripe and a textural collage around a desert landscape print',
  pieces: [
    { alt: 'Woven sampler in yellow, orange and brown bands of herringbone, chevron and waffle weaves', x: 3, y: 3, r: -6 },
    { alt: 'Sampler on the loom with warp threads still showing above the first rows', x: 41, y: -2, r: 3 },
    { alt: 'Close-up of chevron and basket-weave bands in rust, ochre and lilac', x: 79, y: 4, r: 6 },
    { alt: 'Sunset-striped sampler with lilac arrowheads and blue zigzags', x: 4, y: 60, r: 5 },
    { alt: 'Textural weave of rolled fabric strips, chenille, metallic thread and gold beads in yellow, orange and brown', x: 41, y: 68, r: -3 },
    { alt: 'Finished sampler with its fringe, in rust, mustard and lilac stripes', x: 78, y: 59, r: -5 },
  ],
};
