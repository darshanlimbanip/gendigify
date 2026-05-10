import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { ArrowRight, Code2, FileEdit, LayoutDashboard, Megaphone, Search, Share2, ShoppingBag, ShoppingCart, Target } from "lucide-react";
import webImg from "@/assets/service-web.jpg";
import webappImg from "@/assets/service-webapp.jpg";
import ecomImg from "@/assets/service-ecommerce.jpg";
import shopifyImg from "@/assets/service-shopify.jpg";
import wpImg from "@/assets/service-wordpress.jpg";
import smmImg from "@/assets/service-smm.jpg";
import metaImg from "@/assets/service-meta-ads.jpg";
import googleImg from "@/assets/service-google-ads.jpg";
import seoImg from "@/assets/service-seo.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — GenDigify Web Development & Digital Marketing Agency" },
      { name: "description", content: "Web development, web apps, e-commerce, Shopify, WordPress plus social media, Meta Ads and Google Ads from GenDigify." },
      { property: "og:title", content: "Services — GenDigify" },
      { property: "og:description", content: "Full-service development & digital marketing for ambitious brands." },
      { property: "og:image", content: webImg },
      { property: "og:image:alt", content: "GenDigify web development services" },
      { name: "twitter:image", content: webImg },
    ],
  }),
  component: ServicesRoute,
});

const developmentServices = [
  { Icon: Code2, title: "Web Development", desc: "Lightning-fast, responsive websites built with modern frameworks like React, Next.js and TanStack.", to: "/services/web-development", img: webImg },
  { Icon: LayoutDashboard, title: "Web App Development", desc: "Scalable SaaS dashboards, internal tools and complex applications with rock-solid architecture.", to: "/services/web-app-development", img: webappImg },
  { Icon: ShoppingCart, title: "E-commerce Store", desc: "Custom storefronts, headless commerce and conversion-optimised checkout experiences.", to: "/services/ecommerce-store", img: ecomImg },
  { Icon: ShoppingBag, title: "Shopify Development", desc: "Bespoke Shopify themes, private apps and headless storefronts that elevate your brand.", to: "/services/shopify-development", img: shopifyImg },
  { Icon: FileEdit, title: "WordPress Development", desc: "Custom WordPress themes and plugins with clean, editor-friendly interfaces.", to: "/services/wordpress-development", img: wpImg },
] as const;

const marketingServices = [
  { Icon: Share2, title: "Social Media Marketing", desc: "Channel strategy, content production and community management that build loyal audiences.", to: "/services/social-media-marketing", img: smmImg },
  { Icon: Megaphone, title: "Meta Ads", desc: "Facebook & Instagram campaigns with sharp creative, tight tracking and constant optimisation.", to: "/services/meta-ads", img: metaImg },
  { Icon: Target, title: "Google Ads", desc: "Search, Performance Max and YouTube campaigns engineered for measurable ROAS.", to: "/services/google-ads", img: googleImg },
  { Icon: Search, title: "Search Engine Optimisation", desc: "Technical SEO, content strategy and ongoing optimisation for measurable organic growth.", to: "/services/seo", img: seoImg },
] as const;

function ServicesRoute() {
  const location = useLocation();
  if (location.pathname !== "/services") {
    return <Outlet />;
  }
  return <ServicesPage />;
}

type ServiceItem = (typeof developmentServices)[number] | (typeof marketingServices)[number];

function ServiceCard({ s }: { s: ServiceItem }) {
  return (
    <Link
      to={s.to}
      className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
    >
      <div className="aspect-[16/10] overflow-hidden bg-gradient-soft">
        <img
          src={s.img}
          alt={s.title}
          width={1024}
          height={768}
          loading="lazy"
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
        />
      </div>
      <div className="p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
            <s.Icon className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-semibold">{s.title}</h3>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Services</span>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">
            Everything you need to <span className="text-gradient">launch & grow</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            From a brochure site to a complex platform — and the marketing engine to grow it — our team handles design, build and growth under one roof.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Development Services</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Build something brilliant</h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {developmentServices.map((s) => <ServiceCard key={s.title} s={s} />)}
        </div>
      </section>

      <section className="bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Digital Marketing</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Reach the right customers</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((s) => <ServiceCard key={s.title} s={s} />)}
          </div>
        </div>
      </section>
    </>
  );
}
