import { createFileRoute } from "@tanstack/react-router";
import { FileEdit } from "lucide-react";
import { ServiceDetail } from "@/components/ServiceDetail";
import img from "@/assets/service-wordpress.jpg";

export const Route = createFileRoute("/services/wordpress-development")({
  head: () => ({
    meta: [
      { title: "WordPress Development Services — GenDigify" },
      { name: "description", content: "Custom WordPress themes and plugins with clean, editor-friendly interfaces." },
      { property: "og:title", content: "WordPress Development Services — GenDigify" },
      { property: "og:description", content: "Modern WordPress builds — fast, secure and easy to manage." },
      { property: "og:image", content: img },
      { name: "twitter:image", content: img },
    ],
  }),
  component: () => (
    <ServiceDetail
      Icon={FileEdit}
      eyebrow="WordPress Development"
      title="Modern WordPress,"
      highlight="effortless to manage."
      description="Custom WordPress themes and plugins built with modern tooling — fast, secure and a joy for your team to update."
      image={img}
      features={[
        "Custom theme development",
        "Bespoke Gutenberg blocks",
        "Custom plugin development",
        "Headless WordPress with React",
        "WooCommerce integrations",
        "Performance and security hardening",
      ]}
      process={[
        { step: "01", title: "Plan", desc: "Content modelling and editor experience." },
        { step: "02", title: "Design", desc: "Pixel-perfect layouts and components." },
        { step: "03", title: "Build", desc: "Clean theme code and reusable blocks." },
        { step: "04", title: "Train", desc: "Onboarding so your team can fly solo." },
      ]}
      techs={["WordPress", "ACF", "Gutenberg", "WooCommerce", "PHP", "MySQL", "WP-CLI", "Headless WP"]}
    />
  ),
});
