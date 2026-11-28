import { useEffect, useRef } from "react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

function ProjectArt({ id }) {
  if (id === "agentcore")
    return (
      <div className="project-art art-agentcore" aria-hidden="true">
        <span className="art-label">SYSTEM / 001</span>
        <div className="core-ring ring-a" />
        <div className="core-ring ring-b" />
        <div className="core-center">AC</div>
        <div className="code-fragment fragment-a">plan → act</div>
        <div className="code-fragment fragment-b">verify();</div>
      </div>
    );
  if (id === "codecraft")
    return (
      <div className="project-art art-codecraft" aria-hidden="true">
        <span className="art-label">WEB / 002</span>
        <div className="browser-mini">
          <div>
            <i />
            <i />
            <i />
          </div>
          <p>
            &lt;build&gt;
            <br />
            <strong>
              CODE
              <br />
              CRAFT
            </strong>
            <br />
            &lt;/build&gt;
          </p>
        </div>
      </div>
    );
  const repoArt = {
    volttray: ["DESKTOP / 004", "VOLTTRAY", "battery · system"],
    model: ["AI LAB / 005", "MODEL", "qwen3 · 0.6b"],
    yutoedu: ["EDU / 006", "YUTOEDU", "learn · connect"],
    "trivia-quiz": ["PLATFORM / 007", "TRIVIA", "play · compete"],
    "ai-agent-book": ["OPEN SOURCE / 008", "AI AGENT BOOK", "read · share"],
  }[id];
  if (repoArt)
    return (
      <div className={`project-art art-repo art-${id}`} aria-hidden="true">
        <span className="art-label">{repoArt[0]}</span>
        {id === "volttray" && (
          <div className="repo-glyph glyph-battery">
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
        {id === "model" && (
          <div className="repo-glyph glyph-neural">
            <i />
            <i />
            <i />
            <i />
            <b />
            <b />
            <b />
          </div>
        )}
        {id === "yutoedu" && (
          <div className="repo-glyph glyph-book">
            <i />
            <i />
          </div>
        )}
        {id === "trivia-quiz" && (
          <div className="repo-glyph glyph-quiz">
            <b>?</b>
            <i />
            <i />
            <i />
          </div>
        )}
        {id === "ai-agent-book" && (
          <div className="repo-glyph glyph-pages">
            <i />
            <i />
            <i />
          </div>
        )}
        <strong className="repo-word">{repoArt[1]}</strong>
        <span className="repo-caption">{repoArt[2]}</span>
      </div>
    );
  return (
    <div className="project-art art-vortex" aria-hidden="true">
      <span className="art-label">LAB / 003</span>
      <div className="vortex-shape">
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="vortex-word">VORTEX</span>
    </div>
  );
}

export default function Projects({ onOpen }) {
  const spotlightFrame = useRef(0);
  const nextSpotlight = useRef(null);

  useEffect(
    () => () => {
      if (spotlightFrame.current) {
        window.cancelAnimationFrame(spotlightFrame.current);
      }
    },
    [],
  );

  const moveSpotlight = (event) => {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    nextSpotlight.current = {
      card,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    if (spotlightFrame.current) return;
    spotlightFrame.current = window.requestAnimationFrame(() => {
      const spotlight = nextSpotlight.current;
      if (!spotlight) {
        spotlightFrame.current = 0;
        return;
      }
      spotlight.card.style.setProperty("--card-x", `${spotlight.x}px`);
      spotlight.card.style.setProperty("--card-y", `${spotlight.y}px`);
      spotlightFrame.current = 0;
    });
  };

  return (
    <section
      className="section projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        index="03"
        eyebrow="SELECTED WORK"
        note="Туршилт бүрээс шинэ ойлголт. Төсөл бүрээс дараагийн илүү сайн хувилбар эхэлдэг."
      >
        <h2 id="projects-title">
          Туршилтаас
          <br />
          <span className="gradient-text">бодит зүйл рүү.</span>
        </h2>
      </SectionHeading>
      <div className="project-list">
        {projects.map((project, index) => (
          <article
            className={`project-card ${
              project.featured ? "project-featured" : ""
            } reveal`}
            data-delay={index * 50}
            key={project.id}
            onPointerMove={moveSpotlight}
          >
            <span className="project-number" aria-hidden="true">
              0{index + 1}
            </span>
            <ProjectArt id={project.id} />
            <div className="project-info">
              <div className="project-kicker">
                <span>{project.type}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.copy}</p>
              <ul className="tech-list">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-actions">
                <button
                  className="text-button"
                  type="button"
                  onClick={() => onOpen(project)}
                >
                  Төслийн тэмдэглэл <span aria-hidden="true">↗</span>
                </button>
                {project.link && (
                  <a
                    className="text-button"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Код үзэх <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (шинэ цонхонд нээгдэнэ)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
