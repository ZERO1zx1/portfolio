import { useEffect, useRef, useState } from "react";
import GenerativeField from "./GenerativeField";

const startCommand = "start";
const ambientLogs = [
  "$ boot --identity uuganbayar",
  "[ok] loading developer profile",
  "[ok] indexing selected projects",
  "$ stack --show React Python Rust",
  "[ok] workspace / remote",
  "[~] compiling generative field",
  "$ deploy --target firebase railway",
  "[ok] signal established",
  "// build · learn · repeat",
];

export default function BootScreen({ onLaunch }) {
  const [command, setCommand] = useState("");
  const [phase, setPhase] = useState("ready");
  const [feedback, setFeedback] = useState(
    "System ready. “start” гэж бичээд Enter дарна уу.",
  );
  const inputRef = useRef(null);
  const isLoading = phase !== "ready";

  useEffect(() => {
    document.body.classList.add("is-booting");
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);

    return () => {
      document.body.classList.remove("is-booting");
      window.clearTimeout(focusTimer);
    };
  }, []);

  useEffect(() => {
    if (!isLoading) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const quickLaunch = phase === "quick";
    const feedbackTimer = window.setTimeout(
      () => setFeedback("Portfolio environment is ready."),
      reduceMotion || quickLaunch ? 20 : 720,
    );
    const launchTimer = window.setTimeout(
      onLaunch,
      reduceMotion || quickLaunch ? 120 : 1540,
    );

    return () => {
      window.clearTimeout(feedbackTimer);
      window.clearTimeout(launchTimer);
    };
  }, [isLoading, onLaunch, phase]);

  const beginLaunch = (quick = false) => {
    if (isLoading) return;
    setPhase(quick ? "quick" : "loading");
    setFeedback("Starting portfolio environment…");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedCommand = command.trim().toLowerCase();

    if (normalizedCommand === startCommand) {
      beginLaunch();
      return;
    }

    setFeedback(
      normalizedCommand
        ? `“${normalizedCommand}” command not found. “start” гэж оролдоно уу.`
        : "Эхлээд “start” гэж бичээд Enter дарна уу.",
    );
    inputRef.current?.focus();
  };

  return (
    <main
      className={`boot-screen ${isLoading ? "is-loading" : ""}`}
      aria-labelledby="boot-title"
    >
      <div className="boot-environment" aria-hidden="true">
        <GenerativeField />
        <div className="boot-code-wall">
          {ambientLogs.map((log, index) => (
            <span key={`${log}-${index}`} style={{ "--log-index": index }}>
              {log}
            </span>
          ))}
        </div>
        <div className="boot-aura aura-cyan" />
        <div className="boot-aura aura-lime" />
        <div className="boot-grid-plane" />
        <div className="boot-stars" />
        <div className="boot-orbital-system">
          <i className="boot-orbit-ring ring-one" />
          <i className="boot-orbit-ring ring-two" />
          <i className="boot-orbit-ring ring-three" />
          <b className="boot-core" />
        </div>
      </div>

      <button
        className="boot-skip"
        type="button"
        onClick={() => beginLaunch(true)}
        disabled={isLoading}
      >
        Шуурхай нээх <span aria-hidden="true">→</span>
      </button>

      <section className="boot-console-wrap">
        <div className="boot-console-depth" aria-hidden="true" />
        <div className="boot-console">
          <header className="boot-console-bar">
            <div className="boot-console-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span>uuganbayar@portfolio — launch terminal</span>
            <b aria-hidden="true">◈</b>
          </header>

          <div className="boot-console-body">
            <p className="boot-overline">// PERSONAL PORTFOLIO · 2026</p>
            <h1 id="boot-title">Enter the workspace.</h1>
            <p className="boot-copy">
              Санаа, код, тасралтгүй суралцах үйл явцын дотор тавтай морил.
            </p>

            <form className="boot-command-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="boot-command">
                Portfolio эхлүүлэх command
              </label>
              <div className="boot-command-field">
                <span aria-hidden="true">uugan@portfolio:~$</span>
                <input
                  ref={inputRef}
                  id="boot-command"
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="start"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  disabled={isLoading}
                  aria-describedby="boot-command-help boot-live-status"
                />
                <i className="boot-caret" aria-hidden="true" />
              </div>
              <p className="boot-command-help" id="boot-command-help">
                <kbd>start</kbd> гэж бичээд <kbd>Enter</kbd> дарж нээнэ үү.
              </p>
              <button
                className="boot-launch-button"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Loading workspace" : "Run start"}
                <span aria-hidden="true">{isLoading ? "…" : "↵"}</span>
              </button>
            </form>

            <div className="boot-load-area" aria-hidden="true">
              <div className="boot-load-track">
                <i />
              </div>
              <div className="boot-log-lines">
                <span>01 / identity loaded</span>
                <span>02 / projects indexed</span>
                <span>03 / workspace ready</span>
              </div>
            </div>

            <p className="boot-live-status" id="boot-live-status" role="status">
              {feedback}
            </p>
          </div>

          <footer className="boot-console-footer">
            <span>
              <i aria-hidden="true" /> system online
            </span>
            <span>MN / EN</span>
            <span>v1.0</span>
          </footer>
        </div>
      </section>

      <p className="boot-footer" aria-hidden="true">
        UUGANBAYAR.DEV <span>✦</span> BUILD · LEARN · REPEAT
      </p>
    </main>
  );
}
