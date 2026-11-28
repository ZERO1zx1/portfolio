import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";

const commands = [
  "whoami --brief",
  "open ./projects",
  "learn --everyday",
  "build --with-purpose",
];

export default function Hero() {
  const [command, setCommand] = useState(commands[0]);
  const terminalFrame = useRef(0);
  const terminalPointer = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let commandIndex = 0;
    let charIndex = commands[0].length;
    let deleting = true;
    let timer;

    const type = () => {
      const current = commands[commandIndex];
      setCommand(current.slice(0, Math.max(0, charIndex)));
      if (deleting) {
        charIndex -= 1;
        if (charIndex < 0) {
          deleting = false;
          commandIndex = (commandIndex + 1) % commands.length;
          charIndex = 0;
          timer = window.setTimeout(type, 420);
          return;
        }
      } else {
        charIndex += 1;
        if (charIndex > current.length) {
          deleting = true;
          charIndex = current.length;
          timer = window.setTimeout(type, 1800);
          return;
        }
      }
      timer = window.setTimeout(type, deleting ? 45 : 78);
    };

    timer = window.setTimeout(type, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(
    () => () => {
      if (terminalFrame.current) {
        window.cancelAnimationFrame(terminalFrame.current);
      }
    },
    [],
  );

  const tiltTerminal = (event) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const terminal = event.currentTarget;
    const rect = terminal.getBoundingClientRect();
    terminalPointer.current = {
      terminal,
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };

    if (terminalFrame.current) return;
    terminalFrame.current = window.requestAnimationFrame(() => {
      const pointer = terminalPointer.current;
      if (!pointer) {
        terminalFrame.current = 0;
        return;
      }
      pointer.terminal.style.setProperty(
        "--terminal-rotate-y",
        `${-4 + pointer.x * 8}deg`,
      );
      pointer.terminal.style.setProperty(
        "--terminal-rotate-x",
        `${2 - pointer.y * 7}deg`,
      );
      terminalFrame.current = 0;
    });
  };

  const resetTerminalTilt = (event) => {
    if (terminalFrame.current) {
      window.cancelAnimationFrame(terminalFrame.current);
      terminalFrame.current = 0;
    }
    event.currentTarget.style.setProperty("--terminal-rotate-y", "-4deg");
    event.currentTarget.style.setProperty("--terminal-rotate-x", "2deg");
  };

  return (
    <section className="hero section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <div className="eyebrow">
            <span className="status-dot" /> Learning, building &amp; sharing
          </div>
          <p className="code-label">// DEVELOPER · REMOTE</p>
          <h1 id="hero-title">
            Ууганбаяр
            <br />
            <span className="gradient-text">Developer portfolio.</span>
          </h1>
          <p className="hero-intro">
            Сайн байна уу! Намайг <strong>{profile.shortName}</strong> гэдэг. Би
            хоёр жилийн турш программчлалыг бие даан сурч байна.
          </p>
          <p className="hero-subtext">
            Программ хангамж, веб систем, шинэ технологи, AI model хөгжүүлэлт
            болон AI agent ашигласан хөгжүүлэлтийн арга барилыг сонирхдог.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Төслүүдийг үзэх <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#about">
              Миний тухай
            </a>
            <a className="hero-cv-link" href="#resume">
              CV үзэх <span aria-hidden="true">↓</span>
            </a>
            <a
              className="hero-cv-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only"> (шинэ цонхонд нээгдэнэ)</span>
            </a>
            <a
              className="hero-cv-link"
              href="/signal-garden.html"
              target="_blank"
              rel="noreferrer"
            >
              Generative lab <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ul className="hero-meta" aria-label="Товч мэдээлэл">
            <li>
              <span>Work preference</span>Remote
            </li>
            <li>
              <span>Main language</span>Python
            </li>
            <li>
              <span>Building</span>Discord bots
            </li>
          </ul>
        </div>
        <div className="hero-visual reveal" data-delay="120">
          <div className="terminal-horizon" aria-hidden="true" />
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="terminal-shadow" aria-hidden="true" />
          <div
            className="terminal-card"
            role="group"
            aria-label="Хөгжүүлэгчийн terminal танилцуулга"
            className="terminal-card terminal-card-static"
          >
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">uugan@workspace / live</span>
              <span className="terminal-icon" aria-hidden="true">
                ⌁
              </span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line" aria-hidden="true">
                <span className="prompt">$</span>
                <span className="typed-command">{command}</span>
                <span className="caret" />
              </div>
              <div className="terminal-output">
                <p>
                  <span className="key">name</span>: “Uuganbayar”
                </p>
                <p>
                  <span className="key">role</span>: “{profile.title}”
                </p>
                <p>
                  <span className="key">focus</span>: [“AI models”, “Python”,
                  “React”]
                </p>
                <p>
                  <span className="key">mission</span>: “learn → build →
                  improve”
                </p>
              </div>
              <div className="terminal-note">
                <span>//</span> Learning, building &amp; sharing
              </div>
            </div>
            <div className="terminal-footer">
              <span>
                <i /> main*
              </span>
              <span>UTF-8</span>
              <span>Ln 11, Col 26</span>
            </div>
          </div>
          <div className="floating-tag tag-code" aria-hidden="true">
            {"{ prototype }"}
          </div>
          <div className="floating-tag tag-music" aria-hidden="true">
            ♫ focus.mp3
          </div>
          <div className="learning-now" aria-hidden="true">
            <span>NOW BUILDING</span>
            <strong>Discord Bots · Frontend</strong>
            <i>
              <b />
            </i>
          </div>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span>
        <i />
      </div>
    </section>
  );
}
