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

const hasArtwork = ({ title }) => title in projectImages;
const illustratedProjects = profile.caseStudies.filter(hasArtwork);
const otherProjects = profile.caseStudies.filter((project) => !hasArtwork(project));

function ProjectArtwork({ title }) {
  return <img src={projectImages[title]} alt="" width="1536" height="1024" loading="lazy" />;
}

function ExternalLink({ link, className, context }) {
  return (
    <a
      className={className}
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={context ? `${link.label} for ${context}` : undefined}
    >
      {link.label}
    </a>
  );
}

function ProjectLinks({ links, title }) {
  if (!links?.length) return null;

  return (
    <div className="portfolio-project-links">
      {links.map((link) => (
        <ExternalLink key={link.href} link={link} context={title} className="portfolio-text-link" />
      ))}
    </div>
  );
}

function SectionHeading({ id, children }) {
  return (
    <div className="portfolio-section-heading" data-reveal="">
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY >= 240);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a
      className={`portfolio-back-to-top${visible ? " is-visible" : ""}`}
      href="#hero"
      aria-label="Back to top"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20V4m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

function ProjectCard({ project, galleryCard = false, index }) {
  return (
    <article
      className={`portfolio-project${index !== undefined ? " portfolio-pallet-project" : ""}`}
      data-reveal=""
      data-pointer="spotlight"
      data-gallery-card={galleryCard ? "" : undefined}
    >
      {index !== undefined && <span className="portfolio-pallet-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
      {hasArtwork(project) && (
        <div className="portfolio-project-image">
          <ProjectArtwork title={project.title} />
        </div>
      )}
      <div className="portfolio-project-content">
        {project.label && <p className="portfolio-label">{project.label}</p>}
        <h4>{project.title}</h4>
        <p>{project.summary}</p>
        {project.stack && <p className="portfolio-project-stack">{project.stack}</p>}
        <ProjectLinks links={project.links} title={project.title} />
        {project.outcomes?.length > 0 && (
          <details className="portfolio-project-details">
            <summary aria-label={`Project details for ${project.title}`}>Project details</summary>
            <div className="portfolio-disclosure-body">
              <ul>
                {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

function CaseStudyGallery() {
  return (
    <div className="portfolio-case-gallery" data-work-gallery="">
      <div className="portfolio-gallery-stage" aria-hidden="true">
        <div className="portfolio-gallery-viewport">
          {illustratedProjects.map(({ title }, index) => (
            <div className="portfolio-gallery-slide" key={title} data-active={index === 0 ? "" : undefined}>
              <ProjectArtwork title={title} />
              <span>{title}</span>
            </div>
          ))}
        </div>
        <div className="portfolio-gallery-steps">
          {illustratedProjects.map(({ title }, index) => (
            <span key={title} data-active={index === 0 ? "" : undefined} />
          ))}
        </div>
      </div>
      <div className="portfolio-projects portfolio-gallery-track">
        {illustratedProjects.map((project) => <ProjectCard key={project.title} project={project} galleryCard />)}
      </div>
    </div>
  );
}

function ExperienceRow({ item, open }) {
  return (
    <details className="portfolio-experience" open={open} data-reveal="">
      <summary>
        <span className="portfolio-label">{item.period}</span>
        <span className="portfolio-experience-title">
          <strong>{item.role}</strong>
          <span>{item.company} · {item.location}</span>
        </span>
      </summary>
      <div className="portfolio-experience-body portfolio-disclosure-body">
        <ul>
          {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ProjectLinks links={item.links} title={item.company} />
      </div>
    </details>
  );
}

const freelanceServices = [
  { number: "01", title: "Mobile app development", description: "Build or improve iOS and Android apps, from MVPs to production releases.", stack: "React Native / Expo / TypeScript" },
  { number: "02", title: "Web apps & dashboards", description: "Responsive business platforms, SaaS interfaces and data-rich dashboards.", stack: "React / Next.js / REST APIs" },
  { number: "03", title: "Telegram bots & automation", description: "Custom bots, paid membership workflows, notifications and business integrations.", stack: "Telegram Bot API / Node.js / SQLite" },
  { number: "04", title: "Shopify development", description: "Merchant-facing interfaces, app integrations and e-commerce workflows.", stack: "Shopify / Polaris / React" },
  { number: "05", title: "Business & AI integrations", description: "Connect systems, automate repetitive work and explore AI-powered workflows tailored to your needs.", stack: "APIs / Node.js / Workflow design" },
  { number: "06", title: "Engineering consulting", description: "Architecture reviews, debugging, performance improvements and release support.", stack: "System design / CI/CD / Git" },
];

function FreelanceServices() {
  return (
    <section id="services" className="portfolio-shell portfolio-section freelance-section" aria-labelledby="services-title">
      <SectionHeading id="services-title">What I can build<span>.</span></SectionHeading>
      <p className="freelance-intro" data-reveal="">Independent engineering services for founders, businesses and teams. From a focused integration to a complete product, we define the scope together.</p>
      <div className="freelance-grid">
        {freelanceServices.map(service => (
          <article className="freelance-service" key={service.number} data-reveal="" data-pointer="spotlight">
            <span className="portfolio-label">{service.number} / SERVICE</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="freelance-stack">{service.stack}</span>
            <a href={"mailto:" + profile.email + "?subject=" + encodeURIComponent("Project inquiry: " + service.title)} className="portfolio-text-link">Discuss this service ↗</a>
          </article>
        ))}
      </div>
      <div className="freelance-process" data-reveal="">
        <h3>How we work</h3>
        <ol>{["Discovery & scope", "Design & development", "Testing & review", "Delivery & handover"].map(step => <li key={step}>{step}</li>)}</ol>
        <a href="#contact" className="portfolio-button portfolio-button--accent">Start a conversation ↗</a>
      </div>
    </section>
  );
}

const botLineup = [
  { name: "TeleCommerce", category: "Commerce", mark: "TC", icon: "commerce", description: "Bring Shopify commerce into Telegram with product browsing, order tracking and merchant notifications.", features: ["Product catalogue", "Order updates", "Merchant workflows"] },
  { name: "TeleAgent", category: "AI & support", mark: "TA", icon: "agent", description: "An AI-assisted business support concept for answering customer questions, qualifying leads and connecting to business knowledge.", features: ["Knowledge assistant", "Lead qualification", "Support workflows"] },
  { name: "TeleAlert", category: "Notifications", mark: "TL", icon: "alert", description: "Personalized notifications for relevant jobs, deals and product availability using authorized data sources.", features: ["Custom filters", "Scheduled alerts", "Authorized data integrations"] },
  { name: "TeleFinance", category: "Personal finance", mark: "TF", icon: "finance", description: "A Telegram-first personal finance concept for expense records, EMI schedules and payment reminders.", features: ["Expense tracking", "EMI reminders", "Budget summaries"] },
];

function ProductMark({ type }) {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "commerce" && <><path d="M10 17h28l3 24H7l3-24Z"/><path d="M17 17v-4a7 7 0 0 1 14 0v4"/></>}
      {type === "agent" && <><rect x="8" y="12" width="32" height="26" rx="7"/><path d="M24 12V6m-8 24h16M8 21H4m36 0h4"/><circle cx="17" cy="22" r="2"/><circle cx="31" cy="22" r="2"/></>}
      {type === "alert" && <><path d="M10 33h28l-4-6V19a10 10 0 0 0-20 0v8l-4 6Zm9 5a5 5 0 0 0 10 0M24 5v4"/></>}
      {type === "finance" && <><rect x="6" y="11" width="36" height="29" rx="5"/><path d="M6 18h36m0 7H30v8h12"/><circle cx="34" cy="29" r="1"/></>}
    </svg>
  );
}

function IndependentProduct() {
  return (
    <section id="products" className="portfolio-shell portfolio-section freelance-products" aria-labelledby="products-title">
      <SectionHeading id="products-title">Independent products<span>.</span></SectionHeading>
      <p className="freelance-intro" data-reveal="">A Telegram-first product lineup focused on practical automation for businesses and individuals. Explore the working release candidate and upcoming product concepts.</p>
      <article className="freelance-product" data-reveal="">
        <div className="freelance-product-art" aria-hidden="true">
          <svg viewBox="0 0 160 160" width="112" height="112" fill="none">
            <path d="M80 15 133 35v42c0 34-23 55-53 68-30-13-53-34-53-68V35L80 15Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity=".08"/>
            <rect x="54" y="69" width="52" height="42" rx="7" stroke="currentColor" strokeWidth="3"/>
            <path d="M64 69V56a16 16 0 0 1 32 0v13M80 86v10" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          </svg>
          <strong>TELEVAULT</strong><span>MEMBERSHIP AUTOMATION</span>
        </div>
        <div className="freelance-product-copy">
          <p className="portfolio-label">Self-built product / Release candidate</p>
          <h4>TeleVault Lite</h4>
          <p>A self-hosted Telegram bot designed to simplify paid private-channel memberships for creators and educators.</p>
          <ul><li>Automated membership access, expiry and renewal reminders</li><li>Interactive operator dashboard and customer records</li><li>Telegram Stars checkout, refund tools and SQLite storage</li></ul>
          <p className="freelance-stack">Node.js / Telegram Bot API / SQLite / Docker</p>
          <p className="freelance-product-note">Demo admission and removal tested. Live payment and refund verification is still pending.</p>
          <a className="portfolio-button portfolio-button--accent" href={"mailto:" + profile.email + "?subject=TeleVault%20demo%20request"}>Request a demo ↗</a>
        </div>
      </article>
      <div className="freelance-lineup-heading" data-reveal=""><h3>Product roadmap</h3><p>Planned concepts — not yet available for purchase. Register your interest or discuss a custom build.</p></div>
      <div className="freelance-lineup">
        {botLineup.map(bot => (
          <article className={"freelance-lineup-card freelance-lineup-card--" + bot.icon} key={bot.name} data-reveal="">
            <div className="freelance-lineup-top"><span className="freelance-lineup-icon"><ProductMark type={bot.icon}/></span><span className="freelance-lineup-status">PLANNED</span></div>
            <p className="portfolio-label">{bot.category}</p>
            <h4>{bot.name}</h4>
            <p>{bot.description}</p>
            <ul>{bot.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <a className="portfolio-text-link" href={"mailto:" + profile.email + "?subject=" + encodeURIComponent(bot.name + " — product interest")}>Register interest ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  const portfolioRef = useRef(null);
  usePortfolioMotion(portfolioRef);

  return (
    <div className="portfolio" ref={portfolioRef}>
      <a className="portfolio-skip" href="#main-content">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-shell portfolio-header-inner">
          <a className="portfolio-brand" href="#hero">
            <span className="portfolio-monogram" aria-hidden="true">BV</span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Main navigation" className="portfolio-nav">
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
            <span className="portfolio-nav-marker" aria-hidden="true" />
          </nav>
          <a className="portfolio-button portfolio-button--small" href="#contact">Hire me</a>
        </div>
        <div className="portfolio-scroll-progress" aria-hidden="true" />
      </header>

      <main id="main-content" tabIndex={-1}>
        <section id="hero" className="portfolio-shell portfolio-hero" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="portfolio-hero-copy">
            <p className="portfolio-label portfolio-hero-role">{profile.title}</p>
            <p className="freelance-availability"><span aria-hidden="true" /> Open to freelance project inquiries</p>
            <h1 id="hero-title">
              <span>Engineering</span>
              <span>web &amp; <em>mobile.</em></span>
            </h1>
            <p className="portfolio-hero-description">{profile.summary}</p>
            <div className="portfolio-actions">
              <a className="portfolio-button portfolio-button--accent" href="#contact">Discuss your project ↗</a>
              <a className="portfolio-button portfolio-button--outline" href="#projects">Explore my work</a>
              <a className="portfolio-button portfolio-button--outline" href={profile.resumePath} target="_blank" rel="noreferrer">
                View résumé
              </a>
            </div>
          </div>

          <div className="portfolio-portrait-stage" data-pointer="tilt">
            <div className="portfolio-portrait-scroll">
            <div className="portfolio-portrait-orbit" aria-hidden="true" />
            <figure className="portfolio-portrait">
              <div className="portfolio-portrait-frame">
                <div className="portfolio-hud-rotor" aria-hidden="true" />
                <div className="portfolio-portrait-image">
                  <img src={portrait} alt="Bala Vigness" width="1254" height="1254" fetchPriority="high" />
                </div>
              </div>
              <figcaption>
                <strong>{profile.name}</strong>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
            </div>
          </div>
        </section>

        <div className="portfolio-shell">
          <dl className="portfolio-stats" aria-label="Career highlights">
            {profile.stats.map(({ value, label }) => (
              <div key={label} data-reveal="">
                <dt>{label}</dt>
                <dd>
                  <span className="portfolio-sr-only">{value}</span>
                  <span aria-hidden="true" data-counter={value}>{value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <FreelanceServices />
        <section id="projects" className="portfolio-shell portfolio-section" aria-labelledby="projects-title">
          <SectionHeading id="projects-title">
            Selected work<span>.</span>
          </SectionHeading>
          <div className="portfolio-project-group">
            <h3 data-reveal="">Current work at Pallet</h3>
            <div className="portfolio-pallet-list">
              {profile.palletProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
            </div>
          </div>
          <div className="portfolio-project-group">
            <h3 data-reveal="">More projects</h3>
            <CaseStudyGallery />
            <div className="portfolio-projects portfolio-other-projects">
              {otherProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
            </div>
          </div>
        </section>

        <IndependentProduct />

        <section id="myself" className="portfolio-about portfolio-section" aria-labelledby="about-title">
          <div className="portfolio-shell portfolio-about-inner">
            <SectionHeading id="about-title">About me<span>.</span></SectionHeading>
            <div>
              <p className="portfolio-about-intro" data-reveal="">{profile.about}</p>
              <div className="portfolio-strengths">
                {profile.strengths.map(({ title, description }) => (
                  <div key={title} data-reveal="">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="history" className="portfolio-shell portfolio-section" aria-labelledby="experience-title">
          <SectionHeading id="experience-title">Experience<span>.</span></SectionHeading>
          <div className="portfolio-timeline">
            {profile.experience.map((item, index) => (
              <ExperienceRow key={item.period} item={item} open={index === 0} />
            ))}
          </div>
        </section>

        <section id="skills" className="portfolio-stack portfolio-section" aria-labelledby="skills-title">
          <div className="portfolio-shell">
            <SectionHeading id="skills-title">Toolkit<span>.</span></SectionHeading>
            <div className="portfolio-toolkit">
              {profile.skillGroups.map(({ name, items }) => (
                <div className="portfolio-skill-group" key={name} data-reveal="">
                  <h3>{name}</h3>
                  <ul>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-section portfolio-contact" aria-labelledby="contact-title">
          <div className="portfolio-shell portfolio-contact-inner">
            <div>
              <SectionHeading id="contact-title">Let’s talk<span>.</span></SectionHeading>
              <p>Have a mobile app, web platform, Telegram bot or automation project in mind? Share your goals, timeline and budget. I also welcome technical leadership and consulting inquiries.</p>
              <address data-reveal="">
                <a className="portfolio-text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
                <a className="portfolio-text-link" href={`tel:${profile.phoneLink}`}>{profile.phone}</a>
                <ExternalLink link={{ href: profile.linkedin, label: "LinkedIn" }} className="portfolio-text-link" />
              </address>
            </div>
            <div data-reveal="">
              <Form />
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-shell">
          <span>{profile.name}</span>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
