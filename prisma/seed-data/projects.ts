import { studies } from "./studies";

﻿type Brief = {
  slug: string;
  client: string;
  title: string;
  industry: string;
  category: string;
  accentColor: string;
  excerpt: string;
  description: string;
  challenge: string;
  strategy: string;
  solution: string;
  results: string;
  images?: {url: string; alt: string; caption?: string}[];
  technologies?: string[];
  services?: string[];
};

// Order matches the five Upwork portfolio pages. Results describe the delivered UI.
export const originalBriefs: Brief[] = [
  {
    slug: "english-explorers-world", client: "English Explorers World",
    title: "English Explorers World — Online English Learning & Teaching Platform",
    industry: "Language education", category: "Online learning", accentColor: "#ff813f",
    excerpt: "An online English platform for young learners and their teachers.",
    description: "The site introduces English Explorers World through classroom photography, playful lettering and illustrated characters.",
    challenge: "Show how lessons progress without presenting children with a dense syllabus.",
    strategy: "Give each learning stage its own color and place the stages in sequence.",
    solution: "A staircase of colored cards sits between the introduction and the course details.",
    results: "Families can see the order of the learning stages at a glance.",
  },
  {
    slug: "hinkley-aesthetics", client: "Hinkley Aesthetics",
    title: "Premium Aesthetics WordPress Website Design for Hinkley Aesthetics",
    industry: "Aesthetics", category: "Business websites", accentColor: "#dba34e",
    excerpt: "A WordPress site introducing the clinic, its treatments and the practitioner behind them.",
    description: "Treatment photography and a gold and cream palette carry through the clinic website.",
    challenge: "Give prospective clients a sense of both the treatments and the person providing them.",
    strategy: "Pair close-up treatment images with a personal introduction.",
    solution: "The homepage moves from a photographic banner to a portrait and practitioner profile.",
    results: "Visitors can get to know the practitioner on the same page where they discover the clinic.",
    technologies: ["WordPress"], services: ["WordPress design"],
  },
  {
    slug: "nautisoftwash", client: "NautiSoftwash",
    title: "Complete WordPress Website Design, Development & SEO for NautiSoftwash",
    industry: "Exterior cleaning", category: "Business websites", accentColor: "#32b5fa",
    excerpt: "A local service website for exterior cleaning and paver sealing in Cape Coral.",
    description: "The project combined WordPress design, development and search optimization for a Florida service business.",
    challenge: "Help homeowners quickly confirm the service area and request pricing.",
    strategy: "Put the location and main services in the opening headline.",
    solution: "The hero combines a driveway photo, a review summary and a prominent estimate button.",
    results: "Homeowners can start an estimate request directly from the opening screen.",
    technologies: ["WordPress"], services: ["Web design", "WordPress development", "SEO"],
  },
  {
    slug: "no-film-school", client: "No Film School",
    title: "Cinematographer Business Course Site for No Film School",
    industry: "Filmmaking", category: "Online learning", accentColor: "#45c8ed",
    excerpt: "A course website about earning a living as a cinematographer.",
    description: "The course speaks to filmmakers looking for consistent work and better client relationships.",
    challenge: "Distinguish business training from a technical cinematography class.",
    strategy: "Lead with the career question and let the instructor introduce the course.",
    solution: "The opening section pairs a short headline with a video and a blue action button against a dark background.",
    results: "Visitors can preview the course and see its business focus before reading the details.",
  },
  {
    slug: "schell-ip", client: "Schell IP",
    title: "Patent Development Course Platform for Schell IP",
    industry: "Intellectual property", category: "Online learning", accentColor: "#af91ff",
    excerpt: "A course platform introducing the process of developing a patent.",
    description: "The site brings together product imagery, educational content and course information for prospective inventors.",
    challenge: "Make an abstract legal and technical topic approachable.",
    strategy: "Start with a physical invention before introducing detailed course material.",
    solution: "An illustrated dark opening section leads into lighter sections with diagrams, photographs and short text blocks.",
    results: "The page gives learners a visual introduction before they reach the detailed reading.",
  },
  {
    slug: "bluebird-grove", client: "Bluebird Grove",
    title: "NetSuite Essentials Course Website for Bluebird Grove",
    industry: "Software training", category: "Online learning", accentColor: "#36c3d9",
    excerpt: "A website for professionals exploring Bluebird Grove’s NetSuite Essentials course.",
    description: "The course site combines a presenter-led introduction with a breakdown of the training material.",
    challenge: "Explain a software course to visitors who may be unfamiliar with the instructor.",
    strategy: "Place the presenter alongside the course overview.",
    solution: "A teal introduction frames the course video, followed by illustrated sections and lesson previews.",
    results: "Visitors can sample the teaching style and review the course content on the same site.",
  },
  {
    slug: "l36", client: "L36", title: "L36 — Digital Product Launch Website",
    industry: "Digital products", category: "Landing pages", accentColor: "#bbc6cf",
    excerpt: "A digital product launch page built around video and editorial photography.",
    description: "The L36 launch site uses a monochrome palette and alternating media and text sections.",
    challenge: "Introduce a new product while keeping longer explanations easy to follow.",
    strategy: "Separate the opening pitch from the supporting story.",
    solution: "A dark video introduction gives way to white editorial sections with large images.",
    results: "Visitors can watch the introduction or move through the illustrated product story.",
  },
  {
    slug: "holistic-courses", client: "Holistic Courses", title: "Holistic Courses — Wellness Marketplace Website",
    industry: "Wellness", category: "Online learning", accentColor: "#58d1ad",
    excerpt: "A wellness marketplace where learners can explore courses and certifications.",
    description: "The marketplace includes individual course pages for subjects such as therapeutic arts.",
    challenge: "Keep practical course information visible alongside long descriptions.",
    strategy: "Separate the course narrative from the enrollment details.",
    solution: "A green course header sits above a reading column and a compact sidebar with artwork and an action button.",
    results: "Learners can scan the course summary before deciding how deeply to explore the material.",
  },
  {
    slug: "skill-foundry", client: "Skill Foundry", title: "Skill Foundry — Skills Training Sales Page",
    industry: "Programming education", category: "Landing pages", accentColor: "#fb854a",
    excerpt: "A sales page for developers weighing their options for professional programming training.",
    description: "Skill Foundry presents a programming education option for learners considering a bootcamp.",
    challenge: "Explain the training format and address the cost of learning to code.",
    strategy: "Pair a direct comparison with an instructor introduction.",
    solution: "The opening layout places a presenter video beside the headline, with a code example further down.",
    results: "Prospective students can see the instructor and an example of the subject matter in one visit.",
  },
  {
    slug: "youtube-security", client: "YouTube Security for Creators",
    title: "YouTube Security for Creators — Educational Platform",
    industry: "Creator education", category: "Online learning", accentColor: "#ff584a",
    excerpt: "An educational site about protecting YouTube channels and creator income.",
    description: "The page introduces channel security through the everyday concerns of people who earn money from videos.",
    challenge: "Explain why account security matters to a creator’s livelihood.",
    strategy: "Connect the opening message to the risk of losing channel income.",
    solution: "A bold headline and presenter video share the opening screen, followed by course imagery and supporting text.",
    results: "Creators can watch the introduction before exploring the training material.",
  },
  {
    slug: "oxford-leadership", client: "Oxford Leadership",
    title: "Self-Managing Leadership® Online Programme for Oxford Leadership",
    industry: "Leadership development", category: "Online learning", accentColor: "#cce85c",
    excerpt: "An online programme site for Oxford Leadership’s Self-Managing Leadership® training.",
    description: "The programme presentation brings together facilitator videos, group photography and written guidance.",
    challenge: "Give prospective participants a sense of the people behind an online programme.",
    strategy: "Alternate personal introductions with explanations of the programme.",
    solution: "A dark green layout uses bright action buttons and video panels to break up the longer sections.",
    results: "Participants can meet the presenters on screen while reviewing the programme.",
  },
  {
    slug: "lmk-technologies", client: "LMK Technologies",
    title: "Complete Website Redesign & Development for LMK Technologies",
    industry: "Infrastructure", category: "Business websites", accentColor: "#f58a39",
    excerpt: "A website redesign for an industrial supplier of trenchless sewer repair technologies.",
    description: "The LMK site introduces specialized equipment and the field applications behind its product range.",
    challenge: "Help technical buyers move from the company overview to individual products.",
    strategy: "Use real equipment and job-site photography to distinguish the product groups.",
    solution: "A large installation image leads into a product grid with orange labels and individual previews.",
    results: "Buyers can browse the product range visually from the homepage.",
    services: ["Website redesign", "Web development"],
  },
  {
    slug: "trenchless-today", client: "Trenchless Today",
    title: "Building a Modern, SEO-Ready WordPress Site for Trenchless Today",
    industry: "Sewer repair", category: "Business websites", accentColor: "#669fe9",
    excerpt: "A WordPress website explaining sewer repair with minimal digging.",
    description: "Trenchless Today’s website introduces sewer repair services to property owners who may be unfamiliar with trenchless technology.",
    challenge: "Explain a specialist method in language that homeowners recognize.",
    strategy: "Lead with the problem of fixing a sewer and organize the work by service.",
    solution: "A short headline and a photo of the service van lead into illustrated service cards and photos from job sites.",
    results: "Homeowners can identify relevant repair services without knowing the technical terminology.",
    technologies: ["WordPress"], services: ["WordPress development", "On-page SEO"],
  },
  {
    slug: "flipping-to-the-max", client: "Flipping To The Max",
    title: "Flipping To The Max — WordPress Redesign for Real Estate Coaching",
    industry: "Real estate coaching", category: "Business websites", accentColor: "#e2b474",
    excerpt: "A WordPress redesign for a real estate coaching programme about buying, renovating and reselling homes.",
    description: "The website introduces the coaching offer through residential property imagery and a guided overview of the programme.",
    challenge: "Bring the coaching story and the next step for prospective students together.",
    strategy: "Use property photography to establish the subject before introducing the programme.",
    solution: "A navy and gold opening section frames the headline and action button above the programme details.",
    results: "The redesigned page gives prospective students a direct path from the introduction to the coaching offer.",
    technologies: ["WordPress", "Elementor"], services: ["Website redesign", "WordPress development"],
  },
  {
    slug: "better-career", client: "Better Career",
    title: "Better Career ? Job Accelerator Landing Page",
    industry: "Career coaching", category: "Landing pages", accentColor: "#35dfbd",
    excerpt: "A landing page for professionals exploring a move into technology sales.",
    description: "Better Career?s Job Accelerator introduces career coaching for people interested in sales engineering, solutions consulting and related roles.",
    challenge: "Help applicants decide whether the programme fits their career goals.",
    strategy: "Introduce the target roles early and put the programme video next to the main offer.",
    solution: "A dark layout pairs a presenter video with a turquoise action button. Employer logos and programme details follow the introduction.",
    results: "Visitors can preview the programme and explore the roles it covers before taking the next step.",
    services: ["Landing page design"],
  },
];

const briefs: Brief[] = [
  ...studies,
  ...originalBriefs.filter(brief => !studies.some(study => study.slug === brief.slug)),
];

const coverNames: Record<string, string> = {
  "oxford-leadership": "business-coaching",
  augment: "business-masterclass",
  "caneel-joyce": "career-coaching",
  "ignite-your-potential": "career-training",
  "course-navigator": "course-sales",
  "aura-dentists": "dental-care",
  "jones-nouvellet": "equestrian-estates",
  "karolyn-live": "family-communication",
  eajf: "football-content",
  "print-partner": "landscape-photography",
  "service-surfer": "local-seo",
  "course-incubator": "marketing-strategy",
  "pro-du-bien-etre": "practice-growth",
  "executive-property-services": "property-cleaning",
  "the-viral-agent": "social-media",
  "telecom-sales-academy": "telecom-sales",
  "seven-figure-agencies": "upwork-training",
};

export const projects = briefs.map(({ images = [], technologies = [], services = ["Web design"], ...brief }, sortOrder) => ({
  ...brief, technologies, services, sortOrder,
  coverImage: images.length ? `/creatiqo/${coverNames[brief.slug] ?? brief.slug}.png` : `/projects/${brief.slug}.png`,
  images,
  keyImprovements: [] as string[],
  featured: sortOrder < 3,
  published: true,
  isDemo: false,
}));
