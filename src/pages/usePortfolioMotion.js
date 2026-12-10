import { useEffect } from "react";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function usePortfolioMotion(portfolioRef) {
  useEffect(() => {
    const portfolio = portfolioRef.current;
    const header = portfolio.querySelector(".site-header");
    const progressBar = header.querySelector(".scroll-progress");
    const navigation = header.querySelector(".site-nav");
    const navMarker = navigation.querySelector(".nav-marker");
    const hero = portfolio.querySelector(".hero");
    const timeline = portfolio.querySelector(".timeline");
    const timelineItems = Array.from(timeline.querySelectorAll(".timeline-item"));
    const stackCards = Array.from(portfolio.querySelectorAll(".stack-card"));
    const sectionLinks = Array.from(navigation.querySelectorAll("a[href^='#']"), (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let activeLink;
    let progressFrame = 0;
    let glowFrame = 0;
    const counterFrames = new Map();

    /* ---------- Nav marker, progress, hero, timeline ---------- */
    const showSection = (link) => {
      if (link) {
        navMarker.style.setProperty("--marker-x", `${link.offsetLeft}px`);
        navMarker.style.setProperty("--marker-width", `${link.offsetWidth}px`);
      }
      if (link === activeLink) return;
      activeLink?.removeAttribute("aria-current");
      link?.setAttribute("aria-current", "location");
      navMarker.toggleAttribute("data-visible", Boolean(link));
      activeLink = link;
    };

    const updateProgress = () => {
      progressFrame = 0;
      const viewport = window.innerHeight;
      const scrollable = document.documentElement.scrollHeight - viewport;
      const progress = scrollable > 0 ? clamp(window.scrollY / scrollable) : 0;
      const line = header.getBoundingClientRect().bottom + viewport * 0.2;
      const current = sectionLinks.reduce(
        (found, item) => (item.section.getBoundingClientRect().top <= line ? item : found),
        null,
      );

      progressBar.style.setProperty("--scroll-progress", progress);
      header.toggleAttribute("data-scrolled", window.scrollY > 24);
      showSection(current?.link);

      const heroBounds = hero.getBoundingClientRect();
      hero.style.setProperty("--hero-progress", reducedMotion.matches ? 0 : clamp(-heroBounds.top / heroBounds.height));

      const timelineBounds = timeline.getBoundingClientRect();
      const marker = viewport * 0.55;
      timeline.style.setProperty("--timeline-progress", clamp((marker - timelineBounds.top) / timelineBounds.height));
      timelineItems.forEach((item) => {
        const top = item.getBoundingClientRect().top + 28;
        item.toggleAttribute("data-reached", top <= marker);
      });

      // Sticky project cards shrink and dim as the next card slides over them.
      stackCards.forEach((card, index) => {
        const next = stackCards[index + 1];
        if (!next || reducedMotion.matches) {
          card.style.setProperty("--stack", 0);
          return;
        }
        const { top, height } = card.getBoundingClientRect();
        const covered = clamp((top + height - next.getBoundingClientRect().top) / height);
        card.style.setProperty("--stack", covered.toFixed(3));
      });
    };

    const queueProgress = () => {
      if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", queueProgress, { passive: true });
    window.addEventListener("resize", queueProgress);
    const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(queueProgress) : null;
    resizeObserver?.observe(portfolio);
    timelineItems.forEach((item) => item.addEventListener("toggle", queueProgress));

    /* ---------- Counters ---------- */
    const animateCounter = (counter) => {
      const parts = /^(\d+)(.*)$/.exec(counter.dataset.counter);
      if (!parts || reducedMotion.matches) return;
      const [, digits, suffix] = parts;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 900);
        counter.textContent = `${Math.round(Number(digits) * (1 - (1 - t) ** 4))}${suffix}`;
        if (t < 1) counterFrames.set(counter, requestAnimationFrame(tick));
        else counterFrames.delete(counter);
      };
      counterFrames.set(counter, requestAnimationFrame(tick));
    };

    /* ---------- Blur-in reveals ---------- */
    const revealItems = portfolio.querySelectorAll("[data-reveal]");
    let revealObserver;
    if (typeof IntersectionObserver === "function") {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          revealObserver.unobserve(target);
          target.dataset.reveal = "shown";
          target.querySelectorAll("[data-counter]").forEach(animateCounter);
        });
      }, { rootMargin: "0px 0px 15% 0px" });

      revealItems.forEach((item) => {
        if (item.getBoundingClientRect().top >= window.innerHeight * 0.92) item.dataset.reveal = "pending";
        else item.querySelectorAll("[data-counter]").forEach(animateCounter);
        revealObserver.observe(item);
      });
    }

    /* ---------- Proximity glow borders ---------- */
    const glowCards = Array.from(portfolio.querySelectorAll("[data-glow]"));
    const visibleGlow = new Set();
    const glowObserver = typeof IntersectionObserver === "function"
      ? new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) visibleGlow.add(target);
          else {
            visibleGlow.delete(target);
            target.style.setProperty("--glow", 0);
          }
        });
      })
      : null;
    glowCards.forEach((card) => glowObserver?.observe(card));

    let pointer = null;
    const paintGlow = () => {
      glowFrame = 0;
      if (!pointer) return;
      visibleGlow.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = pointer.x - rect.left;
        const y = pointer.y - rect.top;
        const dx = Math.max(rect.left - pointer.x, 0, pointer.x - rect.right);
        const dy = Math.max(rect.top - pointer.y, 0, pointer.y - rect.bottom);
        const distance = Math.hypot(dx, dy);
        card.style.setProperty("--gx", `${x}px`);
        card.style.setProperty("--gy", `${y}px`);
        card.style.setProperty("--glow", clamp(1 - distance / 180).toFixed(3));
      });
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || !finePointer.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!glowFrame) glowFrame = requestAnimationFrame(paintGlow);
    };
    const onScrollGlow = () => {
      if (pointer && !glowFrame) glowFrame = requestAnimationFrame(paintGlow);
    };
    const onPointerLeave = (event) => {
      if (event.relatedTarget) return;
      pointer = null;
      glowCards.forEach((card) => card.style.setProperty("--glow", 0));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScrollGlow, { passive: true });
    document.addEventListener("pointerout", onPointerLeave);

    /* ---------- Avatar tilt ---------- */
    const tiltItems = portfolio.querySelectorAll("[data-pointer='tilt']");
    const tilt = (event) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || !finePointer.matches) return;
      const item = event.currentTarget;
      const rect = item.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      item.style.setProperty("--tilt-x", `${(0.5 - y) * 16}deg`);
      item.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
    };
    const resetTilt = ({ currentTarget }) => {
      currentTarget.style.removeProperty("--tilt-x");
      currentTarget.style.removeProperty("--tilt-y");
    };
    tiltItems.forEach((item) => {
      item.addEventListener("pointermove", tilt, { passive: true });
      item.addEventListener("pointerleave", resetTilt);
    });

    return () => {
      window.removeEventListener("scroll", queueProgress);
      window.removeEventListener("resize", queueProgress);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScrollGlow);
      document.removeEventListener("pointerout", onPointerLeave);
      timelineItems.forEach((item) => item.removeEventListener("toggle", queueProgress));
      resizeObserver?.disconnect();
      revealObserver?.disconnect();
      glowObserver?.disconnect();
      cancelAnimationFrame(progressFrame);
      cancelAnimationFrame(glowFrame);
      activeLink?.removeAttribute("aria-current");
      revealItems.forEach((item) => { item.dataset.reveal = ""; });
      counterFrames.forEach((frame, counter) => {
        cancelAnimationFrame(frame);
        counter.textContent = counter.dataset.counter;
      });
      tiltItems.forEach((item) => {
        item.removeEventListener("pointermove", tilt);
        item.removeEventListener("pointerleave", resetTilt);
      });
    };
  }, [portfolioRef]);
}
