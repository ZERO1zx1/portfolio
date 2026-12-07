import { useEffect, useRef, useState } from "react";

const commands = [
  ["help", "Бүх командыг жагсаах"],
  ["whoami", "Ууганбаярын тухай"],
  ["projects", "Сонгосон бүтээлүүд"],
  ["cv", "CV (PDF)"],
  ["github", "GitHub профайл"],
  ["security", "Кибер аюулгүй байдлын сонирхол"],
  ["clear", "Дэлгэц цэвэрлэх"],
];

const shortcuts = ["help", "whoami", "projects", "cv"];
const topicLinks = [["VoltTray", "#volttray"], ["AI Agents in Depth", "#book"], ["PARALLAX X", "#parallax"]];

function Answer({ entry, github }) {
  switch (entry.action) {
    case "help": return <dl className="console-help">{commands.map(([key, label]) => <div key={key}><dt>{key}</dt><dd>{label}</dd></div>)}</dl>;
    case "whoami": return <><p>Ууганбаяр (Light) · Веб интерфэйс, desktop хэрэгсэл бүтээдэг хөгжүүлэгч.</p><a href="#about">Миний тухай ↗</a></>;
    case "projects": return <ul className="console-links">{topicLinks.map(([label, url]) => <li key={url}><a href={url}>{label} ↗</a></li>)}</ul>;
    case "cv": return <a href="/pdf/Uuganbayar-CV.pdf">CV нээх (PDF) ↗</a>;
    case "github": return <a href={github}>@ZERO1zx1 ↗</a>;
    case "security": return <p>Кибер аюулгүй байдал, ялангуяа AI агентын зөвшөөрөл болон нууц мэдээллийн хамгаалалтыг сонирхож судалж байна.</p>;
    default: return <p>Команд танигдсангүй. <strong>help</strong> гэж бичээд үзээрэй.</p>;
  }
}

export default function Terminal({ github }) {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState([]);
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(null);
  const draft = useRef("");
  const serial = useRef(0);
  const output = useRef(null);
  const input = useRef(null);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [entries]);

  function execute(raw) {
    const submitted = raw.trim();
    if (!submitted) return;
    const action = submitted.toLowerCase();
    setHistory(previous => [...previous.slice(-29), submitted]);
    setValue("");
    setCursor(null);
    if (action === "clear") {
      setEntries([]);
      setCleared(true);
      return;
    }
    const entry = { submitted, action, id: serial.current++ };
    setEntries(previous => [...previous.slice(-11), entry]);
    setCleared(false);
  }

  function recall(event) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !history.length ||
        !["ArrowUp", "ArrowDown"].includes(event.key)) return;
    if (event.key === "ArrowDown" && cursor === null) return;
    event.preventDefault();
    if (cursor === null) draft.current = value;
    const next = Math.max(0, Math.min(history.length, (cursor ?? history.length) + (event.key === "ArrowUp" ? -1 : 1)));
    setCursor(next === history.length ? null : next);
    setValue(next === history.length ? draft.current : history[next]);
  }

  return <section className="portfolio-console" id="terminal" aria-labelledby="console-title">
    <div className="console-head">
      <h2 id="console-title"><span aria-hidden="true">›_</span> Интерактив терминал</h2>
      <span className="code console-local">LOCAL ONLY</span>
    </div>
    <div className="console-output" ref={output} aria-live="polite" aria-relevant="additions text" tabIndex={entries.length ? 0 : undefined} aria-label="Командын хариу">
      {!entries.length && <p className="console-welcome">{cleared ? "Дэлгэц цэвэрлэгдлээ. " : "Сайн уу, энэ бол Light-ийн терминал. "}<strong>help</strong> гэж бичээд Enter дар.</p>}
      {entries.map(entry => <div className="console-entry" key={entry.id}>
        <p className="console-command"><span aria-hidden="true">$</span> {entry.submitted}</p>
        <Answer entry={entry} github={github}/>
      </div>)}
    </div>
    <form className="console-form" onSubmit={event => { event.preventDefault(); execute(value); input.current?.focus(); }}>
      <label className="console-prompt" htmlFor="console-input"><span aria-hidden="true"><span className="console-host">light@portfolio:</span>~$</span><span className="console-sr">Команд</span></label>
      <input id="console-input" ref={input} value={value} onChange={event => { setValue(event.target.value); setCursor(null); }} onKeyDown={recall}
        placeholder="help" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={80} enterKeyHint="go" aria-describedby="console-tip"/>
      <button type="submit">Ажиллуулах <span aria-hidden="true">↵</span></button>
    </form>
    <div className="console-footer">
      <div className="console-shortcuts" role="group" aria-label="Шууд ажиллуулах командууд">
        {shortcuts.map(command => <button type="button" key={command} onClick={() => execute(command)}>{command}</button>)}
      </div>
      <span id="console-tip" className="console-tip">Зөвхөн портфолиогийн команд ажиллана.</span>
    </div>
  </section>;
}
