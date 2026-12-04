/**
 * Every piece of text on the site lives here.
 * Lines marked TODO are placeholders — swap them for Abhishek's real details.
 */

export const site = {
  name: "Abhishek Thakur",
  first: "Abhishek",
  last: "Thakur",
  initials: "AT",
  role: "eCommerce Developer",
  roleLong: "eCommerce & Frontend Developer",
  company: "Technodeft",
  location: "India", // TODO: city, e.g. "Chandigarh, India"
  timezone: "Asia/Kolkata",
  email: "abuthakur293@gmail.com",
  phone: "+91 80917 18116",
  github: "https://github.com/Abhishekthakur123",
  linkedin: "https://www.linkedin.com/in/abhishek-thakur-84a042272/",
  url: "https://abhishek-thakur-dev-navy.vercel.app",
  available: "Open to new roles & freelance",
  tagline: "I build the storefronts people actually buy from.",
  intro:
    "I'm Abhishek — a developer at Technodeft who spends most of my days inside the Dell storefront. Four years of Magento 2, Adobe Experience Manager and PHP have taught me one thing: every millisecond and every click at checkout is revenue.",
  summary:
    "eCommerce developer with 4+ years at Technodeft building and maintaining storefronts for global brands — Dell, SanDisk, Western Digital, PlantShed, Raintree and Meraj Couture. Works across Magento 2 (themes, modules, checkout, GraphQL) and Adobe Experience Manager (pages, components, campaign sections), with a frontend toolkit of Tailwind CSS, Alpine.js and modern JavaScript. Also builds with Laravel, Shopify, WordPress, Node.js and Python/Django, and integrates AI features using LLM APIs and RAG pipelines. Currently spends most of his time on the Dell store.",
};

export const stats = [
  { value: 4, suffix: "+", label: "Years shipping" },
  { value: 6, suffix: "", label: "Brand storefronts" },
  { value: 3, suffix: "", label: "Platforms — Magento, AEM, Next.js" },
  { value: 1, suffix: "", label: "Company, since 2022" },
];

export type Project = {
  slug: string;
  name: string;
  client: string;
  year: string;
  platform: "Magento 2" | "AEM";
  category: string;
  role: string;
  url?: string;
  image?: string;
  /** brand-ish colours used for the cover poster + accents */
  tone: { bg: string; fg: string };
  summary: string;
  brief: string;
  approach: string;
  highlights: string[];
  stack: { group: string; items: string[] }[];
  featured?: boolean;
};

/** The modern stack Abhishek has moved into — this portfolio is built with it. */
export const newStack = {
  note: "Now building with the modern stack — this portfolio itself runs on Next.js 16, React 19 and TypeScript, with GSAP, Lenis, Framer Motion and Three.js for motion and 3D. Alongside it: Node.js and Python/Django backends, and AI features built on LLM APIs and RAG pipelines.",
  items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Node.js", "Python / Django", "LLM + RAG pipelines", "GSAP + ScrollTrigger", "Framer Motion", "Three.js / React Three Fiber", "Vercel"],
};

export const projects: Project[] = [
  {
    slug: "dell-store",
    name: "Dell Store",
    client: "Dell",
    year: "Ongoing", // TODO: start year, e.g. "2024 — Now"
    platform: "Magento 2",
    category: "eCommerce",
    role: "Magento Developer",
    url: "https://www.dellstore.com",
    image: "/projects/dell-store.webp",
    tone: { bg: "#0b2a4a", fg: "#e9f1ff" },
    featured: true,
    summary:
      "The storefront I work on most — a Magento 2 build with a custom catalog, checkout and a Tailwind design system.",
    brief:
      "Dell's catalog is huge and the people browsing it range from students to IT buyers. The store has to stay fast, consistent and easy to extend while new products, campaigns and fixes ship every week.",
    approach:
      "Day-to-day ownership of features and fixes across the catalog, product pages and checkout. Storefront data comes through GraphQL, and a shared Tailwind CSS design system keeps every new page consistent with the last.",
    highlights: [
      "Custom catalog, category and product-listing experience",
      "Checkout flow customisation and fixes",
      "GraphQL-driven storefront data fetching",
      "Tailwind CSS design system shared across pages",
      "Ongoing feature work, bug fixes and performance passes",
    ],
    stack: [
      { group: "Commerce", items: ["Magento 2", "PHP", "MySQL"] },
      { group: "Frontend", items: ["Tailwind CSS", "JavaScript", "GraphQL"] },
    ],
  },
  {
    slug: "western-digital",
    name: "Western Digital",
    client: "Western Digital",
    year: "2024", // TODO: confirm
    platform: "AEM",
    category: "eCommerce",
    role: "Frontend Developer",
    url: "https://www.westerndigital.com",
    image: "/projects/western-digital/1.webp",
    tone: { bg: "#0a1f3d", fg: "#dfe9ff" },
    featured: true,
    summary:
      "Pages and components for Western Digital's storefront — hard drives, SSDs and storage built for creators and data centres.",
    brief:
      "A storage catalog where every product has a dozen capacities and a page of specs. Shoppers need to find the right drive fast and trust what they're reading.",
    approach:
      "Built reusable Adobe Experience Manager components and page sections from design, so content teams could assemble launches without new code. Everything responsive, everything consistent with the brand system.",
    highlights: [
      "Reusable AEM components and page sections",
      "Category listings and product page layouts",
      "Campaign banners and launch sections",
      "Responsive layouts for desktop, tablet and mobile",
    ],
    stack: [
      { group: "Platform", items: ["Adobe Experience Manager"] },
      { group: "Frontend", items: ["HTML5", "Tailwind CSS", "JavaScript"] },
    ],
  },
  {
    slug: "sandisk",
    name: "SanDisk",
    client: "SanDisk",
    year: "2024", // TODO: confirm
    platform: "AEM",
    category: "eCommerce",
    role: "Frontend Developer",
    url: "https://www.sandisk.com",
    image: "/projects/sandisk/1.webp",
    tone: { bg: "#b5121b", fg: "#fff1ee" },
    featured: true,
    summary:
      "Storefront pages for SanDisk — SSDs, memory cards and flash drives — from campaign banners to product pages.",
    brief:
      "Make a large catalog easy to browse and each product easy to understand, for audiences from gamers and photographers to enterprise buyers.",
    approach:
      "Built pages and components in Adobe Experience Manager: category listings with filters and compare, product pages with capacity options and galleries, and campaign sections for new launches.",
    highlights: [
      "Category listings with filters, sorting and product compare",
      "Product pages with capacity options, gallery and specifications",
      "Campaign banners and feature sections for launches",
      "Responsive across desktop, tablet and mobile",
    ],
    stack: [
      { group: "Platform", items: ["Adobe Experience Manager"] },
      { group: "Frontend", items: ["HTML5", "Tailwind CSS", "JavaScript"] },
    ],
  },
  {
    slug: "plantshed",
    name: "PlantShed",
    client: "PlantShed",
    year: "2024", // TODO: confirm
    platform: "Magento 2",
    category: "eCommerce",
    role: "Frontend Developer",
    url: "https://www.plantshed.com",
    image: "/projects/plantshed.webp",
    tone: { bg: "#1f3b2a", fg: "#eef6e8" },
    featured: true,
    summary:
      "A frontend rebuild of a plant retailer's Magento 2 store — faster loads, cleaner browsing, lighter interactivity.",
    brief:
      "The storefront needed to load faster and convert better without moving off Magento 2.",
    approach:
      "Rebuilt the storefront frontend with Tailwind CSS and Alpine.js — lightweight interactivity without shipping a heavy framework — and cleaned up catalog browsing along the way.",
    highlights: [
      "Rebuilt storefront frontend on Magento 2",
      "Faster page loads and cleaner catalog browsing",
      "Alpine.js interactivity with Tailwind CSS styling",
      "Collections, subscriptions and services sections",
    ],
    stack: [
      { group: "Commerce", items: ["Magento 2", "PHP"] },
      { group: "Frontend", items: ["Tailwind CSS", "Alpine.js"] },
    ],
  },
  {
    slug: "raintree",
    name: "Raintree",
    client: "Raintree",
    year: "2024", // TODO: confirm
    platform: "Magento 2",
    category: "eCommerce",
    role: "Magento Developer",
    // url: "", // TODO: live store URL
    image: "/projects/raintree.webp",
    tone: { bg: "#0f5b2e", fg: "#eafbe9" },
    summary:
      "A Magento 2 store for Amazon-rainforest herbal supplements — custom modules, integrations and a multi-currency checkout.",
    brief:
      "Raintree sells herbal supplements to retail and wholesale customers across the USA, UK and EU. Their business rules didn't map neatly onto stock Magento behaviour.",
    approach:
      "Focused custom modules with clean plugins and observers, integration layers for the external services the business depends on, and theme and checkout customisation on top.",
    highlights: [
      "Custom modules using plugins and observers",
      "Third-party service integrations",
      "Theme and checkout customisation",
      "Currency switching for USA, UK and EU shoppers",
    ],
    stack: [
      { group: "Commerce", items: ["Magento 2", "PHP", "MySQL"] },
      { group: "Frontend", items: ["Tailwind CSS", "JavaScript"] },
    ],
  },
  {
    slug: "meraj",
    name: "Meraj Couture",
    client: "Meraj Couture",
    year: "2023", // TODO: confirm
    platform: "Magento 2",
    category: "Fashion eCommerce",
    role: "Magento Developer",
    // url: "", // TODO: live store URL
    image: "/projects/meraj.webp",
    tone: { bg: "#2a1a14", fg: "#f6ece2" },
    summary:
      "A couture label's Magento 2 store — brand-led theme, tailored checkout and API work behind the scenes.",
    brief:
      "A haute-couture brand needed a store that felt as considered as its runway — collections, gallery, appointments and wholesale — without forking the platform.",
    approach:
      "Layered a custom theme and checkout steps on top of Magento with override-free customisation, so upgrades stay safe, plus API endpoints for the brand's external tooling.",
    highlights: [
      "Brand-led custom Magento theme",
      "Collections, gallery and appointment pages",
      "Tailored checkout steps",
      "API endpoints for external tooling",
    ],
    stack: [
      { group: "Commerce", items: ["Magento 2", "PHP", "MySQL"] },
      { group: "Frontend", items: ["Tailwind CSS", "JavaScript"] },
    ],
  },
];

export const journey = [
  {
    period: "2022 — Now",
    title: "Web Developer", // TODO: exact job title
    place: "Technodeft",
    kind: "Work",
    text: "Joined after training and never stopped shipping. Magento 2 storefronts and AEM pages for global brands — most of my time today goes into the Dell store.",
    tags: ["Magento 2", "AEM", "PHP", "Tailwind CSS"],
  },
  {
    period: "2021 — May 2022",
    title: "PHP Web Development",
    place: "IMAX, Chandigarh",
    kind: "Training",
    text: "A hands-on PHP and web development programme — PHP, MySQL, JavaScript and building real projects end to end.",
    tags: ["PHP", "MySQL", "JavaScript"],
  },
  {
    period: "2018 — 2021",
    title: "Bachelor of Computer Applications",
    place: "BCA", // TODO: college / university name
    kind: "Education",
    text: "Programming fundamentals, databases and web basics — where the curiosity for building things on the web started.",
    tags: ["C / C++", "DBMS", "Web basics"],
  },
];

export const services = [
  {
    no: "01",
    title: "Magento 2 storefronts",
    text: "Themes, custom modules, checkout flows and GraphQL — built the Magento way, so upgrades stay painless.",
    tags: ["Magento 2", "PHP", "GraphQL", "MySQL"],
  },
  {
    no: "02",
    title: "AEM pages & components",
    text: "Reusable Adobe Experience Manager components and campaign sections that content teams can assemble without a developer.",
    tags: ["AEM", "HTML5", "JavaScript"],
  },
  {
    no: "03",
    title: "Fast, clean frontends",
    text: "Tailwind CSS design systems, Alpine.js interactivity and performance passes that make catalogs feel instant.",
    tags: ["Tailwind CSS", "Alpine.js", "Next.js"],
  },
];

// TODO: remove anything Abhishek hasn't actually used — every item shows on the site and the CV.
export const skills = [
  { group: "Languages", items: ["PHP", "JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3", "SQL", "GraphQL", "Liquid (Shopify)", "LESS", "SCSS", "HTL (AEM)", "JSON / XML"] },
  { group: "eCommerce & CMS", items: ["Magento 2", "Adobe Commerce", "Shopify", "WordPress", "WooCommerce", "Adobe Experience Manager", "Custom modules", "Checkout"] },
  { group: "Backend frameworks", items: ["Laravel", "Node.js", "Express.js", "Django", "Magento 2 framework", "REST APIs", "GraphQL APIs", "Composer"] },
  { group: "Frontend frameworks", items: ["React", "Next.js", "Alpine.js", "Knockout.js", "jQuery", "RequireJS"] },
  { group: "AI & LLM", items: ["LLM integrations", "RAG pipelines", "Prompt engineering", "Embeddings & vector search", "OpenAI / Claude APIs", "AI chatbots"] },
  { group: "Styling & UI", items: ["Tailwind CSS", "Bootstrap", "Responsive design", "Figma to code"] },
  { group: "Motion & 3D", items: ["GSAP + ScrollTrigger", "Framer Motion", "Lenis", "Three.js / R3F"] },
  { group: "Databases & search", items: ["MySQL", "MariaDB", "Elasticsearch / OpenSearch", "Redis"] },
  { group: "Tools & DevOps", items: ["Git", "GitHub", "Bitbucket", "npm", "Docker", "Postman", "Jira", "Vercel", "VS Code"] },
];

export const principles = [
  { title: "Checkout is sacred", text: "Every extra field or second of load is a lost order. I treat the path to 'Place order' as the most important code in the store." },
  { title: "Extend, don't hack", text: "Plugins, observers and themes over core edits — the store should still upgrade cleanly next year." },
  { title: "Same pixels as the design", text: "Components match the Figma, on every breakpoint, the first time QA opens them." },
  { title: "Ship every week", text: "Big brands don't pause. Small, safe releases beat one heroic launch." },
];

export const nav = [
  { href: "/", label: "Home", no: "01" },
  { href: "/work", label: "Work", no: "02" },
  { href: "/about", label: "About", no: "03" },
  { href: "/resume", label: "Résumé", no: "04" },
  { href: "/contact", label: "Contact", no: "05" },
];
