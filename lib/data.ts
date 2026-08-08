export type Category = {
  name: string;
  blurb: string;
  icon: string;
  jobs: string;
  image: string;
};

export const categories: Category[] = [
  { name: "Home Repairs", blurb: "Fixes, fitting, general maintenance", icon: "Wrench", jobs: "3.2k live", image: "https://picsum.photos/seed/home-repairs/600/500" },
  { name: "Cladding", blurb: "Exterior panels & facades", icon: "Building2", jobs: "1.1k live", image: "https://picsum.photos/seed/cladding-facade/600/500" },
  { name: "Digital Template & Measurement Service", blurb: "Laser precision measuring", icon: "ScanLine", jobs: "640 live", image: "https://picsum.photos/seed/digital-template/600/500" },
  { name: "Flooring", blurb: "Wood, tile, stone & vinyl", icon: "LayoutGrid", jobs: "2.4k live", image: "https://picsum.photos/seed/flooring-wood/600/500" },
  { name: "Fire Place Surrounds", blurb: "Stone, marble & bespoke mantels", icon: "Flame", jobs: "480 live", image: "https://picsum.photos/seed/fireplace-surround/600/500" },
  { name: "Driveways", blurb: "Paving, resin & block driveways", icon: "Route", jobs: "1.6k live", image: "https://picsum.photos/seed/driveway-paving/600/500" },
  { name: "Kitchen Installation", blurb: "Full fitted kitchen builds", icon: "ChefHat", jobs: "3.2k live", image: "https://picsum.photos/seed/kitchen-install/600/500" },
  { name: "Dry Stone Walling", blurb: "Traditional stone boundary walls", icon: "Mountain", jobs: "310 live", image: "https://picsum.photos/seed/dry-stone-wall/600/500" },
];

export type Professional = {
  name: string;
  initials: string;
  trade: string;
  location: string;
  rating: number;
  reviews: number;
  jobsDone: number;
  verified: boolean;
  accent: "brass" | "teal";
  image: string;
};

export const professionals: Professional[] = [
  { name: "Rowan & Grain Joinery", initials: "RG", trade: "Bespoke Joinery", location: "Leeds", rating: 4.9, reviews: 214, jobsDone: 340, verified: true, accent: "brass", image: "https://picsum.photos/seed/pro-rowan/300/300" },
  { name: "Lloyd Wilkinson", initials: "LW", trade: "Electrical Contractor", location: "Manchester", rating: 4.8, reviews: 168, jobsDone: 275, verified: true, accent: "teal", image: "https://picsum.photos/seed/pro-lloyd/300/300" },
  { name: "Mahmood Darr", initials: "MD", trade: "Bathroom Fitting", location: "Birmingham", rating: 4.7, reviews: 132, jobsDone: 190, verified: true, accent: "brass", image: "https://picsum.photos/seed/pro-mahmood/300/300" },
  { name: "Driss El Aissati", initials: "DE", trade: "Stone & Masonry", location: "Bristol", rating: 5.0, reviews: 96, jobsDone: 141, verified: true, accent: "teal", image: "https://picsum.photos/seed/pro-driss/300/300" },
  { name: "Lewis Dawson", initials: "LD", trade: "Roofing Specialist", location: "Cambridge", rating: 4.6, reviews: 88, jobsDone: 122, verified: true, accent: "brass", image: "https://picsum.photos/seed/pro-lewis/300/300" },
  { name: "Eleanor Pena", initials: "EP", trade: "Landscape Design", location: "London", rating: 4.9, reviews: 176, jobsDone: 208, verified: true, accent: "teal", image: "https://picsum.photos/seed/pro-eleanor/300/300" },
];

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Describe the project",
    description:
      "Add scope, photos, budget range and timeline. The more detail you give, the sharper the proposals you get back.",
  },
  {
    index: "02",
    title: "Receive matched proposals",
    description:
      "Verified tradespeople local to you review the brief and send tailored quotes, usually within a day.",
  },
  {
    index: "03",
    title: "Compare and vet",
    description:
      "Check credentials, past work, and real reviews side by side. Message directly to settle the details.",
  },
  {
    index: "04",
    title: "Work and pay in stages",
    description:
      "Funds release automatically as agreed milestones are signed off, so both sides stay protected.",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 214000, suffix: "+", label: "Verified tradespeople" },
  { value: 11400, suffix: "", label: "Monthly active projects" },
  { value: 98, suffix: "%", label: "Milestone payments on time" },
  { value: 4.8, suffix: "/5", label: "Average project rating" },
];

export type Project = {
  title: string;
  category: string;
  location: string;
  budget: string;
  status: string;
  gradient: string;
  image: string;
};

export const projects: Project[] = [
  { title: "Steel Grey Granite BBQ Worktop", category: "Natural Stone Installation", location: "Surrey", budget: "Flexible", status: "Active", gradient: "from-slate-500 to-slate-700", image: "https://picsum.photos/seed/granite-grey/500/400" },
  { title: "Brazilian Black Slate Vanity Top", category: "Natural Stone Installation", location: "Berkshire", budget: "Flexible", status: "Active", gradient: "from-zinc-600 to-zinc-800", image: "https://picsum.photos/seed/slate-vanity/500/400" },
  { title: "Bespoke Black & White Granite", category: "Natural Stone Installation", location: "Derbyshire", budget: "Flexible", status: "Active", gradient: "from-neutral-700 to-black", image: "https://picsum.photos/seed/granite-bw/500/400" },
  { title: "Premium Natural Stone Installation", category: "Natural Stone Installation", location: "Manchester", budget: "Flexible", status: "Active", gradient: "from-amber-200 to-amber-400", image: "https://picsum.photos/seed/stone-premium/500/400" },
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  trade?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Excellent from start to finish. The quartz worktop quality was outstanding and the fitting team left the kitchen spotless. I had three solid quotes within a day of posting.",
    name: "Athikur Rahman",
    location: "Birmingham",
  },
  {
    quote:
      "We hit a hiccup with a delivery, and the support team chased it down before I even had to ask. That's the part you don't see advertised but it's why I'd use it again.",
    name: "B.S. Uberai",
    location: "London",
  },
  {
    quote:
      "Very responsive, huge range of trades listed, and the milestone payments meant I never had to hand over a deposit blind. Genuinely changed how I hire for the house.",
    name: "James Okafor",
    location: "Leeds",
  },
  {
    quote:
      "Quick turnaround and the finish on the worktops looks better than the showroom sample. Communication with the tradesperson was easy through the dashboard.",
    name: "Ricardo Marcella",
    location: "Manchester",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  gradient: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "budgeting-kitchen-extension-2026",
    title: "How to budget for a kitchen extension in 2026",
    excerpt: "A realistic breakdown of material costs, labour rates, and the hidden line items homeowners forget.",
    category: "Budgeting",
    readTime: "6 min read",
    date: "14 Jul 2026",
    gradient: "from-amber-300 to-amber-500",
    image: "https://picsum.photos/seed/blog-budgeting/800/900",
  },
  {
    slug: "questions-before-hiring-electrician",
    title: "Seven questions to ask before hiring an electrician",
    excerpt: "Certification, insurance, and warranty questions that separate a safe rewire from a costly mistake.",
    category: "Hiring Guide",
    readTime: "4 min read",
    date: "02 Jul 2026",
    gradient: "from-blue-500 to-navy",
    image: "https://picsum.photos/seed/blog-electrician/500/400",
  },
  {
    slug: "reading-trader-profiles",
    title: "Reading a trader's profile like a professional",
    excerpt: "What ratings, job history, and response times actually tell you about who you're hiring.",
    category: "Platform Tips",
    readTime: "5 min read",
    date: "21 Jun 2026",
    gradient: "from-zinc-600 to-zinc-800",
    image: "https://picsum.photos/seed/blog-profiles/500/400",
  },
  {
    slug: "loft-conversion-or-extension",
    title: "Loft conversion or extension: which adds more value?",
    excerpt: "Comparing cost-per-square-foot and resale impact across two of the most requested project types.",
    category: "Home Value",
    readTime: "7 min read",
    date: "09 Jun 2026",
    gradient: "from-neutral-700 to-black",
    image: "https://picsum.photos/seed/blog-loft/500/400",
  },
  {
    slug: "stone-offcut-buying-guide",
    title: "The homeowner's guide to buying stone offcuts",
    excerpt: "How to size, inspect, and negotiate on remnant slabs before they hit the skip.",
    category: "Stone & Masonry",
    readTime: "5 min read",
    date: "28 May 2026",
    gradient: "from-amber-200 to-amber-400",
    image: "https://picsum.photos/seed/blog-stone/500/400",
  },
  {
    slug: "milestone-payments-explained",
    title: "Milestone payments, explained in plain English",
    excerpt: "What gets released when, and how disputes are resolved if a stage goes wrong.",
    category: "Platform Tips",
    readTime: "3 min read",
    date: "16 May 2026",
    gradient: "from-slate-500 to-slate-700",
    image: "https://picsum.photos/seed/blog-milestones/500/400",
  },
];
