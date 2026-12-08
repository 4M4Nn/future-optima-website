import { courses } from "@/lib/data/courses";
import { blogPosts } from "@/lib/data/blog";
import { generalFaqs } from "@/lib/data/faqs";
import { siteConfig } from "@/lib/data/site";
import { formatInr } from "@/lib/utils";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org) — a plain-text map of the site for AI
// answer engines. Generated from the same data files as the pages so it
// never drifts from what the site actually says.
export function GET() {
  const url = siteConfig.url;

  const courseLines = courses
    .map((c) => {
      const fee = c.feeDisplay
        ? ` Fee: ${formatInr(c.feeDisplay.current)} (regular ${formatInr(c.feeDisplay.original)}, introductory ${formatInr(c.feeDisplay.introductory)}).`
        : "";
      return `- [${c.name}](${url}/courses/${c.slug}): ${c.duration}, ${c.mode}.${fee} ${c.metaDescription}`;
    })
    .join("\n");

  const recentPosts = [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 40)
    .map((p) => `- [${p.title}](${url}/blog/${p.slug}): ${p.metaDescription}`)
    .join("\n");

  const faqLines = generalFaqs
    .slice(0, 25)
    .map((f) => `### ${f.question}\n${f.answer}`)
    .join("\n\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.description}

- Address: ${siteConfig.address.full}
- Phone: ${siteConfig.phones.map((p) => `+91 ${p}`).join(", ")}
- Email: ${siteConfig.email}
- Founded: ${siteConfig.foundingYear}
- Almost every course is open to Plus Two (12th) students and graduates from any stream; the FDE – Professional Course is designed for graduates and final-year students with basic programming knowledge.

## Key pages

- [Courses](${url}/courses): every course with duration, mode, modules and eligibility
- [Placements](${url}/placements): placement support and placed students
- [Corporate Training](${url}/corporate-training): on-site and online training for companies in Kochi and Kerala
- [Internships](${url}/internships): internship domains and how to apply
- [FAQ](${url}/faq): answers to common admission, course and placement questions
- [Contact](${url}/contact): phone, WhatsApp, email and campus location

## Courses

${courseLines}

## Recent guides

${recentPosts}

- [All guides](${url}/blog)

## Frequently asked questions

${faqLines}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
