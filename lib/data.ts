export type Room = {
  slug: string;
  index: string;
  name: string;
  title: [string, string];
  italic: string;
  photo: string;
  caption: string;
};

/* Interior views supplied for the Feeling of Home gallery. */
export const ROOMS: Room[] = [
  { slug: "bedroom", index: "01", name: "The Bedroom", title: ["The", "Bedroom"], italic: "A quiet bedroom with the wardrobe close at hand.", photo: "/images/interior-bedroom-wardrobe.jpg", caption: "Bedroom with wardrobe and soft daylight" },
  { slug: "bedroom-open-plan", index: "02", name: "The Bedroom", title: ["The", "Bedroom"], italic: "Room to rest, work and take in the view.", photo: "/images/interior-bedroom-open-plan.jpg", caption: "Open plan bedroom with desk and window seating" },
  { slug: "kitchen", index: "03", name: "The Kitchen", title: ["The", "Kitchen"], italic: "A warm, open kitchen with space to gather.", photo: "/images/interior-kitchen-gallery.png", caption: "Kitchen with green tile, refrigerator and washing machine" },
  { slug: "living", index: "04", name: "The Living", title: ["The", "Living"], italic: "Step inside to a connected living space.", photo: "/images/interior-entry-new.jpg", caption: "Living area connected to the kitchen" },
  { slug: "bathroom", index: "05", name: "The Bathroom", title: ["The", "Bathroom"], italic: "A calm space with a glass shower and natural finishes.", photo: "/images/interior-bathroom-render.webp", caption: "Illustrative bathroom render with a glass shower and natural finishes" },
];

export type Amenity = { id: string; index: string; name: string; desc: string; area?: string; photo: string; detail: string[] };

/* Zones and areas follow memcoskyline.com; room details also reflect the current project brief. */
export const AMENITIES: Amenity[] = [
  { id: "skyline-sports", index: "01", name: "Skyline Sports Deck", desc: "Rooftop multi-sport facilities", area: "18,800", photo: "/images/rooftop-court.jpg", detail: ["Pickleball + Box Cricket + Squash"] },
  { id: "performance-wellness", index: "02", name: "Performance & Wellness Hub", desc: "Performance training and wellness facilities", area: "12,800", photo: "/images/sports-gym.jpg", detail: ["Fully Equipped Gym", "Pilates Studio", "Indoor Sports", "Fitness Classes"] },
  { id: "wellness", index: "03", name: "Wellness & Recovery", desc: "Yoga, Zumba and a recovery zone inside the Hub", photo: "/images/recovery-zone.webp", detail: ["Yoga & Zumba Studio", "Recovery Zone", "Meditation Zones"] },
  { id: "serenity-park", index: "04", name: "Serenity Park", desc: "Private green spaces and meditation zones", area: "12,000", photo: "/images/walking-trails.jpg", detail: ["Walking Trails", "Garden Spaces", "Meditation Zones"] },
  { id: "culinary-studios", index: "05", name: "Culinary Studios", desc: "Shared kitchen and dining spaces", area: "6,000", photo: "/images/club-community-kitchen.webp", detail: ["Community Kitchen", "Hosting Kitchens", "Private Dining"] },
  { id: "clubrooms-creator", index: "06", name: "Clubrooms & Creator Studios", desc: "Professional studios and collaborative clubrooms", area: "4,000", photo: "/images/club-podcast.jpg", detail: ["Podcasting Room", "Music & Jamming Rooms", "DJ Studios", "Co-working", "Community Dining"] },
  { id: "experience-arena", index: "07", name: "Experience Arena", desc: "AV-enabled events and screenings", area: "2,800", photo: "/images/experience-arena.webp", detail: ["Events & Concerts", "Movie Screenings"] },
  { id: "aqua-lounge", index: "08", name: "Skyline Aqua Lounge", desc: "Rooftop pool with panoramic skyline views", area: "2,600", photo: "/images/rooftop-pool.jpg", detail: ["56 ft length", "24/7 access"] },
  { id: "ground-sports", index: "09", name: "Ground Sports", desc: "Open-air courts for quick active breaks", area: "1,200", photo: "/images/pickleball.webp", detail: ["Half Court Basketball"] },
  { id: "laundry-services", index: "10", name: "Laundry & Services", desc: "Daily convenience, handled on-site", area: "600", photo: "/images/experience-center-reception.webp", detail: ["Laundry Room", "Pressing Area"] },
];

export const WELLNESS_TABS = [
  { label: "01 Gym & Strength", photo: "/images/sports-gym.jpg", alt: "Fully equipped gym" },
  { label: "02 Pilates & Yoga", photo: "/images/sports-pilates.jpg", alt: "Pilates studio" },
  { label: "03 Recovery Zone", photo: "/images/recovery-zone.webp", alt: "Recovery zone" },
  { label: "04 Squash & Pickleball", photo: "/images/rooftop-squash.webp", alt: "Rooftop squash court" },
];

export const RETREAT_TABS = [
  { label: "01 Serenity Park", photo: "/images/serenity-park.webp", alt: "Serenity Park" },
  { label: "02 Walking Trails", photo: "/images/walking-trails.jpg", alt: "Landscaped walking and jogging trail" },
  { label: "03 Garden Spaces", photo: "/images/design-trees.webp", alt: "Garden spaces with preserved trees" },
  { label: "04 Meditation Zones", photo: "/images/recovery-zone.webp", alt: "Meditation zone" },
  { label: "05 Gazebos", photo: "/images/gazebos.webp", alt: "Gazebos" },
];

export const COLLAGE = [
  { photo: "/images/interior-bedroom.jpg", alt: "Master bedroom", room: "bedroom" },
  { photo: "/images/interior-kitchen.jpg", alt: "L-shaped modern kitchen", room: "kitchen" },
  { photo: "/images/club-jamming.jpg", alt: "Jamming room", amenity: "clubrooms-creator" },
  { photo: "/images/rooftop-bbq.jpg", alt: "Rooftop BBQ lounge", amenity: "skyline-sports" },
  { photo: "/images/sports-bowling.webp", alt: "Bowling alley", amenity: "performance-wellness" },
];

export const NEARBY: [string, string][] = [
  ["Singasandra Metro", "1.4 km"],
  ["Hosa Road Metro", "1.2 km"],
  ["Electronic City", "3 km"],
  ["MG Road", "12 km"],
];

/* Nearby distances supplied by the MEMCO team. */
export const LOCATION_HIGHLIGHTS = [
  { name: "Hosur Road", distance: "600 m", type: "Road" },
  { name: "Manipal Clinics", distance: "1 km", type: "Healthcare" },
  { name: "Hosa Road Metro Station", distance: "1.2 km", type: "Transit" },
  { name: "Singasandra Metro Station", distance: "1.4 km", type: "Transit" },
  { name: "AMT Tech Park", distance: "2.5 km", type: "Work" },
  { name: "Electronic City", distance: "3 km", type: "Work" },
  { name: "HSR Layout", distance: "4.8 km direct", type: "Neighbourhood" },
  { name: "Koramangala", distance: "5.5 km direct", type: "Neighbourhood" },
  { name: "MG Road", distance: "12 km", type: "City" },
] as const;

/* "Explore Nearby" category counts from the site's location data */
export const COUNTS: [string, number][] = [
  ["Healthcare", 10], ["IT Parks", 4], ["Commercial", 7], ["Metro", 14], ["Areas", 3], ["Hotels", 1], ["Education", 9],
];

export const PHONE = "+91-9187224980";
export const EMAIL = "info@memcoskyline.com";
export const RERA = "PRM/KA/RERA/1251/310/PR/240426/008602";
// Project pin and address supplied for MEMCO Skyline Jutaku.
export const SITE_COORDINATES = { lng: 77.6407966, lat: 12.8742426 } as const;
export const ADDRESS = "Sy. No. 115/2, Manipal County Rd, next to India Oil Petrol Pump, Aishwarya Crystal Layout, Singasandra, Bengaluru, Karnataka 560114";

export type Post = { slug: string; kicker: string; title: string; excerpt: string; meta?: string; photo: string; alt: string };

/* News & Events, as published by MEMCO Skyline (copy from the site's "Stay Connected" feed) */
export const NEWS: Post[] = [
  { slug: "golden-hour", kicker: "Event", title: "Jutaku\u2019s Golden Hour", excerpt: "A first look at Jutaku, a community being built for people who work hard, live well and know their neighbours by name. A sundowner right where it is all coming up, with live music, a DJ and a sunset you will not want to miss.", meta: "22 August \u00b7 5:00 to 10:00 PM \u00b7 MEMCO Skyline, Singasandra", photo: "/images/rooftop-dining.jpg", alt: "Rooftop dining at sunset" },
  { slug: "tree-transplantation", kicker: "MEMCO", title: "Tree transplantation", excerpt: "348 trees surveyed. 115 stood in the construction path. Every one transplanted, zero lost.", photo: "/images/design-trees.webp", alt: "Preserved trees on the site" },
  { slug: "experience-center", kicker: "Walkthrough", title: "Experience Center walkthrough", excerpt: "Step inside the Urban Unit and see how ownership becomes a lifestyle, not just an address.", photo: "/images/experience-center-reception.webp", alt: "Experience Center reception" },
  { slug: "sumit-nagal", kicker: "Brand Ambassador", title: "Sumit Nagal", excerpt: "Tennis player and Jutaku brand ambassador Sumit Nagal visits the Experience Centre and explores the shared spaces.", photo: "/images/rooftop-court.jpg", alt: "Rooftop sports court" },
  { slug: "amenities-tour", kicker: "Tour", title: "Amenities tour", excerpt: "50,000 sq ft across every Core. A different vibe for every evening, all one address.", photo: "/images/club-cowork.jpg", alt: "Co-working clubroom" },
];
