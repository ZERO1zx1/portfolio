import { useCallback, useEffect, useState } from "react";
import { profile } from "./data/portfolio";
import BootScreen from "./components/BootScreen";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import ProjectDialog from "./components/ProjectDialog";
import OverviewBand from "./components/OverviewBand";
import ScrollProgress from "./components/ScrollProgress";
import Resume from "./components/Resume";
import Achievements from "./components/Achievements";

function Ticker() {
  const words = [
    "CODE",
    "MUSIC",
    "LEARN",
    "REPEAT",
    "CODE",
    "MUSIC",
    "LEARN",
    "REPEAT",
  ];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a
        className="brand footer-brand"
        href="#top"
        aria-label="Хуудасны эхэнд очих"
      >
        <span className="brand-mark">U</span>
      </a>
      <div className="footer-meta">
        <p>Сониуч зан, код, сайн playlist-ээр бүтээв.</p>
        <nav className="footer-social" aria-label="Бусад холбоо">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.repos} target="_blank" rel="noreferrer">
            Repositories <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
      </div>
      <p>
        © {new Date().getFullYear()} Uuganbayar{" "}
        <span className="accent">_</span>
      </p>
    </footer>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hasLaunched, setHasLaunched] = useState(false);
  const launchPortfolio = useCallback(() => setHasLaunched(true), []);

  useEffect(() => {
    if (!hasLaunched) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    let frame = 0;
    let nextX = 0;
    let nextY = 0;
    const paint = () => {
      frame = 0;
      const root = document.documentElement.style;
      root.setProperty("--mouse-x", `${nextX}px`);
      root.setProperty("--mouse-y", `${nextY}px`);
    };
    const onPointerMove = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [hasLaunched]);

  useEffect(() => {
    if (!hasLaunched) return undefined;
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.style.setProperty(
            "--delay",
            `${entry.target.dataset.delay || 0}ms`,
          );
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [hasLaunched]);

  useEffect(() => {
    if (!hasLaunched) return undefined;
    const sectionId = window.location.hash.slice(1);
    if (!sectionId) return undefined;
    const section = document.getElementById(sectionId);
    section?.querySelectorAll(".reveal").forEach((item) => {
      item.classList.add("visible");
    });
    const frame = window.requestAnimationFrame(() => {
      section?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hasLaunched]);

  if (!hasLaunched) return <BootScreen onLaunch={launchPortfolio} />;

  return (
    <>
      <a className="skip-link" href="#main">
        Үндсэн хэсэг рүү очих
      </a>
      <div className="page-noise" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <OverviewBand />
        <Ticker />
        <About />
        <Skills />
        <Projects onOpen={setSelectedProject} />
        <Journey />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
