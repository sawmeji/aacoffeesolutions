import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Wrench,
  ShieldCheck,
  Settings2,
  Coffee,
  Building2,
  Home as HomeIcon,
  MapPin,
  Phone,
  Mail,
  Plus,
  Minus,
  SlidersHorizontal,
  Search,
  X,
} from "lucide-react";
import {
  categories,
  clientLogos,
  communityPhotos,
  photos,
  products,
  services,
  channels,
  whatsapp,
  serviceMessage,
  wholesaleMessage,
} from "./data";
import {
  Button,
  SectionTitle,
  ProductCard,
  FinalCTA,
  External,
  BrandIcon,
  SocialCards,
  benefitIcons,
  Breadcrumb,
} from "./components";

export function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={photos.hero}
          alt="Professional stainless steel espresso machine ready for service in a coffee bar"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="eyebrow">
            <span />
            PRECISION. PERFORMANCE. PARTNERSHIP.
          </p>
          <h1>
            Professional
            <br />
            Coffee Equipment.
            <br />
            <span>Complete Solutions.</span>
          </h1>
          <p className="hero-description">
            Brand-new espresso machines, a focused selection of grinders,
            <br className="desktop-break" /> and the technical support to keep your coffee
            <br className="desktop-break" /> business running.
          </p>
          <div className="button-row">
            <Button to="/products">Explore Machines</Button>
            <Link to="/contact" className="hero-secondary">
              Talk to Our Experts
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <ShieldCheck size={16} />
              Quality you can trust
            </span>
            <i />
            <span>
              <Wrench size={16} />
              Expert technical support
            </span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>BUILT FOR BETTER COFFEE.</span>
          <a href="#introduction">
            DISCOVER THE DIFFERENCE
            <ChevronDown size={16} />
          </a>
          <span>
            01 <span className="hero-line" /> 03
          </span>
        </div>
      </section>
      <section className="brand-strip">
        <div className="container">
          <span className="brand-strip-label">
            EXCEPTIONAL BRANDS.
            <br />
            ONE TRUSTED PARTNER.
          </span>
          <span className="brand-word la-marzocco">
            la marzocco<span>HANDMADE IN FLORENCE</span>
          </span>
          <span className="brand-word simonelli">
            NUOVA
            <br />
            <b>SIMONELLI</b>
          </span>
          <span className="brand-word casadio">
            CASADIO<span>ESPRESSO MACHINES</span>
          </span>
          <span className="brand-word font-serif text-[clamp(15px,2vw,23px)] font-semibold">
            BEZZERA<span>ESPRESSO MACHINES</span>
          </span>
          <span className="brand-word text-[clamp(16px,2.2vw,25px)] font-bold tracking-[0.09em]">
            CONTI<span>COMMERCIAL ESPRESSO</span>
          </span>
          <span className="brand-word eureka">
            eureka<span>FIRENZE 1920</span>
          </span>
        </div>
      </section>
      <section id="introduction" className="container intro-section reveal">
        <div>
          <p className="eyebrow">THE AA COFFEE MACHINE SOLUTION DIFFERENCE</p>
          <h2>
            More than just
            <br />
            coffee machines.
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            Great coffee starts with the right equipment.
            <br />A great business starts with the right partner.
          </p>
          <p>
            We bring together premium coffee machines, considered advice, and hands-on technical
            expertise. From your first home setup to your next commercial venture, we’re with you at
            every step.
          </p>
          <Link className="text-link" to="/about">
            Meet AA Coffee Machine Solution
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="equipment-section section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="FIND YOUR PERFECT SETUP"
            title="Exceptional equipment. Every possibility."
            link="Explore all equipment"
          />
          <div className="category-grid">
            {categories.map((cat, i) => (
              <Link className="category-card" key={cat.id} to={`/products?category=${cat.id}`}>
                <div className="category-image">
                  <img loading="lazy" src={cat.image} alt={cat.name} />
                  <span className="category-number">0{i + 1}</span>
                </div>
                <div className="category-name">
                  <h3>{cat.name}</h3>
                  <ArrowUpRight size={20} />
                </div>
                <p>{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container why-section section-pad reveal">
        <SectionTitle
          eyebrow="CONFIDENCE IN EVERY CUP"
          title="The right partner makes all the difference."
        />
        <div className="benefit-grid">
          {[
            "Brand-New Equipment",
            "Retail & Wholesale",
            "Experienced Technicians",
            "Professional Installation",
            "Maintenance & Repair",
            "Dedicated After-Sales",
          ].map((title, i) => {
            const Icon = benefitIcons[i];
            return (
              <div key={title} className="benefit">
                <Icon size={25} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>
                  {
                    [
                      "More possibilities, without compromising on quality.",
                      "From one great machine to your next big expansion.",
                      "Real knowledge. Practical, hands-on expertise.",
                      "Set up for success from the very first extraction.",
                      "Keeping your equipment at its best, for longer.",
                      "A partnership that continues after your purchase.",
                    ][i]
                  }
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="service-feature">
        <div className="service-photo">
          <img
            loading="lazy"
            src={photos.service}
            alt="Hands-on work with professional espresso equipment"
          />
          <span className="image-caption">EXPERTISE THAT GOES BEYOND THE MACHINE.</span>
        </div>
        <div className="service-feature-copy">
          <p className="eyebrow">TECHNICAL EXPERTISE. REAL PEACE OF MIND.</p>
          <h2>
            Expert hands.
            <br />
            <span>Reliable performance.</span>
          </h2>
          <p>
            Behind every great coffee is a machine performing at its best. Our experienced
            technicians help keep it that way.
          </p>
          <div className="service-checks">
            {[
              "Professional installation & setup",
              "Preventive maintenance & servicing",
              "Expert repairs & troubleshooting",
              "Ongoing technical support",
            ].map((x) => (
              <span key={x}>
                <Check size={16} />
                {x}
              </span>
            ))}
          </div>
          <Button to="/services">Explore Our Services</Button>
        </div>
      </section>
      <section className="container section-pad">
        <SectionTitle
          eyebrow="SELECTED FOR EXCEPTIONAL COFFEE"
          title="Meet your next machine."
          text="A considered selection for every ambition, workflow, and space."
          link="View all products"
        />
        <div className="product-grid featured-grid home-featured-grid">
          {products
            .filter((product) => product.type !== "Grinder")
            .slice(0, 3)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
        <p className="sample-note">
          Explore our sample machine selection, with a small range of grinders to complete your
          setup. Model reference photos shown; confirm current stock, configuration, and pricing with
          our team.
        </p>
      </section>
      <BusinessSection />
      <CommunitySection />
      <section className="container section-pad connect-section">
        <SectionTitle
          eyebrow="ALWAYS WITHIN REACH"
          title="Good coffee starts with a conversation."
          text="Find us on your favorite platform. Our team is ready to help."
        />
        <SocialCards />
      </section>
      <FinalCTA />
    </>
  );
}
function CommunitySection() {
  return (
    <section className="community-section section-pad" aria-label="Coffee community">
      <div className="container">
        <SectionTitle
          eyebrow="BEYOND THE COUNTER"
          title="Coffee in the community."
          text="From latte art competitions to equipment in working cafés."
        />
        <article className="community-events">
          <CommunityGallery />
          <div className="community-events-copy">
            <p className="eyebrow">THE COFFEE SCENE</p>
            <h3>Sponsored events &amp; latte art competitions</h3>
            <p>
              Follow AA Coffee Machine Solution for sponsorship announcements, competition
              highlights, and event recaps.
            </p>
            <div className="community-social">
              <External href={channels.Facebook} className="text-link">
                Facebook <ArrowUpRight size={16} />
              </External>
              <External href={channels.Viber} className="text-link">
                Viber <ArrowUpRight size={16} />
              </External>
              <External href={channels.TikTok} className="text-link">
                TikTok <ArrowUpRight size={16} />
              </External>
            </div>
          </div>
        </article>
        <section className="cafe-buyer-strip" aria-labelledby="cafe-buyer-heading">
          <div className="cafe-buyer-heading">
            <div>
              <p className="eyebrow">CLIENT BRANDS</p>
              <h3 id="cafe-buyer-heading">Meet our clients.</h3>
            </div>
            <Link to="/contact?type=Wholesale" className="text-link">
              Request a café reference <ArrowUpRight size={17} />
            </Link>
          </div>
          <ul className="cafe-buyer-logos" aria-label="Client logos">
            {clientLogos.map(({ name, logo }) => (
              <li key={name}>
                <img src={logo} alt={name} width={480} height={480} loading="lazy" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
function CommunityGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = communityPhotos.length;
  const photo = communityPhotos[index];

  function showSlide(next: number) {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: ((next + count) % count) * track.clientWidth });
  }

  return (
    <div
      className="event-gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label="Coffee event reference photos"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        showSlide(index + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <div className="event-gallery-media">
        <div
          ref={trackRef}
          className="event-gallery-track"
          onScroll={(event) => {
            const track = event.currentTarget;
            if (track.clientWidth) {
              setIndex(
                Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth))),
              );
            }
          }}
        >
          {communityPhotos.map((slide, i) => (
            <div
              className="event-gallery-slide"
              key={slide.image}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <img src={slide.image} alt={slide.alt} loading="lazy" />
            </div>
          ))}
        </div>
        <span className="event-gallery-badge">Community event photos · No sponsorship implied</span>
      </div>
      <div className="event-gallery-footer">
        <div className="event-gallery-caption">
          <p role="status">
            <span className="event-gallery-count">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <strong>{photo.title}</strong>
          </p>
        </div>
        <div className="event-gallery-controls">
          <button type="button" onClick={() => showSlide(index - 1)} aria-label="Previous photo">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => showSlide(index + 1)} aria-label="Next photo">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
export function BusinessSection() {
  return (
    <section className="business-section section-pad">
      <div className="container">
        <SectionTitle
          eyebrow="YOUR AMBITION. OUR EXPERTISE."
          title="Solutions for every coffee business."
          text="Your space, your customers, your goals. Let’s find the right fit."
          link="Find your solution"
          to="/wholesale"
        />
        <div className="business-grid">
          {[
            {
              title: "Home & Personal Use",
              text: "Extraordinary coffee. Your own space.",
              image: photos.home,
              icon: HomeIcon,
              to: "/products?type=Home",
            },
            {
              title: "Cafés & Restaurants",
              text: "Made for your daily rhythm.",
              image: photos.cafe,
              icon: Coffee,
              to: "/products?type=Commercial",
            },
            {
              title: "Hotels & Commercial",
              text: "Consistency, at every scale.",
              image: photos.hero,
              icon: Building2,
              to: "/products?type=Commercial",
            },
          ].map(({ title, text, image, icon: Icon, to }) => (
            <Link key={title} className="business-card" to={to}>
              <img loading="lazy" src={image} alt={title} />
              <div>
                <Icon size={25} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
                <span>
                  <ArrowUpRight size={22} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Products() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const requestedCategory = params.get("category");
  const category = categories.find(({ id }) => id === requestedCategory)?.id ?? "all";
  const brand = params.get("brand") || "All brands";
  const type = params.get("type") || "All types";
  const price = params.get("price") || "All budgets";
  const [sort, setSort] = useState("featured");
  const normalizeSearch = (value: string) =>
    value.toLowerCase().normalize("NFD").replace(/[\p{M}\s-]+/gu, "");
  const searchTerm = normalizeSearch(search);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value.startsWith("All") || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { preventScrollReset: true });
  };
  let filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (brand === "All brands" || p.brand === brand) &&
      (type === "All types" || p.type === type) &&
      (price === "All budgets" || p.budget === Number(price)) &&
      normalizeSearch(`${p.brand} ${p.model}`).includes(searchTerm),
  );
  if (sort === "az") filtered = [...filtered].sort((a, b) => a.brand.localeCompare(b.brand));
  return (
    <>
      <div className="page-heading container">
        <Breadcrumb current="Equipment" />
        <p className="eyebrow">TOOLS FOR EXCEPTIONAL COFFEE</p>
        <h1>Find your next great machine.</h1>
        <p>Premium equipment. Thoughtful selection. The right fit for your ambition.</p>
      </div>
      <section className="container catalog">
        <div className="category-tabs">
          <button
            className={category === "all" ? "active" : ""}
            onClick={() => update("category", "all")}
          >
            All equipment
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={category === c.id ? "active" : ""}
              onClick={() => update("category", c.id)}
            >
              {c.short}
            </button>
          ))}
        </div>
        <div className="catalog-layout">
          <aside className="filters">
            <h3>
              <SlidersHorizontal size={17} />
              Refine your selection
            </h3>
            {[
              {
                label: "Brand",
                key: "brand",
                value: brand,
                values: ["All brands", ...new Set(products.map((p) => p.brand))],
              },
              {
                label: "Machine type",
                key: "type",
                value: type,
                values: ["All types", "Commercial", "Home", "Grinder"],
              },
            ].map((filter) => (
              <label key={filter.key}>
                {filter.label}
                <select value={filter.value} onChange={(e) => update(filter.key, e.target.value)}>
                  {filter.values.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
            <label>
              Investment level
              <select value={price} onChange={(e) => update("price", e.target.value)}>
                <option>All budgets</option>
                <option value="1">Essentials</option>
                <option value="2">Professional</option>
                <option value="3">Premium commercial</option>
              </select>
            </label>
            <p className="filter-note">
              All prices are quoted individually. Ask our team for a recommendation within your
              budget.
            </p>
            <label>
              Availability
              <select
                value={params.get("availability") || "all"}
                onChange={(e) => update("availability", e.target.value)}
              >
                <option value="all">All equipment</option>
                <option value="confirm">Confirm with our team</option>
              </select>
            </label>
            {params.has("availability") && (
              <p className="filter-note">
                Every sample listing requires stock confirmation before purchase.
              </p>
            )}
            <button
              className="reset-filters"
              onClick={() => {
                setParams({});
                setSearch("");
              }}
            >
              Reset filters
              <X size={13} />
            </button>
            <div className="filter-help">
              <Wrench size={22} />
              <h4>Need a little guidance?</h4>
              <p>Let’s find equipment that fits your business.</p>
              <Link to="/contact">
                Talk to an expert
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>
          <div>
            <div className="catalog-toolbar">
              <span>
                {filtered.length} sample {filtered.length === 1 ? "model" : "models"}
              </span>
              <label className="search-field">
                <Search size={16} />
                <input
                  aria-label="Search equipment"
                  placeholder="Search equipment"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="az">Brand: A–Z</option>
              </select>
            </div>
            <p className="catalog-disclosure">
              <strong>Sample catalog.</strong> Photos show the model, not an individual stock unit.
              Confirm stock, configuration, price, and any warranty with our team.
            </p>
            {filtered.length ? (
              <div className="product-grid catalog-grid">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} catalog />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={30} />
                <h3>No matching equipment</h3>
                <p>Try a different search or clear your filters.</p>
                <button
                  className="button"
                  onClick={() => {
                    setParams({});
                    setSearch("");
                  }}
                >
                  Clear filters
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function ProductDetail() {
  const { id } = useParams();
  const p = products.find((p) => p.id === id);
  const [image, setImage] = useState(0);
  const [expanded, setExpanded] = useState("Technical specifications");
  useEffect(() => {
    setImage(0);
  }, [id]);
  if (!p) return <NotFound />;
  const message = `Hello AA Coffee Machine Solution, I'm interested in your ${p.brand} ${p.model}. Could you please provide more information and pricing?`;
  const images = p.gallery;
  return (
    <>
      <section className="container product-detail">
        <Breadcrumb current={p.model} parent="Equipment" />
        <div className="detail-grid">
          <div>
            <div className="detail-main-image">
              <img
                src={images[image] || p.image}
                alt={`${p.brand} ${p.model} — model reference photo ${image + 1}`}
              />
              <span className="condition">Brand New</span>
            </div>
            {images.length > 1 && (
              <div className="gallery-thumbnails">
                {images.map((src, i) => (
                  <button
                    key={i}
                    className={image === i ? "selected" : ""}
                    onClick={() => setImage(i)}
                    aria-label={`View gallery image ${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
            <p className="sample-note">
              Model reference photos. Color and configuration may vary; ask our team to confirm
              the exact unit.
            </p>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{p.brand}</p>
            <h1>{p.model}</h1>
            <p className="detail-spec">{p.specs}</p>
            <p>{p.description}</p>
            {p.colorOptions && (
              <p>
                <strong>Available colors:</strong> {p.colorOptions.join(", ")}. Confirm your
                preferred finish with our team.
              </p>
            )}
            <div className="detail-price">
              <h3>Price on request</h3>
              <span>
                <span className="status-dot" />
                Availability: please confirm with our team
              </span>
            </div>
            <External className="button detail-wa" href={whatsapp(message)}>
              <BrandIcon name="WhatsApp" size={18} />
              Ask via WhatsApp
              <ArrowUpRight size={16} />
            </External>
            <div className="detail-contact-row">
              <External href={channels.LINE} className="button secondary">
                <BrandIcon name="LINE" size={17} />
                Contact via LINE
              </External>
              <Link
                to={`/contact?product=${encodeURIComponent(`${p.brand} ${p.model}`)}`}
                className="button secondary"
              >
                Send an Inquiry
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <Link to="/contact" className="text-link detail-sales">
              Contact Sales Team
              <ArrowRight size={15} />
            </Link>
            <p className="sample-note">
              Sample model for discovery. Inquire about this machine to confirm configuration,
              price, and current stock.
            </p>
            {["Technical specifications", "Features & workflow", "Warranty & after-sales"].map(
              (title) => (
                <div className="accordion" key={title}>
                  <button
                    onClick={() => setExpanded(expanded === title ? "" : title)}
                    aria-expanded={expanded === title}
                  >
                    {title}
                    {expanded === title ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  {expanded === title && (
                    <div>
                      {title === "Technical specifications" ? (
                        <>
                          <p>{p.specs}</p>
                          <p>
                            Configuration, dimensions, voltage, and water requirements must be
                            confirmed for the specific unit before purchase.
                          </p>
                        </>
                      ) : title === "Features & workflow" ? (
                        <p>
                          Designed for {p.type.toLowerCase()} use. Our team can help assess
                          capacity, workflow, grinder pairing, and installation requirements for
                          your setup.
                        </p>
                      ) : (
                        <p>
                          Warranty terms, inclusions, and after-sales options vary by model.
                          Please request written confirmation with your quotation. No
                          warranty is implied by this sample listing.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="container section-pad">
        <SectionTitle
          eyebrow="MORE POSSIBILITIES"
          title="Worth a closer look."
          link="All equipment"
        />
        <div className="product-grid featured-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 3)
            .map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
        </div>
      </section>
    </>
  );
}
export function Services() {
  return (
    <>
      <section className="split-page-hero">
        <div>
          <Breadcrumb current="Technical Services" />
          <p className="eyebrow">EXPERT HANDS. LASTING CONFIDENCE.</p>
          <h1>Keeping your coffee equipment performing at its best.</h1>
          <p>
            Professional installation, preventive maintenance, and thoughtful repairs. A reliable
            partner for the life of your machine.
          </p>
          <External className="button" href={whatsapp(serviceMessage)}>
            Request Technical Support
            <ArrowUpRight size={17} />
          </External>
        </div>
        <img src={photos.service} alt="Professional handling of espresso equipment" />
      </section>
      <section className="container section-pad">
        <SectionTitle
          eyebrow="SUPPORT AT EVERY STAGE"
          title="Good equipment deserves expert care."
        />
        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = [Settings2, ShieldCheck, Wrench, Coffee][i];
            return (
              <article className="service-card" key={s.title}>
                <span className="service-index">0{i + 1}</span>
                <Icon size={30} strokeWidth={1.3} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <External
                  href={whatsapp(`${serviceMessage} I'm looking for ${s.title.toLowerCase()}.`)}
                  className="text-link"
                >
                  Discuss your requirements
                  <ArrowUpRight size={16} />
                </External>
              </article>
            );
          })}
        </div>
      </section>
      <section className="process-section section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="A CLEAR PATH FORWARD"
            title="From first call to better performance."
          />
          <div className="process-grid">
            {[
              [
                "Tell us what’s happening",
                "Share your machine model, location, and the support you need.",
              ],
              [
                "We assess your needs",
                "Our team discusses the issue, next steps, and service availability.",
              ],
              [
                "Agree on a plan",
                "Review the scope, timing, and quotation before any work begins.",
              ],
              [
                "Back to better coffee",
                "Get practical aftercare advice and discuss ongoing support.",
              ],
            ].map(([title, text], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container section-pad inquiry-split">
        <div>
          <p className="eyebrow">LET’S GET YOU BACK TO WORK</p>
          <h2>
            How can we help
            <br />
            your machine?
          </h2>
          <p>Tell us a little about your equipment. We’ll help you work out the next step.</p>
          <External href={channels.LINE} className="text-link">
            Prefer LINE? Talk to us here
            <ArrowUpRight size={16} />
          </External>
        </div>
        <ContactForm initialType="Technical Service" />
      </section>
    </>
  );
}
export function Wholesale() {
  return (
    <>
      <section className="split-page-hero wholesale-hero">
        <div>
          <Breadcrumb current="Wholesale & Business" />
          <p className="eyebrow">BUILT AROUND YOUR BUSINESS</p>
          <h1>Professional coffee equipment for growing businesses.</h1>
          <p>
            From a first café to a multi-location operation. One knowledgeable partner for
            equipment, installation, and ongoing support.
          </p>
          <External href={whatsapp(wholesaleMessage)} className="button">
            Request a Wholesale Quote
            <ArrowUpRight size={17} />
          </External>
        </div>
        <img src={photos.hero} alt="Commercial espresso machine in a professional coffee bar" />
      </section>
      <section className="container section-pad">
        <SectionTitle
          eyebrow="MORE THAN SUPPLY"
          title="A complete solution. A long-term partner."
        />
        <div className="wholesale-grid">
          {[
            [
              "Wholesale supply",
              "Explore brand-new espresso machines and grinders for your business.",
            ],
            [
              "Bulk equipment purchasing",
              "Build a considered equipment list for multiple sites or a larger operation.",
            ],
            [
              "New café setup",
              "Create a practical setup with machines, grinders, and workflow guidance.",
            ],
            [
              "Commercial recommendations",
              "Choose equipment around your menu, customer volume, space, and budget.",
            ],
            [
              "Equipment sourcing",
              "Discuss specific brands, configurations, and availability with our team.",
            ],
            [
              "Installation & ongoing care",
              "Plan for professional setup, preventive maintenance, and technical support.",
            ],
          ].map(([title, text], i) => (
            <div key={title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <BusinessSection />
      <section className="container section-pad inquiry-split">
        <div>
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2>
            Let’s make your
            <br />
            vision work.
          </h2>
          <p>
            Share your project, estimated quantity, and timeline. We’ll discuss the right equipment
            and a tailored quotation.
          </p>
        </div>
        <ContactForm initialType="Wholesale" />
      </section>
    </>
  );
}
export function About() {
  return (
    <>
      <section className="about-hero container">
        <Breadcrumb current="About Us" />
        <p className="eyebrow">EQUIPMENT. EXPERTISE. PARTNERSHIP.</p>
        <h1>
          Your trusted partner
          <br />
          in coffee equipment.
        </h1>
        <div>
          <p>
            We believe the best coffee businesses are built on the right foundations: dependable
            equipment, honest guidance, and people who care.
          </p>
          <p>
            AA Coffee Machine Solution brings retail, wholesale supply, and technical expertise
            together under one roof. Our purpose is simple: help you find the right setup, and keep
            it working beautifully.
          </p>
        </div>
        <img src={photos.hero} alt="Precision-built professional espresso equipment" />
      </section>
      <section className="container section-pad">
        <SectionTitle eyebrow="WHAT WE STAND FOR" title="Considered equipment. Committed people." />
        <div className="values-grid">
          {[
            [
              "Quality with purpose",
              "We focus on fit, performance, and transparency when recommending new espresso machines and grinders. Ask us for the details that matter to your decision.",
            ],
            [
              "Knowledge you can use",
              "Practical advice, clear explanations, and recommendations grounded in the way you make coffee.",
            ],
            [
              "Partnership beyond purchase",
              "Installation, maintenance, repair, and technical support — because a good relationship doesn’t end with a sale.",
            ],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="service-feature">
        <div className="service-photo">
          <img src={photos.service} alt="Hands-on expertise with espresso equipment" />
        </div>
        <div className="service-feature-copy">
          <p className="eyebrow">PEOPLE BEHIND THE PERFORMANCE</p>
          <h2>
            Technical expertise.
            <br />A personal approach.
          </h2>
          <p>
            Whether you’re learning your first machine or running a busy coffee bar, you deserve
            clear answers and practical help. Our team brings equipment knowledge and hands-on
            support to every conversation.
          </p>
          <Button to="/services">Meet Our Services</Button>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function ContactForm({ initialType = "General" }: { initialType?: string }) {
  const [params] = useSearchParams();
  const [type, setType] = useState(params.get("type") || initialType);
  const [composed, setComposed] = useState(false);
  const [draft, setDraft] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Hello AA Coffee Machine Solution,\nI have a ${type.toLowerCase()} inquiry.\nName: ${data.get("name")}\nReply contact: ${data.get("contact")}\n${data.get("company") ? `Company: ${data.get("company")}\n` : ""}${data.get("equipment") ? `Equipment / quantity: ${data.get("equipment")}\n` : ""}Message: ${data.get("message")}`;
    setDraft(message);
    setComposed(true);
  };
  return (
    <form className="contact-form" onSubmit={submit}>
      <h3>Let’s start a conversation.</h3>
      <div className="form-type-tabs">
        {["General", "Wholesale", "Technical Service"].map((t) => (
          <button
            type="button"
            className={type === t ? "active" : ""}
            key={t}
            onClick={() => {
              setType(t);
              setComposed(false);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            placeholder="Full name"
            required
            autoComplete="name"
            onChange={() => setComposed(false)}
          />
        </label>
        <label>
          Email or phone
          <input
            name="contact"
            placeholder="How can we reach you?"
            required
            onChange={() => setComposed(false)}
          />
        </label>
      </div>
      {type === "Wholesale" && (
        <label>
          Company / business
          <input
            name="company"
            required
            placeholder="Your business name"
            onChange={() => setComposed(false)}
          />
        </label>
      )}
      {type !== "General" && (
        <label>
          {type === "Wholesale" ? "Equipment & estimated quantity" : "Machine brand & model"}
          <input
            name="equipment"
            required
            placeholder={
              type === "Wholesale"
                ? "e.g. 3 commercial machines and grinders"
                : "e.g. La Marzocco Linea Classic"
            }
            onChange={() => setComposed(false)}
          />
        </label>
      )}
      <label>
        Your message
        <textarea
          name="message"
          rows={4}
          required
          defaultValue={
            params.get("product")
              ? `I'm interested in ${params.get("product")}. Please share pricing and availability.`
              : ""
          }
          placeholder={
            type === "Technical Service"
              ? "Describe the issue and your service location…"
              : "Tell us what you have in mind…"
          }
          onChange={() => setComposed(false)}
        />
      </label>
      <p className="form-note">
        Your inquiry is prepared for WhatsApp, not stored or sent by this website. Review it, then
        send it directly to our team.
      </p>
      <button type="submit" className="button">
        Prepare Inquiry
        <ArrowRight size={17} />
      </button>
      {composed && (
        <div className="form-confirmation" role="status">
          <Check size={20} />
          <div>
            <strong>Your inquiry is ready.</strong>
            <p>Open WhatsApp to review your message and press send.</p>
            <External href={whatsapp(draft)} className="text-link">
              Continue to WhatsApp
              <ArrowUpRight size={17} />
            </External>
          </div>
        </div>
      )}
    </form>
  );
}
export function Contact() {
  return (
    <>
      <section className="container page-heading contact-heading">
        <Breadcrumb current="Contact" />
        <p className="eyebrow">GOOD CONVERSATIONS. GREAT POSSIBILITIES.</p>
        <h1>Let’s talk coffee.</h1>
        <p>
          A new machine, a growing business, or a little technical help.
          <br />
          Whatever’s next, we’re here to help you get there.
        </p>
      </section>
      <section className="container">
        <SocialCards />
      </section>
      <section className="container section-pad inquiry-split contact-inquiry">
        <div>
          <p className="eyebrow">YOUR COMPLETE COFFEE EQUIPMENT PARTNER</p>
          <h2>
            The right solution
            <br />
            starts here.
          </h2>
          <p>Tell us what you’re looking for and our team will guide you through the options.</p>
          <div className="contact-information">
            <div>
              <Phone size={20} />
              <span>
                <small>PHONE / WHATSAPP</small>
                <a href="tel:+66990724347">+66 99 072 4347</a>
              </span>
            </div>
            <div>
              <Phone size={20} />
              <span>
                <small>VIBER</small>
                <External href={channels.Viber}>+66 80 938 1031</External>
              </span>
            </div>
            <div>
              <BrandIcon name="LINE" size={20} />
              <span>
                <small>LINE ID</small>
                <External href={channels.LINE}>aungthet1992</External>
              </span>
            </div>
            <div>
              <Mail size={20} />
              <span>
                <small>EMAIL</small>
                <a href="mailto:aacoffeemachinesolutions@gmail.com">
                  aacoffeemachinesolutions@gmail.com
                </a>
              </span>
            </div>
            <div>
              <MapPin size={20} />
              <span>
                <small>VISIT US</small>
                <span>Bangkok, Thailand</span>
              </span>
            </div>
          </div>
          <div className="map-placeholder">
            <iframe
              title="Map of Bangkok, Thailand"
              src="https://www.google.com/maps?q=Bangkok%2C%20Thailand&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p>Bangkok, Thailand · Contact our team for the exact business address and directions.</p>
          </div>
        </div>
        <ContactForm />
      </section>
      <FinalCTA />
    </>
  );
}
export function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">A SMALL DETOUR</p>
      <h1>This page isn’t on the menu.</h1>
      <p>Let’s get you back to the equipment and expertise you’re looking for.</p>
      <Button to="/">Back to Home</Button>
    </section>
  );
}
