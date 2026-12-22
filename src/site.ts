/**
 * Single source of truth for personal details, links, expertise, and writing.
 * Edit this file to personalize the portfolio without touching component markup.
 */
export const SITE = {
  name: "Mohammed Ahetasham Uddin",
  shortName: "Ahetasham Uddin",
  title: "Mohammed Ahetasham Uddin | Client Relations & Digital Growth",
  tagline: "Client Relations & Digital Growth",
  role: "Client Relations Associate at F9XR Team",
  description:
    "Mohammed Ahetasham Uddin is a Client Relations Associate at F9XR Team, helping businesses turn digital presence into measurable growth through AI-powered web design, intelligent content workflows, and local SEO systems.",
  keywords: [
    "Mohammed Ahetasham Uddin",
    "Ahetasham Uddin",
    "Client Relations Associate",
    "F9XR Team",
    "Digital Growth",
    "Local SEO",
    "Search Engine Optimization",
    "AI-powered web design",
    "Content Workflows",
    "Strategic Marketing",
    "Financial Markets",
    "ACCA",
  ],
  url: "https://mdahetasham.github.io/",
  ogImage: "https://mdahetasham.github.io/og.image.png",
  ogImageAlt:
    "Mohammed Ahetasham Uddin — Client Relations Associate at F9XR Team",
  locale: "en_US",
  email: "ahetashamuddin@gmail.com",
  location: "Hyderabad, India",
  employer: {
    name: "F9XR Team",
    url: "https://f9xr.org/",
  },
  education: [
    {
      degree: "B.Com (Hons), Bachelor of Commerce",
      school: "GITAM University",
    },
    {
      degree: "ACCA Qualification (Active Candidate)",
      school: "Association of Chartered Certified Accountants",
    },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/ahetasham-uddin-4b9797295",
    instagram: "https://www.instagram.com/ahetasham_",
    articles: "https://f9xr.org/articles/authors/ahetasham/",
  },
  expertise: [
    "Client Relations",
    "Local SEO",
    "AI-Powered Web Design",
    "Content Workflows",
    "Strategic Marketing",
    "Digital Marketing",
    "Financial Markets",
    "Search Engine Optimization",
  ],
  skills: [
    {
      category: "Client Relations & Growth",
      icon: "clients" as const,
      items: [
        "Client onboarding, communication & long-term relationships",
        "Translating business goals into measurable digital growth",
        "Clear reporting and commercially grounded recommendations",
      ],
    },
    {
      category: "SEO & Digital Marketing",
      icon: "seo" as const,
      items: [
        "Local SEO systems that reach the right customers",
        "Search Engine Optimization & technical SEO research",
        "Google Ads, GA4 and channel prioritization",
      ],
    },
    {
      category: "AI Content & Web",
      icon: "ai" as const,
      items: [
        "AI-powered web design & intelligent content workflows",
        "WordPress, ChatGPT and Claude workflows for businesses",
        "Turning complex technical updates into actionable guides",
      ],
    },
    {
      category: "Finance & Strategy",
      icon: "finance" as const,
      items: [
        "Financial markets and market-aware marketing strategy",
        "B.Com (Hons), GITAM University",
        "Active ACCA candidate (Association of Chartered Certified Accountants)",
      ],
    },
  ],
  articles: [
    {
      title: "United Airlines AI Agents Must Ask First",
      date: "2026-11-15",
      category: "AI & Search",
      excerpt:
        "Why AI agents need explicit permission before acting — and what that means for search indexing.",
      url: "https://f9xr.org/articles/2026/11/15/united-airlines-ai-agents-ask-permission-search-indexing.html",
    },
    {
      title: "Google November 2026 Core Update: Don't Panic, Do This",
      date: "2026-11-12",
      category: "SEO",
      excerpt:
        "A practical, numbers-driven response plan for site owners navigating Google's core update.",
      url: "https://f9xr.org/articles/2026/11/12/google-november-2026-core-update-what-changed-recover.html",
    },
    {
      title: "Claim Your Business on ChatGPT: 2026 Guide",
      date: "2026-11-11",
      category: "Local SEO",
      excerpt:
        "Step-by-step guidance on making your business discoverable in AI-powered search.",
      url: "https://f9xr.org/articles/2026/11/11/how-to-claim-business-on-chatgpt-step-by-step.html",
    },
    {
      title: "Robots.txt: Google Says Keep It Beautifully Boring",
      date: "2026-10-23",
      category: "Technical SEO",
      excerpt:
        "What Google's latest robots.txt guidance actually asks site owners to do.",
      url: "https://f9xr.org/articles/2026/10/23/google-robots-txt-video-what-site-owners-should-know.html",
    },
  ],
} as const;

export type SkillCategory = (typeof SITE.skills)[number];
