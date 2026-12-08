export type InsightVideo = {
  id: string;
  title: string;
  previewTitle?: string;
  category: string;
  description: string;
  image: string;
  fallbackImage: string;
};

// Video IDs and editorial topics are from MEMCO Skyline's News & Events section.
export const INSIGHT_VIDEOS: InsightVideo[] = [
  {
    id: "vFXXJuXyhbw",
    title: "The vision for Jutaku",
    previewTitle: "The project vision",
    category: "Site & vision",
    description: "The project's concept, planning and design before the community takes shape.",
    image: "/images/homepage-master.webp",
    fallbackImage: "/images/homepage-master.webp",
  },
  {
    id: "MgZtkpUkwnI",
    title: "Giving Trees a New Home",
    category: "The landscape",
    description: "A closer look at MEMCO Skyline's tree transplantation and landscape efforts.",
    image: "/images/serenity-park.webp",
    fallbackImage: "/images/serenity-park.webp",
  },
  {
    id: "hgZz-oA7Oz4",
    title: "The Experience Centre is open",
    previewTitle: "Experience Centre",
    category: "Experience Centre",
    description: "A first look inside the place where Jutaku comes to life.",
    image: "/images/experience-center-reception.webp",
    fallbackImage: "/images/experience-center-reception.webp",
  },
  {
    id: "y-n4mi0bihA",
    title: "Sumit Nagal at JUTAKU",
    category: "People & events",
    description: "A visit to the JUTAKU Experience Centre by tennis player Sumit Nagal and Sunil Yajaman.",
    image: "https://i.ytimg.com/vi/y-n4mi0bihA/maxresdefault.jpg",
    fallbackImage: "/images/experience-center.webp",
  },
  {
    id: "HyKLDx3Xbws",
    title: "Spaces for Every Side of You",
    category: "Inside Jutaku",
    description: "From music to sport, discover the experiences that shared spaces at JUTAKU make possible.",
    image: "/images/club-jamming.jpg",
    fallbackImage: "/images/club-jamming.jpg",
  },
  {
    id: "LktomrqfmNg",
    title: "The Thinking Behind JUTAKU",
    category: "The people behind JUTAKU",
    description: "Meet brand ambassador Sumit Nagal and hear his perspective on the ideas shaping the project.",
    image: "https://i.ytimg.com/vi/LktomrqfmNg/maxresdefault.jpg",
    fallbackImage: "/images/pickleball.webp",
  },
  {
    id: "FjBli6q4MgY",
    title: "Explore the Shared Spaces",
    category: "The ecosystem",
    description: "Take a closer look at the spaces designed for recreation, fitness, relaxation and connection.",
    image: "/images/amenity-pool.jpg",
    fallbackImage: "/images/amenity-pool.jpg",
  },
];
