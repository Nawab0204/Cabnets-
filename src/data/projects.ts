import type { ProjectRecord } from '../utils/portfolioFilter';

/**
 * Editable Portfolio Data Module
 * ------------------------------
 * To replace illustrative concept studies with Rory Devine's actual
 * completed Galway installations (from Instagram or Facebook):
 * 1. Place high-resolution photographs into /public/uploads/portfolio/
 * 2. Update the `image`, `secondaryImages`, `title`, `shortDescription`,
 *    `fullDescription`, `materialsAndFinishes`, and set `isIllustrativeConcept: false`.
 */
export const PORTFOLIO_PROJECTS: ProjectRecord[] = [
  {
    slug: 'walnut-fluted-media-wall-concept',
    title: 'Fluted Walnut & Oak Media Wall',
    category: 'Media Walls',
    isIllustrativeConcept: true,
    shortDescription:
      'Illustrative concept featuring a recessed television surround, fluted walnut panelling and warm backlit oak shelving.',
    fullDescription:
      'An illustrative architectural concept demonstrating how recessed screen framing, fluted timber panelling and soft linear shelf illumination can bring warmth and symmetry to a contemporary living space without visual clutter.',
    designConsiderations: [
      'Balanced three-bay elevation framing a recessed television screen cleanly',
      'Lower fluted cabinet doors concealing media hardware and wiring',
      'Warm indirect linear lighting recessed beneath upper oak shelving',
      'Crisp shadow-gap perimeter alignment against plaster walls',
    ],
    materialsAndFinishes: [
      'Concept specification: Walnut-toned fluted panelling',
      'Natural European oak open shelving bays',
      'Handleless push-to-open cabinetry doors',
    ],
    image: '/src/assets/images/hero_media_wall_1796146426358.jpg',
    imageAlt: 'Illustrative design concept of a fluted walnut and oak media wall in a contemporary living room',
    secondaryImages: [
      {
        src: '/src/assets/images/service_media_wall_1796146425638.jpg',
        alt: 'Illustrative alternative smoked walnut media wall arrangement',
        caption: 'Alternative smoked timber shelf and lower cabinet layout',
      },
    ],
    featuredOnHome: true,
    gridSpan: 'wide',
  },
  {
    slug: 'fitted-alcove-window-seat-storage',
    title: 'Alcove Cabinetry & Window Bench',
    category: 'Storage',
    isIllustrativeConcept: true,
    shortDescription:
      'Illustrative custom storage concept combining full-height shelving, closed cupboards and a built-in oak window seat.',
    fullDescription:
      'Designed as an illustrative example of space-maximising residential joinery, this concept wraps neatly around glazing and wall recesses to combine open book display, deep drawers and comfortable window seating.',
    designConsiderations: [
      'Floor-to-ceiling joinery scribed cleanly to wall and ceiling tolerances',
      'Integrated bench drawer storage beneath the window reveal',
      'Balanced pairing of warm oak interior alcoves with muted satin fronts',
    ],
    materialsAndFinishes: [
      'Concept specification: Natural oak alcove carcasses',
      'Satin stone-toned flush cabinetry doors',
      'Integrated recessed timber finger pulls',
    ],
    image: '/src/assets/images/service_custom_storage_1796146427731.jpg',
    imageAlt: 'Illustrative design concept of custom floor-to-ceiling alcove storage and oak window seat',
    secondaryImages: [
      {
        src: '/src/assets/images/showcase_living_joinery_1796146429326.jpg',
        alt: 'Illustrative full-height oak library shelving and lower cabinetry',
        caption: 'Full-height vertical shelving and closed lower cabinet pairing',
      },
    ],
    featuredOnHome: true,
    gridSpan: 'standard',
  },
  {
    slug: 'vertical-fluted-oak-panelling',
    title: 'Vertical Fluted Oak Wall Panelling',
    category: 'Wall Panelling',
    isIllustrativeConcept: true,
    shortDescription:
      'Illustrative decorative timber panelling study with crisp vertical rhythm and recessed oak skirting detail.',
    fullDescription:
      'An illustrative feature-wall study highlighting how precision-spaced vertical oak battens catch natural daylight across a room, bringing architectural depth and tactile warmth to plain interior walls.',
    designConsiderations: [
      'Consistent vertical batten spacing planned to align cleanly at wall ends',
      'Recessed solid timber skirting detail for a grounded architectural edge',
      'Clean matte finish preserving natural wood grain variation',
    ],
    materialsAndFinishes: [
      'Concept specification: Vertical European oak profiles',
      'Matching flush timber plinth detail',
      'Clear matte protective interior finish',
    ],
    image: '/src/assets/images/service_wall_panelling_1796146428234.jpg',
    imageAlt: 'Illustrative design concept of vertical fluted oak decorative timber wall panelling',
    secondaryImages: [
      {
        src: '/src/assets/images/craft_workshop_detail_1796146427593.jpg',
        alt: 'Workshop timber joint and hand-finishing detail study',
        caption: 'Precision timber jointing and workshop finishing detail',
      },
    ],
    featuredOnHome: true,
    gridSpan: 'standard',
  },
  {
    slug: 'smoked-walnut-floating-shelf-media-wall',
    title: 'Smoked Walnut Media & Display Wall',
    category: 'Media Walls',
    isIllustrativeConcept: true,
    shortDescription:
      'Illustrative minimalist media wall pairing full-width floating shelves with handleless low cabinetry.',
    fullDescription:
      'This illustrative media wall concept replaces bulky standalone television furniture with clean horizontal timber lines, recessed warm shelf lighting and a continuous bank of low-profile storage.',
    designConsiderations: [
      'Continuous horizontal shelf datum uniting left and right display bays',
      'Flush grain-matched lower cabinet doors for uninterrupted visual flow',
      'Concealed cable management channels behind the central timber backing',
    ],
    materialsAndFinishes: [
      'Concept specification: Smoked walnut timber finish',
      'Concealed warm linear shelf lighting channels',
      'Soft-close handleless cabinetry',
    ],
    image: '/src/assets/images/service_media_wall_1796146425638.jpg',
    imageAlt: 'Illustrative design concept of a smoked walnut media wall with floating shelves',
    secondaryImages: [
      {
        src: '/src/assets/images/hero_media_wall_1796146426358.jpg',
        alt: 'Alternative fluted walnut and oak media wall concept',
        caption: 'Alternative framed television and fluted cabinet elevation',
      },
    ],
    featuredOnHome: false,
    gridSpan: 'standard',
  },
  {
    slug: 'tall-oak-shelving-and-slat-alcove',
    title: 'Full-Height Shelving & Slat Panelling',
    category: 'Storage',
    isIllustrativeConcept: true,
    shortDescription:
      'Illustrative residential study combining tall oak bookshelves, lower cupboards and adjacent vertical panelling.',
    fullDescription:
      'An illustrative example showing how custom storage and decorative timber wall panelling can be unified across a single room elevation so storage feels architectural rather than added as an afterthought.',
    designConsiderations: [
      'Seamless datum line connecting lower cupboard tops across the full wall',
      'Tall upper shelving proportioned for books and framed artworks',
      'Adjacent vertical timber panelling continuing the same timber tone',
    ],
    materialsAndFinishes: [
      'Concept specification: Natural oak cabinetry and shelving',
      'Minimal brass edge pulls on lower doors',
      'Matched vertical timber wall slats',
    ],
    image: '/src/assets/images/showcase_living_joinery_1796146429326.jpg',
    imageAlt: 'Illustrative design concept of full-height oak shelving beside vertical timber panelling',
    secondaryImages: [
      {
        src: '/src/assets/images/service_custom_storage_1796146427731.jpg',
        alt: 'Illustrative alcove storage and window bench study',
        caption: 'Complementary window-bench alcove configuration',
      },
    ],
    featuredOnHome: true,
    gridSpan: 'tall',
  },
];

export const INSTAGRAM_GALLERY_ITEMS = [
  {
    id: 'ig-1',
    image: '/src/assets/images/hero_media_wall_1796146426358.jpg',
    alt: 'Bespoke walnut and oak media wall concept study',
    caption: 'Bespoke Media Wall Concept',
  },
  {
    id: 'ig-2',
    image: '/src/assets/images/service_custom_storage_1796146427731.jpg',
    alt: 'Custom alcove cabinetry and window bench concept study',
    caption: 'Custom Storage Concept',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/service_wall_panelling_1796146428234.jpg',
    alt: 'Vertical fluted oak decorative wall panelling detail',
    caption: 'Timber Wall Panelling',
  },
  {
    id: 'ig-4',
    image: '/src/assets/images/craft_workshop_detail_1796146427593.jpg',
    alt: 'Hand-finished timber joinery detail in the workshop',
    caption: 'Workshop Joinery Detail',
  },
] as const;
