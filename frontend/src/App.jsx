import { projects, profile } from "./data/portfolio";

const work = [
  { id: "volttray", name: "VoltTray", label: "01 / DESKTOP TOOL", year: "2026", tone: "volt", image: "/work/volttray.webp",
    alt: "VoltTray tray popup, төхөөрөмжүүдийн цэнэгийг жишээ өгөгдлөөр харуулсан дэлгэц",
    desc: "Зөөврийн компьютер, чихэвч, дагалдах төхөөрөмжүүдийн цэнэгийг нэг tray цэснээс харах Windows, Linux апп.",
    note: "Төхөөрөмжийн мэдээллийг өөрчлөхгүйгээр уншдаг. Тохиргоогоо локал хадгалж, цэнэг багасахад системийн мэдэгдэл өгнө.",
    tags: ["Tauri", "Rust", "React"], links: [["Аппын сайт", "https://zero1zx1.github.io/VoltTray_app/"], ["Эх код", "https://github.com/ZERO1zx1/VoltTray_app"]] },
  { id: "book", name: "AI Agents in Depth", label: "02 / OPEN SOURCE", year: "2026", tone: "book",
    desc: "AI агентын тухай техникийн ном, тайлбар зургуудыг монгол хэлээр унших боломжтой болгосон орчуулга.",
    note: "Номын эх, зургийн монгол хувилбарыг бэлдсэн. Орчуулга эх төсөлд нэгтгэгдсэн бөгөөд PDF, EPUB хувилбарууд нээлттэй.",
    tags: ["Монгол хэл", "Техникийн орчуулга"], links: [["Монгол хувилбар", "https://github.com/bojieli/ai-agent-book/tree/main/book-mn"], ["Нэгтгэгдсэн PR", "https://github.com/bojieli/ai-agent-book/pull/1157"]] },
  { id: "parallax", name: "PARALLAX X", label: "03 / TEAM PROJECT", year: "2026", tone: "mars", image: "/work/parallax.webp",
    alt: "PARALLAX X-ийн ижил масштабаар харьцуулсан Ангараг ба Говийн газрын гадарга",
    desc: "Ангараг, Монголын Говийн газрын гадаргыг ижил масштабаар харьцуулдаг NASA Space Apps-ийн багийн төсөл.",
    note: "Төслийн 3D харьцуулалт нь газрын хэлбэрийн ижил, ялгаатай талыг харуулна. Таамаг шалгах арга, хязгаарлалтыг баг нээлттэй баримтжуулсан.",
    tags: ["3D дүрслэл", "Open data", "Hackathon"], links: [["Демо нээх", "https://parallax-x-lyart.vercel.app/"], ["Багийн эх код", "https://github.com/BeBecpp/PARALLAX-X/"]] },
];

const other = [
  { ...projects.find(p => p.id === "agentcore"), copy: "Python гүйцэтгэлийн хөдөлгүүр, TypeScript агентын давхаргатай. Төсөв тооцох, тасалдсан ажлыг үргэлжлүүлэх урсгалыг туршиж байна." },
  ...projects.filter(p => !["agentcore","volttray","ai-agent-book"].includes(p.id)),
];

function Arrow({diag=false}) {
  return diag ? <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
  : <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Brand() {
  return <a className="brand" href="#home" aria-label="Light · Нүүр"><span className="brand-mark" aria-hidden="true">L<span>.</span></span><span>LIGHT<span className="brand-period">.</span></span></a>;
}

function Orbit() {
  return <div className="orbit" aria-hidden="true">
    <div className="orbit-label"><span>FIG. 01</span><span>WORK IN PROGRESS</span></div>
    <svg className="orbit-figure" viewBox="0 0 460 330" fill="none">
      <defs>
        <pattern id="small-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" stroke="#b5bdff" strokeOpacity=".19"/></pattern>
        <linearGradient id="orb-grad" x1="80" y1="44" x2="364" y2="308" gradientUnits="userSpaceOnUse"><stop stopColor="#f8f5ff"/><stop offset="1" stopColor="#8b9bff"/></linearGradient>
      </defs>
      <rect x="24" y="10" width="412" height="290" fill="url(#small-grid)"/>
      <path d="M24 155h412M230 10v290" stroke="#ccd2ff" strokeOpacity=".32" strokeDasharray="3 7"/>
      <g transform="translate(230 155) rotate(-27)" stroke="url(#orb-grad)">
        <ellipse rx="168" ry="78" strokeOpacity=".74"/>
        <ellipse rx="168" ry="57" strokeOpacity=".55"/>
        <ellipse rx="168" ry="32" strokeOpacity=".42"/>
        <ellipse rx="168" ry="12" strokeOpacity=".33"/>
        <ellipse rx="145" ry="100" transform="rotate(55)" strokeOpacity=".68"/>
        <ellipse rx="141" ry="69" transform="rotate(55)" strokeOpacity=".49"/>
        <ellipse rx="135" ry="46" transform="rotate(55)" strokeOpacity=".38"/>
        <ellipse rx="126" ry="21" transform="rotate(55)" strokeOpacity=".28"/>
        <circle cx="-164" cy="17" r="5" fill="#f9fbff"/>
        <circle cx="103" cy="-61" r="4" fill="#c8ff67" stroke="#c8ff67"/>
        <circle cx="65" cy="107" r="4" fill="#f9fbff"/>
        <path d="M-26 0h52M0-26v52M-14-14l28 28m0-28-28 28" strokeWidth="1.4"/>
      </g>
      <g fill="#eef0ff" fontSize="10" fontFamily="monospace"><text x="26" y="323">INPUT</text><text x="392" y="323">OUTPUT</text></g>
    </svg>
    <div className="orbit-foot"><span>ULAANBAATAR / MN</span><span>47.92° N</span></div>
  </div>;
}

function Visual({ item }) {
  return <div className={`work-visual ${item.tone}`}>
    {item.image ? <img src={item.image} width={item.id==="volttray"?400:960} height={item.id==="volttray"?480:540} loading="lazy" decoding="async" alt={item.alt}/>
    : <div className="book-cover" aria-label="Монгол хэвлэлийн зурагт танилцуулга" role="img">
      <span>OPEN SOURCE EDITION<span>MN</span></span>
      <strong>AI Agents<br/>in Depth</strong>
      <i aria-hidden="true">✳</i>
      <small>МОНГОЛ ХЭВЛЭЛ</small>
    </div>}
  </div>;
}

function WorkCard({item}) {
  return <article className="work-card" id={item.id}>
    <Visual item={item}/>
    <div className="work-detail">
      <div className="work-meta code"><span>{item.label}</span><span>{item.year}</span></div>
      <h3>{item.name}</h3>
      <p className="work-desc">{item.desc}</p>
      <p className="work-note">{item.note}</p>
      <ul className="tags" aria-label="Сэдэв">{item.tags.map(t=><li key={t}>{t}</li>)}</ul>
      <div className="work-links">
        {item.links.map(([label,href])=><a href={href} key={href} aria-label={`${item.name}: ${label}`}>{label}<Arrow diag/></a>)}
      </div>
    </div>
  </article>;
}

export default function App() {
  return <>
    <a href="#main" className="skip">Үндсэн агуулга руу очих</a>
    <header className="header" id="home">
      <div className="wrap header-row">
        <Brand/>
        <nav aria-label="Үндсэн цэс">
          <a href="#projects">Төслүүд</a><a href="#about">Миний тухай</a><a className="contact-nav" href="#contact">Холбогдох <Arrow diag/></a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero wrap" aria-labelledby="title">
        <div className="hero-copy">
          <p className="code hero-kicker"><span className="dot"/> УЛААНБААТАР · МОНГОЛ</p>
          <h1 id="title">Ууганбаяр<span className="point">.</span></h1>
          <p className="hero-lede">Хэрэгтэй жижиг хэрэгсэл, AI агент, веб систем бүтээдэг.</p>
          <p className="hero-note">Би бие даан суралцдаг хөгжүүлэгч. Туршсан санаагаа ажилладаг зүйл болгоод, код болон сурсан зүйлээ нээлттэй хуваалцдаг.</p>
          <div className="hero-actions">
            <a className="primary" href="#projects">Төслүүдийг үзэх <Arrow/></a>
            <a className="secondary" href="/pdf/Uuganbayar-CV.pdf">CV татах <Arrow diag/></a>
          </div>
        </div>
        <Orbit/>
      </section>

      <section className="work wrap" id="projects" aria-labelledby="work-title">
        <div className="section-head">
          <div><p className="code kicker">01 / SELECTED WORK</p><h2 id="work-title">Сонгосон бүтээлүүд<span className="point">.</span></h2></div>
          <p>Өдөр тутмын жижиг асуудлаас эхлээд<br className="wide-only"/> багийн судалгааны төсөл хүртэл.</p>
        </div>
        <div className="work-grid">{work.map(item=><WorkCard key={item.id} item={item}/>)}</div>
        <details className="archive" id="archive">
          <summary>Бусад төсөл <span className="code">{String(other.length).padStart(2,"0")}</span></summary>
          <ul>{other.map(p=><li key={p.id}><div><a href={p.link}>{p.title}<Arrow diag/></a><p>{p.copy}</p></div><span className="code">{p.tech.slice(0,2).join(" / ")}</span></li>)}</ul>
        </details>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div><p className="code kicker">02 / ABOUT</p><h2 id="about-title">Миний тухай<span className="point">.</span></h2></div>
          <div>
            <p className="about-lede">Би Лхагвадоржийн Ууганбаяр, GitHub дээр Light (@ZERO1zx1).</p>
            <p>2024 онд Python-оор программчлал бие даан сурч эхэлсэн. 2026 оны гуравдугаар сард Discord бот хийж эхлээд, зун нь iCode Academy-ийн хоёр сарын Frontend Development сургалтыг төгссөн. Одоо веб интерфэйс, desktop хэрэгсэл, AI агентын ажлын урсгал дээр ажиллаж байна.</p>
            <ul className="about-facts">
              <li><strong>Desktop төсөл:</strong> VoltTray дээр Windows, Linux-ийн tray цэснээс төхөөрөмжийн цэнэг харах апп бүтээж байна.</li>
              <li><strong>Нээлттэй эх:</strong> AI Agents in Depth номын 10 бүлэг, техникийн зургуудыг монголчилсон. Орчуулгын PR эх төсөлд нэгтгэгдсэн.</li>
              <li><strong>Багийн ажил:</strong> NASA Space Apps-ийн PARALLAX X багтай Ангараг, Монголын Говийн газрын хэлбэрийг харьцуулах судалгаа хийж, төслийн контекстийг бэлтгэсэн.</li>
            </ul>
            <p><strong>2026 оны амжилт, оролцоо:</strong> Haruul Zangi CTF-ийн наймдугаар сарын 22–23-ны шалгаруулалтад багийн дүнгээр 57-р байр. Аравдугаар сарын 24-нд Hacktoberfest Hack Day Ulaanbaatar x erxes Hub-д оролцсон.</p>
            <p>Ажилладаг жижиг хувилбараар эхэлж, туршилтаар шалгаад, юуг шийдсэн болон юу дутууг баримтжуулахыг зорьдог.</p>
            <div className="about-links" id="skills"><a href={profile.github}>GitHub <Arrow diag/></a><a id="resume" href="/pdf/Uuganbayar-CV.pdf">CV (PDF) <Arrow diag/></a></div>
            <details className="achievements" id="achievements">
              <summary>Хакатон ба сертификат</summary>
              <ul><li><a href="/certificates/nasa-space-apps-2026-clean.png">NASA Space Apps Challenge 2026 <Arrow diag/></a></li><li><a href="/certificates/hacktoberfest-2026-clean.png">Hacktoberfest Hack Day Ulaanbaatar <Arrow diag/></a></li></ul>
            </details>
          </div>
        </div>
      </section>

      <section className="wrap contact" id="contact" aria-labelledby="contact-title">
        <p className="code kicker">03 / CONTACT</p>
        <h2 id="contact-title">Холбогдох<span className="point">.</span></h2>
        <p>Хамтрах санал, ажил эсвэл төслийн асуулт байвал бичээрэй.</p>
        <div className="contact-actions">
          <a className="primary contact-email" href={`mailto:${profile.email}`} aria-label={`Имэйл бичих: ${profile.email}`}>{profile.email} <Arrow diag/></a>
          <a className="secondary" href={profile.github}>GitHub <Arrow diag/></a>
        </div>
      </section>
    </main>
    <footer className="wrap footer"><Brand/><span className="code">УУГАНБАЯР · 2026</span><a href="#home">Дээш буцах ↑</a></footer>
  </>;
}
