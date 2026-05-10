import { createFileRoute } from "@tanstack/react-router";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import contactOgImage from "@/assets/hero.jpg";
import { useState, type ChangeEvent } from "react";
import { submitContactToWeb3Forms } from "@/lib/contact-form";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact GenDigify — Let's Build Together" },
      { name: "description", content: "Get in touch with GenDigify. Tell us about your project and we'll respond within 24 hours." },
      { property: "og:title", content: "Contact GenDigify" },
      { property: "og:description", content: "Tell us about your project — we'll respond within 24 hours." },
      { property: "og:image", content: contactOgImage },
      { property: "og:image:alt", content: "Get in touch with GenDigify" },
      { name: "twitter:image", content: contactOgImage },
    ],
  }),
  component: ContactPage,
});

const emptyForm = {
  name: "",
  mobile: "",
  email: "",
  company: "",
  message: "",
};

function contactErrorMessage(error: unknown): string {
  const msg = error instanceof Error ? error.message : "";
  if (msg === "CONTACT_NOT_CONFIGURED") {
    return "This form is not configured yet. Please email gendigify@gmail.com or call us.";
  }
  if (msg === "SUBMIT_FAILED" || msg === "SUBMIT_BLOCKED_OR_HTML") {
    return "We couldn't send your message. Please try again or email gendigify@gmail.com.";
  }
  if (msg.startsWith("[") || msg.includes("Required")) {
    return "Please check the highlighted fields and try again.";
  }
  return msg.trim() || "Something went wrong. Please email gendigify@gmail.com.";
}

function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  type FormChange = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

  const update = <K extends keyof typeof emptyForm>(key: K) => (e: FormChange) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (status === "success" || status === "error") setStatus("idle");
    setErrorMessage(null);
  };

  return (
    <>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Contact</span>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">
            Let's build something <span className="text-gradient">brilliant</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Tell us about your project. We'll respond within 24 hours with thoughts and next steps.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold">Reach out directly</h2>
            <p className="mt-3 text-muted-foreground">
              Prefer email or a quick call? Here are the fastest ways to reach our team.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { Icon: Mail, label: "Email", value: "gendigify@gmail.com" },
                { Icon: Phone, label: "Phone", value: "+91 92134 84061" },

                { Icon: MapPin, label: "Office", value: "Jagatpur, Gota, Ahmedabad-382481" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <c.Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{c.label}</div>
                    <div className="text-sm text-muted-foreground">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              className="rounded-3xl border border-border bg-card p-8 shadow-card"
              onSubmit={async (e) => {
                e.preventDefault();
                setStatus("submitting");
                setErrorMessage(null);
                try {
                  await submitContactToWeb3Forms({
                    name: form.name,
                    mobile: form.mobile,
                    email: form.email,
                    company: form.company,
                    message: form.message,
                  });
                  setStatus("success");
                  setForm(emptyForm);
                } catch (err) {
                  setStatus("error");
                  setErrorMessage(contactErrorMessage(err));
                }
              }}
            >
              <h2 className="text-2xl font-bold">Send a message</h2>
              {status === "success" && (
                <p className="mt-4 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-foreground" role="status">
                  Thanks — your message was sent. We'll get back to you within 24 hours.
                </p>
              )}
              {status === "error" && errorMessage && (
                <p className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
                  {errorMessage}
                </p>
              )}
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <Field
                  id="contact-name"
                  label="Full name *"
                  placeholder="Darshan Limbani"
                  required
                  value={form.name}
                  onChange={update("name")}
                  autoComplete="name"
                  disabled={status === "submitting"}
                />
                <Field
                  id="contact-mobile"
                  label="Mobile No. *"
                  type="tel"
                  placeholder="+91 92134 84061"
                  required
                  value={form.mobile}
                  onChange={update("mobile")}
                  autoComplete="tel"
                  disabled={status === "submitting"}
                />
                <Field
                  id="contact-email"
                  label="Email"
                  type="email"
                  placeholder="xyz@company.com"
                  value={form.email}
                  onChange={update("email")}
                  autoComplete="email"
                  disabled={status === "submitting"}
                />
                <Field
                  id="contact-company"
                  label="Company *"
                  placeholder="Your Company Name"
                  required
                  value={form.company}
                  onChange={update("company")}
                  autoComplete="organization"
                  disabled={status === "submitting"}
                />
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                  Project details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  disabled={status === "submitting"}
                  placeholder="Tell us about your project, goals and timeline…"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
                className={cn(
                  "mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft",
                  "transition-[transform,box-shadow,filter] duration-300 ease-out motion-reduce:transition-colors motion-reduce:duration-150",
                  "hover:shadow-glow disabled:pointer-events-none disabled:opacity-60",
                  status === "success" &&
                    "hover:-translate-y-0.5 hover:scale-[1.03] hover:brightness-[1.06] active:translate-y-0 active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:hover:brightness-100 motion-reduce:active:scale-100",
                )}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : status === "success" ? (
                  "Message sent ✓"
                ) : (
                  <>
                    Send Message <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
  autoComplete,
  disabled,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        disabled={disabled}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
      />
    </div>
  );
}
