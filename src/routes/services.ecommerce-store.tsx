import { createFileRoute } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-ecommerce.jpg";

export const Route = createFileRoute("/services/ecommerce-store")({
  head: () => ({
    meta: [
      { title: "E-commerce Store Development — GenDigify" },
      { name: "description", content: "Custom online stores and headless commerce that turn visitors into customers." },
      { property: "og:title", content: "E-commerce Store Development — GenDigify" },
      { property: "og:description", content: "Storefronts engineered for conversion, speed and growth." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={ShoppingCart}
      eyebrow="E-commerce"
      title="Online stores"
      highlight="that convert."
      description="We build e-commerce experiences that combine stunning design with conversion-focused UX, optimised checkout flows and seamless integrations."
      image={img}
      features={[
        "Custom storefronts on any platform",
        "Headless commerce architecture",
        "Optimised checkout & cart flows",
        "Payments, taxes and shipping setup",
        "Inventory and ERP integrations",
        "A/B testing and analytics",
      ]}
      process={[
        { step: "01", title: "Audit", desc: "Review current site, funnel and analytics." },
        { step: "02", title: "Design", desc: "Reimagine the storefront and checkout." },
        { step: "03", title: "Build", desc: "Develop, integrate and test thoroughly." },
        { step: "04", title: "Optimise", desc: "Iterate based on real customer behaviour." },
      ]}
      techs={["Shopify", "BigCommerce", "WooCommerce", "Stripe", "Algolia", "Klaviyo", "Next.js", "Sanity"]}
    />
  ),
});
