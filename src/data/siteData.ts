export const BUSINESS_INFO = {
  name: 'Devine Timberworks',
  owner: 'Rory Devine',
  tagline: 'Design and installation of bespoke media walls, storage units & panelling.',
  phoneDisplay: '+353 87 437 7863',
  phoneHref: 'tel:+353874377863',
  email: 'Devine.timberworks@gmail.com',
  emailHref: 'mailto:Devine.timberworks@gmail.com',
  location: 'Galway, Ireland',
  serviceArea: 'Galway and surrounding areas',
  instagramUrl: 'https://www.instagram.com/devinetimberworks/',
  facebookUrl: 'https://www.facebook.com/people/Devinetimberworks/61564939193750/',
} as const;

export interface ServiceDetail {
  id: string;
  number: string;
  slug: 'media-walls' | 'custom-storage' | 'wall-panelling';
  projectTypeDefault: 'Bespoke Media Wall' | 'Custom Storage' | 'Timber Wall Panelling';
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  designOptions: string[];
  practicalBenefits: string[];
  suitableApplications: string[];
  quoteGuidance: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'media-walls',
    number: '01',
    slug: 'media-walls',
    projectTypeDefault: 'Bespoke Media Wall',
    title: 'Bespoke Media Walls',
    shortTitle: 'Bespoke Media Walls',
    shortDescription:
      'Custom-designed media walls that bring together entertainment, storage and contemporary interior design.',
    fullDescription:
      'Each media wall is designed around the proportions of your room, your viewing requirements and the surrounding architecture. Whether framing a recessed television, integrating clean lower cabinetry or pairing timber panelling with concealed display shelving, every element is fitted cleanly for a balanced, built-in finish.',
    highlights: [
      'Integrated television arrangements',
      'Bespoke shelving concepts',
      'Custom cabinetry',
      'Timber finishes and panelling',
    ],
    designOptions: [
      'Recessed television bays tailored to your screen dimensions',
      'Handleless push-to-open or architectural hardware lower cabinets',
      'Timber slatted or fluted feature surrounds',
      'Open display shelving arranged around your room layout',
      'Concealed cable routing access planned prior to installation',
    ],
    practicalBenefits: [
      'Creates a cohesive architectural focal point in living spaces',
      'Conceals cables, media boxes and everyday clutter inside fitted units',
      'Built to the exact width and ceiling height of your wall',
      'Maximises floor space compared with standalone TV units',
    ],
    suitableApplications: [
      'Main living rooms and sitting rooms',
      'Open-plan kitchen and family living areas',
      'Dedicated television or snug rooms',
    ],
    quoteGuidance: [
      'Approximate width and ceiling height of the wall',
      'Your television size or planned screen model',
      'Whether you would like open shelving, closed storage or timber panelling included',
      'A photograph of the existing wall where possible',
    ],
    image: '/src/assets/images/service_media_wall_1796146425638.jpg',
    imageAlt: 'Illustrative bespoke smoked walnut media wall with floating shelves and lower cabinetry',
  },
  {
    id: 'custom-storage',
    number: '02',
    slug: 'custom-storage',
    projectTypeDefault: 'Custom Storage',
    title: 'Custom Storage Solutions',
    shortTitle: 'Custom Storage Units',
    shortDescription:
      'Thoughtfully designed storage that makes better use of your space while complementing the character of your home.',
    fullDescription:
      'Standard freestanding furniture rarely makes full use of alcoves, tall ceilings or awkward corners. Devine Timberworks designs and installs fitted storage units that work seamlessly with your home, combining generous internal organisation with clean exterior lines and durable everyday hardware.',
    highlights: [
      'Fitted storage',
      'Custom cabinetry',
      'Shelving',
      'Practical built-in storage concepts',
    ],
    designOptions: [
      'Alcove cabinetry flanking chimney breasts and feature walls',
      'Floor-to-ceiling fitted units with adjustable shelving',
      'Window bench seating with concealed under-seat storage',
      'Natural timber veneer, satin painted or mixed-material finishes',
      'Soft-close hinges and smooth drawer runner configurations',
    ],
    practicalBenefits: [
      'Eliminates wasted gaps around alcoves and ceilings',
      'Tailored internal layout for books, household items or coats and footwear',
      'Clean scribed edges fitted accurately to uneven walls and floors',
      'Designed to sit naturally alongside existing skirting and architraves',
    ],
    suitableApplications: [
      'Living room alcoves and reading corners',
      'Hallways, boot areas and utility storage spaces',
      'Home offices, studies and bedroom walls',
    ],
    quoteGuidance: [
      'Dimensions of the alcove, recess or wall area',
      'What the storage will primarily hold (books, coats, household equipment)',
      'Preference for open shelving, closed cupboards or a mix of both',
      'Any photographs of the room or inspiration references',
    ],
    image: '/src/assets/images/service_custom_storage_1796146427731.jpg',
    imageAlt: 'Illustrative custom floor-to-ceiling alcove storage cabinetry with oak shelving and window bench',
  },
  {
    id: 'wall-panelling',
    number: '03',
    slug: 'wall-panelling',
    projectTypeDefault: 'Timber Wall Panelling',
    title: 'Decorative Wall Panelling',
    shortTitle: 'Decorative Timber Panelling',
    shortDescription:
      'Add depth, texture and character to your interiors through carefully designed timber panelling.',
    fullDescription:
      'Timber wall panelling introduces warmth, rhythm and architectural definition to both contemporary new builds and established Galway homes. From crisp vertical slatted details to full-wall feature treatments, every installation is measured, aligned and finished with precision around sockets, doorways and corners.',
    highlights: [
      'Contemporary timber finishes',
      'Decorative wall treatments',
      'Feature walls',
      'Interior detailing',
    ],
    designOptions: [
      'Vertical fluted or slatted timber panelling profiles',
      'Full-height feature walls or half-height architectural wall treatments',
      'Carefully aligned spacing around doorways, switches and sockets',
      'Natural oak, walnut-toned or paint-ready timber finishes',
    ],
    practicalBenefits: [
      'Adds tactile warmth and architectural interest to plain plaster walls',
      'Frames living areas, dining spaces or stairwells with clean vertical lines',
      'Protects high-traffic wall zones in hallways and family spaces',
      'Coordinates effortlessly with bespoke media walls and fitted cabinetry',
    ],
    suitableApplications: [
      'Living room and dining room feature walls',
      'Entrance hallways and stairwell walls',
      'Bedroom headboard walls and home studies',
    ],
    quoteGuidance: [
      'Wall width and height measurements',
      'Whether the wall includes doorways, windows or electrical sockets',
      'Your preferred panelling style and timber or painted tone',
      'A photograph of the space in natural daylight',
    ],
    image: '/src/assets/images/service_wall_panelling_1796146428234.jpg',
    imageAlt: 'Illustrative close-up of vertical fluted oak decorative timber wall panelling',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Made to Suit Your Space',
    description:
      'Every project is measured and proportioned for your exact room dimensions, architectural lines and ceiling heights—never adapted from flat-pack modules.',
  },
  {
    number: '02',
    title: 'Thoughtful Design',
    description:
      'Practical daily storage, clean visual balance and honest materials come together so each installation feels as natural to use as it is to look at.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description:
      'From crisp mitres and scribed wall edges to aligned grain and tidy hardware, every joint and finish is completed with patient care.',
  },
  {
    number: '04',
    title: 'Personal Service',
    description:
      'You deal directly with Rory Devine from initial conversation and site assessment right through to final installation in your home.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Enquiry',
    description:
      'Get in touch by phone, email or through the quotation form to outline what you have in mind and share any room photos or inspiration.',
  },
  {
    step: '02',
    title: 'Discuss Your Project',
    description:
      'Talk through your space, desired layout, practical storage needs and material preferences so the design fits how you actually live.',
  },
  {
    step: '03',
    title: 'Design and Quotation',
    description:
      'Following assessment of your room and requirements, we agree on a tailored approach and provide a clear written quotation.',
  },
  {
    step: '04',
    title: 'Installation',
    description:
      'Your bespoke timberwork is built and fitted cleanly in your home with close attention to finishing, alignment and detail.',
  },
] as const;

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  if (pathname === '/about') {
    return {
      title: 'About Rory Devine | Devine Timberworks Galway',
      description:
        'Learn about Devine Timberworks in Galway — a personal, detail-led approach to bespoke media walls, custom storage units and decorative timber panelling.',
    };
  }
  if (pathname === '/services') {
    return {
      title: 'Bespoke Carpentry & Joinery Services | Devine Timberworks Galway',
      description:
        'Explore bespoke media walls, custom fitted storage units and decorative timber wall panelling designed and installed across Galway.',
    };
  }
  if (pathname === '/work' || pathname.startsWith('/work/')) {
    return {
      title: 'Our Work & Design Studies | Devine Timberworks Galway',
      description:
        'Explore bespoke media walls, custom storage and decorative timber wall panelling from Devine Timberworks in Galway, Ireland.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Request a Quote | Devine Timberworks Galway',
      description:
        'Contact Rory Devine at Devine Timberworks to discuss a bespoke media wall, custom storage unit or timber wall panelling project in Galway.',
    };
  }
  if (pathname === '/privacy') {
    return {
      title: 'Privacy Policy | Devine Timberworks Galway',
      description:
        'How Devine Timberworks handles personal contact details and project enquiry photographs submitted through our website.',
    };
  }
  return {
    title: 'Devine Timberworks — Bespoke Media Walls, Storage & Panelling in Galway',
    description:
      'Design and installation of bespoke media walls, custom storage units, and decorative timber wall panelling across Galway, Ireland by Rory Devine.',
  };
}
