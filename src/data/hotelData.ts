export type PageId =
  | 'home'
  | 'about'
  | 'rooms'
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
    title: 'Rooms & Suites | Span Inn & Suites Manali',
    description:
      'Explore spacious mountain-view rooms and family suites at Span Inn & Suites Manali, your comfortable Kullu–Manali highway hotel for Himalayan getaways.',
    ogTitle: 'Rooms & Suites at Span Inn & Suites, Manali',
    ogDescription:
      'Thoughtfully designed rooms and suites overlooking the Himalayan landscape in the Kullu Valley. Enquire for seasonal availability.',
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
      'Enjoy our on-site gym, recreational spaces, children’s playground, and welcoming hotel amenities at Span Inn & Suites Manali on the Kullu–Manali highway.',
    ogTitle: 'Facilities at Span Inn & Suites, Manali',
    ogDescription:
      'Designed for every age group: stay active in our gym, unwind in recreational spaces, and let little ones enjoy the dedicated children’s playground.',
  },
  gallery: {
    title: 'Photo Gallery | Span Inn & Suites Manali',
    description:
      'Preview Himalayan mountain views, spacious rooms, Dobhi paragliding, Beas River rafting, and hotel facilities at Span Inn & Suites Manali.',
    ogTitle: 'Gallery – Span Inn & Suites, Manali',
    ogDescription:
      'Browse images of our mountain surroundings, rooms, recreational spaces, and Kullu Valley adventure experiences.',
  },
  contact: {
    title: 'Contact & Booking | Span Inn & Suites Manali',
    description:
      'Book your stay or enquire at Span Inn & Suites Manali, a Kullu–Manali highway hotel near Dobhi, Himachal Pradesh. Check availability and reach our team.',
    ogTitle: 'Contact & Booking – Span Inn & Suites, Manali',
    ogDescription:
      'Send a stay enquiry to Span Inn & Suites Manali on the Kullu–Manali National Highway near Dobhi, Kullu Valley.',
  },
};

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'rooms', label: 'Rooms' },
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

export interface RoomItem {
  id: string;
  name: string;
  category: 'couples' | 'families' | 'groups';
  priceLabel: string;
  capacity: string;
  bedding: string;
  view: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const ROOMS_DATA: RoomItem[] = [
  {
    id: 'deluxe-mountain-view',
    name: 'Deluxe Mountain View Room (demo)',
    category: 'couples',
    priceLabel: '₹4,500 per night (demo)',
    capacity: 'Up to 2 adults (demo)',
    bedding: '1 King bed (demo)',
    view: 'Himalayan ridge & deodar pines (demo)',
    description:
      'A bright, thoughtfully appointed mountain room featuring warm timber finishes, wide valley-facing windows, and restful bedding—ideal for couples or solo travellers unwinding after a day in the Kullu Valley. [Demo description — placeholder]',
    highlights: [
      'Panoramic mountain window (demo)',
      'Complimentary Wi-Fi (demo)',
      'Tea & coffee maker (demo)',
      'En-suite bathroom with hot water (demo)',
    ],
    image: IMAGES.deluxeRoom,
    imageAlt:
      'Placeholder photo of a bright Deluxe Mountain View Room with warm timber walls and snow-capped Himalayan views',
  },
  {
    id: 'family-suite',
    name: 'Family Suite (demo)',
    category: 'families',
    priceLabel: '₹7,200 per night (demo)',
    capacity: 'Up to 4 guests — 2 adults & 2 children (demo)',
    bedding: '1 King bed + lounge sofa bed (demo)',
    view: 'Private balcony overlooking Kullu Valley (demo)',
    description:
      'Generously proportioned suite with a separate cosy sitting area and mountain-facing balcony, giving families space to relax together after outdoor adventures and playground fun. [Demo description — placeholder]',
    highlights: [
      'Separate family seating lounge (demo)',
      'Private valley balcony (demo)',
      'Room heater & hot water (demo)',
      'Extra bedding available on request (demo)',
    ],
    image: IMAGES.familySuite,
    imageAlt:
      'Placeholder photo of a spacious Family Suite with timber ceiling beams, lounge seating, and mountain balcony',
  },
  {
    id: 'super-deluxe-balcony',
    name: 'Super Deluxe Valley Balcony Room (demo)',
    category: 'couples',
    priceLabel: '₹5,600 per night (demo)',
    capacity: 'Up to 2 adults + 1 child (demo)',
    bedding: '1 King bed or twin beds (demo)',
    view: 'Balcony facing pine forest & valley peaks (demo)',
    description:
      'Step onto your private balcony each morning to crisp Himalayan air and sweeping valley views. Designed for travellers seeking extra comfort on romantic getaways or peaceful workations. [Demo description — placeholder]',
    highlights: [
      'Private furnished balcony (demo)',
      'Dedicated writing desk (demo)',
      'Smart TV & Wi-Fi (demo)',
      'In-room dining service (demo)',
    ],
    image: IMAGES.deluxeRoom,
    imageAlt:
      'Placeholder photo of a Super Deluxe Valley Balcony Room with sunlit wooden interior and mountain vista',
  },
  {
    id: 'himalayan-executive-suite',
    name: 'Himalayan Executive Suite (demo)',
    category: 'groups',
    priceLabel: '₹8,800 per night (demo)',
    capacity: 'Up to 4 adults (demo)',
    bedding: '2 Queen beds or interconnecting layout (demo)',
    view: 'Wide Kullu Valley & river corridor view (demo)',
    description:
      'Our largest demo suite category tailored for friends travelling together or extended family stays, combining ample luggage space, warm alpine styling, and serene mountain views. [Demo description — placeholder]',
    highlights: [
      'Expansive living & dining nook (demo)',
      'Dual-aspect Himalayan views (demo)',
      'Priority adventure desk support (demo)',
      'Complimentary breakfast (demo)',
    ],
    image: IMAGES.familySuite,
    imageAlt:
      'Placeholder photo of a Himalayan Executive Suite with warm alpine lodge interiors and panoramic valley doors',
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
    stayType: 'Family holiday · Family Suite (demo)',
  },
  {
    id: 'rev-2',
    quote:
      'Our children loved having a dedicated playground after sightseeing, while we appreciated the calm atmosphere away from Manali town traffic. Clean, spacious rooms and genuinely warm hospitality throughout our stay. (Demo review — placeholder)',
    author: 'Priya Nair (demo)',
    origin: 'Bengaluru',
    stayType: 'Group trip · Deluxe Mountain View Room (demo)',
  },
  {
    id: 'rev-3',
    quote:
      'Ideal base for both river rafting on the Beas River and day trips to Manali and Kullu. Easy highway parking, attentive front desk, and a relaxing lounge to unwind in the evening. (Demo review — placeholder)',
    author: 'Rohan Kapoor (demo)',
    origin: 'Chandigarh',
    stayType: 'Adventure getaway · Super Deluxe Room (demo)',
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
  category: 'Landscapes' | 'Rooms' | 'Adventure' | 'Facilities';
  caption: string;
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Himalayan Morning Light',
    category: 'Landscapes',
    caption: 'Warm alpine architecture framed by deodar forests and snow-dusted Kullu Valley peaks. [Placeholder image]',
    src: IMAGES.hero,
    alt: 'Placeholder photo of Span Inn & Suites style mountain hotel with snow-capped Himalayan peaks behind pine trees',
  },
  {
    id: 'gal-2',
    title: 'Deluxe Mountain View Room (demo)',
    category: 'Rooms',
    caption: 'Sunlit cedar wood interiors with floor-to-ceiling views across the valley. [Placeholder image]',
    src: IMAGES.deluxeRoom,
    alt: 'Placeholder photo of Deluxe Mountain View Room interior looking out onto snow-capped peaks',
  },
  {
    id: 'gal-3',
    title: 'Paragliding over Kullu Valley',
    category: 'Adventure',
    caption: 'Soaring over the green terraces and Beas River close to Dobhi, Kullu Valley. [Placeholder image]',
    src: IMAGES.paragliding,
    alt: 'Placeholder photo of paragliders gliding over the Kullu Valley and winding Beas River near Dobhi',
  },
  {
    id: 'gal-4',
    title: 'Family Suite Living Space (demo)',
    category: 'Rooms',
    caption: 'Spacious family suite combining restful bedding, cosy lounge seating, and valley balcony. [Placeholder image]',
    src: IMAGES.familySuite,
    alt: 'Placeholder photo of spacious Family Suite with timber beams, fireplace, and mountain view balcony',
  },
  {
    id: 'gal-5',
    title: 'Beas River White-Water Rafting',
    category: 'Adventure',
    caption: 'Navigating the sparkling turquoise rapids of the Beas River amidst Himalayan pines. [Placeholder image]',
    src: IMAGES.rafting,
    alt: 'Placeholder photo of rafters navigating white-water rapids on the Beas River in Himachal Pradesh',
  },
  {
    id: 'gal-6',
    title: 'Gym & Recreational Lounge (demo)',
    category: 'Facilities',
    caption: 'Bright mountain-view fitness corner and family board-game lounge for unwinding indoors. [Placeholder image]',
    src: IMAGES.recreation,
    alt: 'Placeholder photo of sunlit mountain hotel gym and family recreational lounge with pine forest views',
  },
];

export const CONTACT_INFO = {
  address:
    '[Full address — placeholder, to be confirmed by client], Kullu–Manali National Highway, near Dobhi, Kullu Valley, Himachal Pradesh.',
  phoneDisplay: '[Phone number — demo: +91 00000 00000]',
  phoneHref: 'tel:+910000000000',
  emailDisplay: '[Email — demo: info@spaninnmanali.example]',
  emailRaw: 'info@spaninnmanali.example',
  whatsappDisplay: '[Number — demo]',
  checkInOutDisplay: '[Demo: Check-in 12:00 PM, Check-out 11:00 AM]',
};
