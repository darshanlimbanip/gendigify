import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-webapp.jpg";

export const Route = createFileRoute("/services/web-app-development")({
  head: () => ({
    meta: [
      { title: "Web App Development — GenDigify" },
      { name: "description", content: "Scalable SaaS dashboards, internal tools and complex web applications." },
      { property: "og:title", content: "Web App Development — GenDigify" },
      { property: "og:description", content: "From MVP to enterprise — we build web apps that scale." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={LayoutDashboard}
      eyebrow="Web App Development"
      title="Scalable web apps,"
      highlight="built to last."
      description="From MVPs to enterprise platforms, we architect and build web applications with rock-solid foundations, beautiful UIs and delightful UX."
      image={img}
      features={[
        "Single-page apps and progressive web apps",
        "Real-time features with websockets",
        "Auth, roles and multi-tenant architecture",
        "REST and GraphQL API design",
        "Cloud deployment & CI/CD pipelines",
        "Monitoring, analytics and observability",
      ]}
      process={[
        { step: "01", title: "Strategy", desc: "Product discovery, scoping and roadmap." },
        { step: "02", title: "Architect", desc: "System design, data modelling and tech choices." },
        { step: "03", title: "Build", desc: "Iterative sprints with continuous delivery." },
        { step: "04", title: "Scale", desc: "Performance tuning and ongoing iteration." },
      ]}
      techs={["React", "Node.js", "TypeScript", "PostgreSQL", "tRPC", "Prisma", "AWS", "Vercel"]}
    />
  ),
});
