import { ArrowRight, Code2, LayoutDashboard, ShoppingBag, ShoppingCart, FileEdit, Share2, Megaphone, Target, Search, CheckCircle2, Sparkles, Zap, Users, BadgeCheck, Star } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GenDigify — IT & Digital Marketing Agency" },
      { name: "description", content: "GenDigify builds fast, beautiful websites, web apps, e-commerce stores and SEO-driven experiences for ambitious brands." },
      { property: "og:title", content: "GenDigify — IT & Digital Marketing Agency" },
      { property: "og:description", content: "Crafting digital experiences that convert. Web, e-commerce, Shopify, WordPress and SEO." },
      { property: "og:image", content: heroImg },
      { property: "og:image:alt", content: "GenDigify — web development and digital marketing" },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Code2, title: "Web Development", desc: "Lightning-fast, responsive websites built with modern frameworks.", to: "/services/web-development" },
  { icon: LayoutDashboard, title: "Web App Development", desc: "Scalable SaaS dashboards and complex web applications.", to: "/services/web-app-development" },
  { icon: ShoppingCart, title: "E-commerce Store", desc: "Custom storefronts that turn visitors into loyal customers.", to: "/services/ecommerce-store" },
  { icon: ShoppingBag, title: "Shopify Development", desc: "Bespoke Shopify themes, apps and storefront experiences.", to: "/services/shopify-development" },
  { icon: FileEdit, title: "WordPress Development", desc: "Flexible WordPress sites with clean, editor-friendly UIs.", to: "/services/wordpress-development" },
  { icon: Share2, title: "Social Media Marketing", desc: "Strategy, content and community that grow loyal audiences.", to: "/services/social-media-marketing" },
  { icon: Megaphone, title: "Meta Ads", desc: "Facebook & Instagram campaigns that scale profitably.", to: "/services/meta-ads" },
  { icon: Target, title: "Google Ads", desc: "Search, PMax and YouTube ads engineered for ROAS.", to: "/services/google-ads" },
  { icon: Search, title: "Search Engine Optimisation", desc: "Technical SEO and content strategy for organic growth.", to: "/services/seo" },
] as const;

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> IT & Digital Marketing Agency
            </span>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              We build <span className="text-gradient">digital experiences</span> that grow your business.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              GenDigify is a creative web development studio crafting fast websites, scalable apps and high-converting stores for forward-thinking brands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-glow">
                Start a Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:border-primary hover:text-primary">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                { n: "2017", l: "Year founded" },
                { n: "End-to-end", l: "Design → build → growth" },
                { n: "Long-term", l: "Care after launch" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-gradient">{s.n}</div>
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-float">
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-primary opacity-20 blur-3xl" />
            <img
              src={heroImg}
              alt="3D illustration of web development tools and devices"
              width={1536}
              height={1152}
              className="relative rounded-3xl shadow-glow"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">What we do</span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Services tailored to your growth</h2>
          <p className="mt-4 text-muted-foreground">
            From concept to launch, our team delivers end-to-end digital solutions that look stunning and perform brilliantly.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-primary opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-gradient-soft py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Why GenDigify</span>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">A partner, not just a vendor.</h2>
            <p className="mt-4 text-muted-foreground">
              We blend craft, code and strategy to deliver work that drives real results — on time, on budget and built to last.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Pixel-perfect design with engineering rigor",
                "Performance-first, SEO-friendly architecture",
                "Transparent process and weekly demos",
                "Long-term support after launch",
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-foreground/80">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              { Icon: Zap, title: "Built for speed", desc: "We optimise for real-world performance and strong Core Web Vitals on every engagement." },
              { Icon: Users, title: "Experienced team", desc: "Senior practitioners across design, engineering and growth — we can share relevant references when we work together." },
              { Icon: BadgeCheck, title: "Quality-first", desc: "Rigorous reviews and maintainable handoffs. We're happy to walk through past work under NDA." },
              { Icon: Sparkles, title: "Creative edge", desc: "Designs that feel distinctive and support your conversion goals." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 font-semibold">{f.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client feedback (illustrative) */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Client experience</span>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">The kind of feedback we work for</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Illustrative examples only — typical themes from successful engagements, not attributed quotes from named customers.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              initials: "M",
              role: "Marketing lead, B2B SaaS",
              quote:
                "Clear timelines, responsive communication, and a launch that matched what we were sold in the pitch.",
            },
            {
              initials: "T",
              role: "Technical lead, retail brand",
              quote:
                "Solid engineering practices and UI polish — the handoff felt professional and the codebase was maintainable.",
            },
            {
              initials: "F",
              role: "Founder, D2C e-commerce",
              quote:
                "They balanced design ambition with Shopify constraints so we shipped something that feels premium without reinventing the wheel.",
            },
          ].map((t) => (
            <div key={t.role} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <div className="flex gap-0.5 text-primary" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current opacity-60" />
                ))}
              </div>
              <p className="mt-4 text-foreground/85">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-primary p-10 text-center shadow-glow md:p-16">
          <h2 className="text-4xl font-bold text-primary-foreground md:text-5xl">Ready to build something brilliant?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
            Tell us about your project. We'll get back within 24 hours with ideas and next steps.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary transition-smooth hover:scale-105">
            Start a Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
