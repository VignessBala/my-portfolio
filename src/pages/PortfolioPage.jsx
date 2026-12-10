import React, { useEffect, useRef, useState } from "react";
import Form from "../components/Contact/Form";
import { profile } from "../data/profile";
import portrait from "../assets/BvDPlinkedin1.png";
import wishlistImage from "../assets/project-wishlist-plus-artwork.jpg";
import momoImage from "../assets/project-mtn-momo-artwork.jpg";
import auditImage from "../assets/project-auto-audit-artwork.jpg";
import bankingImage from "../assets/project-starcbs-artwork.jpg";
import palletRmsImage from "../assets/project-pallet-rms-artwork.jpg";
import digirackImage from "../assets/project-digirack-artwork.jpg";
import palletMoveImage from "../assets/project-pallet-move-artwork.jpg";
import twinleavesImage from "../assets/project-twinleaves-artwork.jpg";
import reactLogo from "../assets/code/react.png";
import nextLogo from "../assets/code/nxt.svg";
import jsLogo from "../assets/code/js.png";
import tailwindLogo from "../assets/code/tail.svg";
import sassLogo from "../assets/code/sass.svg";
import firebaseLogo from "../assets/code/firebase.webp";
import gitLogo from "../assets/code/git.png";
import htmlLogo from "../assets/code/html.png";
import cssLogo from "../assets/code/css.svg";
import javaLogo from "../assets/code/java.svg";
import reduxLogo from "../assets/code/red.svg";
import angularLogo from "../assets/code/angu.svg";
import sqlLogo from "../assets/code/sql.svg";
import jiraLogo from "../assets/code/jira.svg";
import apiLogo from "../assets/code/restapi.svg";
import Icon from "./Icon";
import Globe from "./Globe";
import Starfield from "./Starfield";
import { usePortfolioMotion } from "./usePortfolioMotion";
import "./portfolio.css";

const navigation = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "products", label: "Products" },
  { id: "myself", label: "About" },
  { id: "history", label: "Experience" },
  { id: "skills", label: "Skills" },
];

const projectImages = {
  "Pallet RMS": palletRmsImage,
  Digirack: digirackImage,
  "Pallet Move": palletMoveImage,
  Twinleaves: twinleavesImage,
  "Wishlist Plus": wishlistImage,
  "MTN MoMo Uganda": momoImage,
  "Auto Audit / Let’s Dine": auditImage,
  STARCBS: bankingImage,
};

const tools = [
  { name: "React Native", logo: reactLogo },
  { name: "React", logo: reactLogo },
  { name: "Next.js", logo: nextLogo },
  { name: "JavaScript", logo: jsLogo },
  { name: "Redux", logo: reduxLogo },
  { name: "Firebase", logo: firebaseLogo },
  { name: "REST APIs", logo: apiLogo },
  { name: "Tailwind", logo: tailwindLogo },
  { name: "Sass", logo: sassLogo },
  { name: "Angular", logo: angularLogo },
  { name: "Java", logo: javaLogo },
  { name: "SQL", logo: sqlLogo },
  { name: "HTML", logo: htmlLogo },
  { name: "CSS", logo: cssLogo },
  { name: "Git", logo: gitLogo },
  { name: "Jira", logo: jiraLogo },
];

const statIcons = ["clock", "phoneDevice", "layers", "shield"];

const splitStack = (stack) => stack?.split(/,|\//).map((item) => item.trim()).filter(Boolean) ?? [];

function ExternalLink({ link, className, context, children }) {
  return (
    <a
      className={className}
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={context ? `${link.label} for ${context}` : undefined}
    >
      {children ?? link.label}
    </a>
  );
}

function LinkChips({ links, title }) {
  if (!links?.length) return null;
  return (
    <div className="chip-links">
      {links.map((link) => (
        <ExternalLink key={link.href} link={link} context={title} className="chip-link">
          <Icon name="arrowUpRight" size={13} strokeWidth={2.2} />
          {link.label}
        </ExternalLink>
      ))}
    </div>
  );
}

function Tags({ items }) {
  if (!items.length) return null;
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function SectionHeading({ id, icon, eyebrow, children, intro }) {
  return (
    <header className="section-heading" data-reveal="">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>
        <Icon name={icon} size={22} />
        <span>{children}</span>
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY >= 480);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a className={`back-to-top${visible ? " is-visible" : ""}`} href="#hero" aria-label="Back to top">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20V4m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

function Hero() {
  const greeting = ["Hi.", "I’m"];
  return (
    <section id="hero" className="shell hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-inner">
        <div className="avatar" data-pointer="tilt">
          <span className="avatar-ring" aria-hidden="true" />
          <img src={portrait} alt="Bala Vigness" width="1254" height="1254" fetchPriority="high" />
        </div>

        <p className="status-pill hero-in" style={{ "--d": 1 }}>
          <span className="status-dot" aria-hidden="true" />
          Open to freelance projects
        </p>

        <h1 id="hero-title">
          {greeting.map((word, index) => (
            <span className="hero-word" key={word} style={{ "--d": index + 2 }}>{word}&nbsp;</span>
          ))}
          <span className="hero-word script" style={{ "--d": 4 }}>Bala Vigness</span>
        </h1>

        <p className="hero-role hero-in" style={{ "--d": 5 }}>{profile.title}</p>

        <p className="hero-description hero-in" style={{ "--d": 6 }}>
          I lead engineering at Pallet and build{" "}
          <span className="hand-mark">
            web &amp; mobile products
            <svg viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 9c40-6 90-8 216-2" />
            </svg>
          </span>{" "}
          for founders and teams — React Native apps, React platforms, Shopify and Telegram automation.
        </p>

        <div className="hero-actions hero-in" style={{ "--d": 7 }}>
          <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          <a className="icon-button" href={`tel:${profile.phoneLink}`} aria-label="Phone"><Icon name="phone" /></a>
          <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a className="icon-button" href={profile.resumePath} target="_blank" rel="noreferrer" aria-label="Résumé"><Icon name="file" /></a>
          <span className="hero-divider" aria-hidden="true" />
          <a className="pill-button" href="#projects">
            View my work <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>

      <a className="scroll-cue" href="#overview" aria-label="Scroll to overview">
        <span />
      </a>
    </section>
  );
}

function Bento() {
  return (
    <section id="overview" className="shell bento" aria-label="At a glance">
      <article className="glow-card bento-card bento-location" data-reveal="" data-glow="">
        <h3 className="card-title"><Icon name="pin" />Bengaluru, IN</h3>
        <Globe />
      </article>

      {profile.stats.map(({ value, label }, index) => (
        <article className={`glow-card bento-card bento-stat bento-stat-${index + 1}`} key={label} data-reveal="" data-glow="" style={{ "--i": index }}>
          <h3 className="card-title"><Icon name={statIcons[index]} />{label}</h3>
          <p className="stat-value">
            <span className="portfolio-sr-only">{value}</span>
            <span aria-hidden="true" data-counter={value}>{value}</span>
          </p>
        </article>
      ))}

      <article className="glow-card bento-card bento-tools" data-reveal="" data-glow="">
        <h3 className="card-title"><Icon name="wrench" />Tools I reach for</h3>
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((row) => (
            <div className={`marquee-track${row ? " is-reverse" : ""}`} key={row}>
              {[...tools, ...tools].map((tool, index) => {
                const item = row ? tools[(index + 7) % tools.length] : tool;
                return (
                  <span className="tool-chip" key={`${item.name}-${index}`}>
                    <img src={item.logo} alt="" width="20" height="20" loading="lazy" />
                    {item.name}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <p className="portfolio-sr-only">{tools.map((tool) => tool.name).join(", ")}</p>
      </article>

      <article className="glow-card bento-card bento-connect" data-reveal="" data-glow="">
        <h3 className="card-title"><Icon name="link" />Connect</h3>
        <ul className="connect-list">
          <li><a href={`mailto:${profile.email}`}><Icon name="mail" />Email</a></li>
          <li><a href={`tel:${profile.phoneLink}`}><Icon name="phone" />Phone</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a></li>
          <li><a href={profile.resumePath} target="_blank" rel="noreferrer"><Icon name="file" />Résumé</a></li>
        </ul>
      </article>

      <article className="glow-card bento-card bento-shipping" data-reveal="" data-glow="">
        <h3 className="card-title"><Icon name="rocket" />Now shipping</h3>
        <div className="shipping-row">
          <span className="shipping-badge" aria-hidden="true"><Icon name="shield" size={22} /></span>
          <div>
            <strong>TeleVault Lite</strong>
            <span>Telegram membership automation · release candidate</span>
          </div>
        </div>
        <div className="shipping-progress" aria-hidden="true"><span /></div>
      </article>

      <article className="glow-card bento-card bento-fav" data-reveal="" data-glow="">
        <h3 className="card-title"><Icon name="heart" />Fav stack</h3>
        <p className="fav-row">
          <img src={reactLogo} alt="" width="34" height="34" />
          React Native
        </p>
      </article>
    </section>
  );
}

const freelanceServices = [
  { icon: "phoneDevice", title: "Mobile app development", description: "Build or improve iOS and Android apps, from MVPs to production releases.", stack: "React Native / Expo / TypeScript" },
  { icon: "layers", title: "Web apps & dashboards", description: "Responsive business platforms, SaaS interfaces and data-rich dashboards.", stack: "React / Next.js / REST APIs" },
  { icon: "send", title: "Telegram bots & automation", description: "Custom bots, paid membership workflows, notifications and business integrations.", stack: "Telegram Bot API / Node.js / SQLite" },
  { icon: "grid", title: "Shopify development", description: "Merchant-facing interfaces, app integrations and e-commerce workflows.", stack: "Shopify / Polaris / React" },
  { icon: "sparkles", title: "Business & AI integrations", description: "Connect systems, automate repetitive work and explore AI-powered workflows tailored to your needs.", stack: "APIs / Node.js / Workflow design" },
  { icon: "code", title: "Engineering consulting", description: "Architecture reviews, debugging, performance improvements and release support.", stack: "System design / CI/CD / Git" },
];

function FreelanceServices() {
  return (
    <section id="services" className="shell section" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        icon="grid"
        eyebrow="Services"
        intro="Independent engineering services for founders, businesses and teams. From a focused integration to a complete product, we define the scope together."
      >
        What I can build
      </SectionHeading>
      <div className="services-grid">
        {freelanceServices.map((service, index) => (
          <article className="glow-card service-card" key={service.title} data-reveal="" data-glow="" style={{ "--i": index % 3 }}>
            <span className="service-icon"><Icon name={service.icon} size={22} /></span>
            <span className="eyebrow">{String(index + 1).padStart(2, "0")} / Service</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <Tags items={splitStack(service.stack)} />
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry: ${service.title}`)}`} className="text-link">
              Discuss this service <Icon name="arrowUpRight" size={14} />
            </a>
          </article>
        ))}
      </div>
      <div className="process glow-card" data-reveal="" data-glow="">
        <h3>How we work</h3>
        <ol>
          {["Discovery & scope", "Design & development", "Testing & review", "Delivery & handover"].map((step, index) => (
            <li key={step} style={{ "--i": index }}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>
          ))}
        </ol>
        <a href="#contact" className="pill-button pill-button--light">Start a conversation <Icon name="arrow" size={15} /></a>
      </div>
    </section>
  );
}

const botLineup = [
  { name: "TeleCommerce", category: "Commerce", icon: "commerce", description: "Bring Shopify commerce into Telegram with product browsing, order tracking and merchant notifications.", features: ["Product catalogue", "Order updates", "Merchant workflows"] },
  { name: "TeleAgent", category: "AI & support", icon: "agent", description: "An AI-assisted business support concept for answering customer questions, qualifying leads and connecting to business knowledge.", features: ["Knowledge assistant", "Lead qualification", "Support workflows"] },
  { name: "TeleAlert", category: "Notifications", icon: "alert", description: "Personalized notifications for relevant jobs, deals and product availability using authorized data sources.", features: ["Custom filters", "Scheduled alerts", "Authorized data integrations"] },
  { name: "TeleFinance", category: "Personal finance", icon: "finance", description: "A Telegram-first personal finance concept for expense records, EMI schedules and payment reminders.", features: ["Expense tracking", "EMI reminders", "Budget summaries"] },
];

function ProductMark({ type }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "commerce" && <><path d="M10 17h28l3 24H7l3-24Z" /><path d="M17 17v-4a7 7 0 0 1 14 0v4" /></>}
      {type === "agent" && <><rect x="8" y="12" width="32" height="26" rx="7" /><path d="M24 12V6m-8 24h16M8 21H4m36 0h4" /><circle cx="17" cy="22" r="2" /><circle cx="31" cy="22" r="2" /></>}
      {type === "alert" && <path d="M10 33h28l-4-6V19a10 10 0 0 0-20 0v8l-4 6Zm9 5a5 5 0 0 0 10 0M24 5v4" />}
      {type === "finance" && <><rect x="6" y="11" width="36" height="29" rx="5" /><path d="M6 18h36m0 7H30v8h12" /><circle cx="34" cy="29" r="1" /></>}
    </svg>
  );
}

function IndependentProduct() {
  return (
    <section id="products" className="shell section" aria-labelledby="products-title">
      <SectionHeading
        id="products-title"
        icon="rocket"
        eyebrow="Products"
        intro="A Telegram-first product lineup focused on practical automation for businesses and individuals."
      >
        Independent products
      </SectionHeading>

      <article className="glow-card product-feature" data-reveal="" data-glow="">
        <div className="product-art" aria-hidden="true">
          <div className="product-orbit"><span /><span /><span /></div>
          <svg viewBox="0 0 160 160" width="104" height="104" fill="none">
            <path d="M80 15 133 35v42c0 34-23 55-53 68-30-13-53-34-53-68V35L80 15Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity=".08" />
            <rect x="54" y="69" width="52" height="42" rx="7" stroke="currentColor" strokeWidth="3" />
            <path d="M64 69V56a16 16 0 0 1 32 0v13M80 86v10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <strong>TeleVault</strong>
          <span>Membership automation</span>
        </div>
        <div className="product-copy">
          <p className="eyebrow">Self-built product · Release candidate</p>
          <h3>TeleVault Lite</h3>
          <p>A self-hosted Telegram bot designed to simplify paid private-channel memberships for creators and educators.</p>
          <ul className="check-list">
            <li>Automated membership access, expiry and renewal reminders</li>
            <li>Interactive operator dashboard and customer records</li>
            <li>Telegram Stars checkout, refund tools and SQLite storage</li>
          </ul>
          <Tags items={["Node.js", "Telegram Bot API", "SQLite", "Docker"]} />
          <p className="product-note">Demo admission and removal tested. Live payment and refund verification is still pending.</p>
          <a className="pill-button pill-button--light" href={`mailto:${profile.email}?subject=TeleVault%20demo%20request`}>
            Request a demo <Icon name="arrow" size={15} />
          </a>
        </div>
      </article>

      <div className="lineup-heading" data-reveal="">
        <h3>Product roadmap</h3>
        <p>Planned concepts — not yet available for purchase. Register your interest or discuss a custom build.</p>
      </div>
      <div className="lineup">
        {botLineup.map((bot, index) => (
          <article className={`glow-card lineup-card lineup-card--${bot.icon}`} key={bot.name} data-reveal="" data-glow="" style={{ "--i": index }}>
            <div className="lineup-top">
              <span className="lineup-icon"><ProductMark type={bot.icon} /></span>
              <span className="lineup-status">Planned</span>
            </div>
            <p className="eyebrow">{bot.category}</p>
            <h4>{bot.name}</h4>
            <p>{bot.description}</p>
            <ul className="check-list">{bot.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(`${bot.name} — product interest`)}`}>
              Register interest <Icon name="arrowUpRight" size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

const SHOWCASE_INTERVAL = 6000;

function PalletShowcase() {
  const projects = profile.palletProjects;
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);
  const project = projects[active];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const select = (index, focus = false) => {
    const next = (index + projects.length) % projects.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (event.key in keys) {
      event.preventDefault();
      select(active + keys[event.key], true);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      select(event.key === "Home" ? 0 : projects.length - 1, true);
    }
  };

  return (
    <div className="showcase" ref={rootRef} data-reveal="" data-inview={inView ? "" : undefined}>
      <div className="showcase-tabs" role="tablist" aria-label="Pallet projects" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {projects.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.title}
              ref={(node) => { tabRefs.current[index] = node; }}
              type="button"
              role="tab"
              id={`showcase-tab-${index}`}
              aria-selected={selected}
              aria-controls="showcase-panel"
              tabIndex={selected ? 0 : -1}
              className="showcase-tab"
              onClick={() => select(index)}
            >
              <span className="showcase-tab-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="showcase-tab-text">
                <strong>{item.title}</strong>
                <small>{item.label}</small>
              </span>
              {selected && (
                <span
                  className="showcase-timer"
                  aria-hidden="true"
                  style={{ animationDuration: `${SHOWCASE_INTERVAL}ms` }}
                  onAnimationEnd={() => select(active + 1)}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="glow-card showcase-panel" id="showcase-panel" role="tabpanel" aria-labelledby={`showcase-tab-${active}`} data-glow="">
        <div className="showcase-content" key={project.title}>
          <div className="showcase-head">
            <span className="showcase-big-number" aria-hidden="true">{String(active + 1).padStart(2, "0")}</span>
            <div>
              <p className="eyebrow">{project.label}</p>
              <h4>{project.title}</h4>
            </div>
          </div>
          <p className="showcase-summary">{project.summary}</p>
          {project.outcomes?.length > 0 && (
            <ul className="check-list showcase-outcomes">
              {project.outcomes.map((outcome, index) => <li key={outcome} style={{ "--i": index }}>{outcome}</li>)}
            </ul>
          )}
          <Tags items={splitStack(project.stack)} />
          <LinkChips links={project.links} title={project.title} />
        </div>
      </div>
    </div>
  );
}

function ProjectStack({ projects }) {
  return (
    <div className="stack">
      {projects.map((project, index) => (
        <article className="glow-card stack-card" key={project.title} style={{ "--i": index }} data-glow="">
          <div className="stack-image">
            <img src={projectImages[project.title]} alt="" width="1536" height="1024" loading="lazy" />
          </div>
          <div className="stack-body">
            <div className="stack-meta">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="eyebrow">{project.label ?? "Pallet · mobile app"}</span>
            </div>
            <h4>{project.title}</h4>
            <p>{project.summary}</p>
            {project.outcomes?.length > 0 && (
              <ul className="check-list">
                {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            )}
            <Tags items={splitStack(project.stack)} />
            <LinkChips links={project.links} title={project.title} />
          </div>
        </article>
      ))}
    </div>
  );
}

function ProjectIndex({ projects, offset }) {
  if (!projects.length) return null;
  return (
    <ul className="project-index">
      {projects.map((project, index) => (
        <li key={project.title} data-reveal="" style={{ "--i": index }}>
          <details>
            <summary>
              <span className="project-number">{String(offset + index + 1).padStart(2, "0")}</span>
              <strong>{project.title}</strong>
              <span className="index-label">{project.label}</span>
              <span className="index-toggle" aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
            </summary>
            <div className="index-body">
              <p>{project.summary}</p>
              {project.outcomes?.length > 0 && (
                <ul className="check-list">
                  {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
              )}
              <Tags items={splitStack(project.stack)} />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

const skillChips = (items) => items.flatMap((item) => item.split(",").map((part) => part.trim()).filter(Boolean));

const planetThemes = [
  { light: "#f1e8ff", base: "#9b7fd1", dark: "#22183f", ring: false, moon: true },
  { light: "#e2f1ff", base: "#5f9fd6", dark: "#0d2140", ring: true, moon: false },
  { light: "#ffe8dc", base: "#e0906a", dark: "#43190d", ring: false, moon: true },
  { light: "#dcfff0", base: "#3fbf8a", dark: "#0a2f22", ring: true, moon: false },
  { light: "#fff4cf", base: "#d9b44a", dark: "#3a2b08", ring: false, moon: true },
  { light: "#ffe2f0", base: "#d46a9c", dark: "#3a0f26", ring: true, moon: true },
];

function SkillsMission() {
  const groups = profile.skillGroups;
  const total = groups.reduce((sum, { items }) => sum + skillChips(items).length, 0);
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const trailRef = useRef(null);
  const gradientRef = useRef(null);
  const rocketRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const trail = trailRef.current;
    const rocket = rocketRef.current;
    const anchors = Array.from(root.querySelectorAll("[data-mission-anchor]"));
    const stops = Array.from(root.querySelectorAll(".mission-stop"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points = [];
    let length = 0;
    let frame = 0;
    let lastScroll = window.scrollY;
    let heading = 0;

    const layout = () => {
      const base = root.getBoundingClientRect();
      points = anchors.map((anchor) => {
        const rect = anchor.getBoundingClientRect();
        return { x: rect.left + rect.width / 2 - base.left, y: rect.top + rect.height / 2 - base.top };
      });
      if (!points.length) return;

      let previous = { x: points[0].x, y: 0 };
      let d = `M ${previous.x} 0`;
      points.forEach((point) => {
        const middle = (previous.y + point.y) / 2;
        d += ` C ${previous.x} ${middle}, ${point.x} ${middle}, ${point.x} ${point.y}`;
        previous = point;
      });

      svg.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
      path.setAttribute("d", d);
      trail.setAttribute("d", d);
      gradientRef.current.setAttribute("y2", base.height);
      length = path.getTotalLength();
      trail.style.strokeDasharray = `${length}`;
      update();
    };

    // The path only ever moves downward, so length can be found from a y value by bisection.
    const lengthAtY = (y) => {
      let low = 0;
      let high = length;
      for (let step = 0; step < 22; step += 1) {
        const middle = (low + high) / 2;
        if (path.getPointAtLength(middle).y < y) low = middle;
        else high = middle;
      }
      return low;
    };

    const update = () => {
      frame = 0;
      if (!length) return;
      const base = root.getBoundingClientRect();
      const lastY = points[points.length - 1].y;
      const targetY = reduced.matches ? lastY : Math.min(Math.max(window.innerHeight * 0.8 - base.top, 0), lastY);
      const travelled = lengthAtY(targetY);
      trail.style.strokeDashoffset = `${length - travelled}`;

      const point = path.getPointAtLength(travelled);
      const ahead = path.getPointAtLength(Math.min(length, travelled + 2));
      const behind = path.getPointAtLength(Math.max(0, travelled - 2));
      const scroll = window.scrollY;
      if (scroll !== lastScroll) heading = scroll < lastScroll ? 180 : 0;
      lastScroll = scroll;
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI + 90 + heading;
      rocket.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%) rotate(${angle}deg)`;
      rocket.toggleAttribute("data-flying", targetY > 4 && targetY < lastY - 4 && !reduced.matches);

      stops.forEach((stop, index) => {
        if (points[index] && points[index].y <= targetY + 24) stop.setAttribute("data-active", "");
      });
      root.toggleAttribute("data-complete", targetY >= lastY - 4);
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    layout();
    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(root);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", layout);
    reduced.addEventListener("change", layout);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", layout);
      reduced.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div className="mission" ref={rootRef}>
      <svg className="mission-path" ref={svgRef} aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <linearGradient id="mission-trail" ref={gradientRef} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
            <stop offset="0" stopColor="#f2c9b5" />
            <stop offset=".5" stopColor="#c4ade4" />
            <stop offset="1" stopColor="#a1bfdc" />
          </linearGradient>
        </defs>
        <path className="mission-route" ref={pathRef} />
        <path className="mission-trail" ref={trailRef} stroke="url(#mission-trail)" />
      </svg>

      <div className="mission-rocket" ref={rocketRef} aria-hidden="true">
        <span className="mission-flame" />
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c3 2.5 4.5 6 4.5 10.5V17h-9v-4.5C7.5 8 9 4.5 12 2Z" fill="#0e1220" />
          <circle cx="12" cy="10" r="1.8" />
          <path d="M7.5 13.5 5 16v3l2.5-2M16.5 13.5 19 16v3l-2.5-2M10 17v2.5M14 17v2.5" />
        </svg>
      </div>

      {groups.map(({ name, items }, index) => {
        const theme = planetThemes[index % planetThemes.length];
        const chips = skillChips(items);
        return (
          <section
            className={`mission-stop${index % 2 ? " is-right" : ""}`}
            key={name}
            aria-labelledby={`mission-title-${index}`}
            style={{ "--p-light": theme.light, "--p-base": theme.base, "--p-dark": theme.dark }}
          >
            <div className="mission-planet">
              <div className={`planet${theme.ring ? " has-ring" : ""}`} data-mission-anchor="">
                <span className="planet-surface" aria-hidden="true" />
                {theme.moon && <span className="planet-moon" aria-hidden="true"><span /></span>}
              </div>
              <div className="planet-label">
                <span className="eyebrow">System {String(index + 1).padStart(2, "0")} · {chips.length} skills</span>
                <h3 id={`mission-title-${index}`}>{name}</h3>
              </div>
            </div>
            <ul className="star-chips">
              {chips.map((chip, chipIndex) => (
                <li key={chip} style={{ "--i": chipIndex }}>
                  <span className="star-glyph" aria-hidden="true">✦</span>
                  {chip}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <div className="mission-end">
        <span className="mission-end-dot" data-mission-anchor="" aria-hidden="true" />
        <p><strong>{total} skills</strong> across {groups.length} systems · all systems go</p>
      </div>
    </div>
  );
}

function ExperienceRow({ item, open, index }) {
  return (
    <details className="glow-card timeline-item" open={open} data-reveal="" data-glow="" style={{ "--i": 0 }}>
      <summary>
        <span className="timeline-dot" aria-hidden="true" />
        <span className="company-badge" aria-hidden="true">{item.company.charAt(0)}</span>
        <span className="timeline-title">
          <strong>{item.role} <span className="sep">•</span> {item.company}</strong>
          <span>{item.period} · {item.location}</span>
        </span>
        <span className="timeline-toggle" aria-hidden="true"><Icon name="arrow" size={15} /></span>
      </summary>
      <div className="timeline-body">
        <ul className="check-list">
          {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <LinkChips links={item.links} title={item.company} />
      </div>
      <span className="portfolio-sr-only">Position {index + 1}</span>
    </details>
  );
}

export default function PortfolioPage() {
  const portfolioRef = useRef(null);
  usePortfolioMotion(portfolioRef);
  const illustrated = profile.caseStudies.filter(({ title }) => title in projectImages);
  const others = profile.caseStudies.filter(({ title }) => !(title in projectImages));

  return (
    <div className="portfolio" ref={portfolioRef}>
      <Starfield />
      <div className="aurora aurora--top" aria-hidden="true" />
      <div className="aurora aurora--bottom" aria-hidden="true" />
      <a className="portfolio-skip" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#hero" aria-label={`${profile.name} — home`}>
            <span className="brand-mark" aria-hidden="true">bv</span>
          </a>
          <nav aria-label="Main navigation" className="site-nav">
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
            <span className="nav-marker" aria-hidden="true" />
          </nav>
          <a className="pill-button pill-button--small" href="#contact">Hire me</a>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Bento />
        <FreelanceServices />

        <section id="projects" className="shell section" aria-labelledby="projects-title">
          <SectionHeading id="projects-title" icon="code" eyebrow="Selected work" intro="Production apps and platforms I have built, led or shipped.">
            Projects
          </SectionHeading>
          <h3 className="group-title" data-reveal="">Current work at Pallet</h3>
          <PalletShowcase />
          <h3 className="group-title" data-reveal="">More projects</h3>
          <ProjectStack projects={illustrated} />
          <ProjectIndex projects={others} offset={illustrated.length} />
        </section>

        <IndependentProduct />

        <section id="myself" className="shell section" aria-labelledby="about-title">
          <SectionHeading id="about-title" icon="user" eyebrow="About">
            A little about me
          </SectionHeading>
          <div className="about">
            <div className="glow-card about-intro" data-reveal="" data-glow="">
              <p>{profile.about}</p>
              <ul className="tags tags--soft" aria-label="Domains">
                {profile.domains.map((domain) => <li key={domain}>{domain}</li>)}
              </ul>
            </div>
            <div className="about-strengths">
              {profile.strengths.map(({ title, description }, index) => (
                <div className="glow-card strength" key={title} data-reveal="" data-glow="" style={{ "--i": index }}>
                  <span className="strength-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="history" className="shell section" aria-labelledby="experience-title">
          <SectionHeading id="experience-title" icon="briefcase" eyebrow="Career">
            Experience
          </SectionHeading>
          <div className="timeline">
            <span className="timeline-line" aria-hidden="true"><span /></span>
            {profile.experience.map((item, index) => (
              <ExperienceRow key={item.period} item={item} index={index} open={index === 0} />
            ))}
          </div>
        </section>

        <section id="skills" className="section skills-section" aria-labelledby="skills-title">
          <div className="shell">
            <SectionHeading id="skills-title" icon="wrench" eyebrow="Toolkit" intro="Every tool in my orbit. Scroll to launch the tour through each system.">
              Skills
            </SectionHeading>
            <SkillsMission />
          </div>
        </section>

        <section id="contact" className="shell section contact" aria-labelledby="contact-title">
          <div className="contact-heading" data-reveal="">
            <h2 id="contact-title">Say <span className="script">hello.</span></h2>
            <p>Have a mobile app, web platform, Telegram bot or automation project in mind? Share your goals, timeline and budget. I also welcome technical leadership and consulting inquiries.</p>
            <address>
              <a className="chip-link" href={`mailto:${profile.email}`}><Icon name="mail" size={14} />{profile.email}</a>
              <a className="chip-link" href={`tel:${profile.phoneLink}`}><Icon name="phone" size={14} />{profile.phone}</a>
              <ExternalLink link={{ href: profile.linkedin, label: "LinkedIn" }} className="chip-link">
                <Icon name="linkedin" size={14} />LinkedIn
              </ExternalLink>
            </address>
          </div>
          <div className="glow-card contact-form" data-reveal="" data-glow="">
            <Form />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">bv</span>
            <p>{profile.name}</p>
            <span>Senior software engineer & independent developer, {profile.location.split(",")[0]}.</span>
          </div>
          <div>
            <h3>Navigate</h3>
            <ul>{navigation.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          </div>
          <div>
            <h3>Connect</h3>
            <ul>
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={profile.resumePath} target="_blank" rel="noreferrer">Résumé</a></li>
            </ul>
          </div>
        </div>
        <p className="shell footer-copy">© {new Date().getFullYear()} {profile.name}. Built with React.</p>
      </footer>
      <BackToTop />
    </div>
  );
}
