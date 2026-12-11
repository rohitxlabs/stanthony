export interface NavItem {
  label: string;
  href: string;
}

export const SCHOOL_INFO = {
  name: "Saint Anthony's School",
  shortName: "ST. ANTHONY'S SCHOOL",
  tagline: "LEARN • GROW • INSPIRE",
  established: "2015",
  grades: "Nursery to Class XII",
  locationShort: "Devnagar, Haldibari Hat",
  addressLine: "Devnagar, Haldibari Hat (Contact office for directions)",
  hours: "Monday – Saturday • School Office Hours (Enquire for schedule)",
  emailPlaceholder: "admissions@stanthonyschool-example.edu (Placeholder)",
  phonePlaceholder: "+91 00000 00000 (Placeholder)",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export const KEY_HIGHLIGHTS = [
  {
    value: "2015",
    label: "Established in Devnagar",
  },
  {
    value: "Nursery–XII",
    label: "Complete schooling journey",
  },
  {
    value: "4 Houses",
    label: "St. Patrick, Francis, Thomas & Teresa",
  },
  {
    value: "8+ Streams",
    label: "Science, AI, Robotics & Humanities",
  },
];

export const DIFFERENCE_PILLARS = [
  {
    icon: "heart" as const,
    title: "Teachers who care",
    description:
      "Dedicated educators who mentor each student closely, nurturing confidence alongside academic mastery.",
  },
  {
    icon: "book" as const,
    title: "Learning that comes alive",
    description:
      "Inquiry-led lessons, working model expos like INVENTIA 2.0, and hands-on scientific discovery.",
  },
  {
    icon: "trophy" as const,
    title: "Room to become",
    description:
      "House spirit, Annual Sports, classical arts, yoga, and public speaking beyond the classroom.",
  },
  {
    icon: "shield" as const,
    title: "Safe by design",
    description:
      "Structured campus spaces and a caring, connected school community where every learner belongs.",
  },
  {
    icon: "cap" as const,
    title: "Strong foundations",
    description:
      "Clear academic progression from Nursery through Class XII with thoughtful feedback and steady guidance.",
  },
  {
    icon: "compass" as const,
    title: "A bigger world",
    description:
      "Robotics, drones, computing, and civic values preparing curious young minds for a changing world.",
  },
];

export const ACADEMIC_STAGES = [
  {
    id: "early-years",
    title: "Early Years",
    subtitle: "Nursery – UKG • Playful discovery, language, and a joyful first step into school life.",
    image: "/picture/164322.jpg",
    alt: "Young early years students performing gracefully on stage at Saint Anthony's School",
    href: "/academics#early-years",
    objectPosition: "top" as const,
  },
  {
    id: "primary",
    title: "Primary School",
    subtitle: "Classes I – V • Strong foundations in literacy, numeracy, curiosity, and creative expression.",
    image: "/picture/164361.jpg",
    alt: "Primary students conducting hands-on science experiments together",
    href: "/academics#primary",
    objectPosition: "top" as const,
  },
  {
    id: "high-school",
    title: "Middle & Senior School",
    subtitle: "Classes VI – XII • Deeper analytical thinking, STEM innovation, and readiness for board milestones.",
    image: "/picture/164346.jpg",
    alt: "Senior students presenting their Smart City model at INVENTIA 2.0",
    href: "/academics#high-school",
    objectPosition: "top" as const,
  },
];

export const CAMPUS_FACILITIES = [
  {
    id: "computing",
    icon: "monitor" as const,
    title: "Computer & Digital Learning",
    description:
      "Dedicated computing and coding projects empowering students to build software, multimedia, and sensor interfaces.",
    image: "/picture/164352.jpg",
    alt: "Students showcasing projects at the Department of Computer exhibition booth",
    href: "/facilities#computing",
    objectPosition: "top" as const,
  },
  {
    id: "innovation",
    icon: "cpu" as const,
    title: "Science, AI & Robotics",
    description:
      "Working models in biology, physics, smart-city engineering, robotics rovers, and aerial drone demonstrations.",
    image: "/picture/164349.jpg",
    alt: "Students demonstrating a custom robotics model on the campus track",
    href: "/facilities#innovation",
    objectPosition: "center" as const,
  },
  {
    id: "sports-grounds",
    icon: "award" as const,
    title: "Sports & Campus Grounds",
    description:
      "Open courtyard and outdoor sports court hosting Annual Sports, inter-house meets, yoga, and cultural assemblies.",
    image: "/picture/164331.jpg",
    alt: "Students gathered with trophies at Saint Anthony's School Annual Sports",
    href: "/facilities#sports",
    objectPosition: "center" as const,
  },
];

export const FEATURED_EVENTS = [
  {
    title: "INVENTIA 2.0 Knowledge & Innovation Expo",
    description:
      "Students across Mathematics, Biology, Chemistry, Physics, Computer Science, AI & Robotics, and Commerce showcase working models.",
    image: "/picture/164371.jpg",
    alt: "Students flying drones in front of Saint Anthony's School during INVENTIA 2.0",
    href: "/events?category=INVENTIA+2.0+Expo",
  },
  {
    title: "Annual Sports & Four-House Meet",
    description:
      "St. Patrick, St. Francis, St. Thomas, and St. Teresa houses unite for track events, teamwork, and podium honors.",
    image: "/picture/164343.jpg",
    alt: "Four house captains in sashes during Annual Sports at Saint Anthony's School",
    href: "/events?category=Annual+Sports",
  },
  {
    title: "Cultural, Stage & Children's Day",
    description:
      "Classical dance, acrobatic formations, festive ensembles, and Children's Day celebrations on the school stage.",
    image: "/picture/164383.jpg",
    alt: "Students in classical dance attire concluding their performance on the school stage",
    href: "/events?category=Cultural+%26+Stage",
  },
];

export const ILLUSTRATIVE_TESTIMONIALS = [
  {
    quote:
      "What we value most is the balance — our child is encouraged to ask questions in science and computing while growing with warmth, discipline, and confidence.",
    attribution: "ILLUSTRATIVE PLACEHOLDER • PARENT PERSPECTIVE",
  },
  {
    quote:
      "Events like the INVENTIA 2.0 exhibition and Annual Sports give every student a stage to discover what they are capable of building and achieving together.",
    attribution: "ILLUSTRATIVE PLACEHOLDER • SCHOOL COMMUNITY",
  },
  {
    quote:
      "From the early years through senior school, teachers know each student personally and foster a sense of belonging across houses, classrooms, and activities.",
    attribution: "ILLUSTRATIVE PLACEHOLDER • FAMILY FEEDBACK",
  },
];

export const STUDENT_HOUSES = [
  {
    name: "St. Patrick House",
    colorName: "Emerald Green",
    swatch: "#1E6B47",
    description: "Fostering resilience, service, and steady leadership on the field and in academics.",
  },
  {
    name: "St. Francis House",
    colorName: "Royal Blue",
    swatch: "#1D4E89",
    description: "Inspired by curiosity, stewardship, and collaborative spirit across every grade.",
  },
  {
    name: "St. Thomas House",
    colorName: "Crimson Red",
    swatch: "#9E2A2B",
    description: "Encouraging inquiry, courage, and perseverance in sports and scholarly pursuits.",
  },
  {
    name: "St. Teresa House",
    colorName: "Sunlit Gold",
    swatch: "#C69214",
    description: "Celebrating compassion, teamwork, and joyful participation in school life.",
  },
];
