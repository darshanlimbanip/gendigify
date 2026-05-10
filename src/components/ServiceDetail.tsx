import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";

export interface ServiceDetailProps {
  Icon: LucideIcon;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  features: string[];
  process: { step: string; title: string; desc: string }[];
  techs: string[];
}

export function ServiceDetail(p: ServiceDetailProps) {
  return (
    <>
      <section className="bg-gradient-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <p.Icon className="h-3.5 w-3.5" /> {p.eyebrow}
            </span>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] md:text-6xl">
              {p.title} <span className="text-gradient">{p.highlight}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{p.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-glow">
                Start your project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-smooth hover:border-primary hover:text-primary">
                All services
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-primary opacity-15 blur-3xl" />
            <img src={p.image} alt={p.title} width={1024} height={768} className="relative rounded-3xl shadow-glow" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">What you get</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">A complete solution, end to end.</h2>
            <p className="mt-4 text-muted-foreground">
              Every engagement includes strategy, design, engineering and post-launch support so you can focus on running your business.
            </p>
          </div>
          <div className="space-y-3">
            {p.features.map((f) => (
              <div key={f} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-card">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-sm text-foreground/85">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our process</span>
            <h2 className="mt-3 text-4xl font-bold">How we work</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {p.process.map((step) => (
              <div key={step.step} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <div className="text-4xl font-bold text-gradient">{step.step}</div>
                <h4 className="mt-3 text-lg font-semibold">{step.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Tech we love</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Built with the best tools for the job</h2>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {p.techs.map((t) => (
            <span key={t} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-card">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-primary p-10 text-center shadow-glow md:p-16">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">Ready to get started?</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Book a free 30-minute discovery call. We'll listen to your needs and share how we can help.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary transition-smooth hover:scale-105">
            Talk to us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
