/*2. PROJETS */
const PROJECT_META = [
  {
    id: "stellantis-internal-com",
    type: "communication",
    badge: "pro",
    year: "2024–2026",
    group: "stellantis",
    parent: null,   
    hue: 8,
    featured: true,
    thumbnail: "assets/img/projects/stellantis/cover.jpg"
  },

  {
    id: "mea-moves",
    type: "communication",
    badge: "pro",
    year: "2025–2026",
    group: "stellantis",
    parent: "stellantis-internal-com",
    hue: 28,
    featured: true,
    thumbnail: "assets/img/projects/mea-moves/cover.jpg"
  },

  {
    id: "zen-break",
    type: "communication",
    badge: "pro",
    year: "2025",
    group: "stellantis",
    parent: "stellantis-internal-com",
    hue: 45,
    featured: true,
    thumbnail: "assets/img/projects/zen-break/cover.jpg"
  },

  {
    id: "when-korea-plays",
    type: "video",
    badge: "school",
    year: "2026",
    hue: 210,
    featured: true,
    thumbnail: "assets/img/projects/documentary/poster.jpg"
  },

  {
    id: "cellule-communication",
    type: "digital",
    badge: "school",
    year: "2026",
    hue: 260,
    featured: true,
    thumbnail: "assets/img/projects/cellule/cover.jpg"
  },

  {
    id: "schmide-visuals",
    type: "photo",
    badge: "personal",
    year: "2025–2026",
    hue: 340,
    featured: true,
    thumbnail: "assets/img/projects/schmide-visuals/cover.jpg"
  }
];

/*DONNÉES VISUELLES DES CASE STUDIES*/

const PROJECTS = {
  "stellantis-internal-com": {
  accent: "#c1272d",

  heroImage:
    "assets/img/projects/stellantis/cover.jpg",

  gallery: [
    "assets/img/projects/stellantis/cover.jpg"
  ]
},

  "mea-moves": {
    accent: "#d77832",

    heroImage:
      "assets/img/projects/mea-moves/edition-03/logo.webp",

    gallery: [
      "assets/img/projects/mea-moves/gallery-01.jpg",
      "assets/img/projects/mea-moves/gallery-02.jpg",
      "assets/img/projects/mea-moves/gallery-03.jpg"
    ],

    editions: {
      "edition-03": {
        logo: "assets/img/projects/mea-moves/edition-03/logo.webp",
        posters: [],
        digitalVisuals: [],
        video: null
      },

      "edition-04": {
        logo: null,
        posters: [],
        digitalVisuals: [],
        video: "https://youtu.be/f6sOQW2zdIA"
      },

      "edition-05": {
        logo: "assets/img/projects/mea-moves/edition-05/logo.webp",
        posters: [],
        digitalVisuals: [],
        video: "https://youtu.be/DHe_vtH2LZQ"
      }

    }
  },

  "zen-break": {
    accent: "#b48b26",

    heroImage:
      "assets/img/projects/zen-break/hero.jpg",

    gallery: [
      "assets/img/projects/zen-break/gallery-01.jpg",
      "assets/img/projects/zen-break/gallery-02.jpg",
      "assets/img/projects/zen-break/gallery-03.jpg"
    ]
  },

  "when-korea-plays": {
    accent: "#356f9f",

    heroImage:
      "assets/img/projects/documentary/hero.jpg",

    gallery: [
      "assets/img/projects/documentary/gallery-01.jpg",
      "assets/img/projects/documentary/gallery-02.jpg",
      "assets/img/projects/documentary/gallery-03.jpg"
    ]
  },

  "cellule-communication": {
    accent: "#7450a8",

    heroImage:
      "assets/img/projects/cellule/hero.jpg",

    gallery: [
      "assets/img/projects/cellule/gallery-01.jpg",
      "assets/img/projects/cellule/gallery-02.jpg",
      "assets/img/projects/cellule/gallery-03.jpg"
    ]
  },

  "schmide-visuals": {
    accent: "#ad426f",

    heroImage:
      "assets/img/projects/schmide-visuals/hero.jpg",

    gallery: [
      "assets/img/projects/schmide-visuals/gallery-01.jpg",
      "assets/img/projects/schmide-visuals/gallery-02.jpg",
      "assets/img/projects/schmide-visuals/gallery-03.jpg"
    ]
  }
};