"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Nav";
import FlowerCanvas from "./components/FlowerCanvas";
import { motion, AnimatePresence } from "framer-motion";
import DateStamp from "./components/DateStamp";
import ProjectDetail from "./components/ProjectDetail";
import { PROJECTS, getProject } from "./components/projects";

const aboutLines = [
  "I work at the intersection of design and",
  "technology, exploring the possibilities",
  "that open up when the two come together.",
  "I work with businesses and individuals to",
  "strengthen their presence and turn ideas",
  "into something tangible, from shaping how",
  "a brand shows up in the world to building",
  "the digital tools that help it grow. I am",
  "interested in making things that feel",
  "distinctly their own in a world where so",
  "much is starting to look the same.",
];

export default function Home() {
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const contact = contactRef.current;
    if (!contact) return;

    const background = contact.querySelector<HTMLElement>(
      ".contact-background",
    );
    if (!background) return;

    let frame = 0;

    const updateFade = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = contact.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const fadeStart = viewportHeight * 0.5;
        const fadeDistance = viewportHeight * 0.6;

        const progress = Math.max(
          0,
          Math.min(1, (viewportHeight - rect.top - fadeStart) / fadeDistance),
        );

        background.style.opacity = String(progress);
      });
    };

    updateFade();

    window.addEventListener("scroll", updateFade, { passive: true });
    window.addEventListener("resize", updateFade);

    // Recalculate after the browser has had a chance to lay out the page.
    frame = requestAnimationFrame(updateFade);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFade);
      window.removeEventListener("resize", updateFade);
    };
  }, []);

  const aboutRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [creditsOpen, setCreditsOpen] = useState(false);
  // Pauses the WebGL flowers while a project is open; resumes after the close animation finishes.
  const [canvasPaused, setCanvasPaused] = useState(false);

  useEffect(() => {
    if (activeProject) setCanvasPaused(true);
  }, [activeProject]);

  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return;

    let hasAnimated = false;

    const updateProgress = () => {
      if (hasAnimated) return;

      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const end = window.innerHeight * 0.2;

      const progress = Math.max(
        0,
        Math.min(1, (start - rect.top) / (start - end + rect.height * 0.8)),
      );

      section.style.setProperty("--about-progress", String(progress));

      if (progress >= 1) {
        hasAnimated = true;
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", activeProject !== null);

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [activeProject]);

  useEffect(() => {
    const contact = contactRef.current;
    if (!contact) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          contact.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(contact);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = workRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const activeProjectData = getProject(activeProject);

  return (
      <main className="portfolio">
        <Navbar />
        <div className="hero-transition">
          <div className="hero-background">
            <img
              className="hero-artwork"
              src="/images/rococo-hero.jpg"
              alt=""
              aria-hidden="true"
            />

<svg
  className="aperture-overlay"
  viewBox="0 0 1000 1000"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <defs>
    <mask
      id="aperture-cutout"
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="1000"
      height="1000"
    >
      <rect width="1000" height="1000" fill="white" />

      <g className="aperture-peek">
        <path
          className="aperture-opening"
          fill="black"
          d="M500 25
          C550 28 585 55 625 85
          C675 115 700 155 735 195
          C780 240 805 295 815 355
          C830 415 815 465 805 515
          C795 565 800 617 772 672
          C750 716 744 794 712 818
          C660 857 550 930 480 945
          C430 950 395 900 350 865
          C305 830 260 790 220 745
          C180 700 150 650 135 590
          C120 530 125 475 145 420
          C160 365 174 315 194 275
          C214 230 237 148 287 93
          C322 53 390 30 445 30
          C470 27 485 25 500 25 Z"
                />
              </g>
            </mask>
          </defs>

            <rect
              width="1000"
              height="1000"
              fill="black"
              mask="url(#aperture-cutout)"
            />
          </svg>
        </div>

        <section className="hero">
          <div className="hero-heading">
            <h1>
              <span className="hero-line hero-line-creative">
                <span className="creative-label">creative</span>
              </span>

              <span className="hero-line hero-line-engineer">
                <span className="title-line">
                  ENGINEER <span className="ampersand">&amp;</span>
                </span>
              </span>

              <span className="hero-line hero-line-designer">
                <span>DESIGNER</span>
              </span>
            </h1>
            
          </div>

          <DateStamp />          

          <p className="hero-description hero-description-desktop">
            <span className="hero-description-line">
              <span>I’m a full-stack engineer and digital</span>
            </span>
            <span className="hero-description-line">
              <span>designer based on the East Coast.</span>
            </span>
            <span className="hero-description-line">
              <span>Drawn to both thoughtful simplicity</span>
            </span>
            <span className="hero-description-line">
              <span>and creative experimentation. I love</span>
            </span>
            <span className="hero-description-line">
              <span>nature, history, and chihuahuas.</span>
            </span>
          </p>

          <p className="hero-description hero-description-mobile">
            I am a <span className="nowrap">full-stack</span> engineer and
            digital designer based on the{" "}
            <span className="nowrap">East Coast.</span> Drawn to both thoughtful
            simplicity and creative experimentation. I love nature, history, and
            chihuahuas.
          </p>

          <a href="#contact" className="hero-contact" aria-label="Contact me">
            {"CONTACT ME".split("").map((letter, i) => (
              <span
                className={letter === " " ? "contact-space" : "contact-letter"}
                key={i}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </a>
        </section>
      </div>

      <section id="about" className="about-section" ref={aboutRef}>
        <div className="about-copy">
          <h2 className="about-heading">
            <span>Hello. I am Kaitlyn.</span>
          </h2>

          <div className="about-body">
            <p>
              {aboutLines.map((line, i) => (
                <span
                  key={i}
                  className="about-line"
                  style={{ "--line-index": i } as React.CSSProperties}
                >
                  <span>{line}</span>{" "}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="about-artwork">
          <FlowerCanvas paused={canvasPaused} />
        </div>
      </section>

      <>
        <section id="work" className="work-section" ref={workRef}>
          <div className="work-header">
            <h2 className="work-heading">
              <span className="work-heading-line">
                <span>Selected Work</span>
              </span>
            </h2>
          </div>

          <div className="work-grid">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className="work-card"
                onClick={() => setActiveProject(project.id)}
              >
                <div className="work-preview">
                  <img src={project.cover.src} alt={project.cover.alt} />
                </div>
                <div className="work-card-info">
                  <div>
                    <h3>{project.cardTitle ?? project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Project detail modal */}
        <AnimatePresence onExitComplete={() => setCanvasPaused(false)}>
          {activeProject && (
            <motion.div
              className="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2, ease: "easeOut" } }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              onClick={() => setActiveProject(null)}
            >
              {/* Kept outside the animated modal: a transform on a parent would
                  make this position: fixed button move until the animation ends. */}
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>

              <motion.div
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8, transition: { duration: 0.2, ease: "easeOut" } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => event.stopPropagation()}
              >
                {activeProjectData && <ProjectDetail project={activeProjectData} />}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>

      <section id="contact" className="contact-section" ref={contactRef}>
        <div className="contact-background" aria-hidden="true">
          <img
            className="contact-artwork"
            src="/images/rococo-hero.jpg"
            alt=""
          />
        </div>

        <div className="contact-content">
          <div className="contact-title-wrap">
            <h2 className="contact-heading">
              <span className="contact-heading-line">
                <span>Let's</span>
              </span>
              <span className="contact-heading-line">
                <span>connect</span>
              </span>
            </h2>
          </div>

          <div className="contact-options">
            <p className="contact-intro">I am always interested in...</p>

            <div className="contact-interests">
              {[
                {
                  label: "UX/UI Design",
                  subject: "Let's talk UX/UI",
                },
                {
                  label: "Frontend Dev",
                  subject: "Let's build something",
                },
                {
                  label: "Backend Dev",
                  subject: "Backend development",
                },
                {
                  label: "Full-Stack Projects",
                  subject: "Full-stack projects",
                },
                {
                  label: "Graphic Design",
                  subject: "Something visual",
                },
                {
                  label: "Hardware",
                  subject: "Let's talk hardware",
                },
                {
                  label: "Rebrands",
                  subject: "Time for a fresh start",
                },
                {
                  label: "New Businesses",
                  subject: "I have an idea",
                },
                {
                  label: "Chihuahuas",
                  subject: "🐕 Let's talk tiny dogs",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={`mailto:kaitlynagledhill@gmail.com?subject=${encodeURIComponent(
                    item.subject,
                  )}`}
                  className="contact-interest-button"
                  aria-label={item.label}
                >
                  {item.label.split("").map((letter, i) => (
                    <span
                      key={i}
                      className={
                        letter === " "
                          ? "contact-interest-space"
                          : "contact-interest-letter"
                      }
                      aria-hidden="true"
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </span>
                  ))}
                </a>
              ))}
              {/* New CTA below all existing contact content */}
              <div className="contact-cta-row">
                <h2 className="contact-cta-heading">Have a project in mind?</h2>

                <a
                  href="mailto:kaitlynagledhill@gmail.com"
                  className="hero-contact contact-cta-button"
                  aria-label="Contact me"
                >
                  {"CONTACT ME".split("").map((letter, i) => (
                    <span
                      className={
                        letter === " " ? "contact-space" : "contact-letter"
                      }
                      key={i}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </span>
                  ))}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-social-links">
          <div className="contact-social-group">
            <a
              className="nav-link"
              href="https://www.linkedin.com/in/kaitlyn-gledhill/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              className="nav-link"
              href="https://github.com/kaitlynagledhill"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
            className="nav-link"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>

            <a className="nav-link" href="mailto:kaitlynagledhill@gmail.com">
              Email
            </a>
          </div>

          <div className="contact-meta-group">
            <a
              className="nav-link"
              href="https://v1.kaitlyn-gledhill.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              v1
            </a>

            <a className="nav-link" href="/">
              v2
            </a>

            <a
              className="nav-link"
              href="#credits"
              onClick={(event) => {
                event.preventDefault();
                setCreditsOpen(true);
              }}
            >
              credits
            </a>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {creditsOpen && (
          <>
            <motion.div
              className="credits-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreditsOpen(false)}
            />

            <motion.aside
              className="credits-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Credits"
            >
              <button
                type="button"
                className="credits-close"
                onClick={() => setCreditsOpen(false)}
                aria-label="Close credits"
              >
                ×
              </button>

              <div className="credits-content">
                <h2>Credits</h2>

                <div className="credits-section">
                  <h3>Fonts</h3>
                  <p>DM Serif Text</p>
                  <p>DM Sans</p>
                  <p>DM Mono</p>
                  <p>Barlow Condensed</p>
                </div>

                <div className="credits-section">
                  <h3>WebGL Model</h3>
                  <p>VASE</p>
                  <p className="credits-note">
                    Personal use only. Not commercial use.
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}