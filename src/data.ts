import { Suite, DiningVenue, WellnessSpace, CuratedExperience, GatheringVenue, JournalArticle } from './types';

// Original static datasets to serve as fallback and default seeding
export const INITIAL_SUITES: Suite[] = [
  {
    id: 'garden-suite',
    name: 'Garden Suite',
    tagline: 'Quiet sanctuary framed by courtyard olive trees and limestone walls.',
    description: 'Set within our century-old olive groves, the Garden Suite features raw limestone walls, an outdoor plunge pool, and a private sunbed terrace.',
    longDescription: 'Our Garden Suites offer a dialogue between heritage stone details and modern minimalist comfort. Flooded with horizontal morning light, these suites feature a spacious walk-in shower carved from single-block travertine, custom-loomed organic linen sheets, and a secluded private garden wrapped in lavender and wild thyme. It is designed to invite silent mornings and meditative afternoons.',
    size: '80 m²',
    capacity: '2 Adults',
    view: 'Private Garden & Olive Grove',
    bed: 'King Bed',
    pricePerNight: 480,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=85&w=1200',
    features: ['Private Plunge Pool', 'Outdoor Stone Shower', 'Locally Cast Terrazzo Bath', 'Daily Botanical Morning Brew', 'Linen Loungewear', 'Aesop Bath Amenities', 'In-room Pour Over Bar']
  },
  {
    id: 'ocean-villa',
    name: 'Ocean Villa',
    tagline: 'Suspended above the coastal rocks, offering endless horizons.',
    description: 'Perched delicately on the cliff line, this villa offers premium sliding glass facades opening to a private infinity pool blending with the sea.',
    longDescription: 'The Ocean Villa commands high elevations with double-height windows looking directly out to the coastal tide. A clean and spacious concrete-washed bedroom flows into a living terrace lined with sand-bleached cedar decks. Melt into the sounds of breaking waves, rinse off in the cliffside outdoor shower, or witness the open sky transition from amber to deep indigo.',
    size: '120 m²',
    capacity: '2 Adults',
    view: 'Panoramic Coastline & Sea',
    bed: 'Super King Bed',
    pricePerNight: 720,
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=85&w=1200',
    features: ['Heated Infinity Pool', 'Bespoke Soundscape System', 'Double-height Daybed', 'Sommelier Premium Bar', 'Outdoor Sand Deck', 'Clifftop Cast Iron Bath', 'Telescope & Sky Guide']
  },
  {
    id: 'deluxe-suite',
    name: 'Deluxe Courtyard Suite',
    tagline: 'Symmetrical design featuring a central skylight and deep cedar soaking tub.',
    description: 'Located in the heart of Rumaya, this suite focuses on pure geometric balance, earthy textures, and a private, secure open-air atrium.',
    longDescription: 'A study in architectural restraint. The Deluxe Courtyard Suite is planned around a central sun-well that channels natural light straight into a recessed slate fireplace and an oversized indoor courtyard. Fitted with customized minimal raw steel fixtures and low-slung oak furniture, it provides structural calm and sensory detox.',
    size: '95 m²',
    capacity: '2 Adults',
    view: 'Atrium & Central Symmetrical Garden',
    bed: 'King Bed',
    pricePerNight: 560,
    imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=85&w=1200',
    features: ['Central Open Skylight', 'Deep Cedar Soaking Tub', 'Recessed Slate Fireplace', 'Curated Art Collection', 'Acoustic Soundproofing', 'Handcrafted Clay Crockery', 'Pillow Consultation Menu']
  },
  {
    id: 'forest-lodge',
    name: 'Forest Lodge',
    tagline: 'Immersive green refuge elevated amidst the pine canopy.',
    description: 'A wood-shingled sanctuary utilizing wild textures, private glass fireplaces, and a massive copper bathtub looking out into pine treetops.',
    longDescription: 'Elevating your stay above the forest floor, the Forest Lodge balances the cool smell of evergreen canopy with dense organic luxury. Handcrafted oak paneling, exposed beams, and wool blankets create a cozy cabin-like vibe without sacrificing a single line of high-end design. Enjoy sunset teas by the hearth as the evening fog rolls across the valley.',
    size: '90 m²',
    capacity: '2 Adults',
    view: 'Dense Valley Pines & Canopy',
    bed: 'King Bed',
    pricePerNight: 510,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=85&w=1200',
    features: ['Elevated Treetop Balcony', 'Double-sided Clay Fireplace', 'Bespoke Copper Bathtub', 'Hand-knitted Highlands Throws', 'Organic Sage Aromatherapy', 'Binoculars & Birding Journal', 'Forest Infused Bath Salts']
  }
];

export const INITIAL_DINING_VENUES: DiningVenue[] = [
  {
    id: 'the-pavilion',
    name: 'The Pavilion',
    tagline: 'Fire-guided hearth cooking overlooking the valley.',
    description: 'Under a high, curved cedar-clad pavilion, our kitchen works entirely with charcoal and open timber grills. We showcase heirloom winter vegetables, freshly caught rock fish, and hand-rolled grains inspired by ancestral recipes.',
    hours: 'Breakfast: 7:00 AM – 10:30 AM | Dinner: 6:00 PM – 10:00 PM',
    menuHighlights: ['Wood-Fired Coastal Sea Bass with Thyme Butter', 'Roasted Roots in Ash with Berry Glaze', 'Spelt Grain Risotto with Wild Mushrooms'],
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'orchard-lounge',
    name: 'Orchard Lounge',
    tagline: 'Open-air bar for sand-baked flatbreads and garden infusions.',
    description: 'A quiet lounge settled among running streams and wild citrus trees. Enjoy low lighting, stone fires, cold-pressed daily cocktails, and small plates featuring sun-baked olives, house-made goat cheese, and rosemary flatbreads.',
    hours: '12:00 PM – 11:30 PM',
    menuHighlights: ['Rosemary Flatbreads with Clay-Salt Olive Spread', 'Ember-baked Bitter Greens', 'Cold-pressed Chamomile & Smoked Gin Tonic'],
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1200'
  }
];

export const INITIAL_WELLNESS_SPACES: WellnessSpace[] = [
  {
    id: 'thermal-bathhouse',
    name: 'Thermal Bathhouse',
    tagline: 'Warm volcanic stones, cold mist chambers, and restorative silence.',
    description: 'Sculpted inside deep dark slate architecture, our thermal bathhouse is a temple of temperature therapy. It features mineral baths heated to 38°C, an ice plunge pool, a charcoal-fired steam chamber, and quiet sun loungers.',
    treatments: ['Contrast Water Therapy Circuit', 'Warm Volcanic Slate Restorative Rest', 'Herbal steam inhalations using wild lavender & mint'],
    hours: '6:00 AM – 9:00 PM (By appointment)',
    imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'elevated-yoga-shala',
    name: 'Elevation Shala',
    tagline: 'Teak wood deck suspended above the tree line.',
    description: 'An open-air octagonal platform built from salvaged teak. Designed perfectly to catch the mountain breeze and morning birdsong, host to our daily sun salutation practices and evening silent reflections.',
    treatments: ['Morning Vinyasa Flow Sessions', 'Sound Healing with Tibetan Slate Bowls', 'Deep Breathwork & Guided Visualization'],
    hours: 'Sunrise - Sunset',
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=85&w=1200'
  }
];

export const INITIAL_EXPERIENCES: CuratedExperience[] = [
  {
    id: 'coastline-sail',
    name: 'A Private Boat Journey Along the Coast',
    tagline: 'Set sail on a custom-built teak motor yacht to discover quiet coves.',
    description: 'Embark on our custom-hulled teak classic motor yacht, the "Rumaya Sea." Navigate limestone coastal caves, swim in crystalline rock pools, and enjoy a curated basket lunch prepared by our culinary team.',
    duration: 'Half Day (4 hours)',
    price: '$450 per session',
    imageUrl: 'https://images.unsplash.com/photo-1505262890012-029291d6f9e5?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'dusk-dunes',
    name: 'Stargazing in the Coastal Dunes',
    tagline: 'A silent dusk walk to our elevated sand decks for tea and telescope observation.',
    description: 'We follow a pathway candle-lit through beach grasses to reach our elevated starry observatory pads. Complete with local wool blankets, clay pots of warming herbal stews, and a guided tour of the galaxy with our astrophysicist guest.',
    duration: '3 hours',
    price: '$120 per guest',
    imageUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'olive-grove-harvest',
    name: 'The Art of Cold Pressing Olive Oil',
    tagline: 'Join our local harvest and understand traditional oil extraction.',
    description: 'Immerse yourself of the annual regional rituals. Gather green olives, observe vintage granite mill press mechanisms, and bottle your own cold-pressed extra virgin oil infused with hand-tied garden botanicals.',
    duration: '2.5 hours',
    price: 'Complimentary for guests',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=85&w=1200'
  }
];

export const INITIAL_GATHERINGS: GatheringVenue[] = [
  {
    id: 'the-glasshouse',
    name: 'The Glasshouse',
    tagline: 'Botanical structure reflecting nature’s soft shadows.',
    description: 'Framed by raw steel, cedar frames, and hand-blown glass walls, this light-filled structure sits in our upper citrus orchards. Ideal for private dining banquets, conscious retreats, or vows framed by nature.',
    capacity: 'Up to 50 guests seated',
    features: ['Adjustable Overhead Glazing', 'Heated Sandstone Floor', 'Private Chef Preparation Kitchen', 'Integrated Ambience Acoustic Array'],
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'sunset-cliffside-deck',
    name: 'Sunset Cliffside Terraces',
    tagline: 'An open-air limestone deck overlooking the blue ocean horizon.',
    description: 'Suspended cleanly over rock formations, these beautiful multi-level stone terraces provide a high-contrast canvas for live sunset melodies, artisanal wine tastings, or small starlit gatherings.',
    capacity: 'Up to 80 guests standing',
    features: ['Carved Limestone Firepits', 'Dedicated Coastal Mixology Bar', 'Unobstructed Panoramic Ocean View', 'Custom Linen Parasols'],
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=85&w=1200'
  }
];

export const INITIAL_JOURNAL_POSTS: JournalArticle[] = [
  {
    id: 'art-of-slow-living',
    title: 'The Architecture of Solitude: Designing Rumaya',
    slug: 'art-of-slow-living',
    category: 'Design & Philosophy',
    date: 'August 24, 2026',
    readTime: '5 min read',
    excerpt: 'How we worked with local stonemasons and raw cedar details to form spaces that naturally invite silence, pause, and light.',
    content: `When we first stood on the clifftops that now shelter Rumaya, we did not dream of structure. We observed the rhythm of wind through wild rosemary bushes, the stark vertical shadows cast by ancient limestone formations, and the immense blue line of sea. We wanted to design a sanctuary that did not interrupt this dialogue.

    Our chief architect spent months choosing the perfect local quarries. Raw limestone with porous textures was selected so that the walls would weather and change character under salt mist, capturing the stories of the sea.
    
    ## Symmetrical REST
    Each suite is a study in quiet balance. Symmetrical columns direct the eyes upwards to central glass sky-wells, inviting moonlight straight into resting spaces. There are no distracting televisions, no bright alarm dials, and no plastic. Everything the hand touches has lived: thick cedar floorboards, cold slate fires, warm cottons, and clay-fired drinking vessels.
    
    ## The Importance of Negative Space
    In modern spaces, every corner is crowded. At Rumaya, we deliberately left vast stretches of empty whitewashed walls and expansive sandstone terraces. These blocks of silence allow the mind to stretch, breathe, and reset. We invites you to experience stay as a blank book waiting to be read.`,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'sourcing-sea-salt',
    title: 'Nourishment from the Shore: Harvesting Cliff Salt',
    slug: 'sourcing-sea-salt',
    category: 'Culinary Traditions',
    date: 'July 12, 2026',
    readTime: '4 min read',
    excerpt: 'A morning walk with our culinary team as they gather raw salt crystals from clifftop rock basins to cure our evening coastal catches.',
    content: `Every plate served at The Pavilion has a direct ancestral origin story. Early this morning, as the sun barely peeked above the horizon, we joined Chef Elena and her team on their daily hike down our coastal cliff path. Armed with wooden collection boxes and woven baskets, they were setting off to the natural stone salt pans that spot our rocks.
    
    ## Natural Evaporation
    For decades, local fishermen have used these natural travertine pools. During high tides, seawater crashes into shallow basins. In the intense daily sun, water evaporates, leaving white flakes of mineral-dense salt.
    
    "This salt is sweet," Chef Elena explains, crushing a pristine flake between her fingers. "It is rich in magnesium and traces of sea kelp. It tastes of the sky and the cold deep tides. Commercial salt has no life; this salt makes a simple sea bass sing."
    
    ## From Basins to Brine
    The harvested salt is taken straight to our kitchen where it is sorted, sun-dried on flat wood trays, and dried over smoking olive orchard prunings. It is used as rough finishes to roasted artichokes or to pack white ocean bass before it meets the roaring open wood grill at sunset. It’s simple, honest nourishment directly from our home.`,
    imageUrl: 'https://images.unsplash.com/photo-1518133683791-0b9de5a0992e?auto=format&fit=crop&q=85&w=1200'
  },
  {
    id: 'wellness-philosophy',
    title: 'The Art of Contrast: Volcanic Heat & Ocean Ice',
    slug: 'wellness-philosophy',
    category: 'Somatic Recovery',
    date: 'June 30, 2026',
    readTime: '6 min read',
    excerpt: 'Restoring the nervous system with hot-and-cold micro-circuits inside the stone layers of our thermal bathhouse.',
    content: `Our ancestors understood that wellness is not a passive luxury, but an active restoration of physical resilience. Within our Thermal Bathhouse, we have built a self-guided temperature circuit that triggers deep cellular rest.
    
    ## The Micro-Circuit
    1. **Charcoal Sweat (15 mins)**: Begin inside the charcoal-fired steam chamber. Dense cedar aromas and clean mineral steam expand blood vessels, sweating out stress.
    2. **Ocean Shock (30 secs)**: Plunge directly into our volcanic slate cold basin cooled to exactly 11°C. The rush of cold triggers localized noradrenaline, clarifying the focus.
    3. **Grounding Warmth (20 mins)**: Anchor yourself onto our sandstone slab beds heated gently with water convection. Experience a quiet, heavy rest as your heart rate settles into peaceful recovery.
    
    ## Cellular Reset
    This temperature contrast causes instant relaxation of your nervous system. By stepping away from the cognitive speed of modern alerts, you learn to trust the primitive wisdom of your body. Our wellness practitioners are on hand to custom-tailor herbs, oils, and circuit guides to fit your rhythmic flow.`,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=85&w=1200'
  }
];

// Functions to load from localStorage or fallback
const isClient = typeof window !== 'undefined';

function getLocal<T>(key: string, fallback: T): T {
  if (!isClient) return fallback;
  const stored = localStorage.getItem(key);
  if (!stored) {
    try {
      localStorage.setItem(key, JSON.stringify(fallback));
    } catch (e) {
      console.warn('LocalStorage limit or error:', e);
    }
    return fallback;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return fallback;
  }
}

// Live export bindings that allow views to retrieve updated datasets
export let SUITES = getLocal<Suite[]>('rumaya_suites', INITIAL_SUITES);
export let DINING_VENUES = getLocal<DiningVenue[]>('rumaya_dining', INITIAL_DINING_VENUES);
export let WELLNESS_SPACES = getLocal<WellnessSpace[]>('rumaya_wellness', INITIAL_WELLNESS_SPACES);
export let EXPERIENCES = getLocal<CuratedExperience[]>('rumaya_experiences', INITIAL_EXPERIENCES);
export let GATHERINGS = getLocal<GatheringVenue[]>('rumaya_gatherings', INITIAL_GATHERINGS);
export let JOURNAL_POSTS = getLocal<JournalArticle[]>('rumaya_journal', INITIAL_JOURNAL_POSTS);

// Methods to save them back inside the local storage & notify the system
export function saveSuites(data: Suite[]) {
  if (isClient) {
    localStorage.setItem('rumaya_suites', JSON.stringify(data));
    SUITES = data;
  }
}

export function saveDining(data: DiningVenue[]) {
  if (isClient) {
    localStorage.setItem('rumaya_dining', JSON.stringify(data));
    DINING_VENUES = data;
  }
}

export function saveWellness(data: WellnessSpace[]) {
  if (isClient) {
    localStorage.setItem('rumaya_wellness', JSON.stringify(data));
    WELLNESS_SPACES = data;
  }
}

export function saveExperiences(data: CuratedExperience[]) {
  if (isClient) {
    localStorage.setItem('rumaya_experiences', JSON.stringify(data));
    EXPERIENCES = data;
  }
}

export function saveGatherings(data: GatheringVenue[]) {
  if (isClient) {
    localStorage.setItem('rumaya_gatherings', JSON.stringify(data));
    GATHERINGS = data;
  }
}

export function saveJournal(data: JournalArticle[]) {
  if (isClient) {
    localStorage.setItem('rumaya_journal', JSON.stringify(data));
    JOURNAL_POSTS = data;
  }
}

// System Reset Utility
export function resetSystemData() {
  if (isClient) {
    localStorage.setItem('rumaya_suites', JSON.stringify(INITIAL_SUITES));
    localStorage.setItem('rumaya_dining', JSON.stringify(INITIAL_DINING_VENUES));
    localStorage.setItem('rumaya_wellness', JSON.stringify(INITIAL_WELLNESS_SPACES));
    localStorage.setItem('rumaya_experiences', JSON.stringify(INITIAL_EXPERIENCES));
    localStorage.setItem('rumaya_gatherings', JSON.stringify(INITIAL_GATHERINGS));
    localStorage.setItem('rumaya_journal', JSON.stringify(INITIAL_JOURNAL_POSTS));
    
    SUITES = INITIAL_SUITES;
    DINING_VENUES = INITIAL_DINING_VENUES;
    WELLNESS_SPACES = INITIAL_WELLNESS_SPACES;
    EXPERIENCES = INITIAL_EXPERIENCES;
    GATHERINGS = INITIAL_GATHERINGS;
    JOURNAL_POSTS = INITIAL_JOURNAL_POSTS;
  }
}
