import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const developmentServices = [
  { to: "/services/web-development", label: "Web Development" },
  { to: "/services/web-app-development", label: "Web App Development" },
  { to: "/services/ecommerce-store", label: "E-commerce Store" },
  { to: "/services/shopify-development", label: "Shopify Development" },
  { to: "/services/wordpress-development", label: "WordPress Development" },
] as const;

const marketingServices = [
  { to: "/services/social-media-marketing", label: "Social Media Marketing" },
  { to: "/services/meta-ads", label: "Meta Ads" },
  { to: "/services/google-ads", label: "Google Ads" },
  { to: "/services/seo", label: "Search Engine Optimisation" },
] as const;

const navTriggerClass =
  "group flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 outline-none transition-smooth hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=open]:bg-accent/60";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDev, setMobileDev] = useState(false);
  const [mobileMkt, setMobileMkt] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="GenDigify" width={200} height={64} className="h-14 w-auto md:h-16" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavServicesDropdown label="Development Services" items={developmentServices} />
          <NavServicesDropdown label="Digital Marketing" items={marketingServices} />
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <Link
          to="/contact"
          className="hidden rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:shadow-glow lg:inline-flex"
        >
          Get a Quote
        </Link>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="site-mobile-nav"
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      <div id="site-mobile-nav" className="border-t border-border bg-background lg:hidden" hidden={!mobileOpen}>
        <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
          <MobileLink to="/" onClick={() => setMobileOpen(false)}>
            Home
          </MobileLink>
          <MobileLink to="/about" onClick={() => setMobileOpen(false)}>
            About Us
          </MobileLink>

          <button
            type="button"
            id="mobile-dev-toggle"
            aria-expanded={mobileDev}
            aria-controls="mobile-dev-panel"
            onClick={() => setMobileDev(!mobileDev)}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Development Services{" "}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${mobileDev ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <div id="mobile-dev-panel" role="group" hidden={!mobileDev} className="ml-3 flex flex-col gap-1 border-l border-border pl-3">
            {developmentServices.map((s) => (
              <MobileLink key={s.to} to={s.to} onClick={() => setMobileOpen(false)}>
                {s.label}
              </MobileLink>
            ))}
          </div>

          <button
            type="button"
            id="mobile-mkt-toggle"
            aria-expanded={mobileMkt}
            aria-controls="mobile-mkt-panel"
            onClick={() => setMobileMkt(!mobileMkt)}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Digital Marketing{" "}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${mobileMkt ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <div id="mobile-mkt-panel" role="group" hidden={!mobileMkt} className="ml-3 flex flex-col gap-1 border-l border-border pl-3">
            {marketingServices.map((s) => (
              <MobileLink key={s.to} to={s.to} onClick={() => setMobileOpen(false)}>
                {s.label}
              </MobileLink>
            ))}
          </div>

          <MobileLink to="/blog" onClick={() => setMobileOpen(false)}>
            Blog
          </MobileLink>
          <MobileLink to="/contact" onClick={() => setMobileOpen(false)}>
            Contact
          </MobileLink>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 rounded-full bg-gradient-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-soft"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

function NavServicesDropdown({
  label,
  items,
}: {
  label: string;
  items: readonly { to: string; label: string }[];
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={navTriggerClass}>
        {label}
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center" sideOffset={8} className="z-50 w-72 rounded-2xl border border-border bg-card p-2 shadow-card">
        {items.map((s) => (
          <DropdownMenuItem key={s.to} asChild className="cursor-pointer rounded-lg p-0 focus:bg-transparent">
            <Link
              to={s.to}
              className="block w-full rounded-lg px-3 py-2 text-sm text-foreground/80 outline-none transition-smooth hover:bg-accent hover:text-primary"
              activeProps={{ className: "bg-accent text-primary" }}
            >
              {s.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium text-foreground/80 outline-none transition-smooth hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      )}
      activeOptions={{ exact: to === "/" }}
      activeProps={{ className: "text-primary" }}
    >
      {children}
    </Link>
  );
}

function MobileLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="rounded-lg px-3 py-2 text-sm font-medium outline-none transition-smooth hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      activeOptions={{ exact: to === "/" }}
      activeProps={{ className: "bg-accent text-primary" }}
    >
      {children}
    </Link>
  );
}
