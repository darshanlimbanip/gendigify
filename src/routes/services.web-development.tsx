import { createFileRoute } from "@tanstack/react-router";
import { Code2 } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-web.jpg";

export const Route = createFileRoute("/services/web-development")({
  head: () => ({
    meta: [
      { title: "Web Development Services — GenDigify" },
      { name: "description", content: "Custom websites built with modern frameworks. Fast, responsive and SEO-ready." },
      { property: "og:title", content: "Web Development Services — GenDigify" },
      { property: "og:description", content: "Beautiful, blazing-fast websites built for performance and growth." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={Code2}
      eyebrow="Web Development"
      title="Beautiful websites,"
      highlight="brilliantly engineered."
      description="We design and build custom websites that load fast, rank well and look stunning on every device — from marketing sites to complex multi-page experiences."
      image={img}
      features={[
        "Custom design tailored to your brand",
        "Mobile-first, fully responsive layouts",
        "Lightning-fast Core Web Vitals scores",
        "Accessible (WCAG 2.1 AA) by default",
        "SEO-ready structure and metadata",
        "Headless CMS integration on request",
      ]}
      process={[
        { step: "01", title: "Discover", desc: "We learn about your brand, audience and goals." },
        { step: "02", title: "Design", desc: "Wireframes and high-fidelity designs in Figma." },
        { step: "03", title: "Develop", desc: "Clean, performant code with weekly demos." },
        { step: "04", title: "Launch", desc: "QA, deployment and post-launch support." },
      ]}
      techs={["React", "Next.js", "TanStack", "TypeScript", "Tailwind CSS", "Vite", "Sanity", "Contentful"]}
    />
  ),
});
