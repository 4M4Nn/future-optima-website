export type InterestTag =
  | "coding"
  | "analytics"
  | "ai"
  | "security"
  | "testing"
  | "hardware"
  | "business";

export type CodingComfort = "love" | "neutral" | "avoid";

export type CodingLevel = "none" | "light" | "moderate" | "heavy";

export interface InterestOption {
  id: InterestTag;
  label: string;
  helper: string;
}

export const interestOptions: InterestOption[] = [
  { id: "coding", label: "Writing Code & Building Apps", helper: "Web apps, software, hands-on programming" },
  { id: "analytics", label: "Data & Analytics", helper: "Spreadsheets, dashboards, finding patterns in numbers" },
  { id: "ai", label: "AI, Automation & Agents", helper: "AI tools, machine learning, automating work" },
  { id: "security", label: "Cybersecurity & Defense", helper: "Hacking, protecting systems, investigations" },
  { id: "testing", label: "Quality & Testing", helper: "Breaking things on purpose, structured problem-solving" },
  { id: "hardware", label: "Robotics & Hardware", helper: "Physical devices, sensors, IoT, robots" },
  { id: "business", label: "Business & Strategy", helper: "Decisions, reporting, working with stakeholders" },
];

export const codingComfortOptions: { id: CodingComfort; label: string }[] = [
  { id: "love", label: "I enjoy coding and want more of it" },
  { id: "neutral", label: "I'm okay learning some coding if needed" },
  { id: "avoid", label: "I'd rather avoid heavy coding" },
];

export interface CourseFinderProfile {
  slug: string;
  tags: InterestTag[];
  codingLevel: CodingLevel;
  whyGood: string;
  whyLowCoding?: string;
}

export const courseFinderProfiles: CourseFinderProfile[] = [
  {
    slug: "fde-professional-forward-deployed-engineering",
    tags: ["coding", "ai", "business"],
    codingLevel: "heavy",
    whyGood: "A 6-month fast track to becoming a Forward Deployed Engineer — full-stack, RAG, agents and production deployment, with 5 deployed projects. Best if you already know some programming.",
  },
  {
    slug: "fde-advanced-forward-deployed-engineering",
    tags: ["coding", "ai", "business"],
    codingLevel: "heavy",
    whyGood: "Our 12-month FDE flagship — starts from zero programming and takes you to shipping enterprise AI products for real clients.",
  },
  {
    slug: "python-full-stack-with-ai",
    tags: ["coding", "ai"],
    codingLevel: "heavy",
    whyGood: "You'll spend most of your time writing real Python and building AI-integrated web apps end to end.",
  },
  {
    slug: "mern-stack-development",
    tags: ["coding", "ai"],
    codingLevel: "heavy",
    whyGood: "A hands-on, code-first path if you want to become a strong JavaScript full-stack developer who can also ship AI agent features.",
  },
  {
    slug: "data-science-with-ai",
    tags: ["analytics", "ai", "coding"],
    codingLevel: "moderate",
    whyGood: "Blends analytics and AI model-building — real coding, but framed around data and decisions, not app-building.",
    whyLowCoding: "Python is taught gradually and is always applied to data, not abstract programming exercises.",
  },
  {
    slug: "ai-powered-data-analytics",
    tags: ["analytics", "business"],
    codingLevel: "light",
    whyGood: "Built for analytics and business thinking first — Excel, SQL and Power BI lead, with only light Python.",
    whyLowCoding: "This is our most coding-light analytics track — ideal if you want data and AI insight without heavy programming.",
  },
  {
    slug: "cybersecurity-red-team-soc-analyst",
    tags: ["security"],
    codingLevel: "light",
    whyGood: "Focused on networks, systems and defense skills — scripting is used as a tool, not the main focus.",
  },
  {
    slug: "ai-engineering-automation",
    tags: ["ai", "coding", "business"],
    codingLevel: "moderate",
    whyGood: "Built for AI-driven automation of real business workflows — practical AI engineering with clear business impact.",
  },
  {
    slug: "ai-robotics-edge-ai-engineering",
    tags: ["hardware", "ai"],
    codingLevel: "moderate",
    whyGood: "Ideal if you're drawn to physical devices and robotics as much as software — hands-on hardware lab work.",
  },
  {
    slug: "agentic-ai-development",
    tags: ["ai", "coding"],
    codingLevel: "moderate",
    whyGood: "A focused, cutting-edge path into building autonomous AI agents — great if AI itself is your main interest.",
  },
  {
    slug: "advanced-diploma-ai-systems-engineering",
    tags: ["ai", "coding", "analytics", "business"],
    codingLevel: "moderate",
    whyGood: "Our flagship 1-year program — the right pick if you're serious about a deep, well-rounded AI career and can commit a full year.",
  },
  {
    slug: "certified-soc-analyst",
    tags: ["security", "testing"],
    codingLevel: "none",
    whyGood: "One of the most accessible cybersecurity entry points — real SIEM tools and incident response, no coding required.",
    whyLowCoding: "No programming needed at all — this is a monitoring, detection and process-driven role.",
  },
  {
    slug: "certified-ethical-hacking",
    tags: ["security", "testing"],
    codingLevel: "light",
    whyGood: "A broad, hands-on offensive-security foundation — good if you want to think like an attacker before specializing.",
  },
  {
    slug: "certified-penetration-testing",
    tags: ["security"],
    codingLevel: "moderate",
    whyGood: "A fast, focused 1-month credential if you already have some networking basics and want a genuine pentest specialization.",
  },
  {
    slug: "web-bug-hunter",
    tags: ["security", "testing", "coding", "business"],
    codingLevel: "light",
    whyGood: "A focused path into web vulnerability hunting with a real freelance/bounty income angle alongside job roles.",
    whyLowCoding: "Manual testing judgment matters more than heavy programming — light web knowledge is enough to start.",
  },
  {
    slug: "ai-website-development",
    tags: ["coding", "business", "ai"],
    codingLevel: "light",
    whyGood: "The fastest path to a real, sellable skill — build and launch websites with AI tools and start freelancing in just 2 weeks.",
    whyLowCoding: "AI tools handle most of the heavy coding — you focus on customizing, launching and finding clients.",
  },
];
