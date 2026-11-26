import { useEffect } from "react";

const clampProgress = (value) => Math.min(1, Math.max(0, value));

export function usePortfolioMotion(portfolioRef) {
  useEffect(() => {
    const portfolio = portfolioRef.current;
    const progressBar = portfolio.querySelector(".portfolio-scroll-progress");
    const hero = portfolio.querySelector(".portfolio-hero");
    const timeline = portfolio.querySelector(".portfolio-timeline");
    const checkpoints = Array.from(timeline.querySelectorAll(".portfolio-experience > summary"));
    const header = portfolio.querySelector(".portfolio-header");
    const navigation = header.querySelector(".portfolio-nav");
    const navMarker = navigation.querySelector(".portfolio-nav-marker");
    const sectionLinks = Array.from(header.querySelectorAll("a[href^='#']"), (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const galleryMedia = window.matchMedia(
      "(min-width: 58rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)",
    );
    const gallery = portfolio.querySelector("[data-work-gallery]");
    const galleryCards = Array.from(gallery.querySelectorAll("[data-gallery-card]"));
    const gallerySlides = gallery.querySelectorAll(".portfolio-gallery-slide");
    const gallerySteps = gallery.querySelectorAll(".portfolio-gallery-steps > span");
    let activeGalleryIndex = 0;
    let outgoingGalleryIndex = 0;
    let activeSectionLink;
    let activeCheckpoint = -1;
    let progressFrame = 0;
    const counterFrames = new Map();

    galleryCards[activeGalleryIndex]?.setAttribute("data-current", "");

    const showGallerySlide = (index) => {
      if (index === activeGalleryIndex) return;

      gallery.dataset.direction = index < activeGalleryIndex ? "backward" : "forward";
      gallerySlides[outgoingGalleryIndex].removeAttribute("data-outgoing");
      outgoingGalleryIndex = activeGalleryIndex;
      gallerySlides[outgoingGalleryIndex].setAttribute("data-outgoing", "");
      gallerySlides[activeGalleryIndex].removeAttribute("data-active");
      gallerySteps[activeGalleryIndex].removeAttribute("data-active");
      galleryCards[activeGalleryIndex].removeAttribute("data-current");
      gallerySlides[index].setAttribute("data-active", "");
      gallerySteps[index].setAttribute("data-active", "");
      galleryCards[index].setAttribute("data-current", "");
      activeGalleryIndex = index;
    };

    const showSection = (link) => {
      const inNavigation = navigation.contains(link);
      if (inNavigation) {
        navMarker.style.setProperty("--marker-x", `${link.offsetLeft}px`);
        navMarker.style.setProperty("--marker-width", `${link.offsetWidth}px`);
      }

      if (link === activeSectionLink) return;
      activeSectionLink?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "location");
      navMarker.toggleAttribute("data-visible", inNavigation);
      activeSectionLink = link;
    };

    const showCheckpoint = (index) => {
      if (index === activeCheckpoint) return;

      checkpoints.forEach((summary, position) => {
        if (position > index) {
          summary.removeAttribute("data-checkpoint");
        } else {
          summary.dataset.checkpoint = position === index ? "active" : "passed";
        }
      });
      activeCheckpoint = index;
    };

    const updateProgress = () => {
      progressFrame = 0;
      const viewportHeight = window.innerHeight;
      const scrollable = document.documentElement.scrollHeight - viewportHeight;
      const progress = scrollable > 0 ? clampProgress(window.scrollY / scrollable) : 0;
      const sectionLine = header.getBoundingClientRect().bottom + Math.min(96, viewportHeight * .15);
      const currentSection = progress >= .99
        ? sectionLinks.at(-1)
        : sectionLinks.reduce((current, item) =>
          item.section.getBoundingClientRect().top <= sectionLine ? item : current, sectionLinks[0]);

      if (reducedMotion.matches) {
        progressBar.style.setProperty("--scroll-progress", progress);
        showSection(currentSection.link);
        return;
      }

      const heroBounds = hero.getBoundingClientRect();
      const timelineBounds = timeline.getBoundingClientRect();
      const heroProgress = clampProgress(-heroBounds.top / heroBounds.height);
      const timelineLine = viewportHeight * .52;
      const timelineProgress = clampProgress((timelineLine - timelineBounds.top) / timelineBounds.height);
      const checkpointIndex = checkpoints.reduce((active, summary, index) => {
        const { top, height } = summary.getBoundingClientRect();
        return top + height / 2 <= timelineLine ? index : active;
      }, -1);
      const galleryIndex = galleryMedia.matches
        ? galleryCards.reduce((active, card, index) =>
          card.getBoundingClientRect().top <= viewportHeight * 0.54 ? index : active, 0)
        : activeGalleryIndex;

      progressBar.style.setProperty("--scroll-progress", progress);
      hero.style.setProperty("--hero-progress", heroProgress);
      timeline.style.setProperty("--timeline-progress", timelineProgress);
      showSection(currentSection.link);
      showCheckpoint(checkpointIndex);
      showGallerySlide(galleryIndex);
    };

    const queueProgress = () => {
      if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", queueProgress, { passive: true });
    window.addEventListener("resize", queueProgress);
    reducedMotion.addEventListener("change", queueProgress);
    const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(queueProgress) : null;
    resizeObserver?.observe(portfolio);
    sectionLinks.forEach(({ link }) => resizeObserver?.observe(link));

    const animateCounter = (counter) => {
      const finalValue = counter.dataset.counter;
      const parts = /^(\d+)(.*)$/.exec(finalValue);
      if (!parts || reducedMotion.matches) return;

      const [, digits, suffix] = parts;
      const start = performance.now();
      const tick = (now) => {
        const progress = reducedMotion.matches ? 1 : Math.min(1, (now - start) / 1000);
        const value = Math.round(Number(digits) * (1 - (1 - progress) ** 3));
        counter.textContent = `${value}${suffix}`;

        if (progress < 1) {
          counterFrames.set(counter, requestAnimationFrame(tick));
        } else {
          counterFrames.delete(counter);
        }
      };

      counterFrames.set(counter, requestAnimationFrame(tick));
    };

    const revealItems = portfolio.querySelectorAll("[data-reveal]");
    let observer;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;

          observer.unobserve(target);
          target.dataset.reveal = "shown";
          target.querySelectorAll("[data-counter]").forEach(animateCounter);
        });
      }, { rootMargin: "0px 0px -6% 0px" });

      revealItems.forEach((item) => {
        if (item.getBoundingClientRect().top >= window.innerHeight) {
          item.dataset.reveal = "pending";
        }
        observer.observe(item);
      });
    }

    const pointerItems = portfolio.querySelectorAll("[data-pointer]");
    const moveLight = (event) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || !finePointer.matches) return;

      const item = event.currentTarget;
      const rect = item.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      if (item.dataset.pointer === "tilt") {
        item.style.setProperty("--tilt-x", `${(0.5 - y) * 10}deg`);
        item.style.setProperty("--tilt-y", `${(x - 0.5) * 12}deg`);
      } else {
        item.style.setProperty("--light-x", `${x * 100}%`);
        item.style.setProperty("--light-y", `${y * 100}%`);
      }
    };

    const resetTilt = ({ currentTarget }) => {
      currentTarget.style.removeProperty("--tilt-x");
      currentTarget.style.removeProperty("--tilt-y");
    };

    pointerItems.forEach((item) => {
      item.addEventListener("pointermove", moveLight, { passive: true });
      if (item.dataset.pointer === "tilt") item.addEventListener("pointerleave", resetTilt);
    });

    return () => {
      window.removeEventListener("scroll", queueProgress);
      window.removeEventListener("resize", queueProgress);
      reducedMotion.removeEventListener("change", queueProgress);
      resizeObserver?.disconnect();
      cancelAnimationFrame(progressFrame);
      activeSectionLink?.removeAttribute("aria-current");
      navMarker.removeAttribute("data-visible");
      showCheckpoint(-1);
      showGallerySlide(0);
      gallerySlides[outgoingGalleryIndex]?.removeAttribute("data-outgoing");
      galleryCards[0]?.removeAttribute("data-current");
      delete gallery.dataset.direction;
      observer?.disconnect();
      revealItems.forEach((item) => { item.dataset.reveal = ""; });
      counterFrames.forEach((frame, counter) => {
        cancelAnimationFrame(frame);
        counter.textContent = counter.dataset.counter;
      });
      pointerItems.forEach((item) => {
        item.removeEventListener("pointermove", moveLight);
        item.removeEventListener("pointerleave", resetTilt);
      });
    };
  }, [portfolioRef]);
}
