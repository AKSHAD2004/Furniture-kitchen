export const KITCHEN_PRODUCTS = [
  {
    id: 'milano-island',
    name: 'The Milano Waterfall Island',
    category: 'island',
    categoryLabel: 'Island Kitchen',
    price: 449000,
    rating: 4.9,
    reviews: 128,
    badge: 'BESTSELLER',
    dims: '14 ft × 11 ft',
    core: '18mm BWP Marine Ply',
    image: '/assets/images/hero-kitchen.jpg',
    description:
      'Architectural walnut base cabinetry paired with matte alabaster uppers and a sweeping Calacatta quartz waterfall island with integrated seating.',
    finishes: ['Smoked Walnut', 'Warm Alabaster', 'Matte Sage'],
    swatches: ['#6B4E3D', '#EAE3D5', '#5F6F65']
  },
  {
    id: 'nordic-sage-l',
    name: 'Nordic Sage L-Shape Suite',
    category: 'lshape',
    categoryLabel: 'L-Shape Kitchen',
    price: 319000,
    rating: 4.8,
    reviews: 94,
    badge: 'POPULAR',
    dims: '12 ft × 9 ft',
    core: '18mm BWP Marine Ply',
    image: '/assets/images/kitchen-lshape.jpg',
    description:
      'Handleless matte sage green cabinetry accented with warm oak open shelving, crisp white quartz counters, and concealed under-cabinet LED strips.',
    finishes: ['Matte Sage', 'Warm Oak', 'Cashmere Lacquer'],
    swatches: ['#5F6F65', '#C19A6B', '#D6C7B2']
  },
  {
    id: 'obsidian-brass-u',
    name: 'Obsidian & Brass U-Shape',
    category: 'ushape',
    categoryLabel: 'U-Shape Kitchen',
    price: 399000,
    rating: 4.9,
    reviews: 76,
    badge: 'ARCHITECTURAL',
    dims: '13 ft × 12 ft',
    core: '18mm HDHMR + Marine',
    image: '/assets/images/kitchen-ushape.jpg',
    description:
      'Bold charcoal oak cabinetry with brushed brass inlays, a built-in appliance tower, illuminated vertical wine rack, and Nero Marquina backsplash.',
    finishes: ['Charcoal Oak', 'Brushed Brass', 'Smoked Walnut'],
    swatches: ['#2B2724', '#C59B5F', '#6B4E3D']
  },
  {
    id: 'cashmere-galley',
    name: 'Cashmere Parallel Galley',
    category: 'parallel',
    categoryLabel: 'Parallel Kitchen',
    price: 279000,
    rating: 4.7,
    reviews: 63,
    badge: 'SPACE SAVER',
    dims: '11 ft × 8 ft',
    core: '18mm BWP Marine Ply',
    image: '/assets/images/kitchen-parallel.jpg',
    description:
      'Dual-run ergonomic galley layout in satin cashmere lacquer featuring illuminated fluted glass tall cabinets and natural veined stone worktops.',
    finishes: ['Cashmere Lacquer', 'Warm Alabaster', 'Matte Sage'],
    swatches: ['#D6C7B2', '#EAE3D5', '#5F6F65']
  },
  {
    id: 'lumina-tall-pantry',
    name: 'Lumina Pull-Out Tall Pantry',
    category: 'pantry',
    categoryLabel: 'Pantry & Storage',
    price: 98500,
    rating: 5.0,
    reviews: 112,
    badge: 'MODULAR UNIT',
    dims: '3 ft × 7 ft Tall',
    core: 'German Blum Tandembox',
    image: '/assets/images/kitchen-pantry.jpg',
    description:
      'Full-extension soft-close tall larder unit with warm vertical LED strips, tempered glass racks, and dovetail walnut cutlery organizer drawers.',
    finishes: ['Smoked Walnut', 'Warm Alabaster', 'Charcoal Oak'],
    swatches: ['#6B4E3D', '#EAE3D5', '#2B2724']
  },
  {
    id: 'verona-chef-island',
    name: 'Verona Chef Island Module',
    category: 'island',
    categoryLabel: 'Island Kitchen',
    price: 349000,
    rating: 4.8,
    reviews: 51,
    badge: 'NEW 2026',
    dims: '12 ft × 10 ft',
    core: '18mm BWP Marine Ply',
    image: '/assets/images/hero-kitchen.jpg',
    description:
      'Designed for culinary enthusiasts with deep pot drawers, integrated spice pull-outs, waterfall stone edge, and brushed brass pendant readiness.',
    finishes: ['Warm Alabaster', 'Smoked Walnut', 'Matte Sage'],
    swatches: ['#EAE3D5', '#6B4E3D', '#5F6F65']
  }
];

export const CATEGORY_STRIP_ITEMS = [
  { key: 'all', num: '01', title: 'All Modular Sets', desc: 'Complete architectural systems' },
  { key: 'island', num: '02', title: 'Island Kitchens', desc: 'Social centerpiece layouts' },
  { key: 'lshape', num: '03', title: 'L-Shape & U-Shape', desc: 'Ergonomic work triangles' },
  { key: 'pantry', num: '04', title: 'Pantries & Hardware', desc: 'Tall units & organizers' }
];

export const FILTER_PILLS = [
  { key: 'all', label: 'All Designs' },
  { key: 'island', label: 'Island' },
  { key: 'lshape', label: 'L-Shape' },
  { key: 'ushape', label: 'U-Shape' },
  { key: 'parallel', label: 'Parallel' },
  { key: 'pantry', label: 'Pantry & Storage' }
];

export const STUDIO_LAYOUTS = [
  { label: 'Island', layout: 'Island Layout', base: 420000, img: '/assets/images/hero-kitchen.jpg' },
  { label: 'L-Shape', layout: 'L-Shape Layout', base: 295000, img: '/assets/images/kitchen-lshape.jpg' },
  { label: 'U-Shape', layout: 'U-Shape Layout', base: 360000, img: '/assets/images/kitchen-ushape.jpg' },
  { label: 'Parallel', layout: 'Parallel Galley', base: 260000, img: '/assets/images/kitchen-parallel.jpg' }
];

export const STUDIO_FINISHES = [
  { name: 'Matte Sage', tint: 'rgba(95, 111, 101, 0.14)', add: 0, swatch: '#5F6F65' },
  { name: 'Smoked Walnut', tint: 'rgba(107, 78, 61, 0.16)', add: 35000, swatch: '#6B4E3D' },
  { name: 'Warm Alabaster', tint: 'rgba(240, 235, 227, 0.10)', add: 15000, swatch: '#EAE3D5' },
  { name: 'Charcoal Oak', tint: 'rgba(28, 25, 23, 0.22)', add: 45000, swatch: '#2B2724' },
  { name: 'Cashmere Lacquer', tint: 'rgba(197, 155, 95, 0.12)', add: 28000, swatch: '#D6C7B2' }
];

export const STUDIO_COUNTERTOPS = [
  {
    name: 'Calacatta Quartz',
    add: 48000,
    color: 'linear-gradient(135deg, #f9f8f6 0%, #e4dfd7 50%, #f5f3ef 100%)'
  },
  {
    name: 'Nero Marquina',
    add: 68000,
    color: 'linear-gradient(135deg, #1f1e1d 0%, #3a3734 45%, #181716 100%)'
  },
  {
    name: 'Terrazzo Stone',
    add: 38000,
    color:
      'radial-gradient(circle at 20% 30%, #c59b5f 2px, transparent 3px), radial-gradient(circle at 70% 60%, #5f6f65 2px, #e8e2d9 3px)'
  }
];

export const REVIEWS = [
  {
    initials: 'AR',
    name: 'Aarav & Riya Mehta',
    meta: 'Milano Waterfall Island · Mumbai',
    quote:
      '“The Milano Walnut Island completely transformed our apartment. The hidden tall pantry holds everything, and the brass hardware still looks brand new a year later.”'
  },
  {
    initials: 'SK',
    name: 'Sophia Kapoor',
    meta: 'Nordic Sage L-Shape · Bengaluru',
    quote:
      '“Using the online finish customizer helped us finalize Matte Sage with Calacatta quartz before our designer even arrived. Installed in 38 days flat.”'
  },
  {
    initials: 'DV',
    name: 'Devansh Verma',
    meta: 'Obsidian Brass U-Shape · New Delhi',
    quote:
      '“Every drawer glides effortlessly. The under-cabinet warm LED lighting and Nero Marquina backsplash feel straight out of an architectural magazine.”'
  }
];

export const PRELOAD_IMAGES = [
  '/assets/images/hero-kitchen.jpg',
  '/assets/images/kitchen-lshape.jpg',
  '/assets/images/kitchen-ushape.jpg',
  '/assets/images/kitchen-parallel.jpg',
  '/assets/images/kitchen-pantry.jpg'
];

export const formatINR = (num) => '₹' + Number(num).toLocaleString('en-IN');
