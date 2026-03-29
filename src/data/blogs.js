/**
 * Blog / Articles data
 * ─────────────────────────────────────────────────────────────────────────────
 * To add a new blog post, copy the object below and append it to the array.
 *
 * Fields:
 *  id        — unique number (increment)
 *  title     — article title
 *  subtitle  — one-line description / teaser
 *  date      — publish date string, e.g. "March 2026"
 *  readTime  — e.g. "5 min read"
 *  tags      — string[] — shown as chips (keep to 2-4)
 *  link      — full URL to the published article
 *  platform  — display name of the platform, e.g. "Medium", "Dev.to", "LinkedIn"
 *  featured  — boolean — featured posts get a slightly larger card treatment
 */

export const blogs = [
  {
    id: 1,
    title: "State Management in Flutter: BLoC vs Riverpod — Which Should You Pick?",
    subtitle:
      "A practical breakdown of two of Flutter's most powerful state management solutions, with real-world trade-offs from production experience.",
    date: "February 2026",
    readTime: "8 min read",
    tags: ["Flutter", "BLoC", "Riverpod", "State Management"],
    link: "#",
    platform: "Medium",
    featured: true,
  },
  {
    id: 2,
    title: "Integrating bKash & Nagad Payment Gateways in Flutter",
    subtitle:
      "Step-by-step guide to setting up Bangladeshi mobile payment gateways in a production Flutter app, including sandbox testing and error handling.",
    date: "January 2026",
    readTime: "10 min read",
    tags: ["Flutter", "bKash", "Nagad", "Payments"],
    link: "#",
    platform: "Dev.to",
    featured: false,
  },
  {
    id: 3,
    title: "How I Use AI-Assisted Coding to Ship Flutter Apps 3x Faster",
    subtitle:
      "My personal workflow for leveraging agentic coding, vibe coding, and AI tools to dramatically accelerate mobile app development without sacrificing quality.",
    date: "December 2025",
    readTime: "6 min read",
    tags: ["AI", "Flutter", "Productivity", "Agentic Coding"],
    link: "#",
    platform: "Medium",
    featured: false,
  },
];
