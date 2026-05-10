import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import wpImg from "@/assets/service-wordpress.jpg";

export const Route = createFileRoute("/blog/headless-wordpress-when-it-makes-sense")({
  head: () => ({
    meta: [
      { title: "Headless WordPress: When It Actually Makes Sense — GenDigify" },
      {
        name: "description",
        content:
          "When decoupling WordPress from the front end pays off—and when it is overkill. Omnichannel, performance, team skills, previews, and hybrid options.",
      },
      { property: "og:title", content: "Headless WordPress: When It Actually Makes Sense" },
      { property: "og:description", content: "A clear decision guide: monolith vs headless vs hybrid WordPress architectures." },
      { property: "og:image", content: wpImg },
      { name: "twitter:image", content: wpImg },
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
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">WordPress</span>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
          Headless WordPress: when it actually makes sense (and when it is overkill)
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> May 4, 2026
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" /> 9 min read
          </span>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl">
        <img src={wpImg} alt="Headless WordPress architecture" width={1024} height={768} className="w-full object-cover" />
      </div>

      <div className="prose prose-lg mt-10 max-w-none text-foreground">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Ask ten developers about headless WordPress and you will hear ten strong opinions. The truth is: <strong>both sides are partly right.</strong>
        </p>
        <p className="mt-4 leading-relaxed">
          Headless is powerful—but it is <strong>not a default upgrade</strong>. Decouple for clear reasons, or you will burn budget and editor goodwill.
        </p>

        <h2 className="mt-10 text-2xl font-bold">The 30-second refresher: what is headless?</h2>
        <p className="mt-3 leading-relaxed">
          In a traditional (monolith) WordPress site, WordPress stores content <em>and</em> renders HTML. In a headless setup, WordPress is primarily the <strong>content API</strong>; the front end is a modern framework (Next.js, Nuxt, Gatsby, etc.) that fetches data and renders routes.
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>The trade-off:</strong> you often lose one-click visual previews and drag-and-drop page builders on the public site—but you can gain speed, component-driven UX, and multi-channel distribution from one content model.
        </p>

        <h2 className="mt-10 text-2xl font-bold">When headless makes sense</h2>

        <h3 className="mt-8 text-xl font-semibold">1. True omnichannel distribution</h3>
        <p className="mt-3 leading-relaxed">
          You must serve web, mobile apps, kiosks, or partner surfaces from the <strong>same editorial source</strong>. A single well-designed API is simpler than bespoke export pipelines per channel.
        </p>

        <h3 className="mt-8 text-xl font-semibold">2. Your editorial team can live in structured content</h3>
        <p className="mt-3 leading-relaxed">
          Headless often pushes editors toward fields and blocks rather than free-form WYSIWYG page painting. That works when the team values <strong>repeatable templates</strong> and governance over ad-hoc layouts.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>Works:</strong> disciplined templates, component libraries, and a “content model first” mindset.
          </li>
          <li>
            <strong>Painful:</strong> marketing needs hourly layout experiments without developers—stay on the block editor in a monolith or hybrid.
          </li>
        </ul>

        <h3 className="mt-8 text-xl font-semibold">3. Performance is a competitive advantage</h3>
        <p className="mt-3 leading-relaxed">
          Publishers, commerce, and dashboards that spike on traffic benefit from static or server-rendered front ends backed by APIs—especially when you can cache aggressively at the edge.
        </p>

        <h3 className="mt-8 text-xl font-semibold">4. Developers already own the roadmap</h3>
        <p className="mt-3 leading-relaxed">
          If your organisation is strong in React/Vue and editors trust engineering to ship UI changes, headless DX can be excellent. If not, you will bottleneck on the same team for every tweak.
        </p>

        <h2 className="mt-10 text-2xl font-bold">When headless is a trap</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>Preview is non-negotiable:</strong> draft previews and workflow are solvable—but they are engineering projects, not a toggle.
          </li>
          <li>
            <strong>Plugin-heavy stacks:</strong> many plugins assume PHP-rendered hooks; headless needs APIs or replacements for forms, SEO injections, and pop-ups.
          </li>
          <li>
            <strong>Daily layout churn:</strong> without Gutenberg on the public site, “move this section” becomes a ticket queue.
          </li>
          <li>
            <strong>Tiny budgets:</strong> you now operate <strong>two systems</strong>—WordPress hosting plus your JS hosting, auth, caching, and monitoring story.
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-bold">The hybrid sweet spot</h2>
        <p className="mt-3 leading-relaxed">
          You rarely need a big-bang rewrite on day one. <strong>WPGraphQL + selective Next routes</strong>, or progressively headless sections (blog, docs, landing pages) while keeping classic templates elsewhere, can de-risk adoption.
        </p>
        <p className="mt-3 leading-relaxed">
          Modern WordPress also enables <strong>hybrid rendering</strong> patterns—use APIs where they shine, and PHP templates where editorial velocity matters more than millisecond wins.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Three questions before you commit</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-relaxed">
          <li>
            <strong>Do you need the same content on web, app, and other surfaces?</strong> Yes strengthens the headless case.
          </li>
          <li>
            <strong>Can you live without instant visual page building on the public site?</strong> If no—do not go fully headless yet.
          </li>
          <li>
            <strong>Will marketing wait for engineering for small UI changes?</strong> If that is culturally unacceptable, keep monolith strengths.
          </li>
        </ol>

        <blockquote className="mt-8 border-l-4 border-primary pl-4 italic text-muted-foreground">
          Headless WordPress is not automatically better—it is different. Different is only valuable when your requirements match the constraints.
        </blockquote>
      </div>
    </article>
  );
}
