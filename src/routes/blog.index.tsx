import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Insights from GenDigify" },
      { name: "description", content: "Articles, tutorials and case studies on web development, design, e-commerce and SEO from the GenDigify team." },
      { property: "og:title", content: "Blog — GenDigify" },
      { property: "og:description", content: "Articles, tutorials and case studies on modern web development." },
      { property: "og:image", content: blog1 },
      { property: "og:image:alt", content: "GenDigify blog — web development insights" },
      { name: "twitter:image", content: blog1 },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    img: blog3,
    title: "Technical SEO in 2026: A Practical Checklist",
    category: "SEO",
    date: "May 10, 2026",
    read: "12 min",
    excerpt: "Crawl budget, structured data, CWV, JS rendering, and privacy—what to audit this quarter.",
    to: "/blog/technical-seo-checklist-2026",
  },
  {
    img: blog1,
    title: "Choosing Between Shopify and Custom E-commerce",
    category: "E-commerce",
    date: "May 8, 2026",
    read: "9 min",
    excerpt: "When the platform helps you and when a custom build pays off—plus the headless middle path.",
    to: "/blog/shopify-vs-custom-ecommerce",
  },
  {
    img: blog2,
    title: "Why Page Speed Still Matters (and How to Win)",
    category: "Performance",
    date: "May 6, 2026",
    read: "7 min",
    excerpt: "Core Web Vitals, images, third parties, CDNs, and a checklist you can run this week.",
    to: "/blog/page-speed-matters-how-to-win",
  },
  {
    img: blog3,
    title: "Headless WordPress: When It Actually Makes Sense",
    category: "WordPress",
    date: "May 4, 2026",
    read: "9 min",
    excerpt: "Omnichannel, performance, previews, plugins—and when to stay monolith or go hybrid.",
    to: "/blog/headless-wordpress-when-it-makes-sense",
  },
  {
    img: blog1,
    title: "10 Modern Web Development Trends to Watch in 2026",
    category: "Development",
    date: "Apr 18, 2026",
    read: "6 min",
    excerpt: "From edge-rendered apps to AI-assisted dev workflows — here's what's shaping the web.",
    to: "/blog/modern-web-development-trends-2026",
  },
  {
    img: blog2,
    title: "How to Increase E-commerce Conversions by 40%",
    category: "E-commerce",
    date: "Apr 12, 2026",
    read: "8 min",
    excerpt: "A breakdown of the UX, copy and trust signals that move the needle on revenue.",
    to: "/blog/increase-ecommerce-conversions-by-40",
  },
];

function BlogPage() {
  return (
    <>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Blog</span>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">
            Insights, ideas & <span className="text-gradient">how-tos</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Practical articles on web development, design, e-commerce and growth — written by our team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.to} className="h-full">
              <Link
                to={p.to}
                aria-label={p.title}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="aspect-[16/10] shrink-0 overflow-hidden">
                  <img
                    src={p.img}
                    alt=""
                    width={1024}
                    height={704}
                    loading="lazy"
                    className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{p.category}</span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground transition-smooth group-hover:text-primary">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden /> {p.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden /> {p.read}
                    </span>
                  </div>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-glow"
          >
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
