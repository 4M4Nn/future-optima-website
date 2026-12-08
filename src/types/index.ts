export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export type CourseCategory =
  | "Full-Stack Development"
  | "Data & AI"
  | "Security & Testing"
  | "Cloud & DevOps"
  | "Advanced Diploma"
  | "Forward Deployed Engineering";

export interface Course {
  slug: string;
  category: CourseCategory;
  name: string;
  shortName: string;
  tagline: string;
  heroImage: string;
  duration: string;
  mode: string;
  level: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  overview: string[];
  highlights: string[];
  modules: CourseModule[];
  tools: string[];
  eligibility: string;
  careerRoles: string[];
  faqs: CourseFaq[];
  featured?: boolean;
  /** Short marketing badge shown on the course card, e.g. "Most Placed", "New · 2 Weeks" */
  badge?: string;
  /** Overrides the default "100% Placement Support" pill */
  placementLabel?: string;
  /** Disclosed program fee, for courses with a published fixed price — used in Course schema `offers` */
  fee?: { amount: number; currency: string };
  /** Published fee breakdown shown on the course page (INR) */
  feeDisplay?: { original: number; current: number; introductory: number };
  /** Class schedule, e.g. "3 days/week · 2 hrs/class" */
  schedule?: string;
  /** Portfolio projects students build and deploy */
  projects?: string[];
  /** "Choose this if you…" points */
  idealFor?: string[];
}



export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  keywords: string[];
  coverImage: string;
  body: BlogBlock[];
  faqs?: CourseFaq[];
  relatedCourseSlug?: string;
  /** Optional CTA to a non-course page (e.g. the corporate training page) */
  relatedPage?: { label: string; title: string; description: string; href: string };
}

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export interface PlacementRecord {
  name: string;
  course: string;
  company: string;
  role: string;
  college?: string;
}

export interface HiringPartner {
  name: string;
  type: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NewsPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  body: BlogBlock[];
  /** Pin this post at the top of the news listing with a highlight badge */
  featured?: boolean;
  /** Label shown on the featured badge, e.g. "Corporate Training" */
  featuredLabel?: string;
}

export interface GoogleReview {
  name: string;
  quote: string;
  rating: number;
  timeAgo: string;
}

export interface JobOpening {
  slug: string;
  title: string;
  type: string;
  experience: string;
  location: string;
  postedAt: string;
  skills: string[];
  responsibilities: string[];
}
