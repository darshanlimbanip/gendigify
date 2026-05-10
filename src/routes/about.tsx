import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Lightbulb, Shield, Target, Users } from "lucide-react";
import teamImg from "@/assets/about-team.jpg";
import darshanFounder from "@/assets/Darshan Limbani - Founder & CEO.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GenDigify — Our Story & Team" },
      { name: "description", content: "Meet the GenDigify team. We're a passionate group of designers, engineers and strategists building modern web experiences." },
      { property: "og:title", content: "About GenDigify — Our Story & Team" },
      { property: "og:description", content: "We blend craft, code and strategy to deliver work that drives real results." },
      { property: "og:image", content: teamImg },
      { property: "og:image:alt", content: "The GenDigify team collaborating" },
      { name: "twitter:image", content: teamImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">About Us</span>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">
            We're <span className="text-gradient">GenDigify</span> — a digital agency on a mission.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Founded in 2017, we've partnered with startups and established brands to launch products customers love and businesses rely on.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img
            src={teamImg}
            alt="The GenDigify team collaborating"
            width={1280}
            height={896}
            loading="lazy"
            className="rounded-3xl shadow-card"
          />
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              GenDigify started in 2017 with one goal: help businesses show up online with sites and products that are fast, usable and built to last. What began as focused web work grew into a full-service practice — strategy, design, development and growth — so clients could ship once and keep improving with the same team beside them.
            </p>
            <p className="mt-4 text-muted-foreground">
              We still work like a studio: direct communication, careful craft and honest timelines. Whether you are launching something new or refining what you already run, we care about the outcome — not just the handoff.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { n: "2017", l: "Year founded" },
                { n: "End-to-end", l: "Strategy, design & engineering" },
                { n: "Partnerships", l: "Many clients stay on after launch" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-gradient">{s.n}</div>
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our values</span>
            <h2 className="mt-3 text-4xl font-bold">What guides our work</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { Icon: Heart, title: "Craft", desc: "Pride in every pixel and every line of code." },
              { Icon: Lightbulb, title: "Curiosity", desc: "Always learning, always questioning the status quo." },
              { Icon: Shield, title: "Integrity", desc: "Honest timelines, transparent estimates, no surprises." },
              { Icon: Target, title: "Outcomes", desc: "We measure success by your business results." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <v.Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-lg font-semibold">{v.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">The team</span>
          <h2 className="mt-3 text-4xl font-bold">Talent across disciplines</h2>
          <p className="mt-4 text-muted-foreground">
            Designers, engineers, strategists and project leads — working together to bring ambitious ideas to life.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Darshan Limbani", role: "Founder & CEO", img: darshanFounder },
            { name: "Rahul Patel", role: "Full Stack Developer" },
            { name: "Arpan Jaiswal", role: "UI/UX Designer" },
            { name: "Dhruv Parsiya", role: "Digital Marketing Specialist" },
          ].map((m) => (
            <div key={m.name} className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
              {"img" in m && m.img ? (
                <img
                  src={m.img}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  className="mx-auto h-20 w-20 rounded-full object-cover shadow-soft ring-2 ring-border"
                />
              ) : (
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-primary text-2xl font-bold text-primary-foreground shadow-soft">
                  {m.name.split(" ").map((n) => n[0]).join("")}
                </div>
              )}
              <h4 className="mt-4 font-semibold">{m.name}</h4>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-primary p-10 text-center shadow-glow md:p-16">
          <Users className="mx-auto h-10 w-10 text-primary-foreground" />
          <h2 className="mt-4 text-3xl font-bold text-primary-foreground md:text-4xl">Want to work with us?</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Whether you're a startup or an enterprise, we'd love to hear about your project.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary transition-smooth hover:scale-105">
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
