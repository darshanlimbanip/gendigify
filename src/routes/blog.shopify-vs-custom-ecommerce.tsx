import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import blog1 from "@/assets/blog-1.jpg";

export const Route = createFileRoute("/blog/shopify-vs-custom-ecommerce")({
  head: () => ({
    meta: [
      { title: "Choosing Between Shopify and Custom E-commerce  GenDigify" },
      {
        name: "description",
        content:
          "Shopify vs custom builds: time to launch, cost, control, maintenance, and when headless Shopify is the middle path.",
      },
      { property: "og:title", content: "Choosing Between Shopify and Custom E-commerce" },
      { property: "og:description", content: "Which stack wonâ€™t let you down at scaleplatform, custom, or headless?" },
      { property: "og:image", content: blog1 },
      { name: "twitter:image", content: blog1 },
    ],
  }),
  component: BlogPostPage,
});

function BlogPostPage() {
  return (
    <article className="section-body mx-auto max-w-3xl px-6">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>

      <header className="mt-6">
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">E-commerce</span>
        <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
          Shopify vs. custom e-commerce: which one wonâ€™t let you down at scale?
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" /> May 8, 2026
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" /> 9 min read
          </span>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl">
        <img src={blog1} alt="Shopify versus custom e-commerce" width={1024} height={704} className="w-full object-cover" />
      </div>

      <div className="prose prose-lg mt-10 max-w-none text-foreground">
        <p className="text-lg leading-relaxed text-muted-foreground">
          You have a product and an audience. Now the big question: <strong>where should you build your online store?</strong>
        </p>
        <p className="mt-4 leading-relaxed">
          In one corner, <strong>Shopify</strong>the all-in-one platform promising a fast setup. In the other, <strong>custom e-commerce</strong> (Laravel, Django, headless CMS, etc.)tailored to your workflows and margins. Choosing wrong can mean migration costs or lost revenue. Here is a clear way to decide.
        </p>

        <h2 className="mt-10 text-xl font-bold">The 30,000-foot view</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold">Shopify</th>
                <th className="px-4 py-3 font-semibold">Custom build</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 font-medium">Time to launch</td>
                <td className="px-4 py-3 text-muted-foreground">Days</td>
                <td className="px-4 py-3 text-muted-foreground">Months</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Upfront cost</td>
                <td className="px-4 py-3 text-muted-foreground">Lower (subscription)</td>
                <td className="px-4 py-3 text-muted-foreground">Higher (build + ops)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Control</td>
                <td className="px-4 py-3 text-muted-foreground">Moderate</td>
                <td className="px-4 py-3 text-muted-foreground">Total</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Maintenance</td>
                <td className="px-4 py-3 text-muted-foreground">Platform-led</td>
                <td className="px-4 py-3 text-muted-foreground">You own it</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Scalability</td>
                <td className="px-4 py-3 text-muted-foreground">High (with apps)</td>
                <td className="px-4 py-3 text-muted-foreground">Flexible / unbounded</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-xl font-bold">When Shopify is the smart choice</h2>
        <p className="mt-3 leading-relaxed">Shopify powers millions of stores. For many founders, it is the rational default.</p>

        <h3 className="mt-8 text-lg font-semibold">1. You want to test productâ€“market fit, not a codebase</h3>
        <p className="mt-3 leading-relaxed">
          If you have not validated demand yet, custom development is a financial trap. Shopify lets you launch a credible storefront quickly, run ads and email flows, and learn what sellswithout hiring a platform team on day one.
        </p>

        <h3 className="mt-8 text-lg font-semibold">2. You do not want to own server chores</h3>
        <p className="mt-3 leading-relaxed">
          Custom stacks mean patches, SSL, PCI scope, and hosting decisions. Shopify keeps the operational surface smaller so you can focus on merchandising and acquisition.
        </p>

        <h3 className="mt-8 text-lg font-semibold">3. You need an ecosystem of apps</h3>
        <p className="mt-3 leading-relaxed">
          Loyalty, subscriptions, bundles, reviewsShopifyâ€™s App Store covers common patterns. Rebuilding each integration custom costs weeks per feature.
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>Best for:</strong> dropshippers, boutiques, first-time founders, and most brands under roughly <strong>$2M/year</strong> who share standard checkout expectations.
        </p>

        <h2 className="mt-10 text-xl font-bold">When custom e-commerce is worth the investment</h2>
        <p className="mt-3 leading-relaxed">
          Custom does not mean â€œbetterâ€it means <strong>specific</strong>. Go custom when off-the-shelf limits are blocking revenue or margin.
        </p>

        <h3 className="mt-8 text-lg font-semibold">1. You have a genuinely unique business model</h3>
        <p className="mt-3 leading-relaxed">
          Real-time configurators, dynamic pricing rules, or B2B workflows that do not map to Shopifyâ€™s checkout may require code you control end-to-end.
        </p>

        <h3 className="mt-8 text-lg font-semibold">2. Transaction fees at scale hurt</h3>
        <p className="mt-3 leading-relaxed">
          Third-party gateways and app stacks add basis points. At very large GMV, negotiating directly with processors and owning checkout can pay back the engineering investment.
        </p>

        <h3 className="mt-8 text-lg font-semibold">3. You need minimal front-end bloat</h3>
        <p className="mt-3 leading-relaxed">
          Themes ship CSS/JS you may not need. A bespoke front end can be tuned kilobyte by kilobytevaluable when your audience is on slower networks or you are chasing elite CWV scores.
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>Best for:</strong> enterprise-scale brands, complex B2B pricing, or teams with in-house engineering who can operate what they build.
        </p>

        <h2 className="mt-10 text-xl font-bold">The â€œtweenerâ€ zone: headless Shopify</h2>
        <p className="mt-3 leading-relaxed">
          Before you commission a ground-up rebuild, consider <strong>headless Shopify</strong> (for example Hydrogen): Shopify remains the system of record for products, inventory, and checkout, while you ship a custom front end for design and speed.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>Cost:</strong> typically a moderate middlehigher than a theme, lower than a full bespoke commerce core.
          </li>
          <li>
            <strong>Best for:</strong> brands that outgrew standard themes but still want Shopifyâ€™s payments and operations backbone.
          </li>
        </ul>

        <h2 className="mt-10 text-xl font-bold">Hidden costs people forget</h2>
        <p className="mt-3 leading-relaxed">
          <strong>On Shopify:</strong> recurring app spend adds up; Liquid and checkout extensibility still have boundaries you will bump into.
        </p>
        <p className="mt-3 leading-relaxed">
          <strong>On custom:</strong> key-person risk, slower iteration for small UI changes, and the full cost of uptime and security sit with you.
        </p>

        <h2 className="mt-10 text-xl font-bold">A simple decision matrix</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-relaxed">
          <li>
            <strong>Technical co-founder or platform team?</strong> Yes â†’ custom is viable earlier. No â†’ bias to Shopify until the economics change.
          </li>
          <li>
            <strong>Checkout must diverge materially from standard consumer patterns?</strong> Yes â†’ custom or headless. No â†’ Shopify.
          </li>
          <li>
            <strong>Monthly tech budget under roughly $500?</strong> Favour Shopify; bespoke commerce needs sustained engineering time.
          </li>
        </ol>

        <h2 className="mt-10 text-xl font-bold">Final recommendation</h2>
        <p className="mt-3 leading-relaxed">
          <strong>Start with Shopify</strong> unless you already know you are an edge case. Prove demand, learn unit economics, then revisit custom or headless when revenue, fees, or product complexity force the conversation.
        </p>
        <p className="mt-4 leading-relaxed">Until then: launch, sell, and spend your attention where it compoundson customers and product.</p>
      </div>
    </article>
  );
}
