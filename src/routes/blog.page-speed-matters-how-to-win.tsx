import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import blog2 from "@/assets/blog-2.jpg";

export const Route = createFileRoute("/blog/page-speed-matters-how-to-win")({
  head: () => ({
    meta: [
      { title: "Why Page Speed Still Matters (and How to Win) — GenDigify" },
      {
        name: "description",
        content:
          "Speed, Core Web Vitals, images, JavaScript, CDNs, caching, and a practical checklist—why performance still drives trust and conversions.",
      },
      { property: "og:title", content: "Why Page Speed Still Matters (and How to Win)" },
      { property: "og:description", content: "The business case for fast sites and a practical toolkit to measure and fix bottlenecks." },
      { property: "og:image", content: blog2 },
      { name: "twitter:image", content: blog2 },
    ],
  }),
  component: BlogPostPage,
});

function BlogPostPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>

      <header className="mt-6">
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Performance</span>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Why page speed still matters (and how to win)</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> May 6, 2026
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" /> 7 min read
          </span>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl">
        <img src={blog2} alt="Website performance and Core Web Vitals" width={1024} height={704} className="w-full object-cover" />
      </div>

      <div className="prose prose-lg mt-10 max-w-none text-foreground">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Ten-second loads used to be normal. Those days are <em>long</em> gone. In 2026, patience is scarce—and slow sites still quietly tax conversions, SEO, and brand trust.
        </p>
        <p className="mt-4 leading-relaxed">
          Here is why speed remains the king of user experience, and—more importantly—<strong>how to fix it</strong> without boiling the ocean.
        </p>

        <h2 className="mt-10 text-2xl font-bold">The brutal math of a slow second</h2>
        <p className="mt-3 leading-relaxed">Research for years has shown the same shape: as latency rises, outcomes worsen.</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>Conversion:</strong> extra delay correlates with measurable drops in completed purchases—especially on mobile checkout.
          </li>
          <li>
            <strong>Bounce:</strong> probability of abandonment climbs sharply between roughly one and three seconds on many landing pages.
          </li>
          <li>
            <strong>Engagement:</strong> slow first paint means users never see your hero, your proof, or your primary CTA.
          </li>
        </ul>
        <p className="mt-4 leading-relaxed">
          Google encodes this reality in <strong>Core Web Vitals</strong> (LCP, INP, CLS). A slow site does not only annoy people—it competes on unequal footing in search.
        </p>

        <h2 className="mt-10 text-2xl font-bold">The hidden costs you are not seeing</h2>
        <p className="mt-3 leading-relaxed">
          Beyond dashboards, speed shapes <strong>perceived trust</strong>. Stuttery checkout feels insecure; a sluggish blog feels neglected. On mobile—often on variable networks—those signals hit harder than on Wi‑Fi.
        </p>

        <h2 className="mt-10 text-2xl font-bold">How to win: a practical audit toolkit</h2>
        <p className="mt-3 leading-relaxed">Fixing speed rarely requires a PhD today—it requires discipline and the right measurements.</p>

        <h3 className="mt-8 text-xl font-semibold">1. Fix images first</h3>
        <p className="mt-3 leading-relaxed">
          Unoptimised media is still the #1 weight on marketing sites. Use modern formats (WebP/AVIF), right-size dimensions for layout, and lazy-load below-the-fold media.
        </p>

        <h3 className="mt-8 text-xl font-semibold">2. Kill render-blocking JavaScript</h3>
        <p className="mt-3 leading-relaxed">
          Third-party tags multiply. Defer non-critical scripts, load chat and analytics after first interaction where possible, and question every new pixel or tracker.
        </p>

        <h3 className="mt-8 text-xl font-semibold">3. Use a CDN</h3>
        <p className="mt-3 leading-relaxed">
          Serve static assets close to users. Pair CDN caching with sane cache headers so repeat visits feel instant.
        </p>

        <h3 className="mt-8 text-xl font-semibold">4. Leverage browser caching</h3>
        <p className="mt-3 leading-relaxed">
          Logos, fonts, and shared CSS should not re-download on every navigation. Set appropriate cache lifetimes and fingerprint filenames when you ship breaking changes.
        </p>

        <h3 className="mt-8 text-xl font-semibold">5. Test with field data, not guesses</h3>
        <p className="mt-3 leading-relaxed">
          Run <strong>PageSpeed Insights</strong>, <strong>WebPageTest</strong>, or your RUM provider—and prioritise what real users experience, not only green lab scores.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Easy-win checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>Compress and resize images; automate in CI where you can.</li>
          <li>Move to managed hosting that fits your traffic profile—avoid starving PHP/Node workers.</li>
          <li>Remove unused plugins, apps, and tag containers.</li>
          <li>
            Set a <strong>speed budget</strong> (for example: interactive hero under ~2.5s on a mid-tier mobile profile) and block releases that breach it.
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-bold">The bottom line</h2>
        <p className="mt-3 leading-relaxed">
          Great product copy cannot rescue a site that feels broken to load. Speed is part of usability, trust, and growth—<strong>respect your visitors’ time</strong> and the metrics follow.
        </p>
        <p className="mt-4 text-muted-foreground italic">Go run a test on your homepage now—then fix the biggest single bottleneck you find.</p>
      </div>
    </article>
  );
}
