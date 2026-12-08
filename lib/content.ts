/* Project facts follow memcoskyline.com; editorial copy is written for this site. */
import { ROUTE } from "@/lib/nearby-route";

export const HOTSPOTS = [
  { id: "roof", x: 27.5, y: 16, mobileX: 47, mobileY: 22, title: "Skyline Aqua Lounge", body: "A 56 ft rooftop pool, with access planned around the clock.", photo: "/images/rooftop-pool.jpg" },
  { id: "twin-home", x: 29, y: 39, mobileX: 46, mobileY: 57, title: "Twin Urban Unit · 304", body: "Two adjoining, self-contained homes, each with its own entrance, kitchen and bathroom.", photo: "/images/design-living-2.webp" },
  { id: "single-home", x: 42, y: 52, mobileX: 46, mobileY: 48, title: "Single Urban Unit · 38", body: "A self-contained studio with its own kitchen, bathroom and patio, planned as a compact private home.", photo: "/images/interior-bedroom.jpg" },
  { id: "clubhouse", x: 62, y: 44, mobileX: 54, mobileY: 48, title: "The Clubhouse", body: "Planned lounges and shared rooms create places to meet, host and spend time beyond the private home.", photo: "/images/clubhouse-exterior.webp" },
  { id: "clubhouse-dining", x: 83, y: 64, mobileX: 54, mobileY: 65, title: "Culinary Studios", body: "Hosting kitchens and private dining rooms are planned for meals and celebrations with friends and neighbours.", photo: "/images/amenity-culinary.jpg" },
  { id: "park", x: 20, y: 59, mobileX: 47, mobileY: 61, title: "Serenity Park", body: "12,000 sq ft of planned paths, gardens and quiet places among the trees.", photo: "/images/walking-trails.jpg" },
];

export const REASONS = [
  {
    title: "Connected Living",
    lead: "Closer to the city. Connected to more.",
    photo: "/images/balcony-exterior.webp",
    body: "In a growing city like Bengaluru, where you live can shape how you experience your day. JUTAKU's location connects you to key roads, highways, metro networks and important parts of the city, making everyday commutes and city access more convenient.",
    tag: `Singasandra Metro ${ROUTE[0].distance} · Hosa Road Metro ${ROUTE[1].distance} (approx.)`,
  },
  {
    title: "A Complete Ecosystem",
    lead: "More than a home. A world of possibilities.",
    photo: "/images/rooftop-court.jpg",
    body: "A home is also where you work, unwind, stay active, pursue interests and connect with others. JUTAKU brings these experiences together through thoughtfully planned shared lifestyle spaces, creating more possibilities within your everyday environment.",
    tag: "50,000+ sq. ft. of shared lifestyle spaces",
  },
  {
    title: "Smart Ownership",
    lead: "Own your space. Experience more.",
    photo: "/images/intro/urban-unit-interior.webp",
    body: "Urban homes often come with a trade-off between private space, affordability and access to lifestyle experiences. JUTAKU rethinks this equation: own a home of about 500 sq. ft. super built-up area while enjoying access to over 50,000 sq. ft. of planned shared spaces.",
    tag: "Own 500 sq. ft. · Experience 50,000+ sq. ft.",
  },
  {
    title: "Engineering That Makes It Work",
    lead: "Thoughtful planning. Systems that work together.",
    photo: "/images/amenity-lift-lobby.webp",
    body: "A development of this scale needs engineering, coordination and careful execution behind the scenes. Backed by MEMCO Associates' experience across complex infrastructure and engineering projects, JUTAKU brings together integrated building systems and specialist expertise to support the way the development functions.",
    tag: "MEMCO's engineering expertise",
  },
];

export const AMENITY_SLIDES = [
  { name: "Arrival Lobby", label: "Arrival · Lobby", body: "Step inside the planned lobby before moving through the shared spaces at Jutaku.", photo: "/images/design-lobby.webp" },
  { name: "CCTV & Security", label: "Arrival · Security", body: "CCTV monitoring and 24/7 security are part of the plan for the building.", photo: "/images/amenity-cctv.webp" },
  { name: "Lift Access", label: "Everyday infrastructure", body: "High-speed Mitsubishi lifts are specified at 9 km/h, with dedicated service shafts planned for the building.", photo: "/images/amenity-lift-lobby.webp" },
  { name: "Fire Safety", label: "Everyday infrastructure", body: "Fire exits and safety equipment are included in the building plan.", photo: "/images/amenity-fire-safety.webp" },
  { name: "Waste Sorting", label: "Every floor · Every core", body: "Dual garbage chutes are planned on every floor of every core, with separate disposal for recyclable and organic waste.", photo: "/images/amenity-waste-sorting.webp" },
  { name: "Wellness Hub", label: "Podium · 12,800 sq ft", body: "From a morning gym session to Pilates or a fitness class, make movement part of the day.", photo: "/images/amenity-yoga.jpg" },
  { name: "Culinary Studios", label: "6,000 sq ft", body: "Hosting kitchens and private dining rooms give the community space for occasions beyond everyday cooking.", photo: "/images/amenity-culinary.jpg" },
  { name: "Creator Studios", label: "Clubrooms · 4,000 sq ft", body: "Even floors are planned with clubrooms for music, podcasting, co-working and other shared pursuits.", photo: "/images/amenity-creator-studio.jpg" },
  { name: "Experience Arena", label: "2,800 sq ft", body: "A space for screenings, performances and the evenings that bring everyone together.", photo: "/images/experience-arena.webp" },
  { name: "Rooftop BBQ Lounge", label: "Open-air social space", body: "Bring dinner into the open air, with barbecue seating and a rooftop view.", photo: "/images/amenity-rooftop-dining.jpg" },
  { name: "Skyline Sports Deck", label: "Rooftop · 18,800 sq ft", body: "Take a game of pickleball, box cricket or squash up to the roof.", photo: "/images/rooftop-futsal.jpg" },
  { name: "Skyline Aqua Lounge", label: "Rooftop · 2,600 sq ft", body: "Swim above the city in a 56 ft pool, with access planned around the clock.", photo: "/images/amenity-pool.jpg" },
];

export const PRICE = "₹68.5 Lakhs*";
export const PRICE_NOTE = "*Premium pricing applicable based on floor rise, corner unit, east facing.";
