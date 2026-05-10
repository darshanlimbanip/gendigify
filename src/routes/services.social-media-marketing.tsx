import { createFileRoute } from "@tanstack/react-router";
import { Share2 } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-smm.jpg";

export const Route = createFileRoute("/services/social-media-marketing")({
  head: () => ({
    meta: [
      { title: "Social Media Marketing — GenDigify" },
      { name: "description", content: "Grow your brand on Instagram, Facebook, LinkedIn and more with strategy, content and community management." },
      { property: "og:title", content: "Social Media Marketing — GenDigify" },
      { property: "og:description", content: "Strategy, content and community management that build loyal audiences." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={Share2}
      eyebrow="Social Media Marketing"
      title="Build a brand"
      highlight="people love."
      description="From strategy and content production to community management and reporting — we run social channels that grow audiences and drive real business outcomes."
      image={img}
      features={[
        "Channel strategy and content calendars",
        "Reels, carousels and short-form video",
        "Community management and engagement",
        "Influencer and creator partnerships",
        "Monthly performance reporting",
        "Brand voice and visual guidelines",
      ]}
      process={[
        { step: "01", title: "Audit", desc: "Review channels, competitors and audience." },
        { step: "02", title: "Plan", desc: "Build content pillars and posting cadence." },
        { step: "03", title: "Create", desc: "Produce on-brand creative every week." },
        { step: "04", title: "Grow", desc: "Engage, analyse and double down on wins." },
      ]}
      techs={["Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube", "Buffer", "Canva", "Meta Business Suite"]}
    />
  ),
});
