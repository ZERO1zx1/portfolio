import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { ArrowOut } from "@/components/icons";
import { inquiryUrl, projects, security, services, site, whoami } from "@/content/portfolio";
import { resolveCommand, type CommandResult } from "@/lib/terminal-commands";

// Commands offered as tappable buttons, so nothing needs typing on a phone.
const quickCommands = [
  "whoami",
  "projects",
  "open gungoo",
  "services",
  "security",
  "contact",
  "help",
  "clear",
];

const helpRows = [
  { key: "whoami", value: "Who I am" },
  { key: "projects", value: "List selected work" },
  { key: "open <name>", value: `Open one project: ${projects.map((p) => p.id).join(", ")}` },
  { key: "services", value: "Projects I can take on" },
  { key: "security", value: "Security & forensics work" },
  { key: "about", value: "How I work" },
  { key: "contact", value: "Get in touch" },
  { key: "clear", value: "Clear the screen" },
];

// The "L." mark drawn in characters, as in the original portfolio.
const asciiLogo = Array.from({ length: 15 }, (_, y) =>
  Array.from({ length: 29 }, (_, x) => {
    if ((x >= 4 && x < 9 && y >= 2 && y < 13) || (x >= 4 && x < 20 && y >= 10 && y < 13)) {
      return "#%@+".charAt((x * 7 + y * 5) % 4);
    }
    const spark = Math.abs(x - 22) + 2 * Math.abs(y - 5);
    if (spark < 5) return spark === 0 ? "@" : "+";
    return " ";
  }).join(""),
).join("\n");

function Rows({ rows }: { rows: { key: string; value: string }[] }) {
  return (
    <dl className="kv">
      {rows.map((row) => (
        <div key={row.key}>
          <dt>{row.key}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Jump({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="link" href={to}>
      {children} ↓
    </a>
  );
}

function ProjectLinks({ links, name }: { links: { label: string; href: string }[]; name: string }) {
  return (
    <>
      {links.map((link) => (
        <a className="link" key={link.href} href={link.href} aria-label={`${name}: ${link.label}`}>
          {link.label}
          <ArrowOut />
        </a>
      ))}
    </>
  );
}

function Output({ result }: { result: CommandResult }) {
  switch (result.kind) {
    case "help":
      return <Rows rows={helpRows} />;
    case "open": {
      const { project } = result;
      return (
        <div className="out">
          <p>
            <strong className="green">{project.name}</strong>{" "}
            <span className={`status status-${project.status}`}>{project.statusLabel}</span>
          </p>
          <p>{project.summary}</p>
          {project.note ? <p className="dim">{project.note}</p> : null}
          <p className="out-links">
            <ProjectLinks links={project.links} name={project.name} />
            <Jump to={`#${project.id}`}>Show card</Jump>
          </p>
        </div>
      );
    }
    case "open-missing":
      return (
        <p className="out">
          {result.name ? `No project called “${result.name}”. ` : "Which project? "}
          <span className="dim">Try: {projects.map((p) => `open ${p.id}`).join(" · ")}</span>
        </p>
      );
    case "unknown":
      return (
        <p className="out">
          command not found: {result.input} <span className="dim">— type help</span>
        </p>
      );
    case "section":
      switch (result.section) {
        case "whoami":
          return <Rows rows={whoami} />;
        case "projects":
          return (
            <div className="out">
              <ul className="out-list">
                {projects.map((project, index) => (
                  <li key={project.id}>
                    <span className="dim">{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{project.name}</strong>{" "}
                      <span className={`status status-${project.status}`}>
                        {project.statusLabel}
                      </span>
                      <span className="out-links">
                        <ProjectLinks links={project.links} name={project.name} />
                        {project.links.length === 0 ? (
                          <span className="dim">{project.note}</span>
                        ) : null}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <Jump to="#projects">All project cards</Jump>
            </div>
          );
        case "services":
          return (
            <div className="out">
              <p>{services.intro}</p>
              <ul className="out-list">
                {services.items.map((item, index) => (
                  <li key={item.id}>
                    <span className="dim">{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <span className="dim out-desc">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="out-links">
                <a className="link" href={inquiryUrl}>
                  Tell me what you need
                  <ArrowOut />
                </a>
                <Jump to="#services">Work with me</Jump>
              </p>
            </div>
          );
        case "security":
          return (
            <div className="out">
              <p>{security.areas.join(" · ")}</p>
              <p>
                <strong className="green">{security.khiimori.name}</strong> —{" "}
                {security.khiimori.type}{" "}
                <span className="status status-live">{security.khiimori.status}</span>
              </p>
              <Jump to="#security">Security &amp; forensics</Jump>
            </div>
          );
        case "about":
          return (
            <div className="out">
              <p>{site.about}</p>
              <Jump to="#about">About</Jump>
            </div>
          );
        case "contact":
          return (
            <div className="out">
              <p className="out-links">
                <a className="link" href={`mailto:${site.email}`}>
                  {site.email}
                  <ArrowOut />
                </a>
                <a className="link" href={site.githubUrl}>
                  github.com/{site.handle}
                  <ArrowOut />
                </a>
              </p>
              <Jump to="#contact">Contact</Jump>
            </div>
          );
      }
    // eslint-disable-next-line no-fallthrough
    default:
      return null;
  }
}

type Entry = { id: number; command: string; result: CommandResult };

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const nextId = useRef(1);
  const log = useRef<HTMLDivElement>(null);

  // Keep the newest output in view inside the terminal.
  useEffect(() => {
    const element = log.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [entries]);

  function run(command: string) {
    const result = resolveCommand(command, projects);
    if (result.kind === "empty") return;
    if (result.kind === "clear") {
      setEntries([]);
      return;
    }
    const id = nextId.current++;
    setEntries((previous) => [...previous, { id, command: command.trim(), result }]);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    run(value);
    setValue("");
  }

  return (
    <div className="window term">
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>light@studio: ~</span>
        <span>{site.name.toUpperCase()}</span>
      </div>

      <div className="term-banner">
        <pre className="term-ascii" aria-hidden="true">
          {asciiLogo}
        </pre>
        <div>
          <p className="prompt" aria-hidden="true">
            <b>$</b> whoami
          </p>
          <h1 id="title">
            Light
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="hero-lede">{site.hero}</p>
          <nav className="hero-actions" aria-label="Portfolio shortcuts">
            <a className="btn btn-solid" href="#projects">
              View projects
            </a>
            <a className="btn" href="#services">
              Work with me
            </a>
          </nav>
        </div>
      </div>

      <div
        className="term-log"
        ref={log}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {entries.length === 0 ? (
          <p className="dim">
            <span className="green">#</span> Tap a command below or type one. Try{" "}
            <span className="green">projects</span> or <span className="green">open gungoo</span>.
          </p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id}>
              <p className="prompt">
                <b>$</b> {entry.command}
              </p>
              <Output result={entry.result} />
            </div>
          ))
        )}
      </div>

      <div className="term-chips" role="group" aria-label="Commands">
        {quickCommands.map((command) => (
          <button className="chip" type="button" key={command} onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>

      <form className="term-input" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="term-command">
          Terminal command
        </label>
        <span className="green" aria-hidden="true">
          $
        </span>
        <input
          id="term-command"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="type a command, e.g. help"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
        />
        <button className="chip" type="submit">
          run ↵
        </button>
      </form>
    </div>
  );
}
