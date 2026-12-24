export type BlogStory = {
  slug: string;
  category: string;
  publishedAt: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  paragraphs: string[];
  inlineImages: { src: string; alt: string }[];
};

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

export const BLOG_STORIES: BlogStory[] = [
  {
    slug: "right-sized-living",
    category: "The home",
    publishedAt: "2026-12-22",
    title: "The Space Challenge: Finding Better Ways to Live in Growing Cities",
    summary: "An Urban Challenge: Finding a Home That Works for Your Life",
    image: "/images/intro/living.webp",
    alt: "Jutaku living room with a warm, open layout",
    inlineImages: [
      { src: "/images/jutaku-exterior-hero.webp", alt: "Illustrative view of Jutaku in Bengaluru" },
      { src: "/images/club-cowork.jpg", alt: "Shared coworking space at Jutaku" },
    ],
    paragraphs: [
      "Bengaluru is a growing, modern cosmopolitan city. That creates both opportunities and challenges, such as great restaurants and nightlife combined with terrible traffic, exorbitant real estate prices, and apartments built on ground cleared of heritage greenery.",
      "Finding a good home in this growing city is usually a challenge. You might find one that fits your budget but is far from your workplace. Or you might find a well-connected neighbourhood where the space and access roads fall short of the price you pay.",
      "As cities like Bengaluru continue to grow, finding a home that meets your expectations, budget and preferred lifestyle is becoming increasingly difficult.",
      "The urban housing challenge requires us to rethink how we measure value and use residential space. Our lives usually extend well beyond the walls of our homes. We spend our days travelling, working, exercising, socialising and accessing spaces across the city. So, for professionals, dual-income couples and empty-nesters, does it make sense to measure the value of a home primarily by the square feet we own, especially since so much of that space remains unused each week?",
      "What if residential design made better use of the spaces we live in and allowed easy, daily access to a fuller, secure life just outside our private residence?",
      "This is the intentional design behind JUTAKU by MEMCO Skyline. It brings together well-designed private homes and patios, along with thoughtfully and elegantly planned community spaces and tree-lined perimeters, to create a larger, healthier living environment. JUTAKU offers one address for efficient use of private space, with expansive opportunities for dynamic daily life within the private, secure community.",
      "JUTAKU residents have privileged access to indoor and outdoor spaces, which include co-working, fitness, recreation, wellness, terrace pool, gazebo, hospitality kitchen and private cinema space, to name just a few lifestyle spaces. A variety of club rooms fit your energy and mood, either solo or with others. Additionally, JUTAKU has preserved trees and green spaces for your holistic wellbeing, along with pet parks for your beloved pets. MEMCO Skyline uses cutting-edge technology and first-class systems for residents’ security and well-being.",
      "MEMCO Associates brings decades of global engineering and precision project management experience across diverse industries, including security, space, defence, power infrastructure and metro. This expertise in working with complex systems and precision infrastructure forms an important foundation for the design and development of JUTAKU.",
      "JUTAKU is designed for young professionals, first-time homebuyers and others who want to live fully, boldly and sustainably and invest smartly.",
      "Because in urban environments, making room for more life isn't about having more space. It's about creating space and access to thrive.",
    ],
  },
  {
    slug: "shared-by-design",
    category: "The community",
    publishedAt: "2026-11-24",
    title: "More room, shared by design",
    summary: "Music rooms, hosting kitchens and workspaces beyond the front door.",
    image: "/images/intro/creator-studio.webp",
    alt: "Jutaku creator studio with space to meet and work",
    inlineImages: [
      { src: "/images/club-community-kitchen.webp", alt: "Shared kitchen and dining space" },
      { src: "/images/club-cowork.jpg", alt: "Shared workspace at Jutaku" },
    ],
    paragraphs: [
      "Jutaku's plan treats shared rooms as an extension of the private home. Music rooms, creator studios, hosting kitchens and workspaces are intended for activities that do not need to occupy an apartment every day.",
      "Those spaces serve different rhythms: focused work, a meal with friends, or an evening spent making something. Each has a purpose, and together they add another dimension to life in the building.",
      "The idea is to keep the home personal while making more space available through the community. That balance is central to Jutaku's approach to urban living.",
    ],
  },
  {
    slug: "rooftop-life",
    category: "The rooftop",
    publishedAt: "2026-11-24",
    title: "A different view of the everyday",
    summary: "Open-air spaces and a planned pool above the city.",
    image: "/images/rooftop-pool.jpg",
    alt: "Illustrative rooftop pool at Jutaku",
    inlineImages: [
      { src: "/images/rooftop-court.jpg", alt: "Rooftop sports court" },
      { src: "/images/rooftop-dining.jpg", alt: "Open-air dining on the rooftop" },
    ],
    paragraphs: [
      "Jutaku's rooftop plan includes a 56 ft pool, alongside outdoor areas for sport and gathering. It adds another layer to a deliberately compact private home: room to move, pause and spend time outside the apartment.",
      "The Skyline Aqua Lounge is planned with around-the-clock access. Other rooftop spaces in the plan include a sports deck and places to dine in the open air.",
      "A swim, a game or a meal with friends can each have a place above the city. The roof is designed to be part of everyday life, rather than a view enjoyed only from below.",
    ],
  },
  {
    slug: "connected-location",
    category: "The neighbourhood",
    publishedAt: "2026-11-24",
    title: "Between Begur Road and Hosa Road",
    summary: "A closer look at the connections around Jutaku.",
    image: "/images/jutaku-exterior-hero.webp",
    alt: "Illustrative view of MEMCO Skyline Jutaku",
    inlineImages: [
      { src: "/images/location/metro.jpg", alt: "Metro connection near Jutaku" },
      { src: "/images/location/areas.jpg", alt: "Neighbourhood streets near Jutaku" },
    ],
    paragraphs: [
      "Jutaku is on Manipal County Road in Singasandra, between Begur Road and Hosa Road. Its position connects the project to the surrounding neighbourhood and the wider city.",
      "Singasandra and Hosa Road Yellow Line stations are about 1.4 km and 1.2 km away respectively. Kudlu Gate and Beratena Agrahara are the next stops in either direction. These distances are approximate.",
      "The location page brings nearby transport, work destinations, schools and healthcare together, so you can explore what sits around the address as well as the route to it.",
    ],
  },
  {
    slug: "experience-centre",
    category: "The experience",
    publishedAt: "2026-11-24",
    title: "Step inside the Experience Centre",
    summary: "See the spaces and ideas behind Jutaku in person.",
    image: "/images/experience-centre-new.webp",
    alt: "Jutaku Experience Centre interior",
    inlineImages: [
      { src: "/images/experience-center-reception.webp", alt: "Experience Centre reception" },
      { src: "/images/jutaku-experience-centre.jpg", alt: "Jutaku Experience Centre exterior" },
    ],
    paragraphs: [
      "The Jutaku Experience Centre is open for visitors. It offers a way to explore the project's ideas beyond the images on a screen and to speak with the MEMCO Skyline team in person.",
      "A visit is a chance to discuss the Urban Units, the planned shared spaces and the details that matter to your own routine. It can help connect the larger vision of Jutaku with the practical questions of choosing a home.",
      "If you would like to visit, the website's booking page lets you choose a preferred date and time for a Jutaku experience.",
    ],
  },
];
