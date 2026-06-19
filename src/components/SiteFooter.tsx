import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const cols = [
  {
    title: "Shop",
    links: [
      { to: "/laptops", label: "Laptops" },
      { to: "/smartphones", label: "Smartphones" },
      { to: "/tablets", label: "Tablets" },
      { to: "/gaming", label: "Gaming" },
      { to: "/accessories", label: "Accessories" },
      { to: "/deals", label: "Deals" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/contact", label: "Contact Us" },
      { to: "/account", label: "Order Tracking" },
      { to: "/contact", label: "Shipping" },
      { to: "/contact", label: "Returns" },
      { to: "/contact", label: "Warranty" },
      { to: "/contact", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/contact", label: "About Us" },
      { to: "/brands", label: "Brands" },
      { to: "/mobile-app", label: "Mobile App" },
      { to: "/contact", label: "Careers" },
      { to: "/contact", label: "Press" },
      { to: "/contact", label: "Sustainability" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy text-navy-foreground">
      <div className="container-page py-16">
        {/* Newsletter */}
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Stay ahead of the tech curve.
            </h3>
            <p className="mt-2 max-w-md text-sm text-navy-foreground/70">
              Get exclusive deals, new launches and pro tips delivered every week.
            </p>
          </div>
          <form className="flex gap-2 self-center">
            <Input
              type="email"
              placeholder="Enter your email"
              className="border-white/20 bg-white/5 text-navy-foreground placeholder:text-navy-foreground/50"
            />
            <Button className="shrink-0 bg-electric text-electric-foreground hover:bg-electric/90">Subscribe</Button>
          </form>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="text-navy-foreground">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm text-navy-foreground/70">
              Premium electronics, expertly curated. From flagship laptops to cutting-edge audio — we ship the future to your door.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-navy-foreground/80">
              <li className="flex items-center gap-2"><MapPin size={14} className="text-electric" /> 100 Tech Avenue, San Francisco</li>
              <li className="flex items-center gap-2"><Phone size={14} className="text-electric" /> +1 (555) 555-0100</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-electric" /> hello@jydes.digital</li>
            </ul>
            <div className="mt-4 flex gap-2">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-navy-foreground/80 hover:border-electric hover:text-electric">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider">{c.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/70">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to as never} className="hover:text-electric">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-navy-foreground/60 md:flex-row">
          <p>© {new Date().getFullYear()} Jydes Digital. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/contact" className="hover:text-electric">Privacy</Link>
            <Link to="/contact" className="hover:text-electric">Terms</Link>
            <Link to="/contact" className="hover:text-electric">Cookies</Link>
          </div>
          <div className="flex items-center gap-2 text-navy-foreground/50">
            <span>We accept</span>
            <div className="flex gap-1">
              {["VISA", "MC", "AMEX", "PAY"].map((p) => (
                <span key={p} className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
