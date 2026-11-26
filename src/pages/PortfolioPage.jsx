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
  { id: "projects", label: "Work" },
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
          <a className="portfolio-button portfolio-button--small" href="#contact">Contact</a>
        </div>
        <div className="portfolio-scroll-progress" aria-hidden="true" />
      </header>

      <main id="main-content" tabIndex={-1}>
        <section id="hero" className="portfolio-shell portfolio-hero" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="portfolio-hero-copy">
            <p className="portfolio-label portfolio-hero-role">{profile.title}</p>
            <h1 id="hero-title">
              <span>Engineering</span>
              <span>web &amp; <em>mobile.</em></span>
            </h1>
            <p className="portfolio-hero-description">{profile.summary}</p>
            <div className="portfolio-actions">
              <a className="portfolio-button portfolio-button--accent" href="#projects">Explore my work</a>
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
          <div className="portfolio-education" data-reveal="">
            <h3 className="portfolio-label">Education</h3>
            <div>
              <strong>{profile.education.degree}</strong>
              <p>{profile.education.school} · {profile.education.score}</p>
            </div>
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
              <p>Get in touch about web and mobile engineering, technical leadership, or project opportunities.</p>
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
