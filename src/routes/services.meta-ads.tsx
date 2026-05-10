import { createFileRoute } from "@tanstack/react-router";
import { Megaphone } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-meta-ads.jpg";

export const Route = createFileRoute("/services/meta-ads")({
  head: () => ({
    meta: [
      { title: "Meta Ads (Facebook & Instagram) — GenDigify" },
      { name: "description", content: "High-performing Meta Ads campaigns across Facebook and Instagram — from creative to conversion tracking." },
      { property: "og:title", content: "Meta Ads — GenDigify" },
      { property: "og:description", content: "Facebook & Instagram ads that scale profitably." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={Megaphone}
      eyebrow="Meta Ads"
      title="Facebook & Instagram"
      highlight="that convert."
      description="We plan, launch and scale Meta Ads campaigns with sharp creative, tight tracking and constant optimisation — turning ad spend into predictable growth."
      image={img}
      features={[
        "Full-funnel campaign architecture",
        "Pixel, CAPI and event setup",
        "Scroll-stopping creative and copy",
        "Lookalike and custom audiences",
        "A/B testing and creative iteration",
        "Weekly reports with clear next steps",
      ]}
      process={[
        { step: "01", title: "Strategy", desc: "Define goals, offers and audience." },
        { step: "02", title: "Setup", desc: "Tracking, accounts and campaign structure." },
        { step: "03", title: "Launch", desc: "Run creatives across the funnel." },
        { step: "04", title: "Scale", desc: "Double down on winners, cut the rest." },
      ]}
      techs={["Meta Ads Manager", "Pixel", "Conversions API", "Business Suite", "GA4", "Looker Studio", "Triple Whale"]}
    />
  ),
});
