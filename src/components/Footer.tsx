import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const PHONE = "+91 92134 84061";
const PHONE_TEL = "+919213484061";
const EMAIL = "gendigify@gmail.com";
const ADDRESS = "Jagatpur, Gota, Ahmedabad-382481";

const socials = [
  { Icon: XIcon, href: "https://x.com/gendigify", label: "X (Twitter)" },
  { Icon: Linkedin, href: "https://www.linkedin.com/company/gendigify/", label: "LinkedIn" },
  { Icon: Instagram, href: "https://www.instagram.com/gendigify", label: "Instagram" },
  { Icon: Youtube, href: "https://www.youtube.com/@GenDigify", label: "YouTube" },
  { Icon: MessageCircle, href: `https://wa.me/${PHONE_TEL.replace("+", "")}`, label: "WhatsApp" },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2H21.5l-7.51 8.59L23 22h-6.84l-5.36-6.99L4.66 22H1.4l8.04-9.2L1 2h7.01l4.84 6.42L18.244 2zm-1.2 18h1.86L7.06 4H5.1l11.944 16z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-gradient-soft">
      <div className="section-body mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center">
              <img src={logo} alt="GenDigify" width={280} height={96} className="h-20 w-auto md:h-24" loading="lazy" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A modern web development & digital marketing agency crafting fast, beautiful digital experiences for ambitious brands.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-smooth hover:border-primary hover:text-primary"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="transition-smooth hover:text-primary">Home</Link></li>
              <li><Link to="/about" className="transition-smooth hover:text-primary">About Us</Link></li>
              <li><Link to="/blog" className="transition-smooth hover:text-primary">Blog</Link></li>
              <li><Link to="/contact" className="transition-smooth hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services/web-development" className="transition-smooth hover:text-primary">Web Development</Link></li>
              <li><Link to="/services/web-app-development" className="transition-smooth hover:text-primary">Web Apps</Link></li>
              <li><Link to="/services/ecommerce-store" className="transition-smooth hover:text-primary">E-commerce</Link></li>
              <li><Link to="/services/shopify-development" className="transition-smooth hover:text-primary">Shopify</Link></li>
              <li><Link to="/services/wordpress-development" className="transition-smooth hover:text-primary">WordPress</Link></li>
              <li><Link to="/services/social-media-marketing" className="transition-smooth hover:text-primary">Social Media Marketing</Link></li>
              <li><Link to="/services/meta-ads" className="transition-smooth hover:text-primary">Meta Ads</Link></li>
              <li><Link to="/services/google-ads" className="transition-smooth hover:text-primary">Google Ads</Link></li>
              <li><Link to="/services/seo" className="transition-smooth hover:text-primary">Search Engine Optimisation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Get in touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-primary" />
                <a href={`mailto:${EMAIL}`} className="transition-smooth hover:text-primary">{EMAIL}</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-primary" />
                <a href={`tel:${PHONE_TEL}`} className="transition-smooth hover:text-primary">{PHONE}</a>
              </li>


              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> {ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} GenDigify. All rights reserved.</p>
          <p>Crafted with care · Built for performance.</p>
        </div>
      </div>
    </footer>
  );
}
