export type PageId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'packages'
  | 'activities'
  | 'facilities'
  | 'gallery'
  | 'contact';

export interface PageSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const IMAGES = {
  // Real client photographs supplied by Span Inn & Suites, Manali
  clientGymWide: '/assets/aistudio/GYM._30bb1c7a.jpg',
  clientGymCardio: '/assets/aistudio/GYM_0b1a05f1.jpg',
  clientTableTennis: '/assets/aistudio/Table_Tennis_Room_97862505.jpg',

  // Representative placeholder images (to be replaced when client supplies final photos)
  hero: '/src/assets/images/hero_himalayan_manali_1797225264237.jpg',
  deluxeRoom: '/src/assets/images/room_deluxe_mountain_1797225264864.jpg',
  familySuite: '/src/assets/images/room_family_suite_1797225266989.jpg',
  paragliding: '/src/assets/images/activity_paragliding_dobhi_1797225266174.jpg',
  rafting: '/src/assets/images/activity_rafting_beas_1797225268258.jpg',
  recreation: '/src/assets/images/facility_recreation_lounge_1797225267481.jpg',
} as const;

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: 'Span Inn & Suites, Manali | Kullu–Manali Highway Hotel',
    description:
      'Stay at Span Inn & Suites Manali, a welcoming hotel on the Kullu–Manali National Highway near Dobhi with Himalayan views, paragliding near Manali, and family facilities.',
    ogTitle: 'Span Inn & Suites, Manali | Warm Mountain Hospitality',
    ogDescription:
      'Relax amidst the Himalayas approximately 17 miles from Manali town, close to Dobhi paragliding, Beas River rafting, and Kullu Valley sightseeing.',
  },
  about: {
    title: 'About Us | Span Inn & Suites Manali – Hotel in Manali',
    description:
      'Learn about Span Inn & Suites Manali on the Kullu–Manali National Highway. Comfort, convenience, and warm mountain hospitality close to Dobhi, Kullu Valley.',
    ogTitle: 'About Us – Span Inn & Suites, Manali',
    ogDescription:
      'Discover our Himalayan hospitality approximately 17 miles from Manali town, designed for families, couples, adventure travellers, and business guests.',
  },
  rooms: {
    title: 'Room Types | Span Inn & Suites Manali',
    description:
      'Preview upcoming room categories at Span Inn & Suites Manali, your welcoming Kullu–Manali highway hotel. Call to book directly with our team.',
    ogTitle: 'Room Types – Span Inn & Suites, Manali',
    ogDescription:
      'Spacious mountain accommodation on the Kullu–Manali National Highway. Call to book and receive payment details directly from the hotel.',
  },
  packages: {
    title: 'Stay Packages | Span Inn & Suites Manali',
    description:
      'Explore stay packages at Span Inn & Suites Manali near Dobhi, Kullu Valley. Call to book directly with our reservations team.',
    ogTitle: 'Packages – Span Inn & Suites, Manali',
    ogDescription:
      'Curated mountain getaway packages in the Kullu Valley. Call to book directly with Span Inn & Suites, Manali.',
  },
  activities: {
    title: 'Activities & Location | Paragliding Near Manali – Span Inn & Suites',
    description:
      'Experience paragliding near Manali, Beas River rafting close to Dobhi, and scenic day trips to Manali and Kullu from Span Inn & Suites Manali.',
    ogTitle: 'Activities & Location | Span Inn & Suites, Manali',
    ogDescription:
      'Located approximately 17 miles from Manali town and close to Dobhi, Kullu Valley — your gateway to Himalayan paragliding, rafting, and sightseeing.',
  },
  facilities: {
    title: 'Facilities & Amenities | Span Inn & Suites Manali',
    description:
      'Enjoy our on-site gym, table tennis room, recreational spaces, children’s playground, and welcoming amenities at Span Inn & Suites Manali.',
    ogTitle: 'Facilities at Span Inn & Suites, Manali',
    ogDescription:
      'Designed for every age group: stay active in our gym, enjoy table tennis and recreational spaces, and let little ones use our children’s playground.',
  },
  gallery: {
    title: 'Photo Gallery | Span Inn & Suites Manali',
    description:
      'View real photos of our gym and table tennis room alongside Himalayan mountain views and Kullu Valley experiences at Span Inn & Suites Manali.',
    ogTitle: 'Photo Gallery – Span Inn & Suites, Manali',
    ogDescription:
      'Browse photos of Span Inn & Suites, Manali, including our on-site gym, table tennis room, and surrounding Himalayan landscapes.',
  },
  contact: {
    title: 'Contact & Call to Book | Span Inn & Suites Manali',
    description:
      'Call to book your stay or request a callback from Span Inn & Suites Manali on the Kullu–Manali National Highway near Dobhi, Himachal Pradesh.',
    ogTitle: 'Contact & Call to Book – Span Inn & Suites, Manali',
    ogDescription:
      'Bookings are confirmed directly by phone call. Reach Span Inn & Suites Manali on the Kullu–Manali National Highway near Dobhi.',
  },
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'packages', label: 'Packages' },
  { id: 'activities', label: 'Activities' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Exact client About Us text — verbatim, unmodified as instructed.
 */
export const ABOUT_US_HEADING = 'About Us – Span Inn & Suites, Manali';

export const ABOUT_US_PARAGRAPHS: string[] = [
  "Nestled amidst the breathtaking landscapes of the Himalayas, Span Inn & Suites, Manali, offers a delightful blend of comfort, convenience and warm mountain hospitality. Located approximately 17 miles from Manali town, right on the Kullu–Manali National Highway, our hotel is an ideal destination for travellers seeking a relaxing mountain getaway with easy access to some of the region's most exciting experiences.",
  'Surrounded by beautiful mountain scenery, Span Inn & Suites offers thoughtfully designed accommodation, spacious rooms and a welcoming atmosphere where every guest can feel at home. Whether you are travelling with family, enjoying a romantic escape, exploring the mountains with friends or visiting Manali for business, we aim to make every stay comfortable and memorable.',
  'One of our biggest advantages is our strategic location. Situated close to Dobhi, one of the popular adventure hubs of the Kullu Valley, our property provides convenient access to thrilling outdoor activities, including paragliding and river rafting. Adventure enthusiasts can experience the excitement of flying over the valley or navigating the exhilarating waters of the Beas River, while nature lovers can explore the surrounding landscapes and charming mountain destinations. Our highway-side location also makes travelling to and from Manali, Kullu and nearby attractions convenient.',
  'At Span Inn & Suites, we believe a memorable holiday is about more than just a comfortable room. Our facilities are designed to cater to different age groups and interests. Guests can enjoy access to our gym and recreational spaces, while families travelling with children can make use of our dedicated playground facilities. Whether you prefer an active workout, outdoor fun with your little ones or simply unwinding after a day of sightseeing, there is something for everyone.',
  'We take pride in creating an experience centred around comfort, attentive service and genuine hospitality. From the moment you arrive until your departure, our team strives to ensure that you feel welcomed and well cared for.',
  'At Span Inn & Suites, we bring together the beauty of the mountains, the thrill of adventure and the comfort of a memorable stay. We look forward to welcoming you to Manali!',
];

export const CONTACT_INFO = {
  address:
    '[Full address — placeholder, to be confirmed by client], Kullu–Manali National Highway, near Dobhi, Kullu Valley, Himachal Pradesh.',
  phoneShort: '+91 00000 00000 (demo)',
  phoneDisplay: '[Phone number — demo: +91 00000 00000]',
  phoneHref: 'tel:+910000000000',
  emailDisplay: '[Email — demo: info@spaninnmanali.example]',
  emailRaw: 'info@spaninnmanali.example',
  whatsappDisplay: '[Number — demo]',
  checkInOutDisplay: '[Demo: Check-in 12:00 PM, Check-out 11:00 AM]',
  paymentNote: 'Payment details are shared on call',
};

/**
 * Flexible Room Types list — easy to add, remove, or rename once confirmed via Sandeep.
 */
export interface RoomTypeItem {
  id: string;
  statusLabel: string;
  name: string;
  priceLabel: string;
  capacityPlaceholder: string;
  descriptionPlaceholder: string;
  image: string;
  imageAlt: string;
}

export const ROOM_TYPES_DATA: RoomTypeItem[] = [
  {
    id: 'room-type-a',
    statusLabel: 'Room type to be confirmed by client',
    name: 'Room Type A (demo)',
    priceLabel: '₹[price] per night (demo)',
    capacityPlaceholder: '[Capacity placeholder — e.g., 2 adults (demo)]',
    descriptionPlaceholder:
      '[Short room description placeholder — final room layout, bedding configuration, view, and inclusions to be confirmed by client.]',
    image: IMAGES.deluxeRoom,
    imageAlt:
      'Placeholder photo for Room Type A (demo) showing a sunlit mountain-view hotel bedroom',
  },
  {
    id: 'room-type-b',
    statusLabel: 'Room type to be confirmed by client',
    name: 'Room Type B (demo)',
    priceLabel: '₹[price] per night (demo)',
    capacityPlaceholder: '[Capacity placeholder — e.g., 2 adults + 1 child (demo)]',
    descriptionPlaceholder:
      '[Short room description placeholder — final room dimensions, balcony details, and features to be confirmed by client.]',
    image: IMAGES.familySuite,
    imageAlt:
      'Placeholder photo for Room Type B (demo) showing a spacious mountain-facing suite interior',
  },
  {
    id: 'room-type-c',
    statusLabel: 'Room type to be confirmed by client',
    name: 'Room Type C (demo)',
    priceLabel: '₹[price] per night (demo)',
    capacityPlaceholder: '[Capacity placeholder — e.g., 4 guests / family stay (demo)]',
    descriptionPlaceholder:
      '[Short room description placeholder — final suite layout, amenities, and extra bedding options to be confirmed by client.]',
    image: IMAGES.deluxeRoom,
    imageAlt:
      'Placeholder photo for Room Type C (demo) showing a warm Himalayan hotel bedroom with snow-capped peak views',
  },
];

/**
 * Placeholder Packages list — do not invent package names beyond these three placeholders.
 */
export interface PackageItem {
  id: string;
  name: string;
  durationPlaceholder: string;
  priceLabel: string;
  descriptionPlaceholder: string;
  inclusions: string[];
}

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: 'package-1',
    name: 'Package 1 (demo)',
    durationPlaceholder: '[Duration placeholder — e.g., 2 Nights / 3 Days (demo)]',
    priceLabel: '₹[price] (demo)',
    descriptionPlaceholder:
      '[Short package description placeholder — ideal for a relaxing Himalayan getaway; final details to be confirmed by client.]',
    inclusions: [
      '[Accommodation inclusion — placeholder (demo)]',
      '[Meal plan inclusion — e.g., breakfast & dinner (demo)]',
      '[Access to on-site gym, table tennis & recreational spaces (demo)]',
      '[Additional package perks — placeholder (demo)]',
    ],
  },
  {
    id: 'package-2',
    name: 'Package 2 (demo)',
    durationPlaceholder: '[Duration placeholder — e.g., 3 Nights / 4 Days (demo)]',
    priceLabel: '₹[price] (demo)',
    descriptionPlaceholder:
      '[Short package description placeholder — designed for travellers combining comfortable stays with Kullu Valley sightseeing; to be confirmed by client.]',
    inclusions: [
      '[Accommodation inclusion — placeholder (demo)]',
      '[Meal plan inclusion — placeholder (demo)]',
      '[Local activity or adventure coordination — placeholder (demo)]',
      '[Additional package perks — placeholder (demo)]',
    ],
  },
  {
    id: 'package-3',
    name: 'Package 3 (demo)',
    durationPlaceholder: '[Duration placeholder — e.g., Family / Group Stay (demo)]',
    priceLabel: '₹[price] (demo)',
    descriptionPlaceholder:
      '[Short package description placeholder — tailored for families or groups visiting Manali and Dobhi; final terms to be confirmed by client.]',
    inclusions: [
      '[Multi-guest accommodation inclusion — placeholder (demo)]',
      '[Meal plan inclusion — placeholder (demo)]',
      '[Children’s playground & recreational access — placeholder (demo)]',
      '[Additional package perks — placeholder (demo)]',
    ],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  origin: string;
  stayType: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'Waking up to clear views of the Himalayas right from our window was unforgettable. Being right on the Kullu–Manali highway made reaching paragliding near Dobhi effortless, and the staff looked after our family wonderfully. (Demo review — placeholder)',
    author: 'Aarav & Meera Sharma (demo)',
    origin: 'New Delhi',
    stayType: 'Family holiday · Stay review (demo)',
  },
  {
    id: 'rev-2',
    quote:
      'Our children loved having a dedicated playground and indoor table tennis after sightseeing, while we appreciated the calm atmosphere away from Manali town traffic. Clean, spacious rooms and genuinely warm hospitality throughout our stay. (Demo review — placeholder)',
    author: 'Priya Nair (demo)',
    origin: 'Bengaluru',
    stayType: 'Group trip · Stay review (demo)',
  },
  {
    id: 'rev-3',
    quote:
      'Ideal base for both river rafting on the Beas River and day trips to Manali and Kullu. Easy highway parking, attentive front desk, and a well-equipped gym to start the morning. (Demo review — placeholder)',
    author: 'Rohan Kapoor (demo)',
    origin: 'Chandigarh',
    stayType: 'Adventure getaway · Stay review (demo)',
  },
];

export interface ActivityItem {
  id: string;
  title: string;
  locationNote: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    id: 'paragliding-dobhi',
    title: 'Paragliding near Dobhi',
    locationNote: 'Close to Dobhi, Kullu Valley',
    summary:
      'Dobhi is one of the Kullu Valley’s most popular adventure hubs. Experience the exhilaration of soaring high above deodar forests, terraced fields, and the winding Beas River with panoramic views of snow-capped Himalayan peaks.',
    highlights: [
      'Tandem flights with local certified pilots (arrange locally / via hotel desk — demo)',
      'Sweeping aerial views across the Kullu Valley',
      'Conveniently located close to Dobhi, Kullu Valley',
    ],
    image: IMAGES.paragliding,
    imageAlt:
      'Placeholder photo of colourful paragliders flying over the green Kullu Valley and Beas River near Dobhi',
  },
  {
    id: 'river-rafting-beas',
    title: 'Beas River Rafting',
    locationNote: 'Beas River, Kullu Valley',
    summary:
      'Navigate the refreshing, exhilarating glacial waters of the Beas River. Suitable for both first-time paddlers and adventure enthusiasts, white-water rafting in the Kullu Valley offers an unforgettable mountain rush framed by pine-clad slopes.',
    highlights: [
      'Thrilling rapids on the glacier-fed Beas River',
      'Guided group rafts suitable for friends and adventurous families',
      'Easy access from our Kullu–Manali National Highway location',
    ],
    image: IMAGES.rafting,
    imageAlt:
      'Placeholder photo of white-water river rafting on the turquoise Beas River framed by Himalayan pine forests',
  },
  {
    id: 'day-trips-manali-kullu',
    title: 'Day Trips to Manali & Kullu',
    locationNote: 'Approximately 17 miles from Manali town',
    summary:
      'Our highway-side position makes travelling north towards Manali or south towards Kullu straightforward and relaxed. Spend your day exploring local temples, mountain markets, cedar groves, and valley viewpoints, then return to peaceful comfort.',
    highlights: [
      'Located approximately 17 miles from Manali town',
      'Direct access onto the Kullu–Manali National Highway',
      'Explore scenic Kullu Valley villages, orchards, and riverside spots',
    ],
    image: IMAGES.hero,
    imageAlt:
      'Placeholder photo of Himalayan mountain peaks and alpine hotel architecture in the Kullu–Manali Valley',
  },
];

export interface GeneralAmenity {
  name: string;
  detail: string;
}

export const GENERAL_AMENITIES: GeneralAmenity[] = [
  {
    name: 'Complimentary Wi-Fi (demo)',
    detail: 'Stay connected across rooms and common areas for work or travel planning. [Placeholder]',
  },
  {
    name: 'Highway-Side Parking (demo)',
    detail: 'Convenient on-site parking right off the Kullu–Manali National Highway. [Placeholder]',
  },
  {
    name: 'Room Service (demo)',
    detail: 'Fresh meals and warm mountain beverages delivered directly to your room. [Placeholder]',
  },
  {
    name: '24-Hour Front Desk (demo)',
    detail: 'Attentive round-the-clock assistance for late arrivals and local guidance. [Placeholder]',
  },
  {
    name: 'In-House Dining (demo)',
    detail: 'Wholesome regional Himachali, North Indian, and continental favourites. [Placeholder]',
  },
  {
    name: 'Room Heating & Hot Water (demo)',
    detail: 'Cosy mountain warmth and 24-hour hot water for crisp alpine mornings. [Placeholder]',
  },
  {
    name: 'Adventure & Travel Desk (demo)',
    detail: 'Helpful local coordination for paragliding, Beas rafting, and sightseeing cabs. [Placeholder]',
  },
  {
    name: 'Housekeeping & Laundry (demo)',
    detail: 'Daily housekeeping with optional laundry service for longer stays. [Placeholder]',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Client Photos' | 'Landscapes' | 'Rooms' | 'Adventure';
  isClientPhoto: boolean;
  caption: string;
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'client-1',
    title: 'On-Site Gym — Strength & Weight Training',
    category: 'Client Photos',
    isClientPhoto: true,
    caption:
      'Our dedicated indoor fitness room equipped with bench press, barbell racks, free weights, treadmill, and multi-gym station.',
    src: IMAGES.clientGymWide,
    alt: 'Span Inn & Suites Manali on-site gym with barbell bench press, weight racks, treadmill, and mirrored wall',
  },
  {
    id: 'client-2',
    title: 'On-Site Gym — Cardio & Multi-Station Equipment',
    category: 'Client Photos',
    isClientPhoto: true,
    caption:
      'Bright, well-kept workout space featuring a motorised treadmill, cross-trainer, and multi-station strength machine for daily workouts.',
    src: IMAGES.clientGymCardio,
    alt: 'Span Inn & Suites Manali gym cardio area showing treadmill, multi-station cable machine, and elliptical trainer',
  },
  {
    id: 'client-3',
    title: 'Indoor Table Tennis Room',
    category: 'Client Photos',
    isClientPhoto: true,
    caption:
      'Dedicated indoor table tennis room with a full-size Stag table and wooden flooring—ideal for families and friends unwinding indoors.',
    src: IMAGES.clientTableTennis,
    alt: 'Span Inn & Suites Manali indoor Table Tennis Room with full-size blue Stag table, paddles, and warm wooden floor',
  },
  {
    id: 'client-4',
    title: 'Client Photo 4 (placeholder — awaiting upload)',
    category: 'Client Photos',
    isClientPhoto: false,
    caption:
      '[4th main gallery slot — placeholder image ready to be replaced once the fourth client photograph is uploaded.]',
    src: IMAGES.hero,
    alt: 'Placeholder image for the fourth client gallery photo showing Himalayan mountain scenery in the Kullu Valley',
  },
  {
    id: 'gal-room-a',
    title: 'Mountain Room Preview (placeholder)',
    category: 'Rooms',
    isClientPhoto: false,
    caption:
      '[Placeholder image — representative mountain-view room; official room photos to be supplied by client.]',
    src: IMAGES.deluxeRoom,
    alt: 'Placeholder photo of a sunlit mountain-view bedroom overlooking snow-capped Himalayan peaks',
  },
  {
    id: 'gal-room-b',
    title: 'Suite Interior Preview (placeholder)',
    category: 'Rooms',
    isClientPhoto: false,
    caption:
      '[Placeholder image — representative spacious suite interior; official room photos to be supplied by client.]',
    src: IMAGES.familySuite,
    alt: 'Placeholder photo of a cosy alpine suite interior with warm timber beams and valley views',
  },
  {
    id: 'gal-paragliding',
    title: 'Paragliding over Kullu Valley (placeholder)',
    category: 'Adventure',
    isClientPhoto: false,
    caption:
      '[Placeholder image] Soaring over terraced hills and the Beas River close to Dobhi, Kullu Valley.',
    src: IMAGES.paragliding,
    alt: 'Placeholder photo of paragliders gliding over the green Kullu Valley and Beas River near Dobhi',
  },
  {
    id: 'gal-rafting',
    title: 'Beas River White-Water Rafting (placeholder)',
    category: 'Adventure',
    isClientPhoto: false,
    caption:
      '[Placeholder image] Navigating the sparkling turquoise rapids of the Beas River amidst Himalayan pines.',
    src: IMAGES.rafting,
    alt: 'Placeholder photo of rafters navigating white-water rapids on the Beas River in Himachal Pradesh',
  },
];
