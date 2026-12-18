export type PageId =
  | 'home'
  | 'about'
  | 'rooms'
  | 'packages'
  | 'dining'
  | 'facilities'
  | 'gallery'
  | 'policies'
  | 'contact';

export interface PageSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const IMAGES = {
  // Real client photographs supplied by Span Inn & Suites, Manali
  clientExteriorGarden: '/assets/aistudio/20190613_121354_375cc7f1.jpg',
  clientRooftopClear: '/assets/aistudio/IMG_20181215_122657_849c74e1.jpg',
  clientSnowLawnSun: '/assets/aistudio/IMG_20190123_091028_52dcfeb3.jpg',
  clientSnowLawnCenter: '/assets/aistudio/IMG_20190123_091206_ce57e534.jpg',
  clientSnowLawnWide: '/assets/aistudio/IMG_20190123_091022_c941df0d.jpg',
  clientRooftopSnowValley1: '/assets/aistudio/IMG_20190208_091139_828efa4c.jpg',
  clientRooftopSnowValley2: '/assets/aistudio/IMG_20190208_091313_7572f569.jpg',
  clientSnowCourtyardMisty: '/assets/aistudio/IMG_20190123_091000_b50679f8.jpg',
  clientRooftopSnowPeaks1: '/assets/aistudio/IMG_20190208_090939_a0f4df72.jpg',
  clientRooftopSnowPeaks2: '/assets/aistudio/IMG_20190208_091048_a9a1cc8d.jpg',
  clientRestaurantWideJun: '/assets/aistudio/20190613_124619_cdb8f11c.jpg',
  clientRestaurantCounterJun: '/assets/aistudio/20190613_125521_c8add645.jpg',
  clientLobbyLoungeJun: '/assets/aistudio/20190613_130005_01ed79f3.jpg',
  clientReceptionJun: '/assets/aistudio/20190613_130030_540b2ec5.jpg',
  clientExteriorDay: '/assets/aistudio/Front_View_Hotel_bed60faf.JPG',
  clientExteriorNight: '/assets/aistudio/Hotel_Night_View_190cb9ca.jpg',
  clientExteriorLawn: '/assets/aistudio/Hotel_Fornt_View.._cd7c41ee.jpg',
  clientExteriorDrone: '/assets/aistudio/Hotel_Drone_View_bb694648.jpg',
  clientExteriorAerial: '/assets/aistudio/Hotel_Front_and_Back_View_a007ff16.jpg',
  clientDeluxeMain: '/assets/aistudio/Deluxe_room_747273bb.jpg',
  clientDeluxeAlt: '/assets/aistudio/Deluxe_Room._76393cce.jpg',
  clientPremierView: '/assets/aistudio/Premier_Room_View_f6c2b680.jpg',
  clientPremierShower: '/assets/aistudio/Premier_wash_room_3ab1c4af.jpg',
  clientPremierVanity: '/assets/aistudio/WashRoom._bca73797.jpg',
  clientJuniorSuiteLiving: '/assets/aistudio/Junior_Suites_5dc63916.jpg',
  clientJuniorSuiteBed: '/assets/aistudio/Junior_Suites_2._7ded8fad.jpg',
  clientExecMaster: '/assets/aistudio/Executive_Suites._ab08562b.jpg',
  clientExecDining: '/assets/aistudio/Executive_Suites_8cc11500.jpg',
  clientExecLounge: '/assets/aistudio/Executive_Drawing_Area_61828e51.jpg',
  clientExecBedroom2: '/assets/aistudio/Executive_Suites_2nd_room_2872964f.jpg',
  clientExecBathWide: '/assets/aistudio/Executive_wash_room_._82fbfade.jpg',
  clientExecBathTub: '/assets/aistudio/Executive_wash_Room_833285e4.jpg',
  clientReception: '/assets/aistudio/Reception_ea7228cf.jpg',
  clientLobbyLounge: '/assets/aistudio/Lounge_Area_View..._a545edcf.jpg',
  clientLobbyEntrance: '/assets/aistudio/Lounge_area_5f58ca80.jpg',
  clientRestaurantMain: '/assets/aistudio/Rastaurant_eafa6681.jpg',
  clientRestaurantBuffet: '/assets/aistudio/RESTAURANT_BUFFET_0101f43f.jpg',
  clientRestaurantDining: '/assets/aistudio/Restaurant_90c06823.jpg',
  clientGymWide: '/assets/aistudio/GYM._30bb1c7a.jpg',
  clientGymCardio: '/assets/aistudio/GYM_0b1a05f1.jpg',
  clientTableTennis: '/assets/aistudio/Table_Tennis_Room_97862505.jpg',
} as const;

export const CLIENT_BRAND_ASSETS = {
  logoFile: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.19.27_6920d84c.jpeg',
  instagramQrFile: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_11.39.52_a3d5b22d.jpeg',
} as const;

export interface SocialAccount {
  id: 'instagram' | 'facebook' | 'youtube';
  name: string;
  url: string;
}

export const SOCIAL_ACCOUNTS: SocialAccount[] = [
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/spaninnmanali/' },
  { id: 'facebook', name: 'Facebook', url: '[official Facebook URL]' },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@spaninnmanali' },
];

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: 'Span Inn & Suites, Manali | Find Your Stay',
    description:
      'Span Inn & Suites — 34 centrally heated and air-conditioned rooms & suites near Manali on the National Highway. Call +91 78078 81071 or WhatsApp to book.',
    ogTitle: 'Span Inn & Suites, Manali | Find Your Stay',
    ogDescription:
      'Where comfort meets the charm of the mountains. Explore rooms, seasonal rack rates, couple packages, and dining near Manali.',
  },
  about: {
    title: 'About Span Inn & Suites | Hotel Near Manali',
    description:
      'Discover Span Inn & Suites — situated at approximately 4,800 feet along the National Highway, offering 34 rooms and suites with year-round central heating and AC.',
    ogTitle: 'About Span Inn & Suites',
    ogDescription:
      'Where comfort meets the charm of the mountains: 30 Deluxe & Premier Rooms and 4 Suites approximately 11 km from the heart of Manali.',
  },
  rooms: {
    title: 'Rooms & Rack Rates | Span Inn & Suites, Manali',
    description:
      'Explore Deluxe Rooms, Premier Rooms, Junior Family Suites, and Executive Family Suites with Season and Off-Season rack rates. Call or WhatsApp to book directly.',
    ogTitle: 'Rooms & Price List – Span Inn & Suites',
    ogDescription:
      'Spacious 300 to 750 sq ft rooms and family suites in the Kullu Manali Valley. Call +91 78078 81071 or +91 78078 81076 to book.',
  },
  packages: {
    title: 'Packages & Offers | Span Inn & Suites, Manali',
    description:
      'View our New Year Special Couple Package and Romantic Volvo Escape to Manali (Off-Season). Call +91 78078 81071 or WhatsApp to reserve directly.',
    ogTitle: 'Packages & Offers – Span Inn & Suites',
    ogDescription:
      'Welcome 2027 in Style New Year Couple Package (₹20,999) and Romantic Volvo Escape to Manali (₹21,999).',
  },
  dining: {
    title: 'Dining | The Gazal Restaurant, The Bar & Roof Top Cafe – Span Inn Manali',
    description:
      'Dine at The Gazal Restaurant, unwind at The Bar, or take in snow-capped views at our Roof Top Cafe at Span Inn & Suites, Manali.',
    ogTitle: 'Dining – Span Inn & Suites, Manali',
    ogDescription:
      'Multi-cuisine buffets, afternoon high tea, cocktails, and rooftop mountain views overlooking lush forest and apple orchards.',
  },
  facilities: {
    title: 'Facilities & Amenities | Span Inn & Suites, Manali',
    description:
      'Free Wi-Fi, car parking, Adani EV charging station, multi-cuisine restaurant, bar, rooftop cafe, elevator, travel desk, gym, and indoor table tennis at Span Inn & Suites, Manali.',
    ogTitle: 'Facilities – Span Inn & Suites, Manali',
    ogDescription:
      'Modern year-round mountain amenities including central heating & AC, elevator, express check-in, gym, and rooftop cafe.',
  },
  gallery: {
    title: 'Photo Gallery | Span Inn & Suites, Manali',
    description:
      'Browse real property photos of our hotel exterior, Reception & Lobby, The Gazal Restaurant, all four room & suite categories, and Gym & Recreation at Span Inn & Suites, Manali.',
    ogTitle: 'Photo Gallery – Span Inn & Suites, Manali',
    ogDescription:
      'View real exterior, lobby, dining, room, family suite, and recreation photographs of Span Inn & Suites near Manali.',
  },
  policies: {
    title: 'Hotel Policies | Span Inn & Suites, Manali',
    description:
      'Read cancellation terms, child policy, pet policy, 1:00 PM check-in / 11:00 AM check-out timings, and government ID requirements at Span Inn & Suites, Manali.',
    ogTitle: 'Hotel Policies – Span Inn & Suites, Manali',
    ogDescription:
      'Clear cancellation schedule, check-in/out timings, child policy, and guest ID requirements.',
  },
  contact: {
    title: 'Contact & Direct Reservations | Span Inn & Suites, Manali',
    description:
      'Call +91 78078 81071 or +91 78078 81076, message us on WhatsApp, or submit a booking enquiry for Span Inn & Suites, Manali.',
    ogTitle: 'Contact – Span Inn & Suites, Manali',
    ogDescription:
      'Direct bookings completed by phone or WhatsApp. Payment details are shared on call. Check availability and best direct rates online.',
  },
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'packages', label: 'Packages' },
  { id: 'dining', label: 'Dining' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'policies', label: 'Policies' },
  { id: 'contact', label: 'Contact' },
];

export const CONTACT_INFO = {
  brandFull: 'Span Inn & Suites',
  brandShort: 'Span Inn & Suites',
  address:
    '15 mile, Badagran Bihal, P.O. Katrain, Manali, opposite Himachal Art & Craft Tourism Village, Himachal Pradesh, India.',
  phonePrimary: '+91 78078 81071',
  phonePrimaryHref: 'tel:+917807881071',
  phoneSecondary: '+91 78078 81076',
  phoneSecondaryHref: 'tel:+917807881076',
  email: 'spaninnmanali@gmail.com',
  bookingContactEmail: '[booking contact email]',
  backupBookingEmail: '[backup email]',
  websiteDisplay: 'www.spaninnmanali.com',
  websiteHref: 'https://www.spaninnmanali.com',
  googleEarthHref:
    'https://earth.google.com/web/data=MicKJQojCiExRHl5c08tYk1IaklfMU9kM2dmbXN5bC1wWFB0Yk9pWU46AwoBMA',
  whatsappNumber: '+91 78078 81071',
  whatsappDefaultMessage: "Hello, I'd like to check availability at Span Inn & Suites Manali.",
  checkInTime: '1:00 PM',
  checkOutTime: '11:00 AM',
  paymentNote: 'Payment details are shared on call',
};

export function hasConfiguredLogo(): boolean {
  return (
    CLIENT_BRAND_ASSETS.logoFile.startsWith('/') ||
    CLIENT_BRAND_ASSETS.logoFile.startsWith('http')
  );
}

export function isConfiguredUrl(value: string): boolean {
  return value.startsWith('http://') || value.startsWith('https://');
}

export function buildWhatsAppHref(customMessage?: string): string | null {
  const digits = CONTACT_INFO.whatsappNumber.replace(/[^\d]/g, '');
  if (digits.length < 8) {
    return null;
  }
  const message = customMessage ?? CONTACT_INFO.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  isClientPhoto: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-0',
    src: IMAGES.clientExteriorGarden,
    alt: 'Span Inn & Suites stone-clad facade, lush front garden lawn with umbrella seating, Span Inn & Suites signboard, and covered parking in Manali',
    caption: 'Span Inn & Suites — Garden Lawn & Hotel Frontage (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-rooftop-clear',
    src: IMAGES.clientRooftopClear,
    alt: 'Sunny Roof Top Cafe seating overlooking the Kullu Manali valley, forested hillside, and snow-capped Himalayan mountains',
    caption: 'Roof Top Cafe — Valley & Himalayan Peaks View (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-snow-lawn-sun',
    src: IMAGES.clientSnowLawnSun,
    alt: 'Snow-covered front garden lawn, Span Inn & Suites signboard, patio seating, and sunlit stone-clad hotel facade in winter',
    caption: 'Winter Morning — Snow-Blanketed Garden Lawn & Hotel Facade (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-snow-lawn-center',
    src: IMAGES.clientSnowLawnCenter,
    alt: 'Fresh snowfall across the front garden lawn of Span Inn & Suites with blue-and-gold signage and stone exterior',
    caption: 'Winter Snowfall — Front Lawn & Covered Parking (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-snow-lawn-wide',
    src: IMAGES.clientSnowLawnWide,
    alt: 'Wide winter view of Span Inn & Suites snow-covered lawn, bamboo fencing, signboard, and sunlit facade',
    caption: 'Winter Exterior — Courtyard & Snow-Covered Grounds (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-rooftop-snow-valley-1',
    src: IMAGES.clientRooftopSnowValley1,
    alt: 'Fresh snow covering the Roof Top Cafe terrace at Span Inn & Suites overlooking the sunlit snow-dusted Manali valley',
    caption: 'Roof Top Cafe — Fresh Snow & Valley Panorama (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-rooftop-snow-valley-2',
    src: IMAGES.clientRooftopSnowValley2,
    alt: 'Winter morning at the Roof Top Cafe terrace looking towards snow-covered Himalayan mountain ridges',
    caption: 'Roof Top Cafe — Snow-Covered Mountain Ridges (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-snow-courtyard-misty',
    src: IMAGES.clientSnowCourtyardMisty,
    alt: 'Snow-covered garden walkway, bamboo fence, Span Inn & Suites signboard, and misty mountain slopes in Manali',
    caption: 'Winter Courtyard — Misty Pine Slopes & Garden Lawn (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-rooftop-snow-peaks-1',
    src: IMAGES.clientRooftopSnowPeaks1,
    alt: 'Snow-laden Roof Top Cafe terrace facing steep snow-dusted mountain cliffs and tall deodar pines',
    caption: 'Roof Top Cafe — Steep Himalayan Cliffs in Snow (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-rooftop-snow-peaks-2',
    src: IMAGES.clientRooftopSnowPeaks2,
    alt: 'Wide winter view across the Roof Top Cafe terrace tables toward snow-blanketed pine forests and peaks',
    caption: 'Roof Top Cafe — Winter Mountain Slope Panorama (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-restaurant-wide-jun',
    src: IMAGES.clientRestaurantWideJun,
    alt: 'The Gazal Restaurant spacious dining hall with laid timber tables, wooden flooring, illuminated carved jaali wall panel, buffet counter, and garden windows',
    caption: 'The Gazal Restaurant — Multi-Cuisine Dining Hall (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-restaurant-counter-jun',
    src: IMAGES.clientRestaurantCounterJun,
    alt: 'The Gazal Restaurant dining hall featuring warm backlit jaali wall art, onyx-effect service counter, and multi-cuisine buffet spread',
    caption: 'The Gazal Restaurant — Dining Tables & Buffet Spread (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-lobby-lounge-jun',
    src: IMAGES.clientLobbyLoungeJun,
    alt: 'Main lobby and guest lounge at Span Inn & Suites with burgundy leather armchairs, marble flooring, framed artwork, and backlit reception desk',
    caption: 'Main Lobby & Lounge — Arrival Seating & Reception View (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-reception-jun',
    src: IMAGES.clientReceptionJun,
    alt: 'Front reception desk at Span Inn & Suites featuring marbled onyx-effect counter, pine timber panelling, chandelier lighting, and Ganesha sculpture',
    caption: 'Front Desk & Reception — Warm Arrival Welcome (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-1',
    src: IMAGES.clientExteriorDay,
    alt: 'Span Inn & Suites stone-clad facade, paved parking courtyard, and lawn framed by pine-forested and snow-dusted Himalayan mountains',
    caption: 'Span Inn & Suites — Himalayan Mountain Elevation (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-3',
    src: IMAGES.clientPremierView,
    alt: 'Premier Room at Span Inn & Suites with king-size bed and large double-glazed bay window overlooking Manali hills',
    caption: 'Premier Room — Large Double-Glazed Bay Window (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-4',
    src: IMAGES.clientDeluxeMain,
    alt: 'Deluxe Room at Span Inn & Suites featuring king-size bed, crimson velvet armchairs, LED TV, and wooden console',
    caption: 'Deluxe Room — Spacious 300 sq ft Interior (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-5',
    src: IMAGES.clientGymWide,
    alt: 'Span Inn & Suites on-site gym with barbell bench press, weight racks, and treadmill',
    caption: 'Gym & Recreation — On-Site Gym (Property Photograph)',
    isClientPhoto: true,
  },
  {
    id: 'slide-6',
    src: IMAGES.clientTableTennis,
    alt: 'Span Inn & Suites indoor Table Tennis Room with full-size table and wooden floor',
    caption: 'Gym & Recreation — Indoor Table Tennis Room (Property Photograph)',
    isClientPhoto: true,
  },
];

/**
 * Exact client About Us text — verbatim, unmodified as instructed.
 */
export const ABOUT_US_CONTENT = {
  title: 'About Span Inn & Suites',
  subtitle: 'Where Comfort Meets the Charm of the Mountains',
  introParagraphs: [
    'Welcome to Span Inn & Suites, the latest addition to the Span family, bringing together contemporary comfort, warm hospitality and the timeless beauty of the mountains.',
    'Designed to offer an exceptional stay experience, Span Inn & Suites combines thoughtfully appointed rooms, personalised service, delightful culinary experiences and magnificent mountain surroundings. The entire property is centrally heated and air-conditioned, ensuring year-round comfort in every season.',
    'Whether you are planning a relaxing family holiday, a memorable getaway with friends or a romantic honeymoon, Span Inn & Suites offers the perfect setting to unwind, reconnect and create lasting memories.',
  ],
  locationHeading: 'An Exceptional Location',
  locationParagraphs: [
    'Situated at an elevation of approximately 4,800 feet above sea level, Span Inn & Suites enjoys a convenient location along the National Highway, offering easy access to the beautiful destinations of the Manali region.',
    'Located away from the hustle and bustle of Manali town, the hotel provides a peaceful and relaxing atmosphere while remaining just approximately 11 km away from the heart of Manali – a comfortable 15–20-minute drive, subject to traffic and road conditions.',
    'The location makes it an ideal base for travellers looking to explore the mountains while enjoying a comfortable retreat away from the busy town centre.',
  ],
  designHeading: 'Thoughtfully Designed for Every Stay',
  designParagraphs: [
    'With 34 well-appointed accommodations, comprising 30 Deluxe & Premier Rooms and 4 Suites, Span Inn & Suites is committed to delivering a memorable hospitality experience.',
    'Our philosophy is simple: Luxury should be comfortable, welcoming and accessible.',
    'With a singular vision of offering affordable luxury, we bring together modern amenities, attentive service, quality dining and genuine hospitality to ensure every guest feels at home.',
  ],
  closingLine: 'Span Inn & Suites – Your Comfortable Mountain Getaway Near Manali.',
};

export interface RoomPhoto {
  src: string;
  alt: string;
  label: string;
  fit?: 'cover' | 'contain';
}

export interface RoomCategory {
  id: string;
  name: string;
  inventoryNote?: string;
  size: string;
  seasonRate: string;
  offSeasonRate: string;
  summary: string;
  windowNote?: string;
  features: string[];
  image: string;
  imageAlt: string;
  isPlaceholderPhoto: boolean;
  galleryCategory?:
    | 'Deluxe Room'
    | 'Premier Room'
    | 'Junior Family Suite'
    | 'Executive Family Suite';
  photos?: RoomPhoto[];
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    inventoryNote: '30 Deluxe & Premier rooms in total across these two categories',
    size: 'Approximately 300 sq ft',
    seasonRate: '₹7,999',
    offSeasonRate: '₹5,999',
    summary:
      'Approximately 300 sq ft — one of the largest rooms in its category in the Kullu Manali Valley. Modern rooms with a classical touch, thoughtfully designed for restful mountain stays.',
    features: [
      'King size bed',
      'Bathroom with shower cubicle',
      'Air conditioning',
      'Wi-Fi',
      'LED TV 43"',
      'Tea/coffee maker',
      'Mini bar',
      'Electronic safe',
      'Dressing mirror',
      'Room service',
    ],
    image: IMAGES.clientDeluxeMain,
    imageAlt:
      'Deluxe Room at Span Inn & Suites featuring a king-size bed, crimson armchairs, LED TV, and warm wood furnishings',
    isPlaceholderPhoto: false,
    galleryCategory: 'Deluxe Room',
    photos: [
      {
        src: IMAGES.clientDeluxeMain,
        alt: 'Deluxe Room at Span Inn & Suites featuring a king-size bed, crimson armchairs, LED TV, and wooden console',
        label: 'Bedroom & Seating',
      },
      {
        src: IMAGES.clientDeluxeAlt,
        alt: 'Deluxe Room alternate angle showing king-size bed, floral artwork, patterned Roman blinds, and study desk',
        label: 'Bed & Study Desk',
      },
    ],
  },
  {
    id: 'premier-room',
    name: 'Premier Room',
    inventoryNote: 'Part of 30 Deluxe & Premier rooms in total',
    size: 'Approximately 300 sq ft',
    seasonRate: '₹8,999',
    offSeasonRate: '₹6,999',
    summary:
      'Approximately 300 sq ft in the same generous size class as the Deluxe Room, enhanced with large bay windows that are double glazed for sound proofing.',
    windowNote: 'Large bay windows, double glazed for sound proofing',
    features: [
      'Large bay windows (double glazed for sound proofing)',
      'King size bed',
      'Bathroom with shower cubicle',
      'Air conditioning',
      'Wi-Fi',
      'LED TV 43"',
      'Tea/coffee maker',
      'Mini bar',
      'Electronic safe',
      'Dressing mirror',
      'Room service',
    ],
    image: IMAGES.clientPremierView,
    imageAlt:
      'Premier Room at Span Inn & Suites featuring a king-size bed, seating area, and large double-glazed bay window looking onto the Manali hills',
    isPlaceholderPhoto: false,
    galleryCategory: 'Premier Room',
    photos: [
      {
        src: IMAGES.clientPremierView,
        alt: 'Premier Room bedroom with king-size bed, accent armchairs, LED TV, and large double-glazed bay window overlooking Manali hills',
        label: 'Bay Window View',
      },
      {
        src: IMAGES.clientPremierVanity,
        alt: 'Premier Room en-suite washroom vanity with granite counter, rectangular vessel basin, wide mirror, hair dryer, and fresh towels',
        label: 'Washroom Vanity',
      },
      {
        src: IMAGES.clientPremierShower,
        alt: 'Premier Room en-suite washroom with glass walk-in rain shower cubicle, beige stone wall tiles, toiletries, and wall-hung WC',
        label: 'Shower Cubicle',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'junior-family-suite',
    name: 'Junior Family Suite',
    inventoryNote: 'Part of 4 Suites on the property',
    size: 'Approximately 500 sq ft',
    seasonRate: '₹9,999',
    offSeasonRate: '₹7,999',
    summary:
      'Approximately 500 sq ft — the largest Junior Suite in its category in the Kullu Manali Valley. Features a spacious living room and large double-glazed bay windows for sound proofing.',
    windowNote: 'Large bay windows, double glazed for sound proofing',
    features: [
      'King size bed',
      'Spacious living room',
      'Large bay windows (double glazed for sound proofing)',
      'Bathroom with shower cubicle',
      'Air conditioning',
      'Wi-Fi',
      'Satellite TV',
      'LED TV 50"',
      'Tea/coffee maker',
      'Mini bar',
      'Electronic safe',
      'Dressing mirror',
      'Room service',
    ],
    image: IMAGES.clientJuniorSuiteLiving,
    imageAlt:
      'Junior Family Suite at Span Inn & Suites featuring a spacious living room with sofa, 50-inch LED TV, study desk, and large double-glazed bay windows overlooking the mountains',
    isPlaceholderPhoto: false,
    galleryCategory: 'Junior Family Suite',
    photos: [
      {
        src: IMAGES.clientJuniorSuiteLiving,
        alt: 'Junior Family Suite spacious living room with sofa, coffee table, 50-inch LED TV, study desk, and mountain-view bay window seating',
        label: 'Living Room & View',
      },
      {
        src: IMAGES.clientJuniorSuiteBed,
        alt: 'Junior Family Suite bedroom featuring a king-size bed with crimson runner and cushions, timber headboard, bedside lamps, and wooden floor',
        label: 'King Bedroom',
      },
    ],
  },
  {
    id: 'executive-family-suite',
    name: 'Executive Family Suite',
    inventoryNote: 'Part of 4 Suites on the property',
    size: 'Approximately 750 sq ft',
    seasonRate: '₹12,999',
    offSeasonRate: '₹9,999',
    summary:
      'Approximately 750 sq ft — one of the largest family suites in its category in the Kullu Manali Valley, offering a dedicated TV lounge, dining area, bathtub and shower cubicle, and double-glazed bay windows.',
    windowNote: 'Large bay windows, double glazed for sound proofing',
    features: [
      'King size bed',
      'TV lounge',
      'Dining area',
      'Bathroom with bathtub and shower cubicle',
      'Central air conditioning',
      'Large bay windows (double glazed for sound proofing)',
      'Wi-Fi',
      'LED TV 50"',
      'Tea/coffee maker',
      'Mini bar',
      'Electronic safe',
      'Dressing mirror',
      'Room service',
    ],
    image: IMAGES.clientExecMaster,
    imageAlt:
      'Executive Family Suite at Span Inn & Suites featuring a king-size bed, burgundy velvet armchair, and large double-glazed bay window looking onto snow-capped Himalayan peaks',
    isPlaceholderPhoto: false,
    galleryCategory: 'Executive Family Suite',
    photos: [
      {
        src: IMAGES.clientExecMaster,
        alt: 'Executive Family Suite bedroom with king-size bed, burgundy accent armchair, and large double-glazed bay window framing snow-capped Himalayan mountains',
        label: 'Mountain Bedroom',
      },
      {
        src: IMAGES.clientExecDining,
        alt: 'Executive Family Suite open-plan view showing the four-seater wooden dining area, second king bed, timber pillar, lounge, wardrobe, and en-suite bathroom',
        label: 'Suite & Dining',
      },
      {
        src: IMAGES.clientExecLounge,
        alt: 'Executive Family Suite dedicated TV lounge with L-shaped leather sectional sofa, glass coffee table, study desk, tea/coffee station, and 50-inch LED TV',
        label: 'TV Lounge',
      },
      {
        src: IMAGES.clientExecBedroom2,
        alt: 'Executive Family Suite bedroom view showing king-size bed with crimson runner, wooden headboard, bedside lamps, and snow-dusted mountain view through bay window',
        label: 'Bay Window Bed',
      },
      {
        src: IMAGES.clientExecBathWide,
        alt: 'Executive Family Suite spacious stone-tiled bathroom with soaking bathtub, wide granite vanity, rectangular sink, large mirror, and walk-in glass shower cubicle',
        label: 'Bath & Vanity',
      },
      {
        src: IMAGES.clientExecBathTub,
        alt: 'Executive Family Suite en-suite bathroom featuring a full soaking bathtub, separate glass rain shower cubicle, and plush white bathrobe',
        label: 'Bathtub & Shower',
      },
    ],
  },
];

export const RACK_RATE_PERIODS = {
  seasonLabel: 'Season (15 Apr – 15 Jul & 20 Dec – 4 Jan)',
  offSeasonLabel: 'Off-Season (15 Jul – 19 Dec & 6 Jan – 14 Apr)',
  taxNote: 'GST extra on above prices.',
};

export interface OfferPackage {
  id: string;
  categoryLabel: string;
  title: string;
  price: string;
  duration: string;
  inclusions: string[];
  itinerary?: { day: string; detail: string }[];
  terms?: string[];
}

export const OFFERS_PACKAGES: OfferPackage[] = [
  {
    id: 'new-year-2027',
    categoryLabel: 'New Year Special Couple Package',
    title: 'Welcome 2027 in Style!',
    price: '₹20,999 per couple',
    duration: '30 December 2026 to 1 January 2027 (2 nights / 3 days)',
    inclusions: [
      '2 nights in a Deluxe Room',
      'Welcome drink on arrival',
      'Complimentary Wi-Fi',
      '2 breakfasts and 2 dinners for the couple',
      "New Year's Eve Gala Dinner on 31 December",
      'Grand DJ Night, music, dance and entertainment',
      'Couple games, countdown celebration, and party arrangements',
    ],
    itinerary: [
      {
        day: '30 Dec',
        detail: 'Check-in, welcome drink, leisure, dinner.',
      },
      {
        day: '31 Dec',
        detail: "Breakfast, leisure, New Year's Eve celebrations with gala dinner and DJ night.",
      },
      {
        day: '1 Jan',
        detail: 'New Year breakfast and check-out.',
      },
    ],
    terms: [
      'Valid for 2 adults.',
      'Extra person or child charges apply.',
      'Advance payment required to confirm.',
      'Cancellation policy applies.',
      'Taxes extra if applicable.',
      'Limited rooms available.',
    ],
  },
  {
    id: 'romantic-volvo-escape',
    categoryLabel: 'Off-Season Couple Package',
    title: 'Romantic Volvo Escape to Manali (Off-Season)',
    price: '₹21,999 per couple',
    duration: '3 nights / 4 days, for 2 adults',
    inclusions: [
      'Volvo bus tickets from Delhi to Manali and back for 2 adults',
      'Pickup and drop between Manali Volvo bus stand and the hotel',
      '3 nights at Hotel Span Inn & Suites',
      'Daily breakfast and dinner for the couple',
      'Traditional welcome on arrival',
      'A special fruit basket in the room',
      'One bottle of wine',
      'An exclusive rooftop candlelight dinner',
      'A private bonfire with music',
      'A souvenir gift',
    ],
  },
];

export interface DiningVenue {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  photos?: RoomPhoto[];
}

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'gazal-restaurant',
    name: 'The Gazal Restaurant',
    subtitle: 'Multi-Cuisine Dining · Buffets & Afternoon High Tea',
    description:
      'Buffets, afternoon high tea, Chinese, Continental and Indian cuisine. Most ingredients are sourced locally, with organic options for different tastes and preferences.',
    highlights: [
      'Multi-cuisine menus: Chinese, Continental and Indian',
      'Fresh buffets and relaxed afternoon high tea',
      'Locally sourced ingredients with organic options',
    ],
    image: IMAGES.clientRestaurantMain,
    imageAlt:
      'The Gazal Restaurant dining hall at Span Inn & Suites with laid timber tables, wooden chairs, warm wood flooring, and framed artwork',
    photos: [
      {
        src: IMAGES.clientRestaurantMain,
        alt: 'The Gazal Restaurant main dining hall with laid tables, wooden chairs, dark timber blinds, and warm wooden floor',
        label: 'Dining Hall',
      },
      {
        src: IMAGES.clientRestaurantBuffet,
        alt: 'The Gazal Restaurant L-shaped buffet counter with granite top, stainless-steel chafing dishes, carved wood panelling, and colourful wall art',
        label: 'Buffet Counter',
      },
      {
        src: IMAGES.clientRestaurantDining,
        alt: 'The Gazal Restaurant laid tables looking towards the multi-cuisine buffet spread',
        label: 'Tables & Buffet',
      },
    ],
  },
  {
    id: 'the-bar',
    name: 'The Bar',
    subtitle: 'Bistro Corner · Cocktails & Aperitifs',
    description:
      'A quiet corner of the bistro for cocktails and aperitifs—an inviting space to unwind after a day exploring the Manali valley.',
    highlights: [
      'Calm, intimate corner within the bistro',
      'Curated cocktails and classic aperitifs',
      'Cosy year-round heated indoor setting',
    ],
  },
  {
    id: 'rooftop-cafe',
    name: 'Roof Top Cafe',
    subtitle: 'Open Mountain Panorama · Snacks & Cocktails',
    description:
      'Snow-capped mountain views, lush forest and apple orchards. A place for a quick snack or a cocktail amidst fresh Himalayan air.',
    highlights: [
      'Panoramic views of snow-capped peaks, lush forest and apple orchards',
      'Ideal for quick daytime snacks or evening cocktails',
      'Setting for exclusive rooftop candlelight dinners',
    ],
  },
];

export type FacilityIconKey =
  | 'wifi'
  | 'parking'
  | 'evCharging'
  | 'restaurant'
  | 'bar'
  | 'minibar'
  | 'roomDining'
  | 'housekeeping'
  | 'tv'
  | 'teaCoffee'
  | 'rooftop'
  | 'elevator'
  | 'laundry'
  | 'expressCheckin'
  | 'travelDesk';

export interface FacilityTileItem {
  id: string;
  label: string;
  icon: FacilityIconKey;
}

export const FACILITIES_TILES: FacilityTileItem[] = [
  { id: 'wifi', label: 'Free Wi-Fi', icon: 'wifi' },
  { id: 'parking', label: 'Free Car Parking', icon: 'parking' },
  { id: 'ev-charging', label: 'Adani EV Charging Station', icon: 'evCharging' },
  { id: 'restaurant', label: 'Multi-Cuisine Restaurant', icon: 'restaurant' },
  { id: 'bar', label: 'Bar', icon: 'bar' },
  { id: 'minibar', label: 'In-Room Mini Bar', icon: 'minibar' },
  { id: 'room-dining', label: 'In-Room Dining', icon: 'roomDining' },
  { id: 'housekeeping', label: 'Housekeeping', icon: 'housekeeping' },
  { id: 'satellite-tv', label: 'Satellite TV', icon: 'tv' },
  { id: 'tea-coffee', label: 'Tea/Coffee Maker', icon: 'teaCoffee' },
  { id: 'rooftop-cafe', label: 'Rooftop Cafe', icon: 'rooftop' },
  { id: 'elevator', label: 'Elevator', icon: 'elevator' },
  { id: 'laundry', label: 'Laundry Service', icon: 'laundry' },
  { id: 'express-checkin', label: 'Express Check-in', icon: 'expressCheckin' },
  { id: 'travel-desk', label: 'Travel Desk', icon: 'travelDesk' },
];

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Exterior'
    | 'Reception & Lobby'
    | 'Dining'
    | 'Deluxe Room'
    | 'Premier Room'
    | 'Junior Family Suite'
    | 'Executive Family Suite'
    | 'Rooms'
    | 'Gym & Recreation'
    | 'Facilities';
  isClientPhoto: boolean;
  caption: string;
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'client-exterior-garden',
    title: 'Garden Lawn & Hotel Frontage',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Sunlit view of Span Inn & Suites featuring the stone-clad building, lush front garden lawn with outdoor umbrella seating, Span Inn & Suites signboard, and covered parking.',
    src: IMAGES.clientExteriorGarden,
    alt: 'Span Inn & Suites stone-clad facade, lush front garden lawn with outdoor seating, signboard, and covered parking',
  },
  {
    id: 'client-exterior-day',
    title: 'Hotel Front Elevation & Himalayan Backdrop',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Daytime view of Span Inn & Suites showcasing the stone-clad facade, large bay windows, spacious paved car park, garden lawn, and forested mountain slopes behind.',
    src: IMAGES.clientExteriorDay,
    alt: 'Span Inn & Suites daytime front facade with paved parking courtyard, front lawn, and pine-forested Himalayan mountains behind',
  },
  {
    id: 'client-exterior-night',
    title: 'Evening Illuminated Facade & Lobby Entrance',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Dusk view of the hotel with warm architectural wall lighting, glowing Span Inn & Suites signage, and timber-framed lobby entrance against the twilight mountain sky.',
    src: IMAGES.clientExteriorNight,
    alt: 'Span Inn & Suites twilight exterior view with illuminated stone facade, warm entrance lobby, and paved forecourt',
  },
  {
    id: 'client-exterior-lawn',
    title: 'Main Entrance Portico & Front Garden Seating',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Close elevation of the stone facade, covered entrance portico, paved courtyard, and sunny front lawn with outdoor wicker seating.',
    src: IMAGES.clientExteriorLawn,
    alt: 'Front elevation of Span Inn & Suites showing stone cladding, bay windows, entrance canopy, paved driveway, and outdoor lawn seating',
  },
  {
    id: 'client-exterior-drone',
    title: 'Aerial View Along the National Highway',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Drone perspective showing effortless access directly off the Kullu–Manali National Highway, expansive on-site parking, and snow-dusted mountain ridges.',
    src: IMAGES.clientExteriorDrone,
    alt: 'Aerial drone view of Span Inn & Suites beside the National Highway with spacious paved parking, garden, and Himalayan mountains',
  },
  {
    id: 'client-exterior-aerial',
    title: 'Property Grounds, Rooftop & Valley Surroundings',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'High-angle aerial shot capturing the entire hotel, rooftop terrace seating, children’s garden play area, highway frontage, and surrounding Kullu Manali hillside.',
    src: IMAGES.clientExteriorAerial,
    alt: 'Wide aerial photograph of Span Inn & Suites showing rooftop terrace, front courtyard, garden play area, National Highway, and mountain slopes',
  },
  {
    id: 'client-snow-lawn-sun',
    title: 'Winter Morning — Snow-Blanketed Front Lawn',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Fresh winter snowfall across the front garden lawn with the Span Inn & Suites signboard, patio table, and morning sunlight on the stone facade.',
    src: IMAGES.clientSnowLawnSun,
    alt: 'Snow-covered front garden lawn, Span Inn & Suites signboard, patio table, and stone-clad hotel facade in winter sunlight',
  },
  {
    id: 'client-snow-lawn-center',
    title: 'Winter Snowfall — Garden & Covered Parking',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Snow-blanketed front garden lawn and covered parking bays seen beside the Span Inn & Suites stone exterior.',
    src: IMAGES.clientSnowLawnCenter,
    alt: 'Fresh snowfall on the front garden lawn and stone retaining wall of Span Inn & Suites in Manali',
  },
  {
    id: 'client-snow-lawn-wide',
    title: 'Winter Grounds & Bamboo Courtyard Fence',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Wider winter perspective of the snow-covered lawn, bamboo boundary fence, outdoor seating, and stone facade.',
    src: IMAGES.clientSnowLawnWide,
    alt: 'Wide winter view of Span Inn & Suites snow-covered lawn, bamboo fence, signboard, and hotel facade',
  },
  {
    id: 'client-snow-courtyard-misty',
    title: 'Misty Winter Morning — Front Courtyard',
    category: 'Exterior',
    isClientPhoto: true,
    caption:
      'Snow-dusted front courtyard looking along the bamboo fence and boulders toward misty Manali pine slopes.',
    src: IMAGES.clientSnowCourtyardMisty,
    alt: 'Snow-covered front garden courtyard looking toward misty mountain slopes and Span Inn & Suites signboard',
  },
  {
    id: 'client-reception-desk',
    title: 'Front Desk & Reception',
    category: 'Reception & Lobby',
    isClientPhoto: true,
    caption:
      'Welcoming reception desk with backlit onyx-effect front, warm pine-wood panelling, elevator access, and express check-in assistance.',
    src: IMAGES.clientReception,
    alt: 'Span Inn & Suites reception desk with backlit marble counter, warm timber panelling, crystal ceiling light, and elevator access',
  },
  {
    id: 'client-lobby-lounge',
    title: 'Main Lobby & Guest Lounge Seating',
    category: 'Reception & Lobby',
    isClientPhoto: true,
    caption:
      'Bright, centrally heated guest lounge featuring contemporary seating clusters, framed artwork, potted greenery, and polished marble floors.',
    src: IMAGES.clientLobbyLounge,
    alt: 'Span Inn & Suites main lobby lounge with green armchairs and sofas, coffee tables, framed abstract artwork, and marble flooring',
  },
  {
    id: 'client-lobby-entrance',
    title: 'Entrance Lobby & Waiting Area',
    category: 'Reception & Lobby',
    isClientPhoto: true,
    caption:
      'Spacious arrival foyer leading from the main glass entrance doors into the lounge seating areas and ground-floor facilities.',
    src: IMAGES.clientLobbyEntrance,
    alt: 'Span Inn & Suites entrance lobby looking towards the glass main doors, lounge seating clusters, artwork, and planters',
  },
  {
    id: 'client-lobby-lounge-jun',
    title: 'Lobby Lounge & Reception Vista',
    category: 'Reception & Lobby',
    isClientPhoto: true,
    caption:
      'Wide arrival view combining the burgundy leather lobby lounge seating, polished marble floors, and the illuminated onyx-effect reception counter.',
    src: IMAGES.clientLobbyLoungeJun,
    alt: 'Span Inn & Suites lobby lounge with burgundy leather armchairs looking towards the marbled reception desk',
  },
  {
    id: 'client-reception-jun',
    title: 'Front Desk & Chandelier Welcome',
    category: 'Reception & Lobby',
    isClientPhoto: true,
    caption:
      'Warm pine-framed reception desk featuring a marbled onyx-effect front counter, crystal chandelier, and welcoming arrival lobby.',
    src: IMAGES.clientReceptionJun,
    alt: 'Span Inn & Suites front reception desk with marbled onyx-effect counter, pine timber panelling, and crystal ceiling light',
  },
  {
    id: 'client-deluxe-1',
    title: 'Deluxe Room — Bedroom & Seating Area',
    category: 'Deluxe Room',
    isClientPhoto: true,
    caption:
      'Spacious 300 sq ft Deluxe Room with king-size bed, two crimson velvet armchairs, LED TV, split air conditioning, tea/coffee station, and dressing mirror.',
    src: IMAGES.clientDeluxeMain,
    alt: 'Deluxe Room at Span Inn & Suites featuring king-size bed, crimson velvet armchairs, LED TV, and wooden console',
  },
  {
    id: 'client-deluxe-2',
    title: 'Deluxe Room — King Bed & Study Corner',
    category: 'Deluxe Room',
    isClientPhoto: true,
    caption:
      'Second angle of the Deluxe Room highlighting the wooden headboard, floral wall artwork, patterned Roman blinds, lounge seating, and work desk.',
    src: IMAGES.clientDeluxeAlt,
    alt: 'Deluxe Room alternate angle showing king-size bed, floral artwork, Roman blinds, crimson chairs, and wooden study desk',
  },
  {
    id: 'client-premier-1',
    title: 'Premier Room — Large Bay Window View',
    category: 'Premier Room',
    isClientPhoto: true,
    caption:
      'Premier Room with king-size bed, accent lounge armchairs, study desk, LED TV, and large double-glazed bay windows opening onto views of the Manali hills.',
    src: IMAGES.clientPremierView,
    alt: 'Premier Room at Span Inn & Suites with king-size bed, seating area, and large double-glazed bay window looking out onto the mountains',
  },
  {
    id: 'client-premier-2',
    title: 'Premier Room — En-Suite Washroom Vanity',
    category: 'Premier Room',
    isClientPhoto: true,
    caption:
      'Modern en-suite Premier Room washroom featuring a granite vanity counter, white rectangular vessel basin, wide mirror, hair dryer, and fresh towels.',
    src: IMAGES.clientPremierVanity,
    alt: 'Premier Room en-suite washroom vanity with granite counter, rectangular vessel sink, wide wall mirror, hair dryer, and fresh white towels',
  },
  {
    id: 'client-premier-3',
    title: 'Premier Room — En-Suite Shower Cubicle',
    category: 'Premier Room',
    isClientPhoto: true,
    caption:
      'Stone-tiled Premier Room washroom with a walk-in glass rain shower cubicle, complimentary toiletries, and wall-hung fixtures.',
    src: IMAGES.clientPremierShower,
    alt: 'Premier Room en-suite washroom with glass walk-in rain shower cubicle, beige stone wall tiles, toiletries, and wall-hung WC',
  },
  {
    id: 'client-junior-suite-1',
    title: 'Junior Family Suite — Spacious Living Room & Bay Window',
    category: 'Junior Family Suite',
    isClientPhoto: true,
    caption:
      'Approximately 500 sq ft Junior Family Suite living room featuring a sofa lounge, 50-inch wall-mounted LED TV, study desk, and double-glazed bay windows opening onto Himalayan mountain views.',
    src: IMAGES.clientJuniorSuiteLiving,
    alt: 'Junior Family Suite spacious living room with sofa, coffee table, 50-inch LED TV, wooden study desk, and large mountain-view bay window seating',
  },
  {
    id: 'client-junior-suite-2',
    title: 'Junior Family Suite — King Bedroom',
    category: 'Junior Family Suite',
    isClientPhoto: true,
    caption:
      'Dedicated Junior Family Suite bedroom with a king-size bed, timber headboard, bedside reading lamps, patterned Roman blind, and warm wooden flooring.',
    src: IMAGES.clientJuniorSuiteBed,
    alt: 'Junior Family Suite bedroom featuring a king-size bed with crimson cushions and runner, wooden headboard, artwork, and timber flooring',
  },
  {
    id: 'client-exec-suite-1',
    title: 'Executive Family Suite — Mountain-View Master Bedroom',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Expansive 750 sq ft Executive Family Suite bedroom with king-size bed, burgundy velvet armchair, and large double-glazed bay window looking directly onto snow-capped Himalayan peaks.',
    src: IMAGES.clientExecMaster,
    alt: 'Executive Family Suite master bedroom with king-size bed, burgundy armchair, and large bay window framing snow-capped Himalayan mountains',
  },
  {
    id: 'client-exec-suite-2',
    title: 'Executive Family Suite — Open-Plan Suite & Dining Area',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Wide view of the Executive Family Suite showing the four-seater wooden dining table, second sleeping area, timber feature column, double wardrobe, and access to the lounge and bath.',
    src: IMAGES.clientExecDining,
    alt: 'Executive Family Suite open-plan interior showing dining table, bed, timber pillar, wardrobe, lounge, and en-suite bathroom doorway',
  },
  {
    id: 'client-exec-suite-3',
    title: 'Executive Family Suite — Dedicated TV Lounge',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Private TV lounge equipped with an L-shaped leather sectional sofa, glass-top coffee table, study desk, tea/coffee maker, and 50-inch wall-mounted LED TV.',
    src: IMAGES.clientExecLounge,
    alt: 'Executive Family Suite TV lounge with L-shaped beige leather sofa, coffee table, study desk, and wall-mounted 50-inch LED TV',
  },
  {
    id: 'client-exec-suite-4',
    title: 'Executive Family Suite — Bay Window Bedroom Angle',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Straight-on view of the Executive Family Suite king bed with timber headboard, bedside reading lights, framed artwork, and views of the forested mountain ridge.',
    src: IMAGES.clientExecBedroom2,
    alt: 'Executive Family Suite bedroom angle featuring king-size bed, crimson runner, artwork, and snow-dusted mountain view through bay window',
  },
  {
    id: 'client-exec-suite-5',
    title: 'Executive Family Suite — Spacious Bath & Vanity',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Generously proportioned stone-tiled en-suite bathroom featuring a full soaking bathtub, wide granite vanity counter with vessel basin, hair dryer, and walk-in glass shower cubicle.',
    src: IMAGES.clientExecBathWide,
    alt: 'Executive Family Suite en-suite bathroom with soaking bathtub, wide granite vanity, rectangular sink, large mirror, and glass shower cubicle',
  },
  {
    id: 'client-exec-suite-6',
    title: 'Executive Family Suite — Bathtub & Rain Shower',
    category: 'Executive Family Suite',
    isClientPhoto: true,
    caption:
      'Dedicated bathtub and separate glass-enclosed rain shower cubicle complete with complimentary toiletries and bathrobe.',
    src: IMAGES.clientExecBathTub,
    alt: 'Executive Family Suite bathroom showing full white soaking bathtub, glass rain shower cubicle, and hanging white bathrobe',
  },
  {
    id: 'client-facility-gym-1',
    title: 'On-Site Gym — Strength & Weight Area',
    category: 'Gym & Recreation',
    isClientPhoto: true,
    caption:
      'Dedicated indoor gym equipped with a barbell bench press, free weight racks, treadmill, and full mirrored wall.',
    src: IMAGES.clientGymWide,
    alt: 'Span Inn & Suites on-site gym with barbell bench press, weight racks, and treadmill',
  },
  {
    id: 'client-facility-gym-2',
    title: 'On-Site Gym — Cardio & Multi-Station',
    category: 'Gym & Recreation',
    isClientPhoto: true,
    caption:
      'Bright fitness zone featuring a motorised treadmill, cross-trainer, and multi-station cable strength machine.',
    src: IMAGES.clientGymCardio,
    alt: 'Span Inn & Suites on-site gym cardio area with treadmill and multi-station strength equipment',
  },
  {
    id: 'client-facility-tt',
    title: 'Indoor Table Tennis Room',
    category: 'Gym & Recreation',
    isClientPhoto: true,
    caption:
      'Dedicated indoor recreation room with a full-size Stag table tennis table, bats, and warm timber flooring.',
    src: IMAGES.clientTableTennis,
    alt: 'Span Inn & Suites indoor Table Tennis Room with full-size blue Stag table and paddles',
  },
  {
    id: 'client-dining-hall',
    title: 'The Gazal Restaurant — Main Dining Hall',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Multi-cuisine indoor dining hall at The Gazal Restaurant with timber dining tables, cushioned wooden seating, warm wood flooring, and framed artwork.',
    src: IMAGES.clientRestaurantMain,
    alt: 'The Gazal Restaurant main dining hall with laid tables, wooden chairs, dark blinds, and warm wooden floor',
  },
  {
    id: 'client-dining-buffet',
    title: 'The Gazal Restaurant — Buffet Counter',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Dedicated L-shaped granite buffet counter with carved wooden lattice panelling, chafing dishes, and chilled salad and dessert stations.',
    src: IMAGES.clientRestaurantBuffet,
    alt: 'The Gazal Restaurant L-shaped buffet counter with granite top, stainless-steel chafing dishes, carved wood panelling, and wall art',
  },
  {
    id: 'client-dining-overview',
    title: 'The Gazal Restaurant — Table Settings & Buffet View',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Set dining tables overlooking the buffet spread, ready for daily breakfasts, multi-cuisine buffets, and afternoon high tea.',
    src: IMAGES.clientRestaurantDining,
    alt: 'The Gazal Restaurant dining tables set with crockery and placemats looking towards the buffet counter',
  },
  {
    id: 'client-rooftop-clear',
    title: 'Roof Top Cafe — Clear Valley & Peaks Panorama',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Open-air seating at the Roof Top Cafe overlooking village rooftops, lush forested hillsides, and snow-capped Himalayan peaks.',
    src: IMAGES.clientRooftopClear,
    alt: 'Roof Top Cafe table overlooking the Kullu Manali valley and snow-capped Himalayan peaks under a clear blue sky',
  },
  {
    id: 'client-rooftop-snow-valley-1',
    title: 'Roof Top Cafe — Fresh Snow & Valley View',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Sunlit winter morning at the snow-covered Roof Top Cafe terrace looking down the Manali valley.',
    src: IMAGES.clientRooftopSnowValley1,
    alt: 'Snow-covered Roof Top Cafe terrace tables overlooking the snow-dusted Manali valley',
  },
  {
    id: 'client-rooftop-snow-valley-2',
    title: 'Roof Top Cafe — Himalayan Ridges in Winter',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Fresh winter powder across the rooftop terrace overlooking sweeping snow-clad Himalayan mountain ridges.',
    src: IMAGES.clientRooftopSnowValley2,
    alt: 'Snow-covered Roof Top Cafe terrace facing Himalayan mountain ridges across the valley',
  },
  {
    id: 'client-rooftop-snow-peaks-1',
    title: 'Roof Top Cafe — Steep Himalayan Cliffs in Snow',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Winter view from the Roof Top Cafe terrace looking directly up at snow-dusted mountain cliffs and tall deodar pines.',
    src: IMAGES.clientRooftopSnowPeaks1,
    alt: 'Snow-covered Roof Top Cafe terrace facing steep snow-dusted mountain cliffs and tall pines',
  },
  {
    id: 'client-rooftop-snow-peaks-2',
    title: 'Roof Top Cafe — Mountain Forest Slope Panorama',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Wide view across the snow-covered rooftop tables framed by snow-laden pines and steep mountain slopes.',
    src: IMAGES.clientRooftopSnowPeaks2,
    alt: 'Wide winter view of Roof Top Cafe tables framed by snow-laden pines and mountain cliffs',
  },
  {
    id: 'client-restaurant-wide-jun',
    title: 'The Gazal Restaurant — Wide Dining Hall View',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Expansive dining room at The Gazal Restaurant with timber flooring, garden-facing windows, illuminated carved jaali artwork, and buffet counter.',
    src: IMAGES.clientRestaurantWideJun,
    alt: 'The Gazal Restaurant wide dining hall interior with laid tables, wooden floor, carved wall panel, and buffet counter',
  },
  {
    id: 'client-restaurant-counter-jun',
    title: 'The Gazal Restaurant — Jaali Feature & Buffet Counter',
    category: 'Dining',
    isClientPhoto: true,
    caption:
      'Laid multi-cuisine dining tables alongside the backlit carved jaali wall feature and onyx-lit service counter.',
    src: IMAGES.clientRestaurantCounterJun,
    alt: 'The Gazal Restaurant tables looking towards the multi-cuisine buffet spread, backlit jaali panel, and service counter',
  },
];

export const POLICIES_DATA = {
  cancellationTiers: [
    { window: '30+ days before check-in', charge: 'No cancellation charge' },
    { window: '15–30 days before check-in', charge: '25% of the full amount retained' },
    { window: '7–15 days before check-in', charge: '50% of the full amount retained' },
    { window: 'Within 7 days of check-in, or no-show', charge: '100% of the full amount retained' },
  ],
  childPolicy: 'Children below 5 years stay free.',
  petPolicy: 'Pets are not allowed.',
  checkInPolicy:
    'Standard check-in is 1:00 PM. Standard check-out is 11:00 AM. Early check-in and late check-out are subject to availability and may be charged. Please request them directly through the hotel.',
  idRequirements:
    'Government ID is mandatory at check-in for all adults, who must be over 18. Accepted IDs: driving licence, Aadhaar card, voter ID, or passport.',
  admissionRights:
    'Hotel management reserves the right of admission. Refunds may be denied in cases of misconduct.',
};
