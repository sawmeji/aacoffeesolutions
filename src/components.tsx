import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  PhoneCall,
  ChevronRight,
  Wrench,
  ShieldCheck,
  Truck,
  Headset,
  PackageCheck,
  Building2,
} from "lucide-react";
import { categories, channels, whatsapp, type Product } from "./data";

export function BrandIcon({ name, size = 20 }: { name: keyof typeof channels; size?: number }) {
  if (name === "Viber") return <PhoneCall size={size} aria-hidden="true" />;

  const paths = {
    TikTok:
      "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2.5-2.87V9.3a6.36 6.36 0 1 0 5.95 6.35V8.7a8.2 8.2 0 0 0 4.79 1.54V6.8a4.9 4.9 0 0 1-1.02-.11Z",
    WhatsApp:
      "M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.46 0 .1 5.35.1 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.93 11.93 0 0 0 5.78 1.47h.01c6.58 0 11.94-5.35 11.94-11.94 0-3.19-1.24-6.19-3.47-8.41ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.86 9.86 0 0 1-1.51-5.24c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.03c0 5.47-4.45 9.92-9.97 9.92Zm5.45-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.06 4.47.7.3 1.25.48 1.68.61.7.22 1.33.19 1.83.11.56-.08 1.76-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z",
    Facebook:
      "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
    LINE: "M24 10.3C24 4.6 18.62 0 12 0S0 4.6 0 10.3c0 5.1 4.27 9.36 10.04 10.17.39.08.92.27 1.06.61.12.31.08.79.04 1.1l-.17 1.04c-.05.31-.24 1.22 1.07.67 1.31-.55 7.06-4.15 9.63-7.11C23.45 14.83 24 12.68 24 10.3ZM7.5 13.9H4.8V7.1h1.4v5.4h1.3v1.4Zm2.3 0H8.4V7.1h1.4v6.8Zm6.4 0h-1.4l-2.6-4v4h-1.4V7.1h1.4l2.6 4v-4h1.4v6.8Zm4.6-5.4h-2.6v1.3h2.6v1.4h-2.6v1.3h2.6v1.4h-4V7.1h4v1.4Z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
export function External({
  href,
  children,
  className = "",
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}
export function Button({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={`button ${secondary ? "secondary" : ""}`} to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  text,
  link,
  to = "/products",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  link?: string;
  to?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p className="section-description">{text}</p>}
      </div>
      {link && (
        <Link className="text-link" to={to}>
          {link}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </div>
  );
}
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="AA Coffee Machine Solution home">
      <img src="/images/aa-logo.png" alt="" width={2000} height={2000} />
    </Link>
  );
}
const nav = [
  ["/", "Home"],
  ["/products", "Products"],
  ["/services", "Services"],
  ["/wholesale", "Wholesale"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
];
export function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);
  return (
    <>
      <div className="announcement">
        <span>Your complete coffee equipment partner.</span>
        <Link to="/services">
          Equipment. Expertise. Everything you need.
          <ArrowUpRight size={12} />
        </Link>
      </div>
      <header className="header">
        <div className="container nav-inner">
          <Logo />
          <nav className={open ? "navigation open" : "navigation"} aria-label="Main navigation">
            {nav.map(([to, label]) => (
              <NavLink end={to === "/"} key={to} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="nav-quote" to="/contact?type=General">
            Get a Quote
            <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
      <External
        href={channels.WhatsApp}
        className="floating-whatsapp"
        aria-label="Chat with AA Coffee Machine Solution on WhatsApp"
      >
        <BrandIcon name="WhatsApp" size={25} />
        <span>Let’s talk coffee</span>
      </External>
    </>
  );
}
export function ProductCard({ product, catalog = false }: { product: Product; catalog?: boolean }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img
          loading="lazy"
          src={product.image}
          alt={`${product.brand} ${product.model} ${product.type === "Grinder" ? "coffee grinder" : "espresso machine"} — model reference photo`}
        />
        <span className="condition">Brand New</span>
        <span className="product-view">
          <ArrowUpRight size={21} />
        </span>
      </Link>
      <div className="product-info">
        <p className="product-brand">{product.brand}</p>
        <h3>
          <Link to={`/products/${product.id}`}>{product.model}</Link>
        </h3>
        <p className="product-spec">{product.specs}</p>
        <div className="product-bottom">
          <span>Request a quote</span>
          <Link to={`/products/${product.id}`} aria-label={`View ${product.model} details`}>
            {catalog ? "View details" : "Discover"}
            <ArrowRight size={15} />
          </Link>
        </div>
        {catalog && (
          <Link
            className="catalog-quote"
            to={`/contact?product=${encodeURIComponent(`${product.brand} ${product.model}`)}`}
          >
            Request a Quote
            <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </article>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2>
          Let’s build something
          <br />
          great together.
        </h2>
        <p>
          Opening a new café, upgrading your equipment, or looking for reliable
          <br className="desktop-break" /> technical support? You bring the ambition. We’ll bring
          the expertise.
        </p>
        <div className="button-row">
          <Button to="/contact">Contact Our Team</Button>
          <Button to="/products" secondary>
            Browse Equipment
          </Button>
        </div>
      </div>
      <span className="cta-watermark" aria-hidden="true">
        AA.
      </span>
    </section>
  );
}
export function SocialCards() {
  const descriptions = {
    Facebook: "Follow us and send us a message.",
    Viber: "Call or message us directly.",
    TikTok: "Discover our machines and latest updates.",
    LINE: "Direct inquiries and technical support.",
    WhatsApp: "Quick assistance and equipment quotations.",
  };
  return (
    <div className="social-cards">
      {(Object.keys(channels) as (keyof typeof channels)[]).map((name) => (
        <External href={channels[name]} key={name} className="social-card">
          <span className={`social-symbol ${name.toLowerCase()}`}>
            <BrandIcon name={name} size={23} />
          </span>
          <h3>{name}</h3>
          <p>{descriptions[name]}</p>
          <span className="text-link">
            {name === "Facebook" || name === "TikTok"
              ? "Connect with us"
              : "Start a conversation"}
            <ArrowUpRight size={16} />
          </span>
        </External>
      ))}
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Your complete coffee equipment partner.
              <br />
              Premium machines. Expert service.
              <br />
              Long-term relationships.
            </p>
            <div className="social-icons">
              {(Object.keys(channels) as (keyof typeof channels)[]).map((name) => (
                <External key={name} href={channels[name]} aria-label={name}>
                  <BrandIcon name={name} size={17} />
                </External>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore Equipment</h4>
            {categories.map(({ id, name }) => (
              <Link key={id} to={`/products?category=${id}`}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <h4>How We Can Help</h4>
            <Link to="/services">Technical Services</Link>
            <Link to="/wholesale">Wholesale & Business</Link>
            <Link to="/about">About AA Coffee Machine Solution</Link>
            <Link to="/contact">Contact Our Team</Link>
          </div>
          <div className="footer-contact">
            <h4>Let’s Talk Coffee</h4>
            <p>
              The right equipment starts with
              <br />a good conversation.
            </p>
            <External href={whatsapp()}>
              Chat on WhatsApp
              <ArrowUpRight size={15} />
            </External>
            <External href={channels.LINE}>
              Connect on LINE
              <ArrowUpRight size={15} />
            </External>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AA Coffee Machine Solution. All rights reserved.</span>
          <span>Equipment. Expertise. Partnership.</span>
        </div>
      </div>
    </footer>
  );
}
export const benefitIcons = [PackageCheck, Building2, Wrench, Truck, ShieldCheck, Headset];
export function Breadcrumb({ current, parent }: { current: string; parent?: string }) {
  return (
    <div className="breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight size={12} />
      {parent && (
        <>
          <Link to="/products">{parent}</Link>
          <ChevronRight size={12} />
        </>
      )}
      <span>{current}</span>
    </div>
  );
}
