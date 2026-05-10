import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-seo.jpg";

export const Route = createFileRoute("/services/seo")({
  head: () => ({
    meta: [
      { title: "SEO Services — GenDigify" },
      { name: "description", content: "Technical SEO, content strategy and ongoing optimisation for measurable organic growth." },
      { property: "og:title", content: "SEO Services — GenDigify" },
      { property: "og:description", content: "Rank higher, earn more traffic, convert more customers." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={Search}
      eyebrow="Search Engine Optimisation"
      title="Rank higher,"
      highlight="grow faster."
      description="We pair technical SEO with smart content strategy and conversion optimisation to drive sustainable, compounding organic growth."
      image={img}
      features={[
        "Comprehensive technical SEO audits",
        "On-page optimisation and content briefs",
        "Site architecture & internal linking",
        "Core Web Vitals improvements",
        "Schema markup and rich results",
        "Monthly reporting and recommendations",
      ]}
      process={[
        { step: "01", title: "Audit", desc: "Deep dive into tech, content and competitors." },
        { step: "02", title: "Strategy", desc: "Roadmap of high-impact opportunities." },
        { step: "03", title: "Execute", desc: "Implementation across content and code." },
        { step: "04", title: "Measure", desc: "Track rankings, traffic and conversions." },
      ]}
      techs={["Ahrefs", "Semrush", "Google Search Console", "GA4", "Looker Studio", "Screaming Frog", "Schema.org"]}
    />
  ),
});
