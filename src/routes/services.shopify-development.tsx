import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-shopify.jpg";

export const Route = createFileRoute("/services/shopify-development")({
  head: () => ({
    meta: [
      { title: "Shopify Development Services — GenDigify" },
      { name: "description", content: "Custom Shopify themes, private apps and headless storefronts that elevate your brand." },
      { property: "og:title", content: "Shopify Development Services — GenDigify" },
      { property: "og:description", content: "Bespoke Shopify experiences for fast-growing brands." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={ShoppingBag}
      eyebrow="Shopify Development"
      title="Premium Shopify"
      highlight="storefronts."
      description="From bespoke themes to headless Hydrogen storefronts and custom Shopify apps — we elevate your brand on the world's most loved commerce platform."
      image={img}
      features={[
        "Custom Shopify themes from scratch",
        "Headless storefronts with Hydrogen",
        "Private and public Shopify apps",
        "Migrations from other platforms",
        "Subscription and B2B integrations",
        "Conversion rate optimisation",
      ]}
      process={[
        { step: "01", title: "Discover", desc: "Understand your products, brand and goals." },
        { step: "02", title: "Design", desc: "Storefront design tailored to your audience." },
        { step: "03", title: "Develop", desc: "Theme or headless build with best practices." },
        { step: "04", title: "Launch", desc: "QA, training and post-launch optimisation." },
      ]}
      techs={["Shopify", "Liquid", "Hydrogen", "Remix", "Storefront API", "Polaris", "Klaviyo", "Recharge"]}
    />
  ),
});
