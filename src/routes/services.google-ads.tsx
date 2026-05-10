import { createFileRoute } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-google-ads.jpg";

export const Route = createFileRoute("/services/google-ads")({
  head: () => ({
    meta: [
      { title: "Google Ads Management — GenDigify" },
      { name: "description", content: "Search, Performance Max, YouTube and Display campaigns engineered for ROAS." },
      { property: "og:title", content: "Google Ads — GenDigify" },
      { property: "og:description", content: "Search, PMax and YouTube campaigns built for measurable ROAS." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={Target}
      eyebrow="Google Ads"
      title="Capture demand,"
      highlight="profitably."
      description="From keyword research to Performance Max — we run Google Ads campaigns that put your brand in front of high-intent buyers and keep CPA in check."
      image={img}
      features={[
        "Search, Shopping & Performance Max",
        "Keyword research and ad copy",
        "YouTube and Display retargeting",
        "Conversion tracking and GA4 setup",
        "Bid strategy and budget pacing",
        "Transparent reporting dashboards",
      ]}
      process={[
        { step: "01", title: "Research", desc: "Keywords, competitors and intent mapping." },
        { step: "02", title: "Build", desc: "Account structure, tracking and creative." },
        { step: "03", title: "Optimise", desc: "Daily bid, budget and creative tuning." },
        { step: "04", title: "Scale", desc: "Expand winning campaigns and channels." },
      ]}
      techs={["Google Ads", "GA4", "Google Tag Manager", "Merchant Center", "YouTube Ads", "Looker Studio", "Search Console"]}
    />
  ),
});
