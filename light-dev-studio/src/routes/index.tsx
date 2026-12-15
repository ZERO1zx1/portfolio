import { createFileRoute } from "@tanstack/react-router";

import { ArrowOut } from "@/components/icons";
import { Terminal } from "@/components/terminal";
import { inquiryUrl, projects, security, services, site, type Project } from "@/content/portfolio";

const title = "Light Dev Studio — Light (ZERO1zx1), developer from Mongolia";
const description =
  "Light builds web apps and desktop tools, experiments with AI agents, and works on cybersecurity and forensics challenges. Open to freelance projects and collaboration.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Prompt({ command }: { command: string }) {
  return (
    <p className="prompt" aria-hidden="true">
      <b>$</b> {command}
    </p>
  );
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${site.name} · Home`}>
      <span className="green">light</span>
      <span className="dim">@studio:~</span>
      <span className="green">$</span>
    </a>
  );
}

function Status({ project }: { project: Project }) {
  return <span className={`status status-${project.status}`}>{project.statusLabel}</span>;
}

function ProjectBody({ project, index }: { project: Project; index: number }) {
  return (
    <div className="work-detail">
      <div className="work-meta">
        <span>
          {String(index + 1).padStart(2, "0")} / {project.kind.toUpperCase()}
        </span>
        <Status project={project} />
      </div>
      <h3>{project.name}</h3>
      <p className="work-desc">{project.summary}</p>
      <ul className="tags" aria-label="Details">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="work-links">
        {project.links.map((link) => (
          <a
            className="link"
            key={link.href}
            href={link.href}
            aria-label={`${project.name}: ${link.label}`}
          >
            {link.label}
            <ArrowOut />
          </a>
        ))}
        {project.note ? <p className="work-note">{project.note}</p> : null}
      </div>
    </div>
  );
}

function FeatureCard({ project }: { project: Project }) {
  const live = project.links[0];
  return (
    <article className="work-card feature" id={project.id}>
      <ProjectBody project={project} index={0} />
      {/* Text only: no screenshot is shown until the owner provides a real one. */}
      <div className="feature-panel" aria-hidden="true">
        <p className="prompt">
          <b>$</b> open {project.id}
        </p>
        {live ? <p className="green feature-url">→ {live.href.replace("https://", "")}</p> : null}
        <p className="dim">status: {project.statusLabel.toLowerCase()}</p>
        <p className="dim">includes:</p>
        <ul>
          {project.points.map((point) => (
            <li key={point}>{point.toLowerCase()}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function WorkCard({ project, index }: { project: Project; index: number }) {
  const { image } = project;
  return (
    <article className={image ? "work-card wide" : "work-card"} id={project.id}>
      {image ? (
        <div className="work-visual">
          <img
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            alt={image.alt}
            src={image.src}
          />
        </div>
      ) : null}
      <ProjectBody project={project} index={index} />
    </article>
  );
}

function Index() {
  const [featured, ...rest] = projects;
  const { khiimori } = security;

  return (
    <div className="site">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="header" id="home">
        <div className="wrap header-row">
          <Brand />
          <nav aria-label="Main">
            <a href="#projects">projects</a>
            <a href="#services">services</a>
            <a href="#security">security</a>
            <a href="#contact">contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="title">
          <Terminal />
        </section>

        <section className="section wrap" id="projects" aria-labelledby="work-title">
          <div className="section-head">
            <div>
              <Prompt command="projects" />
              <h2 id="work-title">Selected work</h2>
            </div>
            <p>Web platforms, desktop tools, agent runtimes, and a translation.</p>
          </div>
          <div className="work-grid">
            {featured ? <FeatureCard project={featured} /> : null}
            {rest.map((project, index) => (
              <WorkCard key={project.id} project={project} index={index + 1} />
            ))}
          </div>
        </section>

        <section className="section wrap" id="services" aria-labelledby="services-title">
          <div className="section-head">
            <div>
              <Prompt command="services" />
              <h2 id="services-title">Work with me</h2>
            </div>
          </div>
          <p className="lede">{services.intro}</p>
          <ul className="service-grid">
            {services.items.map((item, index) => (
              <li className="service" key={item.id}>
                <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.example ? (
                  <a className="link" href={item.example.href}>
                    {item.example.label} ↑
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn btn-solid" href={inquiryUrl}>
              Tell me what you need <ArrowOut />
            </a>
          </div>
        </section>

        <section className="section wrap" id="security" aria-labelledby="security-title">
          <div className="split">
            <div>
              <Prompt command="security" />
              <h2 id="security-title">Security &amp; forensics</h2>
              <ul className="tags areas" aria-label="Areas">
                {security.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
            <article className="window case" aria-labelledby="case-title">
              <div className="window-bar" aria-hidden="true">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>case file</span>
                <span>CORE DUMP</span>
              </div>
              <div className="case-body">
                <h3 id="case-title">
                  {khiimori.name} <span className="status status-live">{khiimori.status}</span>
                </h3>
                <dl className="kv">
                  <div>
                    <dt>type</dt>
                    <dd>{khiimori.type}</dd>
                  </div>
                  <div>
                    <dt>finding</dt>
                    <dd className={khiimori.finding ? undefined : "dim"}>
                      {khiimori.finding ?? "Write-up not published yet."}
                    </dd>
                  </div>
                  <div>
                    <dt>evidence</dt>
                    <dd className={khiimori.evidence ? undefined : "dim"}>
                      {khiimori.evidence ? (
                        <ul className="evidence">
                          {khiimori.evidence.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        "Will be listed with the write-up."
                      )}
                    </dd>
                  </div>
                </dl>
                {khiimori.links.length > 0 ? (
                  <div className="work-links">
                    {khiimori.links.map((link) => (
                      <a className="link" key={link.href} href={link.href}>
                        {link.label}
                        <ArrowOut />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
              <p className="case-foot">
                <span className="green">#</span> {security.policy}
              </p>
            </article>
          </div>
        </section>

        <section className="section wrap" id="about" aria-labelledby="about-title">
          <div className="split">
            <div>
              <Prompt command="about" />
              <h2 id="about-title">About</h2>
            </div>
            <div>
              <p className="lede">{site.about}</p>
              <div className="actions">
                <a className="link" href={site.githubUrl}>
                  github.com/{site.handle} <ArrowOut />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="contact" aria-labelledby="contact-title">
          <Prompt command="contact" />
          <h2 id="contact-title">Contact</h2>
          <p className="lede">
            Have a project, a tool you need built, or an open-source idea? Send me a few lines about
            it.
          </p>
          <div className="actions">
            <a className="btn btn-solid" href={inquiryUrl}>
              Tell me what you need <ArrowOut />
            </a>
            <a className="btn contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="btn" href={site.githubUrl}>
              GitHub <ArrowOut />
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <Brand />
        <span className="footer-mid">{site.name}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
